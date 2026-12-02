/**
 * Store y Capa de Persistencia Local de MIND GARDEN
 * Modelado exactamente con las tablas definidas en la Sección 10 del PRD
 * (listo para reemplazar por cliente Supabase cuando el proyecto sea conectado).
 */

import { supabaseSync } from './supabase-sync.js';

const STORAGE_KEY = 'mind_garden_iup_v1';
export const SNIPPET_VERSION = 'v1.0.0';
export const EXPERIMENT_ID = 'exp-invernadero-iup';

export const GOAL_CATEGORIES = ['Estudio', 'Creatividad', 'Bienestar', 'Personal', 'Otros'];
export const PRIORITIES = ['alta', 'media', 'baja'];

export const INITIAL_PLANT_SPECIES = [
  {
    id: 'lavanda_serena',
    name: 'Lavanda Serena',
    category: 'Bienestar',
    description: 'Simboliza el primer paso concreto: convertir una intención pendiente en una acción terminada.',
    unlock_rule: { type: 'tasks_completed', threshold: 1, label: 'Completar tu primera tarea (manual o con sesión).' },
    max_growth_stage: 5,
  },
  {
    id: 'helecho_bosque',
    name: 'Helecho del Bosque',
    category: 'Estudio',
    description: 'Crece en ambientes constantes. Representa tu primera inmersión real en el Invernadero.',
    unlock_rule: { type: 'valid_sessions', threshold: 1, label: 'Finalizar 1 sesión válida de enfoque en el Invernadero.' },
    max_growth_stage: 5,
  },
  {
    id: 'suculenta_terracota',
    name: 'Suculenta Terracota',
    category: 'Personal',
    description: 'Almacena energía de trabajo sostenido y recompensa los primeros minutos acumulados de concentración.',
    unlock_rule: { type: 'focus_minutes', threshold: 25, label: 'Acumular al menos 25 minutos reales de enfoque.' },
    max_growth_stage: 5,
  },
  {
    id: 'romero_estudio',
    name: 'Romero de Estudio',
    category: 'Estudio',
    description: 'Asociado tradicionalmente a la memoria y claridad mental al encadenar varias tareas.',
    unlock_rule: { type: 'tasks_completed', threshold: 3, label: 'Completar 3 tareas registradas.' },
    max_growth_stage: 5,
  },
  {
    id: 'girasol_constante',
    name: 'Girasol Constante',
    category: 'Creatividad',
    description: 'Florece cuando una semilla de objetivo completa todas sus tareas asociadas.',
    unlock_rule: { type: 'goals_completed', threshold: 1, label: 'Completar 1 objetivo completo (todas sus tareas).' },
    max_growth_stage: 5,
  },
  {
    id: 'bambu_sabio',
    name: 'Bambú Sabio',
    category: 'Bienestar',
    description: 'Requiere paciencia y sesiones reales registradas sin interrupciones canceladas.',
    unlock_rule: { type: 'valid_sessions', threshold: 3, label: 'Finalizar 3 sesiones válidas en el Invernadero.' },
    max_growth_stage: 5,
  },
  {
    id: 'orquidea_nocturna',
    name: 'Orquídea Nocturna',
    category: 'Creatividad',
    description: 'Una especie singular que se abre tras acumular una hora y media de trabajo profundo.',
    unlock_rule: { type: 'focus_minutes', threshold: 90, label: 'Acumular 90 minutos reales de enfoque.' },
    max_growth_stage: 5,
  },
  {
    id: 'loto_calma',
    name: 'Loto de Calma',
    category: 'Otros',
    description: 'Reconoce la constancia sostenida combinando objetivos terminados y tareas ejecutadas.',
    unlock_rule: { type: 'tasks_and_goals', tasks: 10, goals: 2, label: 'Completar 10 tareas y 2 objetivos completos.' },
    max_growth_stage: 5,
  },
];

export function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function createInitialState() {
  const now = new Date().toISOString();
  const profileId = generateId('usr');
  return {
    profile: {
      id: profileId,
      display_name: 'Alex',
      participant_code: 'P-001',
      created_at: now,
    },
    settings: {
      default_duration_minutes: 25,
      sound_enabled: true,
      animations_enabled: true,
      theme: 'claro',
    },
    goals: [],
    tasks: [],
    plant_species: INITIAL_PLANT_SPECIES,
    plants: [],
    study_sessions: [],
    experiment_events: [],
    experiment_reports: [],
    snippet_runs: [],
    active_seeds_experiment: null,
    rewarded_session_ids: [],
    rewarded_task_ids: [],
    active_timer: null,
  };
}

class MindGardenStore {
  constructor() {
    this.listeners = new Set();
    this.state = this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = createInitialState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        return fresh;
      }
      const parsed = JSON.parse(raw);
      const base = createInitialState();
      return {
        ...base,
        ...parsed,
        profile: { ...base.profile, ...(parsed.profile || {}) },
        settings: { ...base.settings, ...(parsed.settings || {}) },
        plant_species: INITIAL_PLANT_SPECIES,
      };
    } catch {
      return createInitialState();
    }
  }

  save(silent = false) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (err) {
      console.error('Error guardando estado en localStorage:', err);
    }
    if (!silent) {
      this.notify();
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    for (const fn of this.listeners) {
      fn(this.state);
    }
  }

  getState() {
    return this.state;
  }

  setUserId(uid) {
    if (!uid) return;
    this.state.profile.id = uid;
    this.state.goals.forEach((g) => { g.user_id = uid; });
    this.state.tasks.forEach((t) => { t.user_id = uid; });
    this.state.plants.forEach((p) => { p.user_id = uid; });
    this.state.study_sessions.forEach((s) => { s.user_id = uid; });
    this.save(true);
  }

  hydrateFromRemote(remote) {
    if (!remote) return;
    this.state.profile = { ...this.state.profile, ...(remote.profile || {}) };
    this.state.settings = { ...this.state.settings, ...(remote.settings || {}) };
    if (Array.isArray(remote.plant_species) && remote.plant_species.length > 0) {
      this.state.plant_species = remote.plant_species;
    }
    this.state.goals = remote.goals || [];
    this.state.tasks = remote.tasks || [];
    this.state.plants = remote.plants || [];
    this.state.study_sessions = remote.study_sessions || [];
    this.state.experiment_reports = remote.experiment_reports || [];
    this.state.rewarded_session_ids = this.state.study_sessions
      .filter((s) => s.status === 'completed')
      .map((s) => s.id);
    this.state.rewarded_task_ids = this.state.tasks
      .filter((t) => t.status === 'completada')
      .map((t) => t.id);
    this.save();
  }

  // ---------- Settings & Profile ----------
  updateSettings({ display_name, participant_code, default_duration_minutes, sound_enabled, animations_enabled }) {
    if (typeof display_name === 'string' && display_name.trim()) {
      this.state.profile.display_name = display_name.trim().slice(0, 40);
    }
    if (typeof participant_code === 'string' && participant_code.trim()) {
      this.state.profile.participant_code = participant_code.trim().slice(0, 20);
    }
    if (typeof default_duration_minutes === 'number' && default_duration_minutes >= 1 && default_duration_minutes <= 180) {
      this.state.settings.default_duration_minutes = Math.round(default_duration_minutes);
    }
    if (typeof sound_enabled === 'boolean') {
      this.state.settings.sound_enabled = sound_enabled;
    }
    if (typeof animations_enabled === 'boolean') {
      this.state.settings.animations_enabled = animations_enabled;
    }
    this.save();
    supabaseSync.upsertProfile(this.state.profile, this.state.settings).catch(() => {});
  }

  // ---------- Goals ----------
  createGoal({ title, description = '', category = 'Estudio', target_date = '' }) {
    const cleanTitle = (title || '').trim();
    if (!cleanTitle) throw new Error('El nombre del objetivo es obligatorio.');
    const now = new Date().toISOString();
    const goal = {
      id: generateId('goal'),
      user_id: this.state.profile.id,
      title: cleanTitle,
      description: (description || '').trim(),
      category: GOAL_CATEGORIES.includes(category) ? category : 'Otros',
      target_date: target_date || null,
      status: 'activo',
      created_at: now,
      updated_at: now,
    };
    this.state.goals.unshift(goal);
    this.save();
    supabaseSync.upsertGoal(goal).catch(() => {});
    return goal;
  }

  updateGoal(goalId, updates) {
    const goal = this.state.goals.find((g) => g.id === goalId);
    if (!goal) throw new Error('Objetivo no encontrado.');
    if (typeof updates.title === 'string') {
      const t = updates.title.trim();
      if (!t) throw new Error('El nombre del objetivo es obligatorio.');
      goal.title = t;
    }
    if (typeof updates.description === 'string') goal.description = updates.description.trim();
    if (updates.category && GOAL_CATEGORIES.includes(updates.category)) goal.category = updates.category;
    if (updates.target_date !== undefined) goal.target_date = updates.target_date || null;
    if (updates.status) goal.status = updates.status;
    goal.updated_at = new Date().toISOString();
    this.save();
    supabaseSync.upsertGoal(goal).catch(() => {});
    return goal;
  }

  deleteGoal(goalId) {
    this.state.goals = this.state.goals.filter((g) => g.id !== goalId);
    this.state.tasks = this.state.tasks.filter((t) => t.goal_id !== goalId);
    this.save();
    supabaseSync.deleteGoal(goalId).catch(() => {});
  }

  // ---------- Tasks ----------
  createTask({
    goal_id = null,
    title,
    description = '',
    priority = 'media',
    estimated_minutes = 25,
    due_date = '',
  }) {
    const cleanTitle = (title || '').trim();
    if (!cleanTitle) throw new Error('El nombre de la tarea es obligatorio.');
    const linkedGoal = goal_id ? this.state.goals.find((g) => g.id === goal_id) : null;
    const now = new Date().toISOString();
    const task = {
      id: generateId('task'),
      user_id: this.state.profile.id,
      goal_id: linkedGoal ? linkedGoal.id : null,
      title: cleanTitle,
      description: (description || '').trim(),
      category: linkedGoal ? linkedGoal.category : 'Personal',
      priority: PRIORITIES.includes(priority) ? priority : 'media',
      estimated_minutes: Math.max(1, Math.min(480, Number(estimated_minutes) || 25)),
      due_date: due_date || null,
      status: 'pendiente',
      completion_method: null,
      created_at: now,
      completed_at: null,
    };
    this.state.tasks.unshift(task);
    this.recomputeGoalStatuses();
    this.save();
    supabaseSync.upsertTask(task).catch(() => {});
    return task;
  }

  updateTask(taskId, updates) {
    const task = this.state.tasks.find((t) => t.id === taskId);
    if (!task) throw new Error('Tarea no encontrada.');
    if (typeof updates.title === 'string') {
      const clean = updates.title.trim();
      if (!clean) throw new Error('El nombre de la tarea es obligatorio.');
      task.title = clean;
    }
    if (typeof updates.description === 'string') task.description = updates.description.trim();
    if (updates.goal_id !== undefined) {
      const g = updates.goal_id ? this.state.goals.find((item) => item.id === updates.goal_id) : null;
      task.goal_id = g ? g.id : null;
      if (g) task.category = g.category;
    }
    if (updates.priority && PRIORITIES.includes(updates.priority)) task.priority = updates.priority;
    if (updates.estimated_minutes !== undefined) {
      task.estimated_minutes = Math.max(1, Math.min(480, Number(updates.estimated_minutes) || 25));
    }
    if (updates.due_date !== undefined) task.due_date = updates.due_date || null;
    this.recomputeGoalStatuses();
    this.save();
    supabaseSync.upsertTask(task).catch(() => {});
    return task;
  }

  completeTask(taskId, method = 'manual') {
    const task = this.state.tasks.find((t) => t.id === taskId);
    if (!task) throw new Error('Tarea no encontrada.');
    if (task.status === 'completada') return { task, unlockedPlants: [] };

    task.status = 'completada';
    task.completion_method = method === 'session' ? 'session' : 'manual';
    task.completed_at = new Date().toISOString();

    this.recomputeGoalStatuses();

    const unlockedPlants = [];
    // Idempotent reward for completing a task
    if (!this.state.rewarded_task_ids.includes(task.id)) {
      this.state.rewarded_task_ids.push(task.id);
      // Add growth points to most recent unlocked plant (if any)
      if (this.state.plants.length > 0) {
        this.addGrowthPointsToPlant(this.state.plants[0].id, method === 'session' ? 15 : 10);
      }
      const newlyUnlocked = this.evaluateSpeciesUnlocks(task);
      unlockedPlants.push(...newlyUnlocked);
    }

    this.save();
    supabaseSync.upsertTask(task).catch(() => {});
    return { task, unlockedPlants };
  }

  reopenTask(taskId) {
    const task = this.state.tasks.find((t) => t.id === taskId);
    if (!task) return;
    task.status = 'pendiente';
    task.completion_method = null;
    task.completed_at = null;
    this.recomputeGoalStatuses();
    this.save();
    supabaseSync.upsertTask(task).catch(() => {});
  }

  deleteTask(taskId) {
    this.state.tasks = this.state.tasks.filter((t) => t.id !== taskId);
    this.recomputeGoalStatuses();
    this.save();
    supabaseSync.deleteTask(taskId).catch(() => {});
  }

  recomputeGoalStatuses() {
    for (const goal of this.state.goals) {
      if (goal.status === 'archivado') continue;
      const goalTasks = this.state.tasks.filter((t) => t.goal_id === goal.id);
      const nextStatus =
        goalTasks.length > 0 && goalTasks.every((t) => t.status === 'completada') ? 'completado' : 'activo';
      if (goal.status !== nextStatus) {
        goal.status = nextStatus;
        goal.updated_at = new Date().toISOString();
        supabaseSync.upsertGoal(goal).catch(() => {});
      }
    }
  }

  // ---------- Plant Growth & Unlock Rules (Idempotent) ----------
  computeStageFromPoints(points) {
    if (points >= 100) return 5;
    if (points >= 60) return 4;
    if (points >= 35) return 3;
    if (points >= 15) return 2;
    return 1;
  }

  addGrowthPointsToPlant(plantId, points) {
    const plant = this.state.plants.find((p) => p.id === plantId);
    if (!plant || points <= 0) return;
    plant.growth_points = (plant.growth_points || 0) + points;
    plant.growth_stage = this.computeStageFromPoints(plant.growth_points);
    supabaseSync.upsertPlant(plant).catch(() => {});
  }

  evaluateSpeciesUnlocks(relatedTask = null, preferredSpeciesId = null) {
    const metrics = this.getRealMetrics();
    const unlockedNow = [];

    for (const species of this.state.plant_species) {
      const alreadyHas = this.state.plants.some((p) => p.species_id === species.id);
      if (alreadyHas) continue;

      const rule = species.unlock_rule || {};
      let qualifies = false;

      if (rule.type === 'tasks_completed') {
        qualifies = metrics.tasksCompleted >= rule.threshold;
      } else if (rule.type === 'valid_sessions') {
        qualifies = metrics.validSessionsCount >= rule.threshold;
      } else if (rule.type === 'focus_minutes') {
        qualifies = metrics.totalFocusMinutes >= rule.threshold;
      } else if (rule.type === 'goals_completed') {
        qualifies = metrics.goalsCompleted >= rule.threshold;
      } else if (rule.type === 'tasks_and_goals') {
        qualifies = metrics.tasksCompleted >= rule.tasks && metrics.goalsCompleted >= rule.goals;
      }

      if (qualifies) {
        const isPreferred = preferredSpeciesId && species.id === preferredSpeciesId;
        const basePoints = isPreferred ? 20 : 15;
        const newPlant = {
          id: generateId('plant'),
          user_id: this.state.profile.id,
          species_id: species.id,
          name: species.name,
          growth_points: basePoints,
          growth_stage: this.computeStageFromPoints(basePoints),
          task_id: relatedTask ? relatedTask.id : null,
          task_title: relatedTask ? relatedTask.title : null,
          unlocked_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
        };
        this.state.plants.unshift(newPlant);
        unlockedNow.push(newPlant);
        supabaseSync.upsertPlant(newPlant).catch(() => {});
      }
    }

    return unlockedNow;
  }

  // ---------- Sessions & Experimental Instrumentation ----------
  setActiveTimer(timerState) {
    this.state.active_timer = timerState;
    this.save();
  }

  logExperimentEvent({ session_id, event_type, metadata = {} }) {
    if (!session_id || !event_type) return;
    const event = {
      id: generateId('evt'),
      session_id,
      participant_code: this.state.profile.participant_code || 'P-001',
      event_type,
      timestamp: new Date().toISOString(),
      metadata,
      snippet_version: SNIPPET_VERSION,
    };
    this.state.experiment_events.push(event);
    this.save(true);
    supabaseSync.insertEvent(event).catch(() => {});
    return event;
  }

  recordStudySession({
    id,
    task_id,
    planned_seconds,
    actual_seconds,
    status, // 'completed' | 'cancelled'
    started_at,
    ended_at,
    task_completed,
    config_seconds = 0,
    error_count = 0,
    target_species_id = null,
  }) {
    // Prevent duplicate session record
    const existing = this.state.study_sessions.find((s) => s.id === id);
    if (existing) {
      return { session: existing, unlockedPlants: [], report: null };
    }

    const session = {
      id,
      user_id: this.state.profile.id,
      task_id,
      snippet_version: SNIPPET_VERSION,
      experiment_id: EXPERIMENT_ID,
      planned_seconds,
      actual_seconds,
      status,
      started_at,
      ended_at,
      task_completed: Boolean(task_completed),
      config_seconds,
      error_count,
      created_at: ended_at || new Date().toISOString(),
    };

    this.state.study_sessions.unshift(session);

    let unlockedPlants = [];
    const linkedTask = this.state.tasks.find((t) => t.id === task_id) || null;

    // Only valid completed sessions generate plant growth (PRD 6.3.F: cancelled/invalid events never grant progress)
    if (status === 'completed' && !this.state.rewarded_session_ids.includes(id)) {
      this.state.rewarded_session_ids.push(id);
      const validMinutes = Math.max(1, Math.round(actual_seconds / 60));
      const growthEarned = Math.max(10, validMinutes);

      // Grow target plant if already unlocked, or grow latest plant
      const targetPlant =
        (target_species_id && this.state.plants.find((p) => p.species_id === target_species_id)) ||
        this.state.plants[0];
      if (targetPlant) {
        this.addGrowthPointsToPlant(targetPlant.id, growthEarned);
      }

      if (task_completed && linkedTask && linkedTask.status !== 'completada') {
        linkedTask.status = 'completada';
        linkedTask.completion_method = 'session';
        linkedTask.completed_at = ended_at || new Date().toISOString();
        this.recomputeGoalStatuses();
      }

      unlockedPlants = this.evaluateSpeciesUnlocks(linkedTask, target_species_id);
    }

    // Generate automatic report (Section 13.1)
    const report = {
      id: generateId('rep'),
      session_id: id,
      participant_code: this.state.profile.participant_code || 'P-001',
      snippet_version: SNIPPET_VERSION,
      metrics: {
        task_title: linkedTask ? linkedTask.title : 'Tarea eliminada',
        status,
        task_completed: Boolean(task_completed),
        config_seconds,
        planned_seconds,
        actual_seconds,
        deviation_seconds: actual_seconds - planned_seconds,
        error_count,
        completion_rate: status === 'completed' ? 100 : 0,
      },
      generated_at: new Date().toISOString(),
    };
    this.state.experiment_reports.unshift(report);
    this.save();
    supabaseSync.upsertSession(session).then(() => supabaseSync.upsertReport(report)).catch(() => {});

    return { session, unlockedPlants, report };
  }

  updateSessionTaskCompletion(sessionId, taskCompleted) {
    const session = this.state.study_sessions.find((s) => s.id === sessionId);
    if (!session) return { unlockedPlants: [] };

    session.task_completed = Boolean(taskCompleted);
    const report = this.state.experiment_reports.find((r) => r.session_id === sessionId);
    if (report) {
      report.metrics.task_completed = Boolean(taskCompleted);
    }

    let unlockedPlants = [];
    if (taskCompleted && session.status === 'completed' && session.task_id) {
      const res = this.completeTask(session.task_id, 'session');
      unlockedPlants = res.unlockedPlants;
    } else {
      this.save();
    }

    supabaseSync.upsertSession(session).catch(() => {});
    if (report) supabaseSync.upsertReport(report).catch(() => {});

    return { unlockedPlants };
  }

  // ---------- Snippet Experiment Runs (Semillas e Invernadero) ----------
  setParticipantCode(code) {
    const clean = String(code || '').trim().slice(0, 32);
    if (!clean) return;
    this.state.profile.participant_code = clean;
    this.save();
    supabaseSync.upsertProfile(this.state.profile, this.state.settings).catch(() => {});
  }

  startSeedsExperiment(participantCode) {
    if (participantCode) {
      this.state.profile.participant_code = String(participantCode).trim().slice(0, 32) || this.state.profile.participant_code;
    }
    const sessionId = generateId('seeds');
    const nowMs = Date.now();
    this.state.active_seeds_experiment = {
      session_id: sessionId,
      participant_code: this.state.profile.participant_code || 'P-001',
      started_at_ms: nowMs,
      started_at: new Date(nowMs).toISOString(),
      goals_created: 0,
      tasks_created: 0,
      tasks_completed: 0,
      filters_used: 0,
      error_count: 0,
      instructions_viewed: false,
    };
    this.save();
    this.logExperimentEvent({
      session_id: sessionId,
      event_type: 'experiment_opened',
      metadata: { snippet: 'semillas' },
    });
    return this.state.active_seeds_experiment;
  }

  trackSeedsAction(actionType) {
    const exp = this.state.active_seeds_experiment;
    if (!exp) return;
    if (actionType === 'goal_created') exp.goals_created += 1;
    else if (actionType === 'task_created') exp.tasks_created += 1;
    else if (actionType === 'task_completed') exp.tasks_completed += 1;
    else if (actionType === 'filter_used') exp.filters_used += 1;
    else if (actionType === 'instructions_viewed') exp.instructions_viewed = true;
    else if (actionType === 'error') exp.error_count += 1;
    this.save(true);
  }

  finishSeedsExperiment(status = 'completed') {
    const exp = this.state.active_seeds_experiment;
    if (!exp) return null;

    const nowMs = Date.now();
    const actualSeconds = Math.max(1, Math.round((nowMs - exp.started_at_ms) / 1000));
    const stepsCompleted =
      1 + // inició sesión de prueba
      (exp.goals_created > 0 ? 1 : 0) +
      (exp.tasks_created > 0 ? 1 : 0) +
      (exp.tasks_completed > 0 || exp.filters_used > 0 ? 1 : 0);
    const stepsPct = status === 'cancelled' ? 0 : Math.round((stepsCompleted / 4) * 100);
    const allDone = exp.goals_created > 0 && exp.tasks_created > 0 && (exp.tasks_completed > 0 || exp.filters_used > 0);

    const incidentParts = [];
    if (status === 'cancelled') incidentParts.push('Prueba cancelada por el participante');
    else if (!allDone) incidentParts.push('Faltó completar alguno de los 4 pasos requeridos');
    if (exp.error_count > 0) incidentParts.push(`${exp.error_count} error(es) de captura`);

    const run = {
      session_id: exp.session_id,
      snippet_type: 'semillas',
      snippet_version: SNIPPET_VERSION,
      experiment_id: 'exp-semillas-iup',
      participant_code: exp.participant_code || this.state.profile.participant_code || 'P-001',
      status: status === 'cancelled' ? 'cancelled' : allDone ? 'completed' : 'incomplete',
      config_seconds: 0,
      planned_seconds: 0,
      actual_seconds: actualSeconds,
      error_count: exp.error_count,
      tasks_completed: exp.tasks_completed,
      tasks_assigned: Math.max(1, exp.tasks_created),
      steps_correct_pct: stepsPct,
      task_completed: exp.tasks_completed > 0,
      incident_note: incidentParts.join(' · ') || 'Sin incidencias',
      metrics: {
        goals_created: exp.goals_created,
        tasks_created: exp.tasks_created,
        filters_used: exp.filters_used,
      },
      created_at: new Date(nowMs).toISOString(),
    };

    this.state.snippet_runs.unshift(run);
    this.state.active_seeds_experiment = null;
    this.save();

    this.logExperimentEvent({
      session_id: run.session_id,
      event_type: 'experiment_finished',
      metadata: { snippet: 'semillas', status: run.status, actualSeconds },
    });
    supabaseSync.publishSnippetRun(run).catch(() => {});
    return run;
  }

  publishInvernaderoRun(sessionId, overrideStatus = null) {
    const existing = this.state.snippet_runs.find((r) => r.session_id === sessionId);
    if (existing) return existing;

    const session = this.state.study_sessions.find((s) => s.id === sessionId);
    if (!session) return null;
    const report = this.state.experiment_reports.find((r) => r.session_id === sessionId);

    const status = overrideStatus || (session.status === 'completed' ? 'completed' : 'cancelled');
    const errorCount = report?.metrics?.error_count ?? session.error_count ?? 0;
    const isCompleted = status === 'completed';

    // 4 pasos clave en Invernadero: configurar, iniciar/ejecutar, finalizar sin cancelar, registrar respuesta tarea
    const stepsCorrect = isCompleted
      ? 3 + (session.task_completed ? 1 : 0)
      : 1;
    const stepsPct = isCompleted ? Math.round((stepsCorrect / 4) * 100) : 25;

    const incidentParts = [];
    if (!isCompleted) incidentParts.push('Sesión cancelada antes de finalizar');
    if (errorCount > 0) incidentParts.push(`${errorCount} error(es) operativos`);
    if (isCompleted && session.actual_seconds < 600) {
      incidentParts.push('Duración menor a 10 min recomendados en protocolo');
    }

    const run = {
      session_id: session.id,
      snippet_type: 'invernadero',
      snippet_version: session.snippet_version || SNIPPET_VERSION,
      experiment_id: session.experiment_id || EXPERIMENT_ID,
      participant_code: report?.participant_code || this.state.profile.participant_code || 'P-001',
      status,
      config_seconds: session.config_seconds || 0,
      planned_seconds: session.planned_seconds || 0,
      actual_seconds: session.actual_seconds || 0,
      error_count: errorCount,
      tasks_completed: session.task_completed ? 1 : 0,
      tasks_assigned: 1,
      steps_correct_pct: stepsPct,
      task_completed: Boolean(session.task_completed),
      incident_note: incidentParts.join(' · ') || 'Sin incidencias',
      metrics: {
        task_title: report?.metrics?.task_title || 'Tarea',
        deviation_seconds: (session.actual_seconds || 0) - (session.planned_seconds || 0),
        completion_rate: isCompleted ? 100 : 0,
      },
      created_at: session.ended_at || session.created_at || new Date().toISOString(),
    };

    this.state.snippet_runs.unshift(run);
    this.save();
    supabaseSync.publishSnippetRun(run).catch(() => {});
    return run;
  }

  // ---------- Real Metrics Calculator (No Fake Data) ----------
  getRealMetrics(dateRangeDays = null, customStart = null, customEnd = null) {
    const now = Date.now();
    const inRange = (isoDate) => {
      if (!isoDate) return false;
      const ms = new Date(isoDate).getTime();
      if (Number.isNaN(ms)) return false;
      if (customStart || customEnd) {
        const startMs = customStart ? new Date(`${customStart}T00:00:00`).getTime() : -Infinity;
        const endMs = customEnd ? new Date(`${customEnd}T23:59:59`).getTime() : Infinity;
        return ms >= startMs && ms <= endMs;
      }
      if (typeof dateRangeDays === 'number' && dateRangeDays > 0) {
        return ms >= now - dateRangeDays * 86400000;
      }
      return true;
    };

    const tasks =
      dateRangeDays || customStart || customEnd
        ? this.state.tasks.filter((t) => inRange(t.completed_at || t.created_at))
        : this.state.tasks;

    const sessions =
      dateRangeDays || customStart || customEnd
        ? this.state.study_sessions.filter((s) => inRange(s.started_at || s.created_at))
        : this.state.study_sessions;

    const tasksCompleted = tasks.filter((t) => t.status === 'completada').length;
    const tasksPending = tasks.filter((t) => t.status !== 'completada').length;
    const goalsCompleted = this.state.goals.filter((g) => g.status === 'completado').length;

    const validSessions = sessions.filter((s) => s.status === 'completed');
    const cancelledSessions = sessions.filter((s) => s.status !== 'completed');

    const totalFocusSeconds = validSessions.reduce((acc, s) => acc + (s.actual_seconds || 0), 0);
    const totalFocusMinutes = Math.round(totalFocusSeconds / 60);

    const completionPct = tasks.length > 0 ? Math.round((tasksCompleted / tasks.length) * 100) : 0;
    const avgSessionMinutes =
      validSessions.length > 0 ? Math.round(totalFocusSeconds / validSessions.length / 60) : 0;
    const sessionCompletionRate =
      sessions.length > 0 ? Math.round((validSessions.length / sessions.length) * 100) : 0;

    const totalDeviationSec = validSessions.reduce(
      (acc, s) => acc + ((s.actual_seconds || 0) - (s.planned_seconds || 0)),
      0
    );
    const avgDeviationMinutes =
      validSessions.length > 0 ? Math.round((totalDeviationSec / validSessions.length / 60) * 10) / 10 : 0;

    return {
      totalTasks: tasks.length,
      tasksCompleted,
      tasksPending,
      goalsTotal: this.state.goals.length,
      goalsCompleted,
      validSessionsCount: validSessions.length,
      cancelledSessionsCount: cancelledSessions.length,
      totalSessionsCount: sessions.length,
      totalFocusSeconds,
      totalFocusMinutes,
      plantsUnlockedCount: this.state.plants.length,
      totalSpeciesCount: this.state.plant_species.length,
      completionPct,
      avgSessionMinutes,
      sessionCompletionRate,
      avgDeviationMinutes,
    };
  }

  resetAllData() {
    const fresh = createInitialState();
    this.state = fresh;
    this.save();
  }
}

export const store = new MindGardenStore();
