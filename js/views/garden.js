/**
 * Sección 1: MI JARDÍN (Dashboard principal + Hero estilo GBIF + Jardín ilustrado interactivo)
 */

import { store } from '../store.js';
import { renderPlantSVG, renderEmptyGardenSVG, STAGE_NAMES } from '../svg-plants.js';
import {
  escapeHtml,
  formatShortDate,
  openModal,
  openGoalFormModal,
  openTaskFormModal,
  renderPriorityBadge,
} from '../ui.js';

export function renderGardenView(container, navigate) {
  const state = store.getState();
  const metrics = store.getRealMetrics();
  const pendingTasks = state.tasks.filter((t) => t.status !== 'completada');
  const sortedPending = [...pendingTasks].sort((a, b) => {
    const rank = { alta: 0, media: 1, baja: 2 };
    return (rank[a.priority] ?? 1) - (rank[b.priority] ?? 1);
  });
  const suggestedTask = sortedPending[0] || null;
  const animationsOn = state.settings.animations_enabled;

  container.innerHTML = `
    <!-- Hero inspirado en GBIF con 4 KPIs reales -->
    <section class="gbif-hero" aria-label="Resumen de MIND GARDEN">
      <svg class="gbif-hero-pattern" viewBox="0 0 900 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="760" cy="70" r="140" fill="#DCE8D2" />
        <circle cx="840" cy="210" r="110" fill="#E8C979" />
        <path d="M580 320 C620 200 720 140 900 160 L900 320 Z" fill="#1D3220" />
      </svg>

      <div class="gbif-hero-content">
        <div class="gbif-hero-top">
          <div>
            <span class="gbif-hero-eyebrow">Refugio de productividad · ${escapeHtml(state.profile.display_name)}</span>
            <h1>Cultiva tus objetivos, una acción a la vez</h1>
            <p class="gbif-hero-desc">
              Cada tarea completada y cada sesión real en el Invernadero nutre tu jardín virtual.
              El crecimiento refleja exclusivamente tu progreso registrado.
            </p>
            <div class="gbif-hero-pills">
              <button type="button" class="hero-pill-btn highlight" id="hero-start-focus">Iniciar sesión de enfoque</button>
              <button type="button" class="hero-pill-btn" data-go="semillas">Semillas de objetivos</button>
              <button type="button" class="hero-pill-btn" data-go="herbario">Explorar Herbario</button>
              <button type="button" class="hero-pill-btn" data-go="evolucion">Ver Mi evolución</button>
            </div>
          </div>
        </div>

        <!-- 4 tarjetas KPI con íconos (patrón GBIF) -->
        <div class="gbif-kpi-strip">
          <button type="button" class="gbif-kpi-card" data-go="semillas">
            <div class="gbif-kpi-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </div>
            <div>
              <div class="gbif-kpi-value">${metrics.tasksPending}</div>
              <div class="gbif-kpi-label">Tareas pendientes</div>
            </div>
          </button>

          <button type="button" class="gbif-kpi-card" data-go="semillas">
            <div class="gbif-kpi-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <div>
              <div class="gbif-kpi-value">${metrics.tasksCompleted}</div>
              <div class="gbif-kpi-label">Tareas completadas</div>
            </div>
          </button>

          <button type="button" class="gbif-kpi-card" data-go="evolucion">
            <div class="gbif-kpi-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" />
              </svg>
            </div>
            <div>
              <div class="gbif-kpi-value">${metrics.validSessionsCount} <span style="font-size:0.9rem; font-weight:500;">(${metrics.totalFocusMinutes}m)</span></div>
              <div class="gbif-kpi-label">Sesiones y minutos de enfoque</div>
            </div>
          </button>

          <button type="button" class="gbif-kpi-card" data-go="herbario">
            <div class="gbif-kpi-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22v-9" />
                <path d="M12 13C12 8 7 6 4 7c0 5 4 7 8 6Z" />
                <path d="M12 11c0-5 5-7 8-6 0 5-4 7-8 6Z" />
              </svg>
            </div>
            <div>
              <div class="gbif-kpi-value">${metrics.plantsUnlockedCount} / ${metrics.totalSpeciesCount}</div>
              <div class="gbif-kpi-label">Plantas cultivadas</div>
            </div>
          </button>
        </div>
      </div>
    </section>

    <!-- Contenido principal de Mi Jardín -->
    <section class="garden-layout">
      <!-- B. Jardín Principal Ilustrado -->
      <div class="card garden-stage-card">
        <div class="garden-stage-header">
          <div>
            <span class="section-kicker">Ecosistema personal</span>
            <h2>Mi jardín</h2>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <span class="badge badge-green">${state.plants.length} ${state.plants.length === 1 ? 'planta activa' : 'plantas activas'}</span>
            <button type="button" class="btn btn-outline btn-sm" data-go="herbario">Ver Herbario</button>
          </div>
        </div>

        <div class="garden-beds">
          ${
            state.plants.length === 0
              ? `
                <div class="empty-state">
                  ${renderEmptyGardenSVG()}
                  <h3>Tu jardín aún está esperando su primera semilla</h3>
                  <p>
                    Todavía no has desbloqueado plantas. Crea un objetivo o tarea y complétala —o inicia una sesión de enfoque en el Invernadero— para ver germinar tu primera especie.
                  </p>
                  <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin-top:6px;">
                    <button type="button" class="btn btn-primary" id="empty-create-goal">Crear primer objetivo</button>
                    <button type="button" class="btn btn-secondary" data-go="invernadero">Ir al Invernadero</button>
                  </div>
                </div>
              `
              : `
                <div class="plant-bed-grid">
                  ${state.plants
                    .map(
                      (plant) => `
                        <button type="button" class="garden-plant-tile ${animationsOn ? 'animate-grow' : ''}" data-plant-id="${plant.id}">
                          <div class="plant-svg-wrap">
                            ${renderPlantSVG(plant.species_id, plant.growth_stage, 104)}
                          </div>
                          <span class="plant-tile-name">${escapeHtml(plant.name)}</span>
                          <span class="plant-tile-stage">Etapa ${plant.growth_stage}/5 · ${STAGE_NAMES[plant.growth_stage]}</span>
                          <span class="badge badge-neutral" style="margin-top:6px;">${plant.growth_points} pts</span>
                        </button>
                      `
                    )
                    .join('')}
                </div>
              `
          }
        </div>
      </div>

      <!-- Columna lateral: Próxima acción + Acciones rápidas -->
      <div class="side-stack">
        <div class="card">
          <span class="section-kicker">Próxima acción</span>
          <h3 style="font-size:1.25rem; margin-bottom:10px;">
            ${suggestedTask ? 'Tarea pendiente disponible' : 'Sin tareas pendientes registradas'}
          </h3>
          ${
            suggestedTask
              ? `
                <p style="color:var(--text-secondary); font-size:0.9rem; margin-bottom:12px;">
                  Tienes ${pendingTasks.length} ${pendingTasks.length === 1 ? 'tarea pendiente' : 'tareas pendientes'}. Puedes continuar con esta actividad o elegir otra en tus semillas:
                </p>
                <div style="background:var(--bg-main); border:1px solid var(--border); border-radius:var(--radius-md); padding:12px; margin-bottom:14px;">
                  <div style="font-weight:600; margin-bottom:6px;">${escapeHtml(suggestedTask.title)}</div>
                  <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
                    ${renderPriorityBadge(suggestedTask.priority)}
                    <span class="badge badge-neutral">${escapeHtml(suggestedTask.category)}</span>
                    <span class="badge badge-neutral">${suggestedTask.estimated_minutes} min</span>
                  </div>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                  <button type="button" class="btn btn-primary btn-sm" id="btn-continue-suggested" data-task-id="${suggestedTask.id}">Continuar tarea</button>
                  <button type="button" class="btn btn-outline btn-sm" data-go="invernadero">Elegir tarea</button>
                  <button type="button" class="btn btn-ghost btn-sm" data-go="semillas">Ir a semillas</button>
                </div>
              `
              : `
                <p style="color:var(--text-secondary); font-size:0.9rem; margin-bottom:14px;">
                  No hay información suficiente para sugerir una tarea específica porque aún no tienes pendientes activos. Crea una tarea para empezar.
                </p>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                  <button type="button" class="btn btn-primary btn-sm" id="next-create-task">Crear tarea</button>
                  <button type="button" class="btn btn-outline btn-sm" data-go="semillas">Ir a semillas</button>
                </div>
              `
          }
        </div>

        <div class="card">
          <span class="section-kicker">Acciones rápidas</span>
          <h3 style="font-size:1.2rem;">Atajos de cultivo</h3>
          <div class="quick-actions-grid">
            <button type="button" class="btn btn-secondary" id="qa-create-goal">+ Crear objetivo</button>
            <button type="button" class="btn btn-secondary" id="qa-create-task">+ Crear tarea</button>
            <button type="button" class="btn btn-primary" data-go="invernadero">Iniciar enfoque</button>
            <button type="button" class="btn btn-outline" data-go="herbario">Ver herbario</button>
          </div>
        </div>
      </div>
    </section>
  `;

  // Event bindings
  container.querySelectorAll('[data-go]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.getAttribute('data-go')));
  });

  container.querySelector('#hero-start-focus')?.addEventListener('click', () => navigate('invernadero'));
  container.querySelector('#empty-create-goal')?.addEventListener('click', () => openGoalFormModal());
  container.querySelector('#qa-create-goal')?.addEventListener('click', () => openGoalFormModal());
  container.querySelector('#qa-create-task')?.addEventListener('click', () => openTaskFormModal());
  container.querySelector('#next-create-task')?.addEventListener('click', () => openTaskFormModal());

  container.querySelector('#btn-continue-suggested')?.addEventListener('click', (e) => {
    const taskId = e.currentTarget.getAttribute('data-task-id');
    navigate('invernadero', { preselectTaskId: taskId });
  });

  // Plant detail modal
  container.querySelectorAll('[data-plant-id]').forEach((tile) => {
    tile.addEventListener('click', () => {
      const id = tile.getAttribute('data-plant-id');
      const plant = store.getState().plants.find((p) => p.id === id);
      const species = store.getState().plant_species.find((s) => s.id === plant?.species_id);
      if (!plant) return;

      openModal(
        plant.name,
        `
          <div style="display:flex; flex-direction:column; align-items:center; text-align:center; gap:12px;">
            ${renderPlantSVG(plant.species_id, plant.growth_stage, 145)}
            <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
              <span class="badge badge-green">Etapa ${plant.growth_stage}/5: ${STAGE_NAMES[plant.growth_stage]}</span>
              <span class="badge badge-yellow">${plant.growth_points} puntos de crecimiento</span>
            </div>
            <p style="color:var(--text-secondary);">${escapeHtml(species?.description || '')}</p>
            <div style="width:100%; background:var(--bg-main); border:1px solid var(--border); border-radius:var(--radius-md); padding:14px; text-align:left; font-size:0.88rem;">
              <div><strong>Identificador:</strong> <span class="mono">${escapeHtml(plant.id.slice(0, 12))}</span></div>
              <div><strong>Tipo de planta:</strong> ${escapeHtml(species?.category || 'General')}</div>
              <div><strong>Fecha de desbloqueo:</strong> ${formatShortDate(plant.unlocked_at)}</div>
              <div><strong>Tarea relacionada:</strong> ${escapeHtml(plant.task_title || 'Logro acumulado')}</div>
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary" id="close-plant-modal">Listo</button>
          </div>
        `,
        (root, close) => {
          root.querySelector('#close-plant-modal')?.addEventListener('click', close);
        }
      );
    });
  });
}
