/**
 * Motor del Temporizador de Enfoque basado en timestamps reales (PRD 6.3.D y 8.1)
 * Conserva el estado exacto al cambiar de sección o recargar la página.
 */

import { store, generateId } from './store.js';

class FocusTimerEngine {
  constructor() {
    this.intervalId = null;
    this.listeners = new Set();
    this.finishedHandledForSession = new Set();
    this.restoreFromStore();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    const snap = this.getSnapshot();
    for (const fn of this.listeners) {
      fn(snap);
    }
  }

  restoreFromStore() {
    const saved = store.getState().active_timer;
    if (saved && (saved.status === 'running' || saved.status === 'paused')) {
      if (saved.status === 'running') {
        this.startTicker();
      }
    }
  }

  getActive() {
    return store.getState().active_timer;
  }

  getSnapshot() {
    const timer = this.getActive();
    if (!timer) {
      return {
        status: 'idle',
        remainingSeconds: 0,
        elapsedSeconds: 0,
        plannedSeconds: 0,
        progressPct: 0,
        timer: null,
      };
    }

    const now = Date.now();
    const pausedMs =
      timer.accumulatedPausedMs +
      (timer.status === 'paused' && timer.pausedAtMs ? now - timer.pausedAtMs : 0);

    const elapsedMs =
      timer.status === 'review'
        ? (timer.endedAtMs || now) - timer.startedAtMs - timer.accumulatedPausedMs
        : Math.max(0, now - timer.startedAtMs - pausedMs);

    const elapsedSeconds = Math.max(0, Math.floor(elapsedMs / 1000));
    const remainingSeconds = Math.max(0, timer.plannedSeconds - elapsedSeconds);
    const progressPct =
      timer.plannedSeconds > 0 ? Math.min(100, Math.round((elapsedSeconds / timer.plannedSeconds) * 100)) : 100;

    return {
      status: timer.status,
      remainingSeconds,
      elapsedSeconds,
      plannedSeconds: timer.plannedSeconds,
      progressPct,
      timer,
    };
  }

  startSession({ taskId, plannedMinutes, targetSpeciesId, configStartedAtMs, errorCount = 0 }) {
    const now = Date.now();
    const sessionId = generateId('sess');
    const plannedSeconds = Math.max(60, Math.round(plannedMinutes * 60));
    const configSeconds = configStartedAtMs ? Math.max(1, Math.round((now - configStartedAtMs) / 1000)) : 0;

    const timerObj = {
      sessionId,
      taskId,
      targetSpeciesId: targetSpeciesId || 'helecho_bosque',
      plannedSeconds,
      startedAtMs: now,
      startedAtIso: new Date(now).toISOString(),
      pausedAtMs: null,
      accumulatedPausedMs: 0,
      endedAtMs: null,
      status: 'running',
      configSeconds,
      errorCount: Number(errorCount) || 0,
    };

    store.setActiveTimer(timerObj);
    store.logExperimentEvent({
      session_id: sessionId,
      event_type: 'timer_started',
      metadata: { taskId, plannedSeconds, configSeconds },
    });

    this.startTicker();
    this.notify();
    return timerObj;
  }

  pause() {
    const timer = this.getActive();
    if (!timer || timer.status !== 'running') return;
    const now = Date.now();
    timer.status = 'paused';
    timer.pausedAtMs = now;
    store.setActiveTimer(timer);
    store.logExperimentEvent({
      session_id: timer.sessionId,
      event_type: 'timer_paused',
      metadata: { elapsedSeconds: this.getSnapshot().elapsedSeconds },
    });
    this.stopTicker();
    this.notify();
  }

  resume() {
    const timer = this.getActive();
    if (!timer || timer.status !== 'paused') return;
    const now = Date.now();
    if (timer.pausedAtMs) {
      timer.accumulatedPausedMs += Math.max(0, now - timer.pausedAtMs);
    }
    timer.pausedAtMs = null;
    timer.status = 'running';
    store.setActiveTimer(timer);
    store.logExperimentEvent({
      session_id: timer.sessionId,
      event_type: 'timer_resumed',
      metadata: { elapsedSeconds: this.getSnapshot().elapsedSeconds },
    });
    this.startTicker();
    this.notify();
  }

  finish(reason = 'manual') {
    const timer = this.getActive();
    if (!timer || (timer.status !== 'running' && timer.status !== 'paused')) return null;

    if (this.finishedHandledForSession.has(timer.sessionId)) {
      return null;
    }
    this.finishedHandledForSession.add(timer.sessionId);

    const now = Date.now();
    if (timer.status === 'paused' && timer.pausedAtMs) {
      timer.accumulatedPausedMs += Math.max(0, now - timer.pausedAtMs);
      timer.pausedAtMs = null;
    }

    const actualSeconds = Math.max(1, Math.floor((now - timer.startedAtMs - timer.accumulatedPausedMs) / 1000));
    timer.endedAtMs = now;
    timer.status = 'review';

    this.stopTicker();
    store.setActiveTimer(timer);

    store.logExperimentEvent({
      session_id: timer.sessionId,
      event_type: 'timer_finished',
      metadata: { reason, actualSeconds, plannedSeconds: timer.plannedSeconds },
    });

    const result = store.recordStudySession({
      id: timer.sessionId,
      task_id: timer.taskId,
      planned_seconds: timer.plannedSeconds,
      actual_seconds: actualSeconds,
      status: 'completed',
      started_at: timer.startedAtIso,
      ended_at: new Date(now).toISOString(),
      task_completed: false,
      config_seconds: timer.configSeconds || 0,
      error_count: timer.errorCount || 0,
      target_species_id: timer.targetSpeciesId,
    });

    if (store.getState().settings.sound_enabled) {
      this.playGentleChime();
    }

    this.notify();
    return { timer, ...result };
  }

  cancel() {
    const timer = this.getActive();
    if (!timer) return null;

    const now = Date.now();
    if (timer.status === 'paused' && timer.pausedAtMs) {
      timer.accumulatedPausedMs += Math.max(0, now - timer.pausedAtMs);
    }
    const actualSeconds = Math.max(0, Math.floor((now - timer.startedAtMs - timer.accumulatedPausedMs) / 1000));

    this.stopTicker();

    store.logExperimentEvent({
      session_id: timer.sessionId,
      event_type: 'experiment_finished',
      metadata: { outcome: 'cancelled', actualSeconds },
    });

    const result = store.recordStudySession({
      id: timer.sessionId,
      task_id: timer.taskId,
      planned_seconds: timer.plannedSeconds,
      actual_seconds: actualSeconds,
      status: 'cancelled',
      started_at: timer.startedAtIso,
      ended_at: new Date(now).toISOString(),
      task_completed: false,
      config_seconds: timer.configSeconds || 0,
      error_count: timer.errorCount || 0,
      target_species_id: timer.targetSpeciesId,
    });

    store.setActiveTimer(null);
    this.notify();
    return result;
  }

  clearReview() {
    store.setActiveTimer(null);
    this.notify();
  }

  startTicker() {
    this.stopTicker();
    this.intervalId = setInterval(() => {
      const snap = this.getSnapshot();
      if (snap.status === 'running' && snap.remainingSeconds <= 0) {
        this.finish('countdown_reached');
        return;
      }
      this.notify();
    }, 500);
  }

  stopTicker() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  playGentleChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const start = ctx.currentTime + idx * 0.16;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.08, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.55);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.58);
      });
    } catch {
      // Audio optional if blocked by browser autoplay policy
    }
  }
}

export const timerEngine = new FocusTimerEngine();

export function formatSecondsClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
