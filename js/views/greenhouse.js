/**
 * Sección 3: INVERNADERO
 * Selección de tarea, configuración, temporizador basado en timestamps,
 * finalización con registro explícito de tarea e instrumentación experimental.
 */

import { store, SNIPPET_VERSION, EXPERIMENT_ID, generateId } from '../store.js';
import { mountExperimentPanel, refreshRemoteRuns } from './experiment-panel.js';
import { timerEngine, formatSecondsClock } from '../timer.js';
import { renderPlantSVG, STAGE_NAMES } from '../svg-plants.js';
import {
  escapeHtml,
  formatDateTime,
  openModal,
  openTaskFormModal,
  renderPriorityBadge,
  showToast,
} from '../ui.js';

const PRESET_DURATIONS = [15, 25, 45, 60];

const ghState = {
  selectedTaskId: null,
  durationMode: 'preset', // 'preset' | 'custom'
  selectedMinutes: null,
  customMinutes: 20,
  privacyAccepted: false,
  configStartedAtMs: null,
  draftSessionId: null,
  draftErrors: 0,
  lastReviewData: null,
};

const loggedReportViews = new Set();

function ensureDraftSession() {
  if (!ghState.draftSessionId) {
    ghState.draftSessionId = generateId('draft');
    ghState.configStartedAtMs = Date.now();
    store.logExperimentEvent({
      session_id: ghState.draftSessionId,
      event_type: 'experiment_opened',
      metadata: { experiment_id: EXPERIMENT_ID },
    });
  }
}

function appendInvernaderoPanelIfIsolated(container) {
  if (document.body?.dataset?.onlySection !== 'invernadero') return;
  let mount = container.querySelector('#gh-experiment-mount');
  if (!mount) {
    mount = document.createElement('div');
    mount.id = 'gh-experiment-mount';
    container.appendChild(mount);
  }
  mountExperimentPanel(mount, 'invernadero');
}

export function renderGreenhouseView(container, navigate, routeParams = {}) {
  const state = store.getState();
  if (ghState.selectedMinutes === null) {
    ghState.selectedMinutes = state.settings.default_duration_minutes || 25;
  }

  if (routeParams.preselectTaskId) {
    ghState.selectedTaskId = routeParams.preselectTaskId;
  }

  const timerSnap = timerEngine.getSnapshot();

  // If timer is running, paused, or waiting for review, render active stage
  if (timerSnap.status === 'running' || timerSnap.status === 'paused') {
    renderRunningTimerStage(container, navigate, timerSnap);
    appendInvernaderoPanelIfIsolated(container);
    return;
  }

  if (timerSnap.status === 'review') {
    renderReviewStage(container, navigate, timerSnap);
    appendInvernaderoPanelIfIsolated(container);
    return;
  }

  // Idle: configuration screen
  ensureDraftSession();
  const pendingTasks = state.tasks.filter((t) => t.status !== 'completada');
  if (ghState.selectedTaskId && !pendingTasks.some((t) => t.id === ghState.selectedTaskId)) {
    ghState.selectedTaskId = null;
  }
  const selectedTask = pendingTasks.find((t) => t.id === ghState.selectedTaskId) || null;
  const targetSpecies = pickTargetSpecies(state);

  const chosenMinutes =
    ghState.durationMode === 'custom'
      ? Math.max(1, Math.min(180, Number(ghState.customMinutes) || 20))
      : ghState.selectedMinutes;

  container.innerHTML = `
    <div class="section-header">
      <div>
        <span class="section-kicker">Experimento de enfoque · ${SNIPPET_VERSION}</span>
        <h1 class="section-title">Invernadero</h1>
        <p class="section-subtitle">
          Selecciona una tarea pendiente, define la duración de tu sesión y cultiva tu jardín mediante tiempo de concentración real.
        </p>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
        <button type="button" class="btn btn-outline btn-sm" id="btn-gh-instructions">Ver instrucciones</button>
        ${
          document.body?.dataset?.onlySection === 'invernadero'
            ? `<label style="display:inline-flex; align-items:center; gap:6px; font-size:0.82rem; font-weight:600; background:var(--surface); padding:5px 10px; border-radius:8px; border:1px solid var(--border);">
                 Participante:
                 <input id="gh-participant-code" class="input mono" type="text" maxlength="24" style="width:96px; padding:4px 8px; font-size:0.82rem;" value="${escapeHtml(state.profile.participant_code)}" />
               </label>`
            : `<span class="badge badge-green">Participante: ${escapeHtml(state.profile.participant_code)}</span>`
        }
      </div>
    </div>

    <!-- Aviso de privacidad literal del PRD (Sección 12.4) -->
    <div class="privacy-banner" role="region" aria-label="Aviso de privacidad experimental">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
        <p style="max-width:78ch;">
          <strong>Aviso de privacidad:</strong> “Esta aplicación registrará acciones relacionadas con la prueba, como tiempos, eventos del temporizador y tareas completadas. Los datos se utilizarán para evaluar el desempeño del producto. Se utilizará un código de participante y no se solicitarán datos personales innecesarios.”
        </p>
        <label style="display:inline-flex; align-items:center; gap:8px; font-weight:600; cursor:pointer; background:#fff; padding:8px 12px; border-radius:8px; border:1px solid rgba(85,122,70,0.3);">
          <input type="checkbox" id="chk-privacy-accept" ${ghState.privacyAccepted ? 'checked' : ''} />
          He leído el aviso y estoy listo
        </label>
      </div>
    </div>

    <div class="greenhouse-grid">
      <!-- A. Pantalla de selección de tarea -->
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px;">
          <div>
            <span class="section-kicker">Paso 1</span>
            <h2 style="font-size:1.3rem;">Elige una tarea pendiente</h2>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-gh-quick-task">+ Nueva tarea</button>
        </div>

        ${
          pendingTasks.length === 0
            ? `
              <div class="empty-state" style="padding:28px 14px;">
                <h3>No hay tareas pendientes disponibles</h3>
                <p>Para iniciar una sesión de enfoque, crea primero una tarea en Semillas o usa el botón de nueva tarea rápida.</p>
                <button type="button" class="btn btn-primary" id="btn-gh-empty-task">Crear primera tarea</button>
              </div>
            `
            : `
              <div style="display:flex; flex-direction:column; gap:10px; max-height:400px; overflow-y:auto;">
                ${pendingTasks
                  .map(
                    (t) => `
                      <button type="button" class="selectable-task-item ${ghState.selectedTaskId === t.id ? 'selected' : ''}" data-select-task="${t.id}">
                        <div>
                          <div style="font-weight:600; margin-bottom:4px;">${escapeHtml(t.title)}</div>
                          <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center; font-size:0.78rem;">
                            <span class="badge badge-neutral">${escapeHtml(t.category)}</span>
                            ${renderPriorityBadge(t.priority)}
                            <span style="color:var(--text-secondary);">⏱ Est. ${t.estimated_minutes} min</span>
                          </div>
                        </div>
                        <span style="font-weight:700; color:var(--green-dark); font-size:0.85rem;">
                          ${ghState.selectedTaskId === t.id ? '✓ Elegida' : 'Seleccionar'}
                        </span>
                      </button>
                    `
                  )
                  .join('')}
              </div>
            `
        }
      </div>

      <!-- B. Configuración de sesión -->
      <div class="card">
        <span class="section-kicker">Paso 2</span>
        <h2 style="font-size:1.3rem; margin-bottom:14px;">Configura tu sesión</h2>

        <div style="margin-bottom:14px;">
          <div class="field-label">Duración de enfoque</div>
          <div class="duration-grid">
            ${PRESET_DURATIONS.map(
              (m) => `
                <button type="button" class="duration-chip ${ghState.durationMode === 'preset' && ghState.selectedMinutes === m ? 'active' : ''}" data-dur-preset="${m}">
                  ${m}m
                </button>
              `
            ).join('')}
            <button type="button" class="duration-chip ${ghState.durationMode === 'custom' ? 'active' : ''}" id="btn-dur-custom">
              Otro
            </button>
          </div>
          ${
            ghState.durationMode === 'custom'
              ? `
                <div>
                  <label class="field-label" for="input-custom-mins">Duración personalizada (minutos)</label>
                  <input id="input-custom-mins" class="input" type="number" min="1" max="180" value="${ghState.customMinutes}" />
                </div>
              `
              : ''
          }
        </div>

        <div style="background:var(--bg-main); border:1px solid var(--border); border-radius:var(--radius-md); padding:14px; display:flex; align-items:center; gap:14px; margin-bottom:16px;">
          <div style="flex-shrink:0;">
            ${renderPlantSVG(targetSpecies.id, 3, 74)}
          </div>
          <div style="font-size:0.88rem;">
            <div style="font-weight:600; color:var(--green-dark);">Planta que crecerá: ${escapeHtml(targetSpecies.name)}</div>
            <div style="color:var(--text-secondary); margin-top:2px;">
              Tarea: <strong>${selectedTask ? escapeHtml(selectedTask.title) : 'Pendiente de seleccionar'}</strong>
            </div>
            <div style="color:var(--text-secondary);">Duración elegida: <strong>${chosenMinutes} minutos</strong></div>
          </div>
        </div>

        <div id="gh-start-error" class="field-error hidden" style="margin-bottom:10px;"></div>

        <button type="button" class="btn btn-primary btn-lg" style="width:100%;" id="btn-gh-start">
          Comenzar sesión de enfoque
        </button>
      </div>
    </div>
  `;

  // Bindings
  container.querySelector('#gh-participant-code')?.addEventListener('change', (e) => {
    store.setParticipantCode(e.target.value);
  });

  container.querySelector('#chk-privacy-accept')?.addEventListener('change', (e) => {
    ghState.privacyAccepted = e.target.checked;
  });

  container.querySelector('#btn-gh-instructions')?.addEventListener('click', () => {
    if (ghState.draftSessionId) {
      store.logExperimentEvent({
        session_id: ghState.draftSessionId,
        event_type: 'instructions_viewed',
        metadata: {},
      });
    }
    openModal(
      'Instrucciones del Invernadero',
      `
        <ol style="padding-left:18px; display:flex; flex-direction:column; gap:8px; font-size:0.92rem;">
          <li>Lee y marca el aviso de privacidad superior.</li>
          <li>Selecciona la tarea pendiente en la que vas a trabajar.</li>
          <li>Elige una duración (15, 25, 45, 60 min o personalizada) y pulsa <strong>Comenzar</strong>.</li>
          <li>Puedes pausar y reanudar el temporizador cuando lo necesites; el tiempo real se calcula con marcas de tiempo exactas.</li>
          <li>Al finalizar, indica explícitamente si completaste la tarea y revisa tu reporte automático.</li>
        </ol>
        <div class="modal-actions">
          <button type="button" class="btn btn-primary" id="close-inst-modal">Entendido</button>
        </div>
      `,
      (root, close) => {
        root.querySelector('#close-inst-modal')?.addEventListener('click', close);
      }
    );
  });

  const openQuickTask = () =>
    openTaskFormModal({
      onSaved: (task) => {
        ghState.selectedTaskId = task.id;
      },
    });
  container.querySelector('#btn-gh-quick-task')?.addEventListener('click', openQuickTask);
  container.querySelector('#btn-gh-empty-task')?.addEventListener('click', openQuickTask);

  container.querySelectorAll('[data-select-task]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ghState.selectedTaskId = btn.getAttribute('data-select-task');
      if (ghState.draftSessionId) {
        store.logExperimentEvent({
          session_id: ghState.draftSessionId,
          event_type: 'task_selected',
          metadata: { taskId: ghState.selectedTaskId },
        });
      }
      renderGreenhouseView(container, navigate);
    });
  });

  container.querySelectorAll('[data-dur-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ghState.durationMode = 'preset';
      ghState.selectedMinutes = Number(btn.getAttribute('data-dur-preset'));
      if (ghState.draftSessionId) {
        store.logExperimentEvent({
          session_id: ghState.draftSessionId,
          event_type: 'timer_configured',
          metadata: { minutes: ghState.selectedMinutes, mode: 'preset' },
        });
      }
      renderGreenhouseView(container, navigate);
    });
  });

  container.querySelector('#btn-dur-custom')?.addEventListener('click', () => {
    ghState.durationMode = 'custom';
    renderGreenhouseView(container, navigate);
  });

  container.querySelector('#input-custom-mins')?.addEventListener('input', (e) => {
    ghState.customMinutes = Number(e.target.value) || 20;
  });

  container.querySelector('#btn-gh-start')?.addEventListener('click', () => {
    const errEl = container.querySelector('#gh-start-error');
    if (!ghState.privacyAccepted) {
      ghState.draftErrors += 1;
      errEl.textContent = 'Por favor confirma que leíste el aviso de privacidad antes de iniciar.';
      errEl.classList.remove('hidden');
      if (ghState.draftSessionId) {
        store.logExperimentEvent({
          session_id: ghState.draftSessionId,
          event_type: 'error_occurred',
          metadata: { code: 'PRIVACY_NOT_ACCEPTED' },
        });
      }
      return;
    }
    if (!selectedTask) {
      ghState.draftErrors += 1;
      errEl.textContent = 'Debes seleccionar una tarea pendiente antes de iniciar el temporizador.';
      errEl.classList.remove('hidden');
      if (ghState.draftSessionId) {
        store.logExperimentEvent({
          session_id: ghState.draftSessionId,
          event_type: 'error_occurred',
          metadata: { code: 'TASK_NOT_SELECTED' },
        });
      }
      return;
    }

    const mins =
      ghState.durationMode === 'custom'
        ? Math.max(1, Math.min(180, Number(ghState.customMinutes) || 20))
        : ghState.selectedMinutes;

    timerEngine.startSession({
      taskId: selectedTask.id,
      plannedMinutes: mins,
      targetSpeciesId: targetSpecies.id,
      configStartedAtMs: ghState.configStartedAtMs,
      errorCount: ghState.draftErrors,
    });
    ghState.draftSessionId = null;
    ghState.configStartedAtMs = null;
    ghState.draftErrors = 0;
    renderGreenhouseView(container, navigate);
  });

  appendInvernaderoPanelIfIsolated(container);
}

function renderRunningTimerStage(container, navigate, snap) {
  const state = store.getState();
  const timer = snap.timer;
  const task = state.tasks.find((t) => t.id === timer.taskId);
  const species = state.plant_species.find((s) => s.id === timer.targetSpeciesId) || state.plant_species[0];

  // Dynamic visual plant stage during active session (1 -> 5 based on progress)
  const liveStage = Math.min(5, Math.max(1, Math.ceil((snap.progressPct / 100) * 5) || 1));

  container.innerHTML = `
    <div class="section-header">
      <div>
        <span class="section-kicker">Sesión activa · <span class="mono">${escapeHtml(timer.sessionId.slice(0, 12))}</span></span>
        <h1 class="section-title">Invernadero en curso</h1>
      </div>
      <span class="badge ${snap.status === 'running' ? 'badge-green' : 'badge-yellow'}">
        ${snap.status === 'running' ? '● Enfoque activo' : '❚❚ Sesión pausada'}
      </span>
    </div>

    <div class="card timer-stage-card">
      <div style="margin-bottom:8px;">
        <span class="badge badge-neutral">${escapeHtml(task ? task.category : 'Enfoque')}</span>
      </div>
      <h2 style="font-size:1.5rem; margin-bottom:14px;">${escapeHtml(task ? task.title : 'Actividad en curso')}</h2>

      <div style="display:flex; justify-content:center; margin:8px 0;">
        ${renderPlantSVG(species.id, liveStage, 145)}
      </div>
      <div style="font-size:0.84rem; color:var(--text-secondary);">
        Cultivando: <strong>${escapeHtml(species.name)}</strong> · Etapa visual: ${STAGE_NAMES[liveStage]}
      </div>

      <div id="gh-live-clock" class="timer-clock">${formatSecondsClock(snap.remainingSeconds)}</div>
      <div id="gh-live-elapsed" class="timer-elapsed">
        Tiempo transcurrido real: <strong class="mono">${formatSecondsClock(snap.elapsedSeconds)}</strong> ·
        Programado: <strong class="mono">${formatSecondsClock(snap.plannedSeconds)}</strong>
      </div>

      <div class="progress-track" style="max-width:460px; margin:0 auto;">
        <div id="gh-live-progress" class="progress-fill" style="width:${snap.progressPct}%"></div>
      </div>

      <div class="timer-controls">
        ${
          snap.status === 'running'
            ? `<button type="button" class="btn btn-secondary btn-lg" id="btn-timer-pause">Pausar</button>`
            : `<button type="button" class="btn btn-primary btn-lg" id="btn-timer-resume">Reanudar</button>`
        }
        <button type="button" class="btn btn-dark btn-lg" id="btn-timer-finish">Finalizar sesión</button>
        <button type="button" class="btn btn-outline btn-lg" id="btn-timer-cancel">Cancelar</button>
      </div>
    </div>
  `;

  container.querySelector('#btn-timer-pause')?.addEventListener('click', () => {
    timerEngine.pause();
    renderRunningTimerStage(container, navigate, timerEngine.getSnapshot());
  });

  container.querySelector('#btn-timer-resume')?.addEventListener('click', () => {
    timerEngine.resume();
    renderRunningTimerStage(container, navigate, timerEngine.getSnapshot());
  });

  container.querySelector('#btn-timer-finish')?.addEventListener('click', () => {
    const res = timerEngine.finish('manual');
    ghState.lastReviewData = res;
    renderGreenhouseView(container, navigate);
  });

  container.querySelector('#btn-timer-cancel')?.addEventListener('click', () => {
    openModal(
      '¿Cancelar sesión de enfoque?',
      `
        <p>Las sesiones canceladas se registran como incompletas y <strong>no otorgan crecimiento</strong> al jardín ni desbloquean plantas.</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline" id="cancel-abort">Seguir enfocando</button>
          <button type="button" class="btn btn-danger" id="cancel-confirm">Sí, cancelar sesión</button>
        </div>
      `,
      (root, close) => {
        root.querySelector('#cancel-abort')?.addEventListener('click', close);
        root.querySelector('#cancel-confirm')?.addEventListener('click', () => {
          const cancelledRes = timerEngine.cancel();
          if (cancelledRes?.session?.id) {
            store.publishInvernaderoRun(cancelledRes.session.id, 'cancelled');
          }
          close();
          showToast('Sesión cancelada. No se agregó progreso al jardín.');
          renderGreenhouseView(container, navigate);
        });
      }
    );
  });
}

export function updateGreenhouseClockTick(container) {
  const snap = timerEngine.getSnapshot();
  if (snap.status === 'review') {
    // Auto transition if countdown finished while viewing greenhouse
    if (container.querySelector('#gh-live-clock')) {
      renderGreenhouseView(container, window.__mgNavigate);
    }
    return;
  }
  const clockEl = container.querySelector('#gh-live-clock');
  const elapsedEl = container.querySelector('#gh-live-elapsed');
  const progEl = container.querySelector('#gh-live-progress');
  if (clockEl) clockEl.textContent = formatSecondsClock(snap.remainingSeconds);
  if (elapsedEl) {
    elapsedEl.innerHTML = `Tiempo transcurrido real: <strong class="mono">${formatSecondsClock(
      snap.elapsedSeconds
    )}</strong> · Programado: <strong class="mono">${formatSecondsClock(snap.plannedSeconds)}</strong>`;
  }
  if (progEl) progEl.style.width = `${snap.progressPct}%`;
}

function renderReviewStage(container, navigate, snap) {
  const state = store.getState();
  const timer = snap.timer;
  const session = state.study_sessions.find((s) => s.id === timer.sessionId);
  const report = state.experiment_reports.find((r) => r.session_id === timer.sessionId);
  const task = state.tasks.find((t) => t.id === timer.taskId);

  const actualSeconds = session ? session.actual_seconds : snap.elapsedSeconds;
  const plannedSeconds = session ? session.planned_seconds : snap.plannedSeconds;
  const taskAlreadyAnswered = Boolean(session?.task_completed);
  const isIsolated = Boolean(document.body?.dataset?.onlySection);

  container.innerHTML = `
    <div class="section-header">
      <div>
        <span class="section-kicker">Cierre de sesión · ${SNIPPET_VERSION}</span>
        <h1 class="section-title">Sesión finalizada</h1>
      </div>
      <span class="badge badge-green">✓ Sesión válida registrada</span>
    </div>

    <div class="greenhouse-grid">
      <div class="card">
        <h2 style="font-size:1.35rem; margin-bottom:12px;">Resumen de actividad</h2>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:18px;">
          <div style="background:var(--bg-main); padding:12px; border-radius:var(--radius-md); border:1px solid var(--border);">
            <div style="font-size:0.78rem; color:var(--text-secondary);">Tiempo programado</div>
            <div class="mono" style="font-size:1.35rem; font-weight:700;">${formatSecondsClock(plannedSeconds)}</div>
          </div>
          <div style="background:var(--green-light); padding:12px; border-radius:var(--radius-md); border:1px solid rgba(85,122,70,0.25);">
            <div style="font-size:0.78rem; color:var(--green-dark);">Tiempo real registrado</div>
            <div class="mono" style="font-size:1.35rem; font-weight:700; color:var(--green-dark);">${formatSecondsClock(actualSeconds)}</div>
          </div>
        </div>

        <p style="margin-bottom:14px;">
          <strong>Tarea relacionada:</strong> ${escapeHtml(task ? task.title : 'Tarea no disponible')}
        </p>

        <div style="background:var(--yellow-pale); border:1px solid #DFC270; border-radius:var(--radius-md); padding:16px; margin-bottom:16px;">
          <h3 style="font-size:1.1rem; margin-bottom:8px;">¿Completaste la tarea?</h3>
          <p style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:12px;">
            Tu respuesta se registra como dato real del experimento y no se asume automáticamente.
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            <button type="button" class="btn btn-primary" id="btn-complete-task-yes" ${taskAlreadyAnswered ? 'disabled' : ''}>
              ${taskAlreadyAnswered ? '✓ Tarea completada' : 'Sí, completar tarea'}
            </button>
            <button type="button" class="btn btn-secondary" id="btn-work-later">Seguir trabajando después</button>
            ${isIsolated ? '' : '<button type="button" class="btn btn-outline" id="btn-back-garden">Volver al jardín</button>'}
          </div>
        </div>
      </div>

      <!-- Reporte automático individual (PRD 13.1) -->
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <h2 style="font-size:1.25rem;">Reporte individual</h2>
          <span class="badge badge-neutral">${escapeHtml(SNIPPET_VERSION)}</span>
        </div>
        <div style="font-size:0.88rem; display:flex; flex-direction:column; gap:8px; background:var(--bg-main); padding:14px; border-radius:var(--radius-md); border:1px solid var(--border);">
          <div><strong>Código de participante:</strong> <span class="mono">${escapeHtml(state.profile.participant_code)}</span></div>
          <div><strong>ID de sesión:</strong> <span class="mono">${escapeHtml(timer.sessionId)}</span></div>
          <div><strong>Fecha:</strong> ${formatDateTime(session?.ended_at)}</div>
          <div><strong>Tarea completada:</strong> ${session?.task_completed ? 'Sí' : 'No (pendiente)'}</div>
          <div><strong>Tiempo de configuración:</strong> ${report?.metrics?.config_seconds ?? 0} s</div>
          <div><strong>Tiempo programado:</strong> ${Math.round(plannedSeconds / 60)} min (${plannedSeconds} s)</div>
          <div><strong>Tiempo real:</strong> ${Math.round((actualSeconds / 60) * 10) / 10} min (${actualSeconds} s)</div>
          <div><strong>Errores registrados:</strong> ${report?.metrics?.error_count ?? 0}</div>
          <div><strong>Tasa de finalización:</strong> ${report?.metrics?.completion_rate ?? 100}%</div>
        </div>
        <div style="margin-top:14px; display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" id="btn-new-gh-session">Nueva sesión</button>
          ${isIsolated ? '' : '<button type="button" class="btn btn-ghost btn-sm" id="btn-view-evol">Ver comparativo en Mi evolución</button>'}
        </div>
      </div>
    </div>
  `;

  if (report && !loggedReportViews.has(timer.sessionId)) {
    loggedReportViews.add(timer.sessionId);
    store.logExperimentEvent({
      session_id: timer.sessionId,
      event_type: 'report_viewed',
      metadata: { reportId: report.id },
    });
  }

  container.querySelector('#btn-complete-task-yes')?.addEventListener('click', () => {
    const { unlockedPlants } = store.updateSessionTaskCompletion(timer.sessionId, true);
    store.publishInvernaderoRun(timer.sessionId, 'completed');
    store.logExperimentEvent({
      session_id: timer.sessionId,
      event_type: 'task_completion_recorded',
      metadata: { completed: true },
    });
    store.logExperimentEvent({
      session_id: timer.sessionId,
      event_type: 'experiment_finished',
      metadata: { taskCompleted: true },
    });
    if (unlockedPlants.length > 0) {
      showToast(`¡Tarea completada! Nueva planta desbloqueada: ${unlockedPlants.map((p) => p.name).join(', ')}`);
    } else {
      showToast('Tarea completada y registrada en el comparativo.');
    }
    renderGreenhouseView(container, navigate);
    const mount = container.querySelector('#gh-experiment-mount');
    if (mount) refreshRemoteRuns(mount, 'invernadero', false);
  });

  container.querySelector('#btn-work-later')?.addEventListener('click', () => {
    store.publishInvernaderoRun(timer.sessionId, 'completed');
    store.logExperimentEvent({
      session_id: timer.sessionId,
      event_type: 'task_completion_recorded',
      metadata: { completed: false },
    });
    store.logExperimentEvent({
      session_id: timer.sessionId,
      event_type: 'experiment_finished',
      metadata: { taskCompleted: false },
    });
    timerEngine.clearReview();
    if (isIsolated) {
      renderGreenhouseView(container, navigate);
      const mount = container.querySelector('#gh-experiment-mount');
      if (mount) refreshRemoteRuns(mount, 'invernadero', false);
    } else {
      navigate('semillas');
    }
  });

  container.querySelector('#btn-back-garden')?.addEventListener('click', () => {
    store.publishInvernaderoRun(timer.sessionId, 'completed');
    store.logExperimentEvent({
      session_id: timer.sessionId,
      event_type: 'experiment_finished',
      metadata: { navigatedTo: 'jardin' },
    });
    timerEngine.clearReview();
    navigate('jardin');
  });

  container.querySelector('#btn-new-gh-session')?.addEventListener('click', () => {
    store.publishInvernaderoRun(timer.sessionId, 'completed');
    timerEngine.clearReview();
    renderGreenhouseView(container, navigate);
  });

  container.querySelector('#btn-view-evol')?.addEventListener('click', () => {
    timerEngine.clearReview();
    navigate('evolucion');
  });
}

function pickTargetSpecies(state) {
  const unlockedIds = new Set(state.plants.map((p) => p.species_id));
  const nextLocked = state.plant_species.find((s) => !unlockedIds.has(s.id));
  return nextLocked || state.plant_species[0];
}
