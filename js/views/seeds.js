/**
 * Sección 2: SEMILLAS DE OBJETIVOS
 * CRUD completo de objetivos y tareas, filtros, buscador, ordenamiento y distinción de completion_method.
 */

import { store, GOAL_CATEGORIES } from '../store.js';
import { mountExperimentPanel } from './experiment-panel.js';
import {
  escapeHtml,
  formatShortDate,
  openModal,
  openGoalFormModal,
  openTaskFormModal,
  renderPriorityBadge,
  showToast,
} from '../ui.js';

const viewFilters = {
  search: '',
  status: 'todos',
  category: 'todas',
  sortBy: 'prioridad',
};

export function renderSeedsView(container, navigate) {
  const state = store.getState();

  const filteredGoals = state.goals.filter((g) => {
    if (viewFilters.status !== 'todos' && g.status !== viewFilters.status) return false;
    if (viewFilters.category !== 'todas' && g.category !== viewFilters.category) return false;
    if (viewFilters.search.trim()) {
      const q = viewFilters.search.trim().toLowerCase();
      const goalTasks = state.tasks.filter((t) => t.goal_id === g.id);
      const matchGoal =
        g.title.toLowerCase().includes(q) || (g.description || '').toLowerCase().includes(q);
      const matchTasks = goalTasks.some((t) => t.title.toLowerCase().includes(q));
      if (!matchGoal && !matchTasks) return false;
    }
    return true;
  });

  // Unassigned tasks
  const standaloneTasks = sortTasks(
    state.tasks.filter((t) => {
      if (t.goal_id) return false;
      if (viewFilters.category !== 'todas' && t.category !== viewFilters.category) return false;
      if (viewFilters.search.trim()) {
        return t.title.toLowerCase().includes(viewFilters.search.trim().toLowerCase());
      }
      return true;
    })
  );

  container.innerHTML = `
    <div class="section-header">
      <div>
        <span class="section-kicker">Organización y planificación</span>
        <h1 class="section-title">Semillas de objetivos</h1>
        <p class="section-subtitle">
          Divide tus metas en tareas claras y ejecutables. Puedes completarlas manualmente o iniciar una sesión de enfoque en el Invernadero.
        </p>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:10px;">
        <button type="button" class="btn btn-secondary" id="btn-new-task">+ Nueva tarea</button>
        <button type="button" class="btn btn-primary" id="btn-new-goal">+ Nueva semilla</button>
      </div>
    </div>

    <!-- Barra de búsqueda y filtros -->
    <div class="card" style="padding:16px; margin-bottom:22px;">
      <div class="filters-bar" style="margin-bottom:0;">
        <div>
          <label class="field-label" for="seed-search">Buscar objetivo o tarea</label>
          <input id="seed-search" class="input" type="search" placeholder="Escribe una palabra clave..."
            value="${escapeHtml(viewFilters.search)}" />
        </div>
        <div>
          <label class="field-label" for="seed-status">Estado de objetivo</label>
          <select id="seed-status" class="select">
            <option value="todos" ${viewFilters.status === 'todos' ? 'selected' : ''}>Todos</option>
            <option value="activo" ${viewFilters.status === 'activo' ? 'selected' : ''}>Activos</option>
            <option value="completado" ${viewFilters.status === 'completado' ? 'selected' : ''}>Completados</option>
            <option value="archivado" ${viewFilters.status === 'archivado' ? 'selected' : ''}>Archivados</option>
          </select>
        </div>
        <div>
          <label class="field-label" for="seed-category">Categoría</label>
          <select id="seed-category" class="select">
            <option value="todas" ${viewFilters.category === 'todas' ? 'selected' : ''}>Todas</option>
            ${GOAL_CATEGORIES.map(
              (c) => `<option value="${c}" ${viewFilters.category === c ? 'selected' : ''}>${c}</option>`
            ).join('')}
          </select>
        </div>
        <div>
          <label class="field-label" for="seed-sort">Ordenar tareas por</label>
          <select id="seed-sort" class="select">
            <option value="prioridad" ${viewFilters.sortBy === 'prioridad' ? 'selected' : ''}>Prioridad</option>
            <option value="fecha" ${viewFilters.sortBy === 'fecha' ? 'selected' : ''}>Fecha de vencimiento</option>
          </select>
        </div>
      </div>
    </div>

    ${
      filteredGoals.length === 0 && standaloneTasks.length === 0
        ? `
          <div class="card empty-state">
            <h3>No hay semillas que coincidan todavía</h3>
            <p>Crea tu primera semilla de objetivo y agrega tareas concretas para empezar a cultivar tu jardín.</p>
            <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
              <button type="button" class="btn btn-primary" id="empty-seed-btn">Crear primera semilla</button>
              <button type="button" class="btn btn-outline" id="empty-task-btn">Crear tarea directa</button>
            </div>
          </div>
        `
        : `
          <div class="goals-grid">
            ${filteredGoals.map((goal) => renderGoalCard(goal, state.tasks)).join('')}
            ${standaloneTasks.length > 0 ? renderStandaloneCard(standaloneTasks) : ''}
          </div>
        `
    }
    ${document.body?.dataset?.onlySection === 'semillas' ? '<div id="seeds-experiment-mount"></div>' : ''}
  `;

  if (document.body?.dataset?.onlySection === 'semillas') {
    mountExperimentPanel(container.querySelector('#seeds-experiment-mount'), 'semillas');
  }

  // Bindings
  container.querySelector('#btn-new-goal')?.addEventListener('click', () => openGoalFormModal());
  container.querySelector('#empty-seed-btn')?.addEventListener('click', () => openGoalFormModal());
  container.querySelector('#btn-new-task')?.addEventListener('click', () => openTaskFormModal());
  container.querySelector('#empty-task-btn')?.addEventListener('click', () => openTaskFormModal());

  container.querySelector('#seed-search')?.addEventListener('input', (e) => {
    viewFilters.search = e.target.value;
    store.trackSeedsAction('filter_used');
    renderSeedsView(container, navigate);
    const input = container.querySelector('#seed-search');
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  });
  container.querySelector('#seed-status')?.addEventListener('change', (e) => {
    viewFilters.status = e.target.value;
    store.trackSeedsAction('filter_used');
    renderSeedsView(container, navigate);
  });
  container.querySelector('#seed-category')?.addEventListener('change', (e) => {
    viewFilters.category = e.target.value;
    store.trackSeedsAction('filter_used');
    renderSeedsView(container, navigate);
  });
  container.querySelector('#seed-sort')?.addEventListener('change', (e) => {
    viewFilters.sortBy = e.target.value;
    store.trackSeedsAction('filter_used');
    renderSeedsView(container, navigate);
  });

  // Goal actions
  container.querySelectorAll('[data-add-task-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openTaskFormModal({ defaultGoalId: btn.getAttribute('data-add-task-goal') });
    });
  });

  container.querySelectorAll('[data-edit-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const g = store.getState().goals.find((item) => item.id === btn.getAttribute('data-edit-goal'));
      if (g) openGoalFormModal(g);
    });
  });

  container.querySelectorAll('[data-archive-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const g = store.getState().goals.find((item) => item.id === btn.getAttribute('data-archive-goal'));
      if (!g) return;
      const nextStatus = g.status === 'archivado' ? 'activo' : 'archivado';
      store.updateGoal(g.id, { status: nextStatus });
      showToast(nextStatus === 'archivado' ? 'Objetivo archivado.' : 'Objetivo reactivado.');
    });
  });

  // Task actions
  container.querySelectorAll('[data-task-focus]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigate('invernadero', { preselectTaskId: btn.getAttribute('data-task-focus') });
    });
  });

  container.querySelectorAll('[data-task-complete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-task-complete');
      store.trackSeedsAction('task_completed');
      const { unlockedPlants } = store.completeTask(id, 'manual');
      if (unlockedPlants.length > 0) {
        showToast(`Tarea completada (manual). ¡Desbloqueaste: ${unlockedPlants.map((p) => p.name).join(', ')}!`);
      } else {
        showToast('Tarea marcada como completada manualmente.');
      }
    });
  });

  container.querySelectorAll('[data-task-reopen]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.reopenTask(btn.getAttribute('data-task-reopen'));
      showToast('Tarea devuelta a pendiente.');
    });
  });

  container.querySelectorAll('[data-task-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = store.getState().tasks.find((item) => item.id === btn.getAttribute('data-task-edit'));
      if (t) openTaskFormModal({ existingTask: t });
    });
  });

  container.querySelectorAll('[data-task-details]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = store.getState().tasks.find((item) => item.id === btn.getAttribute('data-task-details'));
      if (!t) return;
      const goal = store.getState().goals.find((g) => g.id === t.goal_id);
      openModal(
        t.title,
        `
          <div style="display:flex; flex-direction:column; gap:10px; font-size:0.92rem;">
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              ${renderPriorityBadge(t.priority)}
              <span class="badge badge-neutral">${escapeHtml(t.category)}</span>
              <span class="badge ${t.status === 'completada' ? 'badge-green' : 'badge-yellow'}">
                ${t.status === 'completada' ? 'Completada' : 'Pendiente'}
              </span>
            </div>
            ${t.description ? `<p style="color:var(--text-secondary);">${escapeHtml(t.description)}</p>` : ''}
            <div style="background:var(--bg-main); border:1px solid var(--border); border-radius:var(--radius-md); padding:12px;">
              <div><strong>Objetivo:</strong> ${escapeHtml(goal ? goal.title : 'Sin objetivo asignado')}</div>
              <div><strong>Tiempo estimado:</strong> ${t.estimated_minutes} minutos</div>
              <div><strong>Vencimiento:</strong> ${t.due_date ? formatShortDate(t.due_date) : 'Sin fecha límite'}</div>
              <div><strong>Método de cierre:</strong> ${
                t.completion_method === 'session'
                  ? 'Sesión experimental (Invernadero)'
                  : t.completion_method === 'manual'
                    ? 'Finalización manual'
                    : 'Pendiente'
              }</div>
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary" id="close-task-detail">Cerrar</button>
          </div>
        `,
        (root, close) => {
          root.querySelector('#close-task-detail')?.addEventListener('click', close);
        }
      );
    });
  });

  container.querySelectorAll('[data-task-delete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-task-delete');
      const t = store.getState().tasks.find((item) => item.id === id);
      if (!t) return;
      openModal(
        'Confirmar eliminación',
        `
          <p>¿Seguro que deseas eliminar la tarea <strong>${escapeHtml(t.title)}</strong>? Esta acción no se puede deshacer.</p>
          <div class="modal-actions">
            <button type="button" class="btn btn-outline" id="del-cancel">Cancelar</button>
            <button type="button" class="btn btn-danger" id="del-confirm">Sí, eliminar</button>
          </div>
        `,
        (root, close) => {
          root.querySelector('#del-cancel')?.addEventListener('click', close);
          root.querySelector('#del-confirm')?.addEventListener('click', () => {
            store.deleteTask(id);
            close();
            showToast('Tarea eliminada.');
          });
        }
      );
    });
  });
}

function sortTasks(list) {
  const prioRank = { alta: 0, media: 1, baja: 2 };
  return [...list].sort((a, b) => {
    if (a.status !== b.status) return a.status === 'pendiente' ? -1 : 1;
    if (viewFilters.sortBy === 'fecha') {
      const da = a.due_date ? new Date(a.due_date).getTime() : Infinity;
      const db = b.due_date ? new Date(b.due_date).getTime() : Infinity;
      return da - db;
    }
    return (prioRank[a.priority] ?? 1) - (prioRank[b.priority] ?? 1);
  });
}

function renderGoalCard(goal, allTasks) {
  const rawTasks = allTasks.filter((t) => t.goal_id === goal.id);
  const q = viewFilters.search.trim().toLowerCase();
  const visibleTasks = sortTasks(
    q ? rawTasks.filter((t) => t.title.toLowerCase().includes(q) || goal.title.toLowerCase().includes(q)) : rawTasks
  );
  const completedCount = rawTasks.filter((t) => t.status === 'completada').length;
  const pct = rawTasks.length > 0 ? Math.round((completedCount / rawTasks.length) * 100) : 0;

  const statusBadge =
    goal.status === 'completado'
      ? '<span class="badge badge-green">✓ Completado</span>'
      : goal.status === 'archivado'
        ? '<span class="badge badge-neutral">Archivado</span>'
        : '<span class="badge badge-yellow">En cultivo</span>';

  return `
    <article class="card goal-card">
      <div class="goal-card-top">
        <div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:6px;">
            <span class="badge badge-green">${escapeHtml(goal.category)}</span>
            ${statusBadge}
          </div>
          <h3 style="font-size:1.25rem;">${escapeHtml(goal.title)}</h3>
          ${goal.description ? `<p style="color:var(--text-secondary); font-size:0.88rem; margin-top:4px;">${escapeHtml(goal.description)}</p>` : ''}
        </div>
        <div style="display:flex; gap:4px; flex-shrink:0;">
          <button type="button" class="btn btn-ghost btn-sm" data-edit-goal="${goal.id}" title="Editar objetivo">Editar</button>
          <button type="button" class="btn btn-ghost btn-sm" data-archive-goal="${goal.id}">
            ${goal.status === 'archivado' ? 'Activar' : 'Archivar'}
          </button>
        </div>
      </div>

      <div class="goal-progress-wrap">
        <div style="display:flex; justify-content:space-between; font-size:0.82rem; color:var(--text-secondary);">
          <span>Progreso: <strong>${pct}%</strong> (${completedCount}/${rawTasks.length} tareas)</span>
          ${goal.target_date ? `<span>Meta: ${formatShortDate(goal.target_date)}</span>` : ''}
        </div>
        <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <div class="task-list">
        ${
          visibleTasks.length === 0
            ? '<p style="font-size:0.85rem; color:var(--text-secondary); padding:8px 0;">Aún no hay tareas en esta semilla.</p>'
            : visibleTasks.map((t) => renderTaskRow(t)).join('')
        }
      </div>

      <div style="margin-top:auto; padding-top:6px;">
        <button type="button" class="btn btn-outline btn-sm" style="width:100%;" data-add-task-goal="${goal.id}">
          + Agregar tarea a este objetivo
        </button>
      </div>
    </article>
  `;
}

function renderStandaloneCard(tasks) {
  return `
    <article class="card goal-card">
      <div class="goal-card-top">
        <div>
          <span class="badge badge-neutral" style="margin-bottom:6px;">Tareas independientes</span>
          <h3 style="font-size:1.25rem;">Sin objetivo asignado</h3>
        </div>
      </div>
      <div class="task-list">
        ${tasks.map((t) => renderTaskRow(t)).join('')}
      </div>
    </article>
  `;
}

function renderTaskRow(t) {
  const isDone = t.status === 'completada';
  const isIsolated = Boolean(document.body?.dataset?.onlySection);
  return `
    <div class="task-row ${isDone ? 'completed' : ''}">
      <div class="task-row-main">
        <div>
          <div class="task-row-title">${escapeHtml(t.title)}</div>
          <div class="task-row-meta" style="margin-top:4px;">
            ${renderPriorityBadge(t.priority)}
            <span>⏱ ${t.estimated_minutes} min</span>
            ${t.due_date ? `<span>· Vence: ${formatShortDate(t.due_date)}</span>` : ''}
            ${
              isDone
                ? `<span class="badge badge-green">${
                    t.completion_method === 'session' ? 'Completada en sesión' : 'Completada manual'
                  }</span>`
                : ''
            }
          </div>
        </div>
      </div>
      <div class="task-row-actions">
        ${
          !isDone
            ? `
              ${isIsolated ? '' : `<button type="button" class="btn btn-primary btn-sm" data-task-focus="${t.id}">Iniciar enfoque</button>`}
              <button type="button" class="btn ${isIsolated ? 'btn-primary' : 'btn-secondary'} btn-sm" data-task-complete="${t.id}">Completar</button>
            `
            : `<button type="button" class="btn btn-outline btn-sm" data-task-reopen="${t.id}">Reabrir</button>`
        }
        <button type="button" class="btn btn-ghost btn-sm" data-task-details="${t.id}">Detalles</button>
        <button type="button" class="btn btn-ghost btn-sm" data-task-edit="${t.id}">Editar</button>
        <button type="button" class="btn btn-ghost btn-sm" style="color:var(--error);" data-task-delete="${t.id}">Eliminar</button>
      </div>
    </div>
  `;
}
