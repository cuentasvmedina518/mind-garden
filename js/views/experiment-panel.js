/**
 * Panel Experimental Inferior para páginas individuales (semillas.html e invernadero.html)
 * Incluye:
 * 1. (En Semillas) Control de sesión de prueba experimental (Snippet A)
 * 2. Reporte individual de la sesión del participante (PRD 13.1)
 * 3. Reporte comparativo automático incorporando nuevos participantes vía Supabase (PRD 13.2 - 13.3)
 * 4. Contraste de evidencia observada vs. Diseño Experimental entregado (PRD 11.2 - 11.5)
 */

import { store, SNIPPET_VERSION } from '../store.js';
import { supabaseSync } from '../supabase-sync.js';
import { formatSecondsClock } from '../timer.js';
import { escapeHtml, formatDateTime, openModal, showToast } from '../ui.js';

const panelCache = {
  semillas: { remoteRuns: [], loaded: false, lastFetchedAt: null, selectedSessionId: null, unsub: null },
  invernadero: { remoteRuns: [], loaded: false, lastFetchedAt: null, selectedSessionId: null, unsub: null },
};

const EXPERIMENTAL_DESIGNS = {
  semillas: {
    code: 'Snippet A: Semillas de objetivos',
    question:
      '¿Puede un participante crear un objetivo, dividirlo en tareas y localizar o completar una tarea prioritaria de manera autónoma y con pocos errores usando Semillas de objetivos?',
    hypothesis:
      'Los participantes completarán la creación y organización de objetivos y tareas con alta proporción de pasos correctos y bajos errores de captura. (La hipótesis se evalúa únicamente con resultados reales observados).',
    independentVar: 'Uso del snippet independiente Semillas de objetivos (MIND GARDEN).',
    dependentVars: [
      'Tiempo para crear y organizar tareas (s)',
      'Errores de captura / validación',
      'Porcentaje de tareas registradas correctamente',
      'Cumplimiento de pasos requeridos (%)',
    ],
    controlVars: [
      `Misma versión del snippet (${SNIPPET_VERSION})`,
      'Mismas instrucciones experimentales',
      'Mismo flujo de captura sin asistencia del desarrollador',
    ],
    instructionsHtml: `
      <ol style="padding-left:18px; display:flex; flex-direction:column; gap:8px; font-size:0.92rem;">
        <li>Verifica o ingresa tu <strong>código de participante</strong> (ej. P-001) y marca el aviso de privacidad.</li>
        <li>Pulsa <strong>Iniciar sesión de prueba</strong>.</li>
        <li>Crea al menos <strong>1 semilla de objetivo</strong> (+ Nueva semilla) y agrega al menos <strong>1 tarea</strong> con prioridad y tiempo estimado.</li>
        <li>Usa el buscador/filtros o marca una tarea como completada.</li>
        <li>Pulsa <strong>Finalizar sesión de prueba</strong> para generar tu reporte individual y actualizar el comparativo.</li>
      </ol>
    `,
  },
  invernadero: {
    code: 'Snippet B: Invernadero',
    question:
      '¿Puede un usuario configurar y ejecutar una sesión de enfoque correctamente, de manera autónoma y con pocos errores utilizando el Invernadero de MIND GARDEN?',
    hypothesis:
      'Los usuarios podrán completar el flujo de configuración, ejecución y finalización de una sesión de enfoque con una alta proporción de tareas completadas correctamente y pocos errores operativos. (No se considera validada antes de ejecutar el experimento).',
    independentVar: 'Uso del snippet independiente Invernadero de MIND GARDEN.',
    dependentVars: [
      'Tiempo de configuración (s)',
      'Número de errores operativos',
      'Porcentaje de tareas completadas (%)',
      'Tasa de finalización de sesión (%)',
      'Desviación temporal (Tiempo real - programado)',
    ],
    controlVars: [
      `Misma versión del snippet (${SNIPPET_VERSION})`,
      'Mismas instrucciones y aviso de privacidad',
      'Mismo procedimiento autónomo sin ayuda del desarrollador',
    ],
    instructionsHtml: `
      <ol style="padding-left:18px; display:flex; flex-direction:column; gap:8px; font-size:0.92rem;">
        <li>Acepta el aviso de privacidad, selecciona una tarea pendiente y configura la duración.</li>
        <li>Inicia el temporizador, prueba pausar/reanudar cuando corresponda y finaliza la sesión.</li>
        <li>Responde explícitamente <strong>¿Completaste la tarea?</strong> para registrar tu resultado real en el comparativo.</li>
      </ol>
    `,
  },
};

function mergeRuns(localRuns, remoteRuns, snippetType) {
  const map = new Map();
  for (const r of remoteRuns || []) {
    if (r && r.snippet_type === snippetType && r.session_id) {
      map.set(r.session_id, { ...r, source: 'supabase' });
    }
  }
  for (const l of localRuns || []) {
    if (l && l.snippet_type === snippetType && l.session_id) {
      const existing = map.get(l.session_id);
      map.set(l.session_id, { ...(existing || {}), ...l, isLocalOwn: true });
    }
  }
  return Array.from(map.values()).sort(
    (a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()
  );
}

function avg(nums) {
  if (!nums.length) return null;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

function formatNum(val, suffix = '') {
  if (val === null || val === undefined || Number.isNaN(val)) return '—';
  const rounded = Math.round(val * 10) / 10;
  return `${rounded}${suffix}`;
}

export function mountExperimentPanel(mountEl, snippetType) {
  if (!mountEl) return;
  const cache = panelCache[snippetType];
  if (!cache) return;

  // Ensure Realtime subscription once per snippetType
  if (!cache.unsub && supabaseSync.client) {
    cache.unsub = supabaseSync.subscribeSnippetRuns(snippetType, (newRun) => {
      if (!cache.remoteRuns.some((r) => r.session_id === newRun.session_id)) {
        cache.remoteRuns.unshift(newRun);
        cache.lastFetchedAt = new Date().toISOString();
        renderPanelContent(mountEl, snippetType);
      }
    });
  }

  renderPanelContent(mountEl, snippetType);

  if (!cache.loaded) {
    refreshRemoteRuns(mountEl, snippetType, false);
  }
}

export async function refreshRemoteRuns(mountEl, snippetType, notifyToast = true) {
  const cache = panelCache[snippetType];
  if (!cache) return;
  const res = await supabaseSync.fetchSnippetRuns(snippetType);
  cache.loaded = true;
  if (res.ok) {
    cache.remoteRuns = res.data;
    cache.lastFetchedAt = new Date().toISOString();
    if (notifyToast) showToast('Comparativo actualizado con datos reales de Supabase.');
  }
  if (mountEl && document.body.contains(mountEl)) {
    renderPanelContent(mountEl, snippetType);
  }
}

function renderPanelContent(mountEl, snippetType) {
  const state = store.getState();
  const cache = panelCache[snippetType];
  const design = EXPERIMENTAL_DESIGNS[snippetType];
  const myCode = state.profile.participant_code || 'P-001';

  const localRuns = (state.snippet_runs || []).filter((r) => r.snippet_type === snippetType);
  const allRuns = mergeRuns(localRuns, cache.remoteRuns, snippetType);

  // Own runs = created locally OR matching current participant code
  const ownSessionIds = new Set(localRuns.map((r) => r.session_id));
  const ownRuns = allRuns.filter((r) => ownSessionIds.has(r.session_id) || r.participant_code === myCode);

  if (!cache.selectedSessionId || !ownRuns.some((r) => r.session_id === cache.selectedSessionId)) {
    cache.selectedSessionId = ownRuns[0]?.session_id || null;
  }
  const selectedOwnRun = ownRuns.find((r) => r.session_id === cache.selectedSessionId) || ownRuns[0] || null;

  // Comparative split: valid vs excluded (cancelled / incomplete)
  const validRuns = allRuns.filter((r) => r.status === 'completed');
  const excludedRuns = allRuns.filter((r) => r.status !== 'completed');

  const otherValidRuns = validRuns.filter((r) => !ownSessionIds.has(r.session_id) && r.participant_code !== myCode);
  const myLatestValid = validRuns.find((r) => ownSessionIds.has(r.session_id) || r.participant_code === myCode) || null;

  // Group stats (only valid sessions, never fake averages)
  const groupAvgActualSec = avg(validRuns.map((r) => Number(r.actual_seconds || 0)));
  const groupAvgConfigSec = avg(validRuns.map((r) => Number(r.config_seconds || 0)));
  const groupAvgErrors = avg(validRuns.map((r) => Number(r.error_count || 0)));
  const groupAvgStepsPct = avg(validRuns.map((r) => Number(r.steps_correct_pct || 0)));
  const groupTaskCompletionPct =
    validRuns.length > 0
      ? (validRuns.filter((r) => r.task_completed).length / validRuns.length) * 100
      : null;
  const sessionFinishRate = allRuns.length > 0 ? (validRuns.length / allRuns.length) * 100 : null;
  const groupAvgDeviationSec = avg(
    validRuns.map((r) => Number(r.actual_seconds || 0) - Number(r.planned_seconds || 0))
  );

  // Other participants stats (for direct "Tu resultado vs Otros participantes")
  const othersAvgActualSec = avg(otherValidRuns.map((r) => Number(r.actual_seconds || 0)));
  const othersAvgErrors = avg(otherValidRuns.map((r) => Number(r.error_count || 0)));
  const othersAvgStepsPct = avg(otherValidRuns.map((r) => Number(r.steps_correct_pct || 0)));

  const activeSeedsExp = state.active_seeds_experiment;

  mountEl.innerHTML = `
    <section class="experiment-panel" aria-label="Evaluación experimental y reportes">
      <div class="section-header" style="margin-top:36px; padding-top:28px; border-top:2px solid var(--border);">
        <div>
          <span class="section-kicker">Evaluación experimental · ${escapeHtml(design.code)}</span>
          <h2 class="section-title" style="font-size:1.65rem;">Reportes y evidencia experimental</h2>
          <p class="section-subtitle">
            Consulta tu resultado individual, compáralo automáticamente con nuevos participantes y contrasta los datos reales con el diseño experimental del PRD.
          </p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <button type="button" class="btn btn-outline btn-sm" id="exp-btn-instructions">Diseño e instrucciones</button>
          <button type="button" class="btn btn-secondary btn-sm" id="exp-btn-refresh">Actualizar comparativo</button>
        </div>
      </div>

      ${
        snippetType === 'semillas'
          ? renderSeedsRunnerBox(activeSeedsExp, myCode)
          : ''
      }

      <!-- 1. REPORTE INDIVIDUAL -->
      <div class="card" style="margin-bottom:22px;">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px; margin-bottom:14px;">
          <div>
            <span class="section-kicker">1. Resultado del participante</span>
            <h3 style="font-size:1.3rem;">Reporte individual de sesión</h3>
          </div>
          ${
            ownRuns.length > 1
              ? `
                <div style="min-width:240px;">
                  <label class="field-label" for="exp-own-selector" style="margin-bottom:4px;">Consultar sesión registrada</label>
                  <select id="exp-own-selector" class="select">
                    ${ownRuns
                      .map(
                        (r, idx) => `
                          <option value="${escapeHtml(r.session_id)}" ${
                            r.session_id === selectedOwnRun?.session_id ? 'selected' : ''
                          }>
                            #${ownRuns.length - idx} · ${formatDateTime(r.created_at)} (${r.status === 'completed' ? 'Válida' : r.status})
                          </option>
                        `
                      )
                      .join('')}
                  </select>
                </div>
              `
              : ''
          }
        </div>

        ${
          !selectedOwnRun
            ? `
              <div class="empty-state" style="padding:22px 16px;">
                <p>
                  Aún no tienes una sesión finalizada registrada en este snippet.
                  ${
                    snippetType === 'semillas'
                      ? 'Pulsa <strong>Iniciar sesión de prueba</strong> arriba, realiza las acciones en Semillas y luego finaliza la prueba para generar tu reporte individual.'
                      : 'Completa y finaliza una sesión en el Invernadero (respondiendo si completaste la tarea) para ver tu reporte individual aquí.'
                  }
                </p>
              </div>
            `
            : renderIndividualReportBody(selectedOwnRun, snippetType)
        }
      </div>

      <!-- 2. REPORTE COMPARATIVO AUTOMÁTICO -->
      <div class="card" style="margin-bottom:22px;">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px; margin-bottom:16px;">
          <div>
            <span class="section-kicker">2. Evidencia multiparámetro en tiempo real</span>
            <h3 style="font-size:1.3rem;">Reporte comparativo de participantes</h3>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <span class="badge badge-green">Muestra válida: n = ${validRuns.length}</span>
            <span class="badge ${excludedRuns.length > 0 ? 'badge-terracotta' : 'badge-neutral'}">
              Excluidas / incompletas: ${excludedRuns.length}
            </span>
          </div>
        </div>

        <!-- Tu resultado vs otros participantes -->
        <div class="exp-compare-grid">
          <div class="exp-compare-box own">
            <div class="exp-compare-title">Tu última sesión válida (${escapeHtml(myCode)})</div>
            ${
              myLatestValid
                ? `
                  <div class="exp-compare-metrics">
                    <div><span>Tiempo total</span><strong class="mono">${formatSecondsClock(myLatestValid.actual_seconds)}</strong></div>
                    <div><span>Pasos correctos</span><strong class="mono">${formatNum(myLatestValid.steps_correct_pct, '%')}</strong></div>
                    <div><span>Errores</span><strong class="mono">${myLatestValid.error_count}</strong></div>
                    <div><span>${snippetType === 'invernadero' ? 'Desviación' : 'Tareas reg.'}</span><strong class="mono">${
                      snippetType === 'invernadero'
                        ? `${(myLatestValid.actual_seconds - myLatestValid.planned_seconds) >= 0 ? '+' : ''}${myLatestValid.actual_seconds - myLatestValid.planned_seconds}s`
                        : `${myLatestValid.metrics?.tasks_created ?? myLatestValid.tasks_assigned}`
                    }</strong></div>
                  </div>
                `
                : '<p style="font-size:0.86rem; color:var(--text-secondary);">Sin sesión válida propia todavía.</p>'
            }
          </div>

          <div class="exp-compare-box others">
            <div class="exp-compare-title">Otros participantes (${otherValidRuns.length} sesiones válidas)</div>
            ${
              otherValidRuns.length > 0
                ? `
                  <div class="exp-compare-metrics">
                    <div><span>Tiempo promedio</span><strong class="mono">${formatSecondsClock(Math.round(othersAvgActualSec || 0))}</strong></div>
                    <div><span>Pasos promedio</span><strong class="mono">${formatNum(othersAvgStepsPct, '%')}</strong></div>
                    <div><span>Errores promedio</span><strong class="mono">${formatNum(othersAvgErrors)}</strong></div>
                    <div><span>Muestra externa</span><strong class="mono">n = ${otherValidRuns.length}</strong></div>
                  </div>
                `
                : '<p style="font-size:0.86rem; color:var(--text-secondary);">Aún no hay sesiones válidas de otros códigos de participante. Cuando alguien más complete la prueba en Supabase aparecerá aquí automáticamente (sin promedios inventados).</p>'
            }
          </div>
        </div>

        ${
          allRuns.length === 0
            ? '<p style="color:var(--text-secondary); margin-top:14px;">No hay sesiones registradas todavía en Supabase ni localmente.</p>'
            : `
              <div class="data-table-wrap" style="margin-top:16px;">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Participante</th>
                      <th>Versión</th>
                      <th>Fecha</th>
                      <th>Estado</th>
                      ${snippetType === 'invernadero' ? '<th>Config</th><th>Prog. / Real</th>' : '<th>Tiempo</th><th>Obj. / Tareas</th>'}
                      <th>Errores</th>
                      <th>Pasos</th>
                      <th>Incidencias / Motivo</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${allRuns
                      .map((r) => {
                        const isMine = ownSessionIds.has(r.session_id) || r.participant_code === myCode;
                        const isValid = r.status === 'completed';
                        return `
                          <tr class="${isMine ? 'exp-own-row' : ''}">
                            <td class="mono">
                              ${escapeHtml(r.participant_code)}
                              ${isMine ? '<span class="badge badge-green" style="margin-left:4px;">Tú</span>' : ''}
                            </td>
                            <td class="mono">${escapeHtml(r.snippet_version || SNIPPET_VERSION)}</td>
                            <td>${formatDateTime(r.created_at)}</td>
                            <td>
                              <span class="badge ${isValid ? 'badge-green' : 'badge-error'}">
                                ${isValid ? 'Válida' : r.status === 'cancelled' ? 'Cancelada (excluida)' : 'Incompleta (excluida)'}
                              </span>
                            </td>
                            ${
                              snippetType === 'invernadero'
                                ? `<td class="mono">${r.config_seconds}s</td>
                                   <td class="mono">${formatSecondsClock(r.planned_seconds)} / ${formatSecondsClock(r.actual_seconds)}</td>`
                                : `<td class="mono">${formatSecondsClock(r.actual_seconds)}</td>
                                   <td class="mono">${r.metrics?.goals_created ?? '—'} / ${r.metrics?.tasks_created ?? r.tasks_assigned}</td>`
                            }
                            <td class="mono">${r.error_count}</td>
                            <td class="mono">${formatNum(r.steps_correct_pct, '%')}</td>
                            <td style="font-size:0.8rem; color:var(--text-secondary);">${escapeHtml(r.incident_note || 'Sin incidencias')}</td>
                          </tr>
                        `;
                      })
                      .join('')}
                  </tbody>
                </table>
              </div>
            `
        }
      </div>

      <!-- 3. CONTRASTE CON EL DISEÑO EXPERIMENTAL -->
      <div class="card">
        <span class="section-kicker">3. Validación empírica (PRD Sección 11)</span>
        <h3 style="font-size:1.3rem; margin-bottom:14px;">Contraste entre Diseño Experimental y Evidencia Observada</h3>

        <div class="exp-design-grid">
          <div class="exp-design-block">
            <div class="field-label">Pregunta de investigación</div>
            <p>${escapeHtml(design.question)}</p>
            <div class="field-label" style="margin-top:12px;">Hipótesis</div>
            <p>${escapeHtml(design.hypothesis)}</p>
          </div>
          <div class="exp-design-block">
            <div class="field-label">Variable independiente</div>
            <p>${escapeHtml(design.independentVar)}</p>
            <div class="field-label" style="margin-top:10px;">Variables dependientes</div>
            <ul class="exp-list">${design.dependentVars.map((v) => `<li>${escapeHtml(v)}</li>`).join('')}</ul>
            <div class="field-label" style="margin-top:10px;">Variables de control</div>
            <ul class="exp-list">${design.controlVars.map((v) => `<li>${escapeHtml(v)}</li>`).join('')}</ul>
          </div>
        </div>

        <div class="data-table-wrap" style="margin-top:16px;">
          <table class="data-table">
            <thead>
              <tr>
                <th>Métrica del diseño experimental</th>
                <th>Tu resultado</th>
                <th>Evidencia grupal real (n = ${validRuns.length})</th>
                <th>Lectura objetiva</th>
              </tr>
            </thead>
            <tbody>
              ${renderDesignContrastRows({
                snippetType,
                myRun: selectedOwnRun,
                validCount: validRuns.length,
                totalCount: allRuns.length,
                groupAvgActualSec,
                groupAvgConfigSec,
                groupAvgErrors,
                groupAvgStepsPct,
                groupTaskCompletionPct,
                sessionFinishRate,
                groupAvgDeviationSec,
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;

  // Bindings
  mountEl.querySelector('#exp-btn-refresh')?.addEventListener('click', () => {
    refreshRemoteRuns(mountEl, snippetType, true);
  });

  mountEl.querySelector('#exp-btn-instructions')?.addEventListener('click', () => {
    if (activeSeedsExp) store.trackSeedsAction('instructions_viewed');
    openModal(
      `Instrucciones · ${design.code}`,
      `
        <p style="color:var(--text-secondary); margin-bottom:12px;">${escapeHtml(design.question)}</p>
        ${design.instructionsHtml}
        <div class="modal-actions">
          <button type="button" class="btn btn-primary" id="close-exp-inst">Cerrar</button>
        </div>
      `,
      (root, close) => {
        root.querySelector('#close-exp-inst')?.addEventListener('click', close);
      }
    );
  });

  mountEl.querySelector('#exp-own-selector')?.addEventListener('change', (e) => {
    cache.selectedSessionId = e.target.value;
    renderPanelContent(mountEl, snippetType);
  });

  // Semillas test runner controls
  if (snippetType === 'semillas') {
    mountEl.querySelector('#seeds-exp-code')?.addEventListener('change', (e) => {
      store.setParticipantCode(e.target.value);
    });

    mountEl.querySelector('#btn-start-seeds-exp')?.addEventListener('click', () => {
      const codeInput = mountEl.querySelector('#seeds-exp-code')?.value || myCode;
      const chk = mountEl.querySelector('#chk-seeds-privacy');
      if (!chk?.checked) {
        showToast('Confirma primero el aviso de privacidad para iniciar la prueba.', 'error');
        return;
      }
      store.startSeedsExperiment(codeInput);
      showToast('Sesión experimental de Semillas iniciada. Realiza los pasos en la parte superior.');
    });

    mountEl.querySelector('#btn-finish-seeds-exp')?.addEventListener('click', () => {
      const run = store.finishSeedsExperiment('completed');
      if (run) {
        cache.selectedSessionId = run.session_id;
        showToast('Sesión de Semillas finalizada y publicada al comparativo.');
        refreshRemoteRuns(mountEl, 'semillas', false);
      }
    });

    mountEl.querySelector('#btn-cancel-seeds-exp')?.addEventListener('click', () => {
      const run = store.finishSeedsExperiment('cancelled');
      if (run) {
        cache.selectedSessionId = run.session_id;
        showToast('Prueba cancelada y registrada como excluida del promedio válido.');
        refreshRemoteRuns(mountEl, 'semillas', false);
      }
    });
  }
}

function renderSeedsRunnerBox(activeExp, myCode) {
  const isRunning = Boolean(activeExp);
  const elapsedSec = isRunning ? Math.max(0, Math.floor((Date.now() - activeExp.started_at_ms) / 1000)) : 0;

  return `
    <div class="card" style="margin-bottom:22px; border-color:${isRunning ? 'var(--green-primary)' : 'var(--border)'}; background:${isRunning ? '#F4F8EF' : 'var(--surface)'};">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:14px;">
        <div style="flex:1; min-width:260px;">
          <span class="section-kicker">Captura automática — Snippet A</span>
          <h3 style="font-size:1.2rem; margin-bottom:6px;">
            ${isRunning ? 'Sesión de prueba en curso' : 'Ejecutar sesión de prueba en Semillas'}
          </h3>
          <p style="font-size:0.86rem; color:var(--text-secondary);">
            “Esta aplicación registrará acciones relacionadas con la prueba, como tiempos, errores de captura y tareas completadas. Se utilizará un código de participante y no se solicitarán datos personales innecesarios.”
          </p>
        </div>

        <div style="display:flex; flex-direction:column; gap:8px; min-width:220px;">
          <label class="field-label" for="seeds-exp-code" style="margin-bottom:0;">Tu código de participante</label>
          <input id="seeds-exp-code" class="input mono" type="text" maxlength="24"
            value="${escapeHtml(isRunning ? activeExp.participant_code : myCode)}" ${isRunning ? 'disabled' : ''} />
        </div>
      </div>

      ${
        isRunning
          ? `
            <div style="display:flex; flex-wrap:wrap; gap:10px; margin:14px 0; font-size:0.84rem;">
              <span class="badge badge-green">✓ Sesión abierta (${formatSecondsClock(elapsedSec)})</span>
              <span class="badge ${activeExp.goals_created > 0 ? 'badge-green' : 'badge-neutral'}">
                ${activeExp.goals_created > 0 ? '✓' : '○'} Objetivos creados: ${activeExp.goals_created}
              </span>
              <span class="badge ${activeExp.tasks_created > 0 ? 'badge-green' : 'badge-neutral'}">
                ${activeExp.tasks_created > 0 ? '✓' : '○'} Tareas creadas: ${activeExp.tasks_created}
              </span>
              <span class="badge ${activeExp.tasks_completed > 0 || activeExp.filters_used > 0 ? 'badge-green' : 'badge-neutral'}">
                ${activeExp.tasks_completed > 0 || activeExp.filters_used > 0 ? '✓' : '○'} Filtro/Completar: ${activeExp.tasks_completed + activeExp.filters_used}
              </span>
              <span class="badge ${activeExp.error_count > 0 ? 'badge-terracotta' : 'badge-neutral'}">
                Errores captura: ${activeExp.error_count}
              </span>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:10px;">
              <button type="button" class="btn btn-primary" id="btn-finish-seeds-exp">Finalizar sesión de prueba</button>
              <button type="button" class="btn btn-outline" id="btn-cancel-seeds-exp">Cancelar prueba</button>
            </div>
          `
          : `
            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; margin-top:14px;">
              <label style="display:inline-flex; align-items:center; gap:8px; font-size:0.88rem; font-weight:600; cursor:pointer;">
                <input type="checkbox" id="chk-seeds-privacy" />
                He leído el aviso de privacidad y autorizo el registro seudónimo
              </label>
              <button type="button" class="btn btn-primary" id="btn-start-seeds-exp">Iniciar sesión de prueba</button>
            </div>
          `
      }
    </div>
  `;
}

function renderIndividualReportBody(run, snippetType) {
  const isValid = run.status === 'completed';
  return `
    <div class="exp-report-grid">
      <div class="exp-kv"><span>Código de participante</span><strong class="mono">${escapeHtml(run.participant_code)}</strong></div>
      <div class="exp-kv"><span>ID de sesión</span><strong class="mono" style="font-size:0.82rem;">${escapeHtml(run.session_id)}</strong></div>
      <div class="exp-kv"><span>Fecha</span><strong>${formatDateTime(run.created_at)}</strong></div>
      <div class="exp-kv"><span>Versión evaluada</span><strong class="mono">${escapeHtml(run.snippet_version || SNIPPET_VERSION)}</strong></div>
      <div class="exp-kv"><span>Estado de sesión</span><strong class="${isValid ? 'text-green' : 'text-error'}">${isValid ? 'Válida' : run.status === 'cancelled' ? 'Cancelada' : 'Incompleta'}</strong></div>
      <div class="exp-kv"><span>${snippetType === 'invernadero' ? 'Tiempo de configuración' : 'Objetivos / Tareas creadas'}</span><strong class="mono">${
        snippetType === 'invernadero'
          ? `${run.config_seconds} s`
          : `${run.metrics?.goals_created ?? 0} obj · ${run.metrics?.tasks_created ?? 0} tareas`
      }</strong></div>
      <div class="exp-kv"><span>${snippetType === 'invernadero' ? 'Programado vs. Real' : 'Tiempo real de captura'}</span><strong class="mono">${
        snippetType === 'invernadero'
          ? `${formatSecondsClock(run.planned_seconds)} / ${formatSecondsClock(run.actual_seconds)}`
          : formatSecondsClock(run.actual_seconds)
      }</strong></div>
      <div class="exp-kv"><span>Errores registrados</span><strong class="mono">${run.error_count}</strong></div>
      <div class="exp-kv"><span>Tareas completadas</span><strong class="mono">${run.tasks_completed} / ${run.tasks_assigned}</strong></div>
      <div class="exp-kv"><span>Pasos correctos</span><strong class="mono">${formatNum(run.steps_correct_pct, '%')}</strong></div>
    </div>
    <div style="margin-top:12px; padding:10px 12px; border-radius:8px; background:var(--bg-main); border:1px solid var(--border); font-size:0.85rem;">
      <strong>Incidencias o datos incompletos:</strong> ${escapeHtml(run.incident_note || 'Sin incidencias')}
    </div>
  `;
}

function renderDesignContrastRows({
  snippetType,
  myRun,
  validCount,
  totalCount,
  groupAvgActualSec,
  groupAvgConfigSec,
  groupAvgErrors,
  groupAvgStepsPct,
  groupTaskCompletionPct,
  sessionFinishRate,
  groupAvgDeviationSec,
}) {
  const sampleNote =
    validCount === 0
      ? 'Sin muestra válida todavía'
      : validCount === 1
        ? 'Muestra inicial (n = 1; faltan más participantes para contrastar)'
        : `Evaluado con n = ${validCount} sesiones válidas`;

  if (snippetType === 'invernadero') {
    return `
      <tr>
        <td><strong>Tiempo de configuración</strong><br><small>Segundos entre inicio y arranque del temporizador</small></td>
        <td class="mono">${myRun ? `${myRun.config_seconds} s` : '—'}</td>
        <td class="mono">${formatNum(groupAvgConfigSec, ' s')}</td>
        <td>${validCount > 0 ? sampleNote : 'Pendiente de datos'}</td>
      </tr>
      <tr>
        <td><strong>Errores operativos</strong><br><small>Acciones incorrectas durante el flujo</small></td>
        <td class="mono">${myRun ? myRun.error_count : '—'}</td>
        <td class="mono">${formatNum(groupAvgErrors)}</td>
        <td>${groupAvgErrors !== null ? (groupAvgErrors <= 1 ? 'Baja fricción operativa observada' : 'Fricción detectada en flujo') : 'Pendiente de datos'}</td>
      </tr>
      <tr>
        <td><strong>Cumplimiento de tareas</strong><br><small>Tareas completadas / asignadas × 100</small></td>
        <td class="mono">${myRun ? (myRun.task_completed ? '100%' : '0%') : '—'}</td>
        <td class="mono">${formatNum(groupTaskCompletionPct, '%')}</td>
        <td>${sampleNote}</td>
      </tr>
      <tr>
        <td><strong>Tasa de finalización de sesiones</strong><br><small>Sesiones finalizadas / iniciadas × 100</small></td>
        <td class="mono">${myRun ? (myRun.status === 'completed' ? '100%' : '0%') : '—'}</td>
        <td class="mono">${formatNum(sessionFinishRate, '%')} <small>(${validCount}/${totalCount})</small></td>
        <td>${totalCount > 0 ? `${totalCount - validCount} cancelada(s)/excluida(s)` : 'Pendiente de datos'}</td>
      </tr>
      <tr>
        <td><strong>Desviación temporal promedio</strong><br><small>Tiempo real - Tiempo programado</small></td>
        <td class="mono">${myRun ? `${(myRun.actual_seconds - myRun.planned_seconds) >= 0 ? '+' : ''}${myRun.actual_seconds - myRun.planned_seconds} s` : '—'}</td>
        <td class="mono">${groupAvgDeviationSec !== null ? `${groupAvgDeviationSec >= 0 ? '+' : ''}${Math.round(groupAvgDeviationSec)} s` : '—'}</td>
        <td>${validCount > 0 ? 'Basado únicamente en sesiones válidas' : 'Pendiente de datos'}</td>
      </tr>
    `;
  }

  return `
    <tr>
      <td><strong>Tiempo de captura y organización</strong><br><small>Segundos desde inicio hasta cierre de prueba</small></td>
      <td class="mono">${myRun ? formatSecondsClock(myRun.actual_seconds) : '—'}</td>
      <td class="mono">${groupAvgActualSec !== null ? formatSecondsClock(Math.round(groupAvgActualSec)) : '—'}</td>
      <td>${sampleNote}</td>
    </tr>
    <tr>
      <td><strong>Errores de captura</strong><br><small>Intentos inválidos en formularios</small></td>
      <td class="mono">${myRun ? myRun.error_count : '—'}</td>
      <td class="mono">${formatNum(groupAvgErrors)}</td>
      <td>${groupAvgErrors !== null ? (groupAvgErrors <= 1 ? 'Validación clara para el usuario' : 'Revisar etiquetas o campos obligatorios') : 'Pendiente de datos'}</td>
    </tr>
    <tr>
      <td><strong>Cumplimiento de pasos requeridos</strong><br><small>Objetivo + tarea + filtro/completar + cierre</small></td>
      <td class="mono">${myRun ? formatNum(myRun.steps_correct_pct, '%') : '—'}</td>
      <td class="mono">${formatNum(groupAvgStepsPct, '%')}</td>
      <td>${sampleNote}</td>
    </tr>
    <tr>
      <td><strong>Tasa de finalización de prueba</strong><br><small>Pruebas válidas / iniciadas × 100</small></td>
      <td class="mono">${myRun ? (myRun.status === 'completed' ? '100%' : '0%') : '—'}</td>
      <td class="mono">${formatNum(sessionFinishRate, '%')} <small>(${validCount}/${totalCount})</small></td>
      <td>${totalCount > 0 ? `${totalCount - validCount} prueba(s) incompleta(s)/cancelada(s)` : 'Pendiente de datos'}</td>
    </tr>
  `;
}
