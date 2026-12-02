/**
 * Helpers compartidos de UI: escape HTML, modales accesibles, toasts y formularios de Objetivos/Tareas
 */

import { store, GOAL_CATEGORIES } from './store.js';

export function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatShortDate(isoString) {
  if (!isoString) return 'Sin fecha';
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return 'Fecha inválida';
  return d.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatDateTime(isoString) {
  if (!isoString) return '—';
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('es-MX', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast ${type === 'error' ? 'error' : ''}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3600);
}

export function openModal(title, bodyHtml, onMount) {
  const root = document.getElementById('modal-root');
  if (!root) return;

  root.innerHTML = `
    <div class="modal-panel" role="document">
      <div class="modal-header">
        <h2>${escapeHtml(title)}</h2>
        <button type="button" class="btn btn-ghost btn-sm" id="modal-close-btn" aria-label="Cerrar ventana">✕</button>
      </div>
      <div class="modal-body">${bodyHtml}</div>
    </div>
  `;
  root.classList.remove('hidden');

  const close = () => closeModal();
  root.querySelector('#modal-close-btn')?.addEventListener('click', close);
  root.onclick = (e) => {
    if (e.target === root) close();
  };

  if (typeof onMount === 'function') {
    onMount(root, close);
  }
}

export function closeModal() {
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.classList.add('hidden');
  root.innerHTML = '';
}

export function openGoalFormModal(existingGoal = null, onSaved = null) {
  const isEdit = Boolean(existingGoal);
  const body = `
    <form id="goal-form" novalidate style="display:flex; flex-direction:column; gap:14px;">
      <div>
        <label class="field-label" for="goal-title">Nombre del objetivo *</label>
        <input id="goal-title" class="input" type="text" maxlength="100" required
          placeholder="Ej. Dominar cálculo diferencial"
          value="${escapeHtml(existingGoal?.title || '')}" />
        <div id="goal-title-err" class="field-error hidden"></div>
      </div>
      <div>
        <label class="field-label" for="goal-desc">Descripción (opcional)</label>
        <textarea id="goal-desc" class="textarea" rows="3" maxlength="300"
          placeholder="¿Qué quieres lograr con esta semilla?">${escapeHtml(existingGoal?.description || '')}</textarea>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <div>
          <label class="field-label" for="goal-cat">Categoría *</label>
          <select id="goal-cat" class="select">
            ${GOAL_CATEGORIES.map(
              (c) => `<option value="${c}" ${existingGoal?.category === c ? 'selected' : ''}>${c}</option>`
            ).join('')}
          </select>
        </div>
        <div>
          <label class="field-label" for="goal-date">Fecha objetivo (opcional)</label>
          <input id="goal-date" class="input" type="date" value="${escapeHtml(existingGoal?.target_date || '')}" />
        </div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-outline" id="goal-cancel-btn">Cancelar</button>
        <button type="submit" class="btn btn-primary">Guardar objetivo</button>
      </div>
    </form>
  `;

  openModal(isEdit ? 'Editar objetivo' : 'Nueva semilla de objetivo', body, (root, close) => {
    root.querySelector('#goal-cancel-btn')?.addEventListener('click', close);
    const form = root.querySelector('#goal-form');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = root.querySelector('#goal-title').value.trim();
      const description = root.querySelector('#goal-desc').value.trim();
      const category = root.querySelector('#goal-cat').value;
      const target_date = root.querySelector('#goal-date').value;
      const errEl = root.querySelector('#goal-title-err');

      if (!title) {
        errEl.textContent = 'Por favor escribe un nombre para tu objetivo.';
        errEl.classList.remove('hidden');
        store.trackSeedsAction('error');
        return;
      }

      try {
        const saved = isEdit
          ? store.updateGoal(existingGoal.id, { title, description, category, target_date })
          : store.createGoal({ title, description, category, target_date });
        if (!isEdit) store.trackSeedsAction('goal_created');
        close();
        showToast(isEdit ? 'Objetivo actualizado.' : 'Semilla de objetivo creada.');
        if (onSaved) onSaved(saved);
      } catch (err) {
        errEl.textContent = err.message;
        errEl.classList.remove('hidden');
      }
    });
  });
}

export function openTaskFormModal({ existingTask = null, defaultGoalId = null, onSaved = null } = {}) {
  const isEdit = Boolean(existingTask);
  const goals = store.getState().goals.filter((g) => g.status !== 'archivado');
  const selectedGoalId = existingTask?.goal_id ?? defaultGoalId ?? (goals[0]?.id || '');

  const body = `
    <form id="task-form" novalidate style="display:flex; flex-direction:column; gap:14px;">
      <div>
        <label class="field-label" for="task-title">Nombre de la tarea *</label>
        <input id="task-title" class="input" type="text" maxlength="120" required
          placeholder="Ej. Resolver 5 ejercicios de límites"
          value="${escapeHtml(existingTask?.title || '')}" />
        <div id="task-title-err" class="field-error hidden"></div>
      </div>
      <div>
        <label class="field-label" for="task-goal">Objetivo relacionado</label>
        <select id="task-goal" class="select">
          <option value="">Sin objetivo asignado (Personal)</option>
          ${goals
            .map(
              (g) =>
                `<option value="${g.id}" ${selectedGoalId === g.id ? 'selected' : ''}>${escapeHtml(g.title)} (${escapeHtml(g.category)})</option>`
            )
            .join('')}
        </select>
      </div>
      <div>
        <label class="field-label" for="task-desc">Descripción (opcional)</label>
        <textarea id="task-desc" class="textarea" rows="2" maxlength="300"
          placeholder="Detalles o pasos concretos...">${escapeHtml(existingTask?.description || '')}</textarea>
      </div>
      <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:10px;">
        <div>
          <label class="field-label" for="task-prio">Prioridad</label>
          <select id="task-prio" class="select">
            <option value="alta" ${existingTask?.priority === 'alta' ? 'selected' : ''}>Alta</option>
            <option value="media" ${(!existingTask || existingTask?.priority === 'media') ? 'selected' : ''}>Media</option>
            <option value="baja" ${existingTask?.priority === 'baja' ? 'selected' : ''}>Baja</option>
          </select>
        </div>
        <div>
          <label class="field-label" for="task-mins">Estimado (min)</label>
          <input id="task-mins" class="input" type="number" min="1" max="480"
            value="${existingTask?.estimated_minutes || store.getState().settings.default_duration_minutes || 25}" />
        </div>
        <div>
          <label class="field-label" for="task-due">Vencimiento</label>
          <input id="task-due" class="input" type="date" value="${escapeHtml(existingTask?.due_date ? existingTask.due_date.slice(0, 10) : '')}" />
        </div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-outline" id="task-cancel-btn">Cancelar</button>
        <button type="submit" class="btn btn-primary">${isEdit ? 'Guardar cambios' : 'Crear tarea'}</button>
      </div>
    </form>
  `;

  openModal(isEdit ? 'Editar tarea' : 'Nueva tarea', body, (root, close) => {
    root.querySelector('#task-cancel-btn')?.addEventListener('click', close);
    root.querySelector('#task-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = root.querySelector('#task-title').value.trim();
      const goal_id = root.querySelector('#task-goal').value || null;
      const description = root.querySelector('#task-desc').value.trim();
      const priority = root.querySelector('#task-prio').value;
      const estimated_minutes = Number(root.querySelector('#task-mins').value) || 25;
      const due_date = root.querySelector('#task-due').value || null;
      const errEl = root.querySelector('#task-title-err');

      if (!title) {
        errEl.textContent = 'El nombre de la tarea es obligatorio.';
        errEl.classList.remove('hidden');
        store.trackSeedsAction('error');
        return;
      }

      try {
        const saved = isEdit
          ? store.updateTask(existingTask.id, { title, goal_id, description, priority, estimated_minutes, due_date })
          : store.createTask({ title, goal_id, description, priority, estimated_minutes, due_date });
        if (!isEdit) store.trackSeedsAction('task_created');
        close();
        showToast(isEdit ? 'Tarea actualizada.' : 'Tarea agregada a tus semillas.');
        if (onSaved) onSaved(saved);
      } catch (err) {
        errEl.textContent = err.message;
        errEl.classList.remove('hidden');
      }
    });
  });
}

export function renderPriorityBadge(priority) {
  if (priority === 'alta') return '<span class="badge badge-terracotta">▲ Prioridad alta</span>';
  if (priority === 'baja') return '<span class="badge badge-neutral">▼ Prioridad baja</span>';
  return '<span class="badge badge-yellow">● Prioridad media</span>';
}
