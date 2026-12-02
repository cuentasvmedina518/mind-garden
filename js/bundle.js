// Archivo autogenerado desde js/*.js para compatibilidad directa con file:// y servidores estáticos
(function () {
  'use strict';

  // === js/svg-plants.js ===
/**
 * Ilustraciones SVG botánicas para MIND GARDEN
 * 8 especies × 5 etapas de crecimiento (1: Semilla, 2: Brote, 3: Planta joven, 4: Planta madura, 5: Floración)
 */

const STAGE_NAMES = {
  1: 'Semilla',
  2: 'Brote',
  3: 'Planta joven',
  4: 'Planta madura',
  5: 'Floración',
};

const SPECIES_PALETTES = {
  lavanda_serena: { leaf: '#557A46', leafDark: '#304B35', accent: '#8A6FA8', accentLight: '#B79FD1' },
  helecho_bosque: { leaf: '#4C7A4D', leafDark: '#2D4D32', accent: '#7DB06E', accentLight: '#B4D6A6' },
  suculenta_terracota: { leaf: '#5F8B6C', leafDark: '#395C46', accent: '#C97B55', accentLight: '#E9AA8A' },
  romero_estudio: { leaf: '#5B7C54', leafDark: '#365032', accent: '#7E9BC4', accentLight: '#B6CAE6' },
  girasol_constante: { leaf: '#557A46', leafDark: '#304B35', accent: '#E8C979', accentLight: '#D99B3C' },
  bambu_sabio: { leaf: '#618C4A', leafDark: '#385729', accent: '#8FB56B', accentLight: '#C6DFA9' },
  orquidea_nocturna: { leaf: '#4D7350', leafDark: '#2E4730', accent: '#B86B86', accentLight: '#E7AFC2' },
  loto_calma: { leaf: '#4E7D67', leafDark: '#2C5142', accent: '#E6B7B0', accentLight: '#F8DFDC' },
};

function renderPlantSVG(speciesId = 'lavanda_serena', stage = 5, size = 120) {
  const palette = SPECIES_PALETTES[speciesId] || SPECIES_PALETTES.lavanda_serena;
  const clampedStage = Math.max(1, Math.min(5, Number(stage) || 1));

  // Terracotta pot base shared across all stages
  const potSvg = `
    <ellipse cx="60" cy="108" rx="30" ry="5.5" fill="rgba(44,53,43,0.10)" />
    <path d="M38 82 L82 82 L75 106 C74.5 108 72 109 60 109 C48 109 45.5 108 45 106 Z" fill="#C97B55" />
    <path d="M35 76 C35 74 37 73 39 73 L81 73 C83 73 85 74 85 76 L84 82 L36 82 Z" fill="#D88D68" />
    <ellipse cx="60" cy="76" rx="22" ry="3.5" fill="#6F513D" />
  `;

  let foliageSvg = '';

  if (clampedStage === 1) {
    // Stage 1: Semilla
    foliageSvg = `
      <path d="M52 76 Q60 70 68 76" fill="#5D4130" />
      <ellipse cx="60" cy="71" rx="6" ry="4.5" transform="rotate(-14 60 71)" fill="#A8764D" stroke="#6E4A2E" stroke-width="1.2" />
      <path d="M59 67 Q61 63 64 62" stroke="${palette.leaf}" stroke-width="2" stroke-linecap="round" fill="none" />
    `;
  } else if (clampedStage === 2) {
    // Stage 2: Brote
    foliageSvg = `
      <path d="M60 75 Q60 60 60 53" stroke="${palette.leafDark}" stroke-width="2.6" stroke-linecap="round" fill="none" />
      <path d="M60 60 C53 56 49 51 51 47 C55 47 59 52 60 60Z" fill="${palette.leaf}" />
      <path d="M60 58 C67 54 71 49 69 45 C65 45 61 50 60 58Z" fill="${palette.leafDark}" />
    `;
  } else if (clampedStage === 3) {
    // Stage 3: Planta joven
    foliageSvg = `
      <path d="M60 75 Q59 55 60 40" stroke="${palette.leafDark}" stroke-width="3" stroke-linecap="round" fill="none" />
      <path d="M60 64 C50 60 43 52 46 47 C52 47 58 55 60 64Z" fill="${palette.leaf}" />
      <path d="M60 61 C70 57 77 49 74 44 C68 44 62 52 60 61Z" fill="${palette.leafDark}" />
      <path d="M60 49 C53 43 51 35 55 32 C60 35 61 42 60 49Z" fill="${palette.leaf}" />
      <path d="M60 47 C67 41 69 33 65 30 C60 33 59 40 60 47Z" fill="${palette.leafDark}" />
    `;
  } else if (clampedStage === 4) {
    // Stage 4: Planta madura
    foliageSvg = `
      <path d="M60 75 Q58 50 60 28" stroke="${palette.leafDark}" stroke-width="3.2" stroke-linecap="round" fill="none" />
      <path d="M58 75 Q48 58 43 44" stroke="${palette.leafDark}" stroke-width="2.4" stroke-linecap="round" fill="none" />
      <path d="M62 75 Q72 58 77 44" stroke="${palette.leafDark}" stroke-width="2.4" stroke-linecap="round" fill="none" />
      <path d="M60 64 C47 61 38 51 41 44 C49 44 57 54 60 64Z" fill="${palette.leaf}" />
      <path d="M60 62 C73 59 82 49 79 42 C71 42 63 52 60 62Z" fill="${palette.leafDark}" />
      <path d="M59 48 C48 43 43 32 48 27 C55 29 59 38 59 48Z" fill="${palette.leaf}" />
      <path d="M61 46 C72 41 77 30 72 25 C65 27 61 36 61 46Z" fill="${palette.leafDark}" />
      <path d="M60 35 C55 26 57 18 60 16 C63 18 65 26 60 35Z" fill="${palette.leaf}" />
    `;
  } else {
    // Stage 5: Floración (distinct floral crown per species)
    const baseLeaves = `
      <path d="M60 75 Q59 52 60 26" stroke="${palette.leafDark}" stroke-width="3.2" stroke-linecap="round" fill="none" />
      <path d="M57 75 Q46 58 41 43" stroke="${palette.leafDark}" stroke-width="2.4" stroke-linecap="round" fill="none" />
      <path d="M63 75 Q74 58 79 43" stroke="${palette.leafDark}" stroke-width="2.4" stroke-linecap="round" fill="none" />
      <path d="M60 66 C46 63 36 53 40 46 C48 46 56 56 60 66Z" fill="${palette.leaf}" />
      <path d="M60 64 C74 61 84 51 80 44 C72 44 64 54 60 64Z" fill="${palette.leafDark}" />
      <path d="M59 50 C48 45 43 35 48 30 C55 32 59 40 59 50Z" fill="${palette.leaf}" />
      <path d="M61 48 C72 43 77 33 72 28 C65 30 61 38 61 48Z" fill="${palette.leafDark}" />
    `;

    let bloom = '';
    if (speciesId === 'girasol_constante') {
      bloom = `
        <g transform="translate(60,26)">
          ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
            .map(
              (deg) =>
                `<ellipse cx="0" cy="-12" rx="3.4" ry="7.5" transform="rotate(${deg})" fill="${palette.accent}" />`
            )
            .join('')}
          <circle cx="0" cy="0" r="7.5" fill="#6F4C30" />
          <circle cx="-2" cy="-2" r="2" fill="#8C6444" />
        </g>
      `;
    } else if (speciesId === 'lavanda_serena' || speciesId === 'romero_estudio') {
      bloom = `
        <g fill="${palette.accent}">
          <ellipse cx="60" cy="18" rx="4.5" ry="6" />
          <ellipse cx="55" cy="24" rx="4" ry="4.5" fill="${palette.accentLight}" />
          <ellipse cx="65" cy="24" rx="4" ry="4.5" />
          <ellipse cx="56" cy="31" rx="3.8" ry="4" />
          <ellipse cx="64" cy="31" rx="3.8" ry="4" fill="${palette.accentLight}" />
          <circle cx="41" cy="39" r="4" fill="${palette.accentLight}" />
          <circle cx="79" cy="39" r="4" />
        </g>
      `;
    } else if (speciesId === 'bambu_sabio') {
      bloom = `
        <rect x="57" y="20" width="6" height="54" rx="2" fill="${palette.leaf}" />
        <line x1="56" y1="36" x2="64" y2="36" stroke="${palette.leafDark}" stroke-width="1.6" />
        <line x1="56" y1="54" x2="64" y2="54" stroke="${palette.leafDark}" stroke-width="1.6" />
        <path d="M60 22 C50 14 42 15 41 21 C47 25 54 24 60 22Z" fill="${palette.accent}" />
        <path d="M60 22 C70 14 78 15 79 21 C73 25 66 24 60 22Z" fill="${palette.accentLight}" />
        <circle cx="60" cy="16" r="4" fill="#E8C979" />
      `;
    } else if (speciesId === 'suculenta_terracota') {
      bloom = `
        <g transform="translate(60,52)">
          <path d="M0 14 C-14 8 -18 -4 -10 -12 C-3 -8 0 4 0 14Z" fill="${palette.leaf}" />
          <path d="M0 14 C14 8 18 -4 10 -12 C3 -8 0 4 0 14Z" fill="${palette.leafDark}" />
          <path d="M0 10 C-8 -2 -6 -16 0 -22 C6 -16 8 -2 0 10Z" fill="${palette.leaf}" />
          <circle cx="0" cy="-25" r="5" fill="${palette.accent}" />
          <circle cx="-5" cy="-21" r="3.2" fill="${palette.accentLight}" />
          <circle cx="5" cy="-21" r="3.2" fill="${palette.accentLight}" />
        </g>
      `;
    } else {
      // Orquídea, Loto, Helecho floración
      bloom = `
        <g transform="translate(60,26)">
          <path d="M0 2 C-12 -4 -14 -16 -4 -18 C2 -14 2 -4 0 2Z" fill="${palette.accentLight}" />
          <path d="M0 2 C12 -4 14 -16 4 -18 C-2 -14 -2 -4 0 2Z" fill="${palette.accent}" />
          <path d="M0 4 C-7 -6 -5 -19 0 -22 C5 -19 7 -6 0 4Z" fill="${palette.accentLight}" />
          <circle cx="0" cy="-4" r="4.2" fill="#E8C979" />
          <circle cx="-18" cy="16" r="4.2" fill="${palette.accent}" />
          <circle cx="18" cy="16" r="4.2" fill="${palette.accentLight}" />
        </g>
      `;
    }

    foliageSvg = baseLeaves + bloom;
  }

  return `
    <svg viewBox="0 0 120 116" width="${size}" height="${Math.round((size * 116) / 120)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Planta en etapa ${STAGE_NAMES[clampedStage]}">
      ${foliageSvg}
      ${potSvg}
    </svg>
  `;
}

function renderEmptyGardenSVG() {
  return `
    <svg viewBox="0 0 220 120" width="200" height="109" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="110" cy="104" rx="88" ry="10" fill="#DCE8D2" />
      <path d="M74 96 L96 96 L92 106 L78 106 Z" fill="#C97B55" opacity="0.45" />
      <path d="M126 96 L148 96 L144 106 L130 106 Z" fill="#C97B55" opacity="0.45" />
      <path d="M110 92 V60" stroke="#557A46" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 4" />
      <circle cx="110" cy="52" r="14" fill="#FFFFFF" stroke="#557A46" stroke-width="2" />
      <path d="M104 52 H116 M110 46 V58" stroke="#557A46" stroke-width="2.2" stroke-linecap="round" />
    </svg>
  `;
}


  // === js/ui.js ===
/**
 * Helpers compartidos de UI: escape HTML, modales accesibles, toasts y formularios de Objetivos/Tareas
 */
function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatShortDate(isoString) {
  if (!isoString) return 'Sin fecha';
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return 'Fecha inválida';
  return d.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatDateTime(isoString) {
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

function showToast(message, type = 'success') {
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

function openModal(title, bodyHtml, onMount) {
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

function closeModal() {
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.classList.add('hidden');
  root.innerHTML = '';
}

function openGoalFormModal(existingGoal = null, onSaved = null) {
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

function openTaskFormModal({ existingTask = null, defaultGoalId = null, onSaved = null } = {}) {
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

function renderPriorityBadge(priority) {
  if (priority === 'alta') return '<span class="badge badge-terracotta">▲ Prioridad alta</span>';
  if (priority === 'baja') return '<span class="badge badge-neutral">▼ Prioridad baja</span>';
  return '<span class="badge badge-yellow">● Prioridad media</span>';
}


  // === js/supabase-sync.js ===
/**
 * Capa de sincronización con Supabase para MIND GARDEN
 * Conecta con el proyecto `nwkrbvrxpjnsqvxfptld` usando la publishable key.
 * Maneja Auth (sesión anónima automática si está habilitada, o correo/contraseña)
 * y sincronización bidireccional manteniendo localStorage como respaldo instantáneo.
 */
const SUPABASE_URL = 'https://nwkrbvrxpjnsqvxfptld.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_v4p9iZdXkL5hlZPPxPSXvQ_DoGCDiD9';

class SupabaseSyncService {
  constructor() {
    this.client = null;
    this.user = null;
    this.status = 'offline'; // 'offline' | 'connecting' | 'connected' | 'needs_auth' | 'error'
    this.statusMessage = 'Persistencia local activa';
    this.onStatusChange = null;
    this.storeRef = null;
  }

  setStatus(status, message) {
    this.status = status;
    this.statusMessage = message;
    if (typeof this.onStatusChange === 'function') {
      this.onStatusChange({ status, message, user: this.user });
    }
  }

  async init(storeInstance, onStatusChange) {
    this.storeRef = storeInstance;
    this.onStatusChange = onStatusChange;

    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      this.setStatus('offline', 'Sin SDK remoto (modo local)');
      return;
    }

    this.setStatus('connecting', 'Conectando a Supabase...');
    try {
      this.client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      });

      this.client.auth.onAuthStateChange((_event, session) => {
        const nextUser = session?.user || null;
        const prevId = this.user?.id || null;
        this.user = nextUser;
        if (nextUser && nextUser.id !== prevId) {
          this.onAuthenticated(nextUser);
        } else if (!nextUser && prevId) {
          this.setStatus('needs_auth', 'Sesión cerrada (modo local)');
        }
      });

      const { data, error } = await this.client.auth.getSession();
      if (error) throw error;

      if (data?.session?.user) {
        this.user = data.session.user;
        await this.onAuthenticated(this.user);
        return;
      }

      // Intentar sesión anónima automática (cero fricción para el IUP)
      if (typeof this.client.auth.signInAnonymously === 'function') {
        const anonRes = await this.client.auth.signInAnonymously();
        if (!anonRes.error && anonRes.data?.user) {
          this.user = anonRes.data.user;
          await this.onAuthenticated(this.user);
          return;
        }
      }

      this.setStatus('needs_auth', 'Listo para iniciar sesión');
    } catch (err) {
      console.warn('Supabase init fallback a modo local:', err?.message || err);
      this.setStatus('needs_auth', 'Modo local (inicia sesión para sincronizar)');
    }
  }

  async onAuthenticated(user) {
    if (!this.client || !this.storeRef) return;
    this.user = user;
    this.setStatus('connected', 'Supabase conectado');

    try {
      await this.syncInitialState(user);
    } catch (err) {
      console.error('Error sincronizando estado inicial con Supabase:', err);
      this.setStatus('error', 'Error de sincronización (respaldo local)');
    }
  }

  async syncInitialState(user) {
    const uid = user.id;
    const localState = this.storeRef.getState();

    // 1. Asegurar perfil
    const { data: existingProfile } = await this.client
      .from('profiles')
      .select('*')
      .eq('id', uid)
      .maybeSingle();

    if (!existingProfile) {
      await this.client.from('profiles').upsert({
        id: uid,
        display_name: localState.profile.display_name,
        participant_code: localState.profile.participant_code,
        settings: localState.settings,
      });
    }

    // 2. Cargar datos remotos del usuario
    const [goalsRes, tasksRes, plantsRes, sessionsRes, reportsRes, speciesRes] = await Promise.all([
      this.client.from('goals').select('*').eq('user_id', uid).order('created_at', { ascending: false }),
      this.client.from('tasks').select('*').eq('user_id', uid).order('created_at', { ascending: false }),
      this.client.from('plants').select('*').eq('user_id', uid).order('unlocked_at', { ascending: false }),
      this.client.from('study_sessions').select('*').eq('user_id', uid).order('created_at', { ascending: false }),
      this.client.from('experiment_reports').select('*').eq('user_id', uid).order('generated_at', { ascending: false }),
      this.client.from('plant_species').select('*'),
    ]);

    const remoteEmpty =
      (goalsRes.data?.length || 0) === 0 &&
      (tasksRes.data?.length || 0) === 0 &&
      (plantsRes.data?.length || 0) === 0 &&
      (sessionsRes.data?.length || 0) === 0;

    const localHasData =
      localState.goals.length > 0 ||
      localState.tasks.length > 0 ||
      localState.plants.length > 0 ||
      localState.study_sessions.length > 0;

    if (remoteEmpty && localHasData) {
      // Subir datos locales previos a la cuenta recién conectada
      await this.pushAllLocalToRemote(uid, localState);
      return;
    }

    if (!remoteEmpty || existingProfile) {
      this.storeRef.hydrateFromRemote({
        profile: existingProfile
          ? {
              id: existingProfile.id,
              display_name: existingProfile.display_name,
              participant_code: existingProfile.participant_code,
              created_at: existingProfile.created_at,
            }
          : { ...localState.profile, id: uid },
        settings: existingProfile?.settings ? { ...localState.settings, ...existingProfile.settings } : localState.settings,
        plant_species: speciesRes.data?.length ? speciesRes.data : localState.plant_species,
        goals: goalsRes.data || [],
        tasks: tasksRes.data || [],
        plants: plantsRes.data || [],
        study_sessions: sessionsRes.data || [],
        experiment_reports: reportsRes.data || [],
      });
    } else {
      this.storeRef.setUserId(uid);
    }
  }

  async pushAllLocalToRemote(uid, state) {
    this.storeRef.setUserId(uid);
    if (state.goals.length > 0) {
      await this.client.from('goals').upsert(
        state.goals.map((g) => ({ ...g, user_id: uid }))
      );
    }
    if (state.tasks.length > 0) {
      await this.client.from('tasks').upsert(
        state.tasks.map((t) => ({ ...t, user_id: uid }))
      );
    }
    if (state.plants.length > 0) {
      await this.client.from('plants').upsert(
        state.plants.map((p) => ({ ...p, user_id: uid })),
        { onConflict: 'user_id,species_id' }
      );
    }
    if (state.study_sessions.length > 0) {
      await this.client.from('study_sessions').upsert(
        state.study_sessions.map((s) => ({ ...s, user_id: uid }))
      );
    }
    if (state.experiment_reports.length > 0) {
      await this.client.from('experiment_reports').upsert(
        state.experiment_reports.map((r) => ({ ...r, user_id: uid })),
        { onConflict: 'session_id' }
      );
    }
  }

  isReady() {
    return Boolean(this.client && this.user?.id);
  }

  async upsertProfile(profile, settings) {
    if (!this.isReady()) return;
    await this.client.from('profiles').upsert({
      id: this.user.id,
      display_name: profile.display_name,
      participant_code: profile.participant_code,
      settings,
    });
  }

  async upsertGoal(goal) {
    if (!this.isReady()) return;
    await this.client.from('goals').upsert({ ...goal, user_id: this.user.id });
  }

  async deleteGoal(goalId) {
    if (!this.isReady()) return;
    await this.client.from('goals').delete().eq('id', goalId).eq('user_id', this.user.id);
  }

  async upsertTask(task) {
    if (!this.isReady()) return;
    await this.client.from('tasks').upsert({ ...task, user_id: this.user.id });
  }

  async deleteTask(taskId) {
    if (!this.isReady()) return;
    await this.client.from('tasks').delete().eq('id', taskId).eq('user_id', this.user.id);
  }

  async upsertPlant(plant) {
    if (!this.isReady()) return;
    await this.client.from('plants').upsert(
      { ...plant, user_id: this.user.id },
      { onConflict: 'user_id,species_id' }
    );
  }

  async upsertSession(session) {
    if (!this.isReady()) return;
    await this.client.from('study_sessions').upsert({ ...session, user_id: this.user.id });
  }

  async insertEvent(event) {
    if (!this.isReady()) return;
    await this.client.from('experiment_events').insert({ ...event, user_id: this.user.id });
  }

  async upsertReport(report) {
    if (!this.isReady()) return;
    await this.client.from('experiment_reports').upsert(
      { ...report, user_id: this.user.id },
      { onConflict: 'session_id' }
    );
  }

  async publishSnippetRun(run) {
    if (!this.client) return { ok: false, reason: 'no_client' };
    try {
      const payload = {
        session_id: run.session_id,
        snippet_type: run.snippet_type,
        snippet_version: run.snippet_version || 'v1.0.0',
        experiment_id: run.experiment_id,
        participant_code: String(run.participant_code || 'P-001').trim().slice(0, 32),
        status: run.status,
        config_seconds: Math.max(0, Math.round(run.config_seconds || 0)),
        planned_seconds: Math.max(0, Math.round(run.planned_seconds || 0)),
        actual_seconds: Math.max(0, Math.round(run.actual_seconds || 0)),
        error_count: Math.max(0, Math.round(run.error_count || 0)),
        tasks_completed: Math.max(0, Math.round(run.tasks_completed || 0)),
        tasks_assigned: Math.max(0, Math.round(run.tasks_assigned || 0)),
        steps_correct_pct: Math.min(100, Math.max(0, Number(run.steps_correct_pct || 0))),
        task_completed: Boolean(run.task_completed),
        incident_note: String(run.incident_note || ''),
        metrics: run.metrics || {},
      };
      const { error } = await this.client.from('snippet_experiment_runs').insert(payload);
      if (error && !String(error.message || '').toLowerCase().includes('duplicate')) {
        console.warn('Error publicando snippet_experiment_runs:', error.message);
        return { ok: false, reason: error.message };
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, reason: err?.message || 'error' };
    }
  }

  async fetchSnippetRuns(snippetType) {
    if (!this.client) return { ok: false, data: [] };
    try {
      const { data, error } = await this.client
        .from('snippet_experiment_runs')
        .select('*')
        .eq('snippet_type', snippetType)
        .order('created_at', { ascending: false })
        .limit(100);
      if (error) {
        console.warn('Error consultando snippet_experiment_runs:', error.message);
        return { ok: false, data: [] };
      }
      return { ok: true, data: data || [] };
    } catch {
      return { ok: false, data: [] };
    }
  }

  subscribeSnippetRuns(snippetType, onInsert) {
    if (!this.client || typeof this.client.channel !== 'function') return null;
    try {
      const channel = this.client
        .channel(`snippet-runs-${snippetType}`)
        .on(
          'postgres_changes',
          {
            event: 'INSERT',
            schema: 'public',
            table: 'snippet_experiment_runs',
            filter: `snippet_type=eq.${snippetType}`,
          },
          (payload) => {
            if (typeof onInsert === 'function' && payload?.new) {
              onInsert(payload.new);
            }
          }
        )
        .subscribe();
      return () => {
        try {
          this.client.removeChannel(channel);
        } catch {
          // ignore cleanup failure
        }
      };
    } catch {
      return null;
    }
  }

  openAuthModal() {
    if (!this.client) {
      showToast('El SDK de Supabase no está disponible sin conexión.', 'error');
      return;
    }

    if (this.user && !this.user.is_anonymous) {
      openModal(
        'Cuenta Supabase conectada',
        `
          <p style="margin-bottom:12px;">Sesión activa como <strong>${escapeHtml(this.user.email || this.user.id)}</strong>.</p>
          <p style="font-size:0.86rem; color:var(--text-secondary);">Tus objetivos, tareas, plantas y sesiones se sincronizan automáticamente con Supabase.</p>
          <div class="modal-actions">
            <button type="button" class="btn btn-outline" id="auth-close">Cerrar</button>
            <button type="button" class="btn btn-danger" id="auth-logout">Cerrar sesión</button>
          </div>
        `,
        (root, close) => {
          root.querySelector('#auth-close')?.addEventListener('click', close);
          root.querySelector('#auth-logout')?.addEventListener('click', async () => {
            await this.client.auth.signOut();
            this.user = null;
            this.setStatus('needs_auth', 'Sesión cerrada (modo local)');
            close();
            showToast('Sesión de Supabase cerrada.');
          });
        }
      );
      return;
    }

    let mode = 'login';
    const renderBody = () => `
      <form id="sb-auth-form" style="display:flex; flex-direction:column; gap:14px;">
        <p style="font-size:0.88rem; color:var(--text-secondary);">
          Inicia sesión o crea una cuenta para guardar tu jardín y tus experimentos en la nube de Supabase.
        </p>
        <div>
          <label class="field-label" for="sb-email">Correo electrónico</label>
          <input id="sb-email" class="input" type="email" required placeholder="tu@correo.com" />
        </div>
        <div>
          <label class="field-label" for="sb-pass">Contraseña (mín. 6 caracteres)</label>
          <input id="sb-pass" class="input" type="password" minlength="6" required placeholder="••••••••" />
        </div>
        <div id="sb-auth-err" class="field-error hidden"></div>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:6px;">
          <button type="button" class="btn btn-ghost btn-sm" id="sb-toggle-mode">
            ¿No tienes cuenta? Regístrate
          </button>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-outline" id="sb-cancel">Cancelar</button>
            <button type="submit" class="btn btn-primary" id="sb-submit">Entrar</button>
          </div>
        </div>
      </form>
    `;

    openModal('Conectar cuenta con Supabase', renderBody(), (root, close) => {
      const form = root.querySelector('#sb-auth-form');
      const toggleBtn = root.querySelector('#sb-toggle-mode');
      const submitBtn = root.querySelector('#sb-submit');
      const errEl = root.querySelector('#sb-auth-err');

      root.querySelector('#sb-cancel')?.addEventListener('click', close);

      toggleBtn?.addEventListener('click', () => {
        mode = mode === 'login' ? 'signup' : 'login';
        toggleBtn.textContent = mode === 'login' ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión';
        submitBtn.textContent = mode === 'login' ? 'Entrar' : 'Crear cuenta';
        errEl.classList.add('hidden');
      });

      form?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = root.querySelector('#sb-email').value.trim();
        const password = root.querySelector('#sb-pass').value;
        errEl.classList.add('hidden');
        submitBtn.disabled = true;

        try {
          const res =
            mode === 'login'
              ? await this.client.auth.signInWithPassword({ email, password })
              : await this.client.auth.signUp({ email, password });

          if (res.error) throw res.error;
          if (res.data?.session?.user) {
            close();
            showToast('Conectado con Supabase.');
          } else {
            errEl.textContent = 'Cuenta creada. Revisa tu correo para confirmar e inicia sesión.';
            errEl.style.color = 'var(--green-dark)';
            errEl.classList.remove('hidden');
          }
        } catch (err) {
          errEl.style.color = 'var(--error)';
          errEl.textContent = err?.message || 'No se pudo autenticar.';
          errEl.classList.remove('hidden');
        } finally {
          submitBtn.disabled = false;
        }
      });
    });
  }
}

const supabaseSync = new SupabaseSyncService();


  // === js/store.js ===
/**
 * Store y Capa de Persistencia Local de MIND GARDEN
 * Modelado exactamente con las tablas definidas en la Sección 10 del PRD
 * (listo para reemplazar por cliente Supabase cuando el proyecto sea conectado).
 */
const STORAGE_KEY = 'mind_garden_iup_v1';
const SNIPPET_VERSION = 'v1.0.0';
const EXPERIMENT_ID = 'exp-invernadero-iup';

const GOAL_CATEGORIES = ['Estudio', 'Creatividad', 'Bienestar', 'Personal', 'Otros'];
const PRIORITIES = ['alta', 'media', 'baja'];

const INITIAL_PLANT_SPECIES = [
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

function generateId() {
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

const store = new MindGardenStore();


  // === js/timer.js ===
/**
 * Motor del Temporizador de Enfoque basado en timestamps reales (PRD 6.3.D y 8.1)
 * Conserva el estado exacto al cambiar de sección o recargar la página.
 */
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

const timerEngine = new FocusTimerEngine();

function formatSecondsClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}


  // === js/views/garden.js ===
/**
 * Sección 1: MI JARDÍN (Dashboard principal + Hero estilo GBIF + Jardín ilustrado interactivo)
 */
function renderGardenView(container, navigate) {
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


  // === js/views/experiment-panel.js ===
/**
 * Panel Experimental Inferior para páginas individuales (semillas.html e invernadero.html)
 * Incluye:
 * 1. (En Semillas) Control de sesión de prueba experimental (Snippet A)
 * 2. Reporte individual de la sesión del participante (PRD 13.1)
 * 3. Reporte comparativo automático incorporando nuevos participantes vía Supabase (PRD 13.2 - 13.3)
 * 4. Contraste de evidencia observada vs. Diseño Experimental entregado (PRD 11.2 - 11.5)
 */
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

function mountExperimentPanel(mountEl, snippetType) {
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

async function refreshRemoteRuns(mountEl, snippetType, notifyToast = true) {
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


  // === js/views/seeds.js ===
/**
 * Sección 2: SEMILLAS DE OBJETIVOS
 * CRUD completo de objetivos y tareas, filtros, buscador, ordenamiento y distinción de completion_method.
 */
const viewFilters = {
  search: '',
  status: 'todos',
  category: 'todas',
  sortBy: 'prioridad',
};

function renderSeedsView(container, navigate) {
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


  // === js/views/greenhouse.js ===
/**
 * Sección 3: INVERNADERO
 * Selección de tarea, configuración, temporizador basado en timestamps,
 * finalización con registro explícito de tarea e instrumentación experimental.
 */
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

function renderGreenhouseView(container, navigate, routeParams = {}) {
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

function updateGreenhouseClockTick(container) {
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


  // === js/views/herbarium.js ===
/**
 * Sección 4: HERBARIO
 * Carrusel destacado inspirado en GBIF + Grilla de 4 columnas con plantas desbloqueadas y bloqueadas.
 */
const herbState = {
  carouselIdx: 0,
  filter: 'todas', // 'todas' | 'desbloqueadas' | 'bloqueadas'
};

function renderHerbariumView(container, navigate) {
  const state = store.getState();
  const speciesList = state.plant_species;
  const unlockedMap = new Map(state.plants.map((p) => [p.species_id, p]));

  if (herbState.carouselIdx >= speciesList.length) herbState.carouselIdx = 0;
  const featured = speciesList[herbState.carouselIdx];
  const featuredPlant = unlockedMap.get(featured.id) || null;

  const visibleSpecies = speciesList.filter((sp) => {
    const isUnlocked = unlockedMap.has(sp.id);
    if (herbState.filter === 'desbloqueadas') return isUnlocked;
    if (herbState.filter === 'bloqueadas') return !isUnlocked;
    return true;
  });

  container.innerHTML = `
    <div class="section-header">
      <div>
        <span class="section-kicker">Colección botánica verificable</span>
        <h1 class="section-title">Herbario</h1>
        <p class="section-subtitle">
          Consulta tus especies desbloqueadas y las condiciones reales necesarias para cultivar nuevas plantas en tu jardín.
        </p>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <span class="badge badge-green">${state.plants.length} de ${speciesList.length} desbloqueadas</span>
      </div>
    </div>

    <!-- Carrusel destacado estilo GBIF ("Uso de datos / Programas") -->
    <section class="gbif-showcase-carousel" aria-label="Especie destacada del Herbario">
      <div class="carousel-media">
        ${renderPlantSVG(featured.id, featuredPlant ? featuredPlant.growth_stage : 5, 175)}
        <span class="badge ${featuredPlant ? 'badge-green' : 'badge-neutral'}" style="margin-top:10px;">
          ${featuredPlant ? `Desbloqueada · Etapa ${featuredPlant.growth_stage}/5` : 'Especie por desbloquear'}
        </span>
      </div>
      <div class="carousel-body">
        <div>
          <span class="section-kicker">${escapeHtml(featured.category)}</span>
          <h2 style="font-size:1.75rem; margin-bottom:10px;">${escapeHtml(featured.name)}</h2>
          <div style="display:flex; align-items:baseline; gap:10px; margin-bottom:12px;">
            <span class="carousel-stat-number">${featuredPlant ? `${featuredPlant.growth_points}` : '0'}</span>
            <span style="color:var(--text-secondary); font-size:0.9rem;">
              ${featuredPlant ? `puntos acumulados (${STAGE_NAMES[featuredPlant.growth_stage]})` : 'puntos · aún bloqueada'}
            </span>
          </div>
          <p style="color:var(--text-secondary); margin-bottom:12px;">${escapeHtml(featured.description)}</p>
          <p style="font-size:0.88rem; background:var(--bg-main); padding:10px 12px; border-radius:8px; border:1px solid var(--border);">
            <strong>Condición de desbloqueo:</strong> ${escapeHtml(featured.unlock_rule.label)}
          </p>
        </div>

        <div class="carousel-controls">
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" data-open-species="${featured.id}">Ver etapas</button>
            <button type="button" class="btn btn-outline btn-sm" id="herb-go-focus">Cultivar en Invernadero</button>
          </div>
          <div style="display:flex; gap:6px; align-items:center;">
            <button type="button" class="btn btn-outline btn-sm" id="carousel-prev" aria-label="Especie anterior">← Anterior</button>
            <span class="mono" style="font-size:0.8rem; color:var(--text-secondary);">${herbState.carouselIdx + 1}/${speciesList.length}</span>
            <button type="button" class="btn btn-outline btn-sm" id="carousel-next" aria-label="Siguiente especie">Siguiente →</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Filtros -->
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
      <h2 style="font-size:1.35rem;">Catálogo de especies</h2>
      <div style="display:flex; gap:8px;">
        <button type="button" class="btn btn-sm ${herbState.filter === 'todas' ? 'btn-dark' : 'btn-outline'}" data-herb-filter="todas">Todas (${speciesList.length})</button>
        <button type="button" class="btn btn-sm ${herbState.filter === 'desbloqueadas' ? 'btn-dark' : 'btn-outline'}" data-herb-filter="desbloqueadas">Desbloqueadas (${state.plants.length})</button>
        <button type="button" class="btn btn-sm ${herbState.filter === 'bloqueadas' ? 'btn-dark' : 'btn-outline'}" data-herb-filter="bloqueadas">Bloqueadas (${speciesList.length - state.plants.length})</button>
      </div>
    </div>

    <!-- Grilla 4 columnas inspirada en GBIF -->
    <div class="herbarium-grid">
      ${
        visibleSpecies.length === 0
          ? `<div class="card empty-state" style="grid-column:1 / -1;"><p>No hay especies en este filtro.</p></div>`
          : visibleSpecies
              .map((sp) => {
                const plant = unlockedMap.get(sp.id);
                const isLocked = !plant;
                return `
                  <article class="card species-card ${isLocked ? 'locked' : ''}" tabindex="0" role="button" data-open-species="${sp.id}">
                    <div class="species-card-art">
                      ${renderPlantSVG(sp.id, plant ? plant.growth_stage : 5, 118)}
                    </div>
                    <div class="species-card-body">
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                        <span class="badge badge-neutral">${escapeHtml(sp.category)}</span>
                        <span class="badge ${isLocked ? 'badge-neutral' : 'badge-green'}">
                          ${isLocked ? 'Bloqueada' : 'Desbloqueada'}
                        </span>
                      </div>
                      <h3 style="font-size:1.1rem; margin-top:4px;">${escapeHtml(sp.name)}</h3>
                      <p style="font-size:0.82rem; color:var(--text-secondary);">
                        ${
                          isLocked
                            ? `Requisito: ${escapeHtml(sp.unlock_rule.label)}`
                            : `Desbloqueada el ${formatShortDate(plant.unlocked_at)} · Etapa ${plant.growth_stage}/5`
                        }
                      </p>
                    </div>
                  </article>
                `;
              })
              .join('')
      }
    </div>
  `;

  // Bindings
  container.querySelector('#carousel-prev')?.addEventListener('click', () => {
    herbState.carouselIdx = (herbState.carouselIdx - 1 + speciesList.length) % speciesList.length;
    renderHerbariumView(container, navigate);
  });
  container.querySelector('#carousel-next')?.addEventListener('click', () => {
    herbState.carouselIdx = (herbState.carouselIdx + 1) % speciesList.length;
    renderHerbariumView(container, navigate);
  });
  container.querySelector('#herb-go-focus')?.addEventListener('click', () => navigate('invernadero'));

  container.querySelectorAll('[data-herb-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      herbState.filter = btn.getAttribute('data-herb-filter');
      renderHerbariumView(container, navigate);
    });
  });

  container.querySelectorAll('[data-open-species]').forEach((el) => {
    const open = () => openSpeciesModal(el.getAttribute('data-open-species'));
    el.addEventListener('click', open);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function openSpeciesModal(speciesId) {
  const state = store.getState();
  const sp = state.plant_species.find((s) => s.id === speciesId);
  if (!sp) return;
  const plant = state.plants.find((p) => p.species_id === sp.id);

  const stagesHtml = [1, 2, 3, 4, 5]
    .map(
      (stage) => `
        <div style="text-align:center; padding:8px; background:var(--bg-main); border-radius:10px; border:1px solid ${
          plant && plant.growth_stage >= stage ? 'var(--green-primary)' : 'var(--border)'
        };">
          ${renderPlantSVG(sp.id, stage, 64)}
          <div style="font-size:0.72rem; font-weight:600; margin-top:4px;">${stage}. ${STAGE_NAMES[stage]}</div>
        </div>
      `
    )
    .join('');

  openModal(
    sp.name,
    `
      <div style="display:flex; flex-direction:column; gap:14px;">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <span class="badge badge-neutral">${escapeHtml(sp.category)}</span>
          <span class="badge ${plant ? 'badge-green' : 'badge-yellow'}">
            ${plant ? `Desbloqueada (${formatShortDate(plant.unlocked_at)})` : 'Aún bloqueada'}
          </span>
        </div>
        <p style="color:var(--text-secondary);">${escapeHtml(sp.description)}</p>
        <div style="background:var(--bg-main); padding:12px; border-radius:var(--radius-md); border:1px solid var(--border); font-size:0.9rem;">
          <div><strong>Condición de desbloqueo:</strong> ${escapeHtml(sp.unlock_rule.label)}</div>
          ${plant?.task_title ? `<div><strong>Logro relacionado:</strong> ${escapeHtml(plant.task_title)}</div>` : ''}
        </div>
        <div>
          <div class="field-label">Etapas de crecimiento (1 a 5)</div>
          <div style="display:grid; grid-template-columns:repeat(5, minmax(0, 1fr)); gap:8px;">
            ${stagesHtml}
          </div>
        </div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="close-sp-modal">Cerrar</button>
      </div>
    `,
    (root, close) => {
      root.querySelector('#close-sp-modal')?.addEventListener('click', close);
    }
  );
}


  // === js/views/evolution.js ===
/**
 * Sección 5: MI EVOLUCIÓN
 * Estadísticas reales, 5 gráficas calculadas sobre datos persistidos y reporte comparativo experimental.
 * (PRD 6.5 y 13.2: prohibido mostrar datos de ejemplo como resultados reales).
 */
const evolFilters = {
  range: '7', // '7' | '30' | 'custom' | 'all'
  startDate: '',
  endDate: '',
};

function renderEvolutionView(container) {
  const state = store.getState();
  const rangeDays = evolFilters.range === '7' ? 7 : evolFilters.range === '30' ? 30 : null;
  const customStart = evolFilters.range === 'custom' ? evolFilters.startDate : null;
  const customEnd = evolFilters.range === 'custom' ? evolFilters.endDate : null;

  const m = store.getRealMetrics(rangeDays, customStart, customEnd);

  // Build daily series (last 7 or 14 days for readability)
  const chartDays = evolFilters.range === '30' ? 14 : 7;
  const dailyBuckets = buildDailyBuckets(state.tasks, state.study_sessions, chartDays);
  const categoryBreakdown = buildCategoryBreakdown(state.tasks);
  const timeCompare = buildEstimatedVsActual(state.tasks, state.study_sessions);

  const validSessions = state.study_sessions.filter((s) => s.status === 'completed');
  const excludedSessions = state.study_sessions.filter((s) => s.status !== 'completed');

  container.innerHTML = `
    <div class="section-header">
      <div>
        <span class="section-kicker">Analítica real de productividad</span>
        <h1 class="section-title">Mi evolución</h1>
        <p class="section-subtitle">
          Todos los indicadores y gráficas se calculan exclusivamente a partir de tus tareas y sesiones registradas.
        </p>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
        <button type="button" class="btn btn-sm ${evolFilters.range === '7' ? 'btn-dark' : 'btn-outline'}" data-range="7">Últimos 7 días</button>
        <button type="button" class="btn btn-sm ${evolFilters.range === '30' ? 'btn-dark' : 'btn-outline'}" data-range="30">Últimos 30 días</button>
        <button type="button" class="btn btn-sm ${evolFilters.range === 'all' ? 'btn-dark' : 'btn-outline'}" data-range="all">Todo</button>
        <button type="button" class="btn btn-sm ${evolFilters.range === 'custom' ? 'btn-dark' : 'btn-outline'}" data-range="custom">Personalizado</button>
      </div>
    </div>

    ${
      evolFilters.range === 'custom'
        ? `
          <div class="card" style="padding:14px; margin-bottom:18px; display:flex; flex-wrap:wrap; gap:12px; align-items:flex-end;">
            <div>
              <label class="field-label" for="evol-start">Desde</label>
              <input id="evol-start" class="input" type="date" value="${escapeHtml(evolFilters.startDate)}" />
            </div>
            <div>
              <label class="field-label" for="evol-end">Hasta</label>
              <input id="evol-end" class="input" type="date" value="${escapeHtml(evolFilters.endDate)}" />
            </div>
          </div>
        `
        : ''
    }

    <!-- 6 Indicadores principales (PRD 6.5.A) -->
    <div class="metrics-6-grid">
      ${renderMetricCard('Tareas completadas', m.tasksCompleted, `${m.completionPct}% del total`)}
      ${renderMetricCard('Tareas pendientes', m.tasksPending, 'En espera de ejecución')}
      ${renderMetricCard('Objetivos completados', m.goalsCompleted, `De ${m.goalsTotal} objetivos`)}
      ${renderMetricCard('Sesiones válidas', m.validSessionsCount, `Tasa de finalización: ${m.sessionCompletionRate}%`)}
      ${renderMetricCard('Minutos de enfoque', m.totalFocusMinutes, `Promedio: ${m.avgSessionMinutes} min/sesión`)}
      ${renderMetricCard('Plantas desbloqueadas', `${m.plantsUnlockedCount}/${m.totalSpeciesCount}`, `Desviación prom.: ${m.avgDeviationMinutes >= 0 ? '+' : ''}${m.avgDeviationMinutes} min`)}
    </div>

    <!-- 5 Gráficas reales (PRD 6.5.B) -->
    <div class="charts-grid">
      <div class="card">
        <h3 style="font-size:1.15rem; margin-bottom:4px;">1. Tareas completadas por día</h3>
        <p style="font-size:0.82rem; color:var(--text-secondary);">Últimos ${chartDays} días</p>
        ${renderVerticalBarChart(dailyBuckets.map((d) => ({ label: d.label, value: d.tasksCompleted })), '')}
      </div>

      <div class="card">
        <h3 style="font-size:1.15rem; margin-bottom:4px;">2. Minutos de enfoque por día</h3>
        <p style="font-size:0.82rem; color:var(--text-secondary);">Solo sesiones válidas finalizadas</p>
        ${renderVerticalBarChart(dailyBuckets.map((d) => ({ label: d.label, value: d.focusMinutes })), 'terracotta')}
      </div>

      <div class="card">
        <h3 style="font-size:1.15rem; margin-bottom:12px;">3. Distribución de tareas por categoría</h3>
        ${
          categoryBreakdown.total === 0
            ? '<p style="color:var(--text-secondary); font-size:0.9rem;">Aún no hay tareas registradas.</p>'
            : `<div style="display:flex; flex-direction:column; gap:10px;">
                ${categoryBreakdown.items
                  .map(
                    (c) => `
                      <div>
                        <div style="display:flex; justify-content:space-between; font-size:0.84rem; margin-bottom:4px;">
                          <span>${escapeHtml(c.category)}</span>
                          <strong>${c.count} (${c.pct}%)</strong>
                        </div>
                        <div class="progress-track">
                          <div class="progress-fill" style="width:${c.pct}%"></div>
                        </div>
                      </div>
                    `
                  )
                  .join('')}
              </div>`
        }
      </div>

      <div class="card">
        <h3 style="font-size:1.15rem; margin-bottom:12px;">4. Tiempo estimado vs. tiempo real</h3>
        ${
          timeCompare.count === 0
            ? '<p style="color:var(--text-secondary); font-size:0.9rem;">Completa al menos una sesión válida para comparar tiempo programado contra real.</p>'
            : `
              <div style="display:flex; flex-direction:column; gap:12px;">
                <div>
                  <div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:4px;">
                    <span>Total programado (${timeCompare.count} sesiones)</span>
                    <strong class="mono">${timeCompare.plannedMin} min</strong>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill" style="width:${timeCompare.plannedPct}%; background:var(--yellow-soft);"></div>
                  </div>
                </div>
                <div>
                  <div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:4px;">
                    <span>Total real registrado</span>
                    <strong class="mono">${timeCompare.actualMin} min</strong>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill" style="width:${timeCompare.actualPct}%;"></div>
                  </div>
                </div>
                <p style="font-size:0.84rem; color:var(--text-secondary);">
                  Desviación acumulada: <strong>${timeCompare.deviationMin >= 0 ? '+' : ''}${timeCompare.deviationMin} min</strong>
                </p>
              </div>
            `
        }
      </div>

      <div class="card" style="grid-column:1 / -1;">
        <h3 style="font-size:1.15rem; margin-bottom:10px;">5. Evolución de sesiones (completadas vs. canceladas)</h3>
        ${
          state.study_sessions.length === 0
            ? '<p style="color:var(--text-secondary); font-size:0.9rem;">Sin sesiones registradas todavía.</p>'
            : `
              <div style="display:flex; flex-wrap:wrap; gap:18px; align-items:center;">
                <div style="flex:1; min-width:220px;">
                  <div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:6px;">
                    <span>Sesiones válidas completadas: <strong>${validSessions.length}</strong></span>
                    <span>Sesiones canceladas/incompletas: <strong>${excludedSessions.length}</strong></span>
                  </div>
                  <div class="progress-track" style="height:14px; display:flex;">
                    <div style="width:${m.sessionCompletionRate}%; background:var(--green-primary); height:100%;"></div>
                    <div style="width:${100 - m.sessionCompletionRate}%; background:var(--error); opacity:0.65; height:100%;"></div>
                  </div>
                </div>
              </div>
            `
        }
      </div>
    </div>

    <!-- Reporte comparativo automático (PRD 13.2) -->
    <section class="card">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px;">
        <div>
          <span class="section-kicker">Product Performance</span>
          <h2 style="font-size:1.35rem;">Reporte comparativo experimental</h2>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <span class="badge badge-green">Muestra válida: n = ${validSessions.length}</span>
          <span class="badge badge-neutral">Excluidas/Canceladas: ${excludedSessions.length}</span>
        </div>
      </div>

      ${
        state.experiment_reports.length === 0
          ? '<p style="color:var(--text-secondary);">Aún no existen reportes de sesiones experimentales. Ejecuta una sesión en el Invernadero para generar evidencia real.</p>'
          : `
            <div class="data-table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Participante</th>
                    <th>Versión</th>
                    <th>Fecha</th>
                    <th>Estado</th>
                    <th>Config (s)</th>
                    <th>Programado vs Real</th>
                    <th>Errores</th>
                    <th>Tarea completada</th>
                  </tr>
                </thead>
                <tbody>
                  ${state.experiment_reports
                    .map((rep) => {
                      const rm = rep.metrics || {};
                      const isValid = rm.status === 'completed';
                      return `
                        <tr>
                          <td class="mono">${escapeHtml(rep.participant_code)}</td>
                          <td class="mono">${escapeHtml(rep.snippet_version)}</td>
                          <td>${formatDateTime(rep.generated_at)}</td>
                          <td>
                            <span class="badge ${isValid ? 'badge-green' : 'badge-error'}">
                              ${isValid ? 'Válida' : 'Cancelada (excluida)'}
                            </span>
                          </td>
                          <td class="mono">${rm.config_seconds ?? 0}s</td>
                          <td class="mono">${Math.round((rm.planned_seconds || 0) / 60)}m / ${Math.round(((rm.actual_seconds || 0) / 60) * 10) / 10}m</td>
                          <td class="mono">${rm.error_count ?? 0}</td>
                          <td>${rm.task_completed ? 'Sí' : 'No'}</td>
                        </tr>
                      `;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>
          `
      }
    </section>
  `;

  container.querySelectorAll('[data-range]').forEach((btn) => {
    btn.addEventListener('click', () => {
      evolFilters.range = btn.getAttribute('data-range');
      renderEvolutionView(container);
    });
  });

  container.querySelector('#evol-start')?.addEventListener('change', (e) => {
    evolFilters.startDate = e.target.value;
    renderEvolutionView(container);
  });
  container.querySelector('#evol-end')?.addEventListener('change', (e) => {
    evolFilters.endDate = e.target.value;
    renderEvolutionView(container);
  });
}

function renderMetricCard(label, value, sub) {
  return `
    <div class="card" style="padding:16px 18px;">
      <div style="font-size:0.82rem; color:var(--text-secondary);">${escapeHtml(label)}</div>
      <div style="font-family:var(--font-display); font-size:1.75rem; font-weight:700; color:var(--green-dark); margin:4px 0;">${value}</div>
      <div style="font-size:0.78rem; color:var(--text-secondary);">${escapeHtml(sub)}</div>
    </div>
  `;
}

function renderVerticalBarChart(items, barClass) {
  const maxVal = Math.max(0, ...items.map((i) => i.value));
  if (maxVal === 0) {
    return '<div style="height:160px; display:flex; align-items:center; justify-content:center; color:var(--text-secondary); font-size:0.88rem;">Sin actividad registrada en este periodo.</div>';
  }
  return `
    <div class="chart-bars">
      ${items
        .map((item) => {
          const h = Math.round((item.value / maxVal) * 100);
          return `
            <div class="chart-bar-col">
              <span class="chart-bar-val">${item.value}</span>
              <div class="chart-bar ${barClass}" style="height:${Math.max(4, h)}%"></div>
              <span class="chart-bar-label">${escapeHtml(item.label)}</span>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function toLocalDateKey(dateInput) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function buildDailyBuckets(tasks, sessions, daysCount) {
  const buckets = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = daysCount - 1; i >= 0; i--) {
    const d = new Date(today.getTime() - i * 86400000);
    const key = toLocalDateKey(d);
    const label = d.toLocaleDateString('es-MX', { day: '2-digit', month: '2-digit' });

    const tasksCompleted = tasks.filter(
      (t) => t.status === 'completada' && t.completed_at && toLocalDateKey(t.completed_at) === key
    ).length;

    const focusMinutes = Math.round(
      sessions
        .filter((s) => s.status === 'completed' && toLocalDateKey(s.ended_at || s.created_at) === key)
        .reduce((acc, s) => acc + (s.actual_seconds || 0), 0) / 60
    );

    buckets.push({ key, label, tasksCompleted, focusMinutes });
  }
  return buckets;
}

function buildCategoryBreakdown(tasks) {
  const total = tasks.length;
  const items = GOAL_CATEGORIES.map((cat) => {
    const count = tasks.filter((t) => t.category === cat).length;
    return {
      category: cat,
      count,
      pct: total > 0 ? Math.round((count / total) * 100) : 0,
    };
  }).filter((i) => i.count > 0);
  return { total, items };
}

function buildEstimatedVsActual(_tasks, sessions) {
  const valid = sessions.filter((s) => s.status === 'completed');
  if (valid.length === 0) return { count: 0 };
  const plannedMin = Math.round(valid.reduce((acc, s) => acc + (s.planned_seconds || 0), 0) / 60);
  const actualMin = Math.round(valid.reduce((acc, s) => acc + (s.actual_seconds || 0), 0) / 60);
  const max = Math.max(1, plannedMin, actualMin);
  return {
    count: valid.length,
    plannedMin,
    actualMin,
    plannedPct: Math.round((plannedMin / max) * 100),
    actualPct: Math.round((actualMin / max) * 100),
    deviationMin: actualMin - plannedMin,
  };
}


  // === js/views/settings-modal.js ===
/**
 * Modal de Configuración (PRD Sección 7)
 */
function openSettingsModal() {
  const state = store.getState();

  const body = `
    <form id="settings-form" style="display:flex; flex-direction:column; gap:14px;">
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <div>
          <label class="field-label" for="cfg-name">Nombre visible o alias</label>
          <input id="cfg-name" class="input" type="text" maxlength="40" value="${escapeHtml(state.profile.display_name)}" required />
        </div>
        <div>
          <label class="field-label" for="cfg-code">Código de participante</label>
          <input id="cfg-code" class="input mono" type="text" maxlength="20" value="${escapeHtml(state.profile.participant_code)}" required />
        </div>
      </div>

      <div>
        <label class="field-label" for="cfg-duration">Duración predeterminada del temporizador (minutos)</label>
        <select id="cfg-duration" class="select">
          ${[15, 25, 45, 60]
            .map(
              (m) =>
                `<option value="${m}" ${state.settings.default_duration_minutes === m ? 'selected' : ''}>${m} minutos</option>`
            )
            .join('')}
        </select>
      </div>

      <div style="display:flex; flex-direction:column; gap:10px; background:var(--bg-main); padding:14px; border-radius:var(--radius-md); border:1px solid var(--border);">
        <label style="display:flex; align-items:center; justify-content:space-between; cursor:pointer;">
          <span>Sonido suave al finalizar temporizador</span>
          <input id="cfg-sound" type="checkbox" ${state.settings.sound_enabled ? 'checked' : ''} />
        </label>
        <label style="display:flex; align-items:center; justify-content:space-between; cursor:pointer;">
          <span>Animaciones de crecimiento del jardín</span>
          <input id="cfg-anim" type="checkbox" ${state.settings.animations_enabled ? 'checked' : ''} />
        </label>
        <div style="display:flex; align-items:center; justify-content:space-between; color:var(--text-secondary); font-size:0.88rem;">
          <span>Tema visual</span>
          <span class="badge badge-green">Claro natural (activo)</span>
        </div>
      </div>

      <div style="background:var(--green-light); padding:12px 14px; border-radius:var(--radius-md); font-size:0.84rem; color:var(--green-dark);">
        <strong>Privacidad y captura de datos:</strong>
        <p style="margin-top:4px;">
          MIND GARDEN registra objetivos, tareas, marcas de tiempo de sesiones de enfoque (${state.study_sessions.length} guardadas), eventos del experimento (${state.experiment_events.length} eventos) y reportes automáticos localmente en tu navegador, sin solicitar datos personales innecesarios.
        </p>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding-top:6px;">
        <button type="button" class="btn btn-outline btn-sm" style="color:var(--error); border-color:var(--error);" id="cfg-reset-data">
          Reiniciar datos locales
        </button>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-outline" id="cfg-cancel">Cancelar</button>
          <button type="submit" class="btn btn-primary">Guardar preferencias</button>
        </div>
      </div>
    </form>
  `;

  openModal('Configuración de MIND GARDEN', body, (root, close) => {
    root.querySelector('#cfg-cancel')?.addEventListener('click', close);

    root.querySelector('#cfg-reset-data')?.addEventListener('click', () => {
      if (window.confirm('¿Seguro que deseas borrar todos los objetivos, tareas, plantas y sesiones guardadas localmente?')) {
        store.resetAllData();
        close();
        showToast('Datos locales reiniciados.');
      }
    });

    root.querySelector('#settings-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      store.updateSettings({
        display_name: root.querySelector('#cfg-name').value,
        participant_code: root.querySelector('#cfg-code').value,
        default_duration_minutes: Number(root.querySelector('#cfg-duration').value),
        sound_enabled: root.querySelector('#cfg-sound').checked,
        animations_enabled: root.querySelector('#cfg-anim').checked,
      });
      close();
      showToast('Preferencias guardadas.');
    });
  });
}


  // === js/app.js ===
/**
 * Controlador principal de MIND GARDEN
 * Gestiona el menú de 5 secciones independientes, estado global reactivo y sincronización del temporizador.
 */
const ROUTES = ['jardin', 'semillas', 'invernadero', 'herbario', 'evolucion'];

function getOnlySection() {
  const sec = document.body?.dataset?.onlySection || '';
  return ROUTES.includes(sec) ? sec : null;
}

let currentRoute = 'jardin';
let pendingRouteParams = {};

function parseRouteFromHash() {
  const locked = getOnlySection();
  if (locked) return locked;
  const hash = (window.location.hash || '').replace(/^#\/?/, '').trim();
  return ROUTES.includes(hash) ? hash : 'jardin';
}

function navigate(route, params = {}) {
  const locked = getOnlySection();
  const target = locked || (ROUTES.includes(route) ? route : 'jardin');
  pendingRouteParams = params || {};
  currentRoute = target;
  if (!locked && window.location.hash !== `#/${target}`) {
    window.location.hash = `#/${target}`;
  } else {
    renderApp();
  }
}

window.__mgNavigate = navigate;

function syncChrome() {
  const state = store.getState();

  // Animations toggle
  document.body.classList.toggle('no-animations', !state.settings.animations_enabled);

  // Topbar info
  const greetEl = document.getElementById('topbar-greeting');
  if (greetEl) greetEl.textContent = `Hola, ${state.profile.display_name}`;

  const dateEl = document.getElementById('topbar-date');
  if (dateEl) {
    const now = new Date();
    dateEl.textContent = now.toLocaleDateString('es-MX', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
    dateEl.setAttribute('datetime', now.toISOString().slice(0, 10));
  }

  const badgeEl = document.getElementById('topbar-participant-badge');
  if (badgeEl) badgeEl.textContent = state.profile.participant_code;

  // Active nav highlight (sidebar + mobile nav)
  document.querySelectorAll('[data-route]').forEach((el) => {
    const isActive = el.getAttribute('data-route') === currentRoute;
    el.classList.toggle('active', isActive);
    if (isActive) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });

  syncTimerIndicators();
}

function syncTimerIndicators() {
  const snap = timerEngine.getSnapshot();
  const isLive = snap.status === 'running' || snap.status === 'paused';

  const topChip = document.getElementById('topbar-active-timer');
  const topText = document.getElementById('topbar-timer-text');
  const sidePill = document.getElementById('sidebar-timer-dot');

  if (topChip && topText) {
    topChip.classList.toggle('hidden', !isLive);
    topText.textContent = formatSecondsClock(snap.remainingSeconds);
  }
  if (sidePill) {
    sidePill.classList.toggle('hidden', !isLive);
  }
}

function renderApp() {
  syncChrome();
  const main = document.getElementById('main-content');
  if (!main) return;

  const params = pendingRouteParams;
  pendingRouteParams = {};

  if (currentRoute === 'jardin') renderGardenView(main, navigate);
  else if (currentRoute === 'semillas') renderSeedsView(main, navigate);
  else if (currentRoute === 'invernadero') renderGreenhouseView(main, navigate, params);
  else if (currentRoute === 'herbario') renderHerbariumView(main, navigate);
  else if (currentRoute === 'evolucion') renderEvolutionView(main, navigate);

  main.scrollTop = 0;
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function init() {
  currentRoute = parseRouteFromHash();
  // Navigation clicks
  document.querySelectorAll('[data-route]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.getAttribute('data-route'));
    });
  });

  document.getElementById('topbar-active-timer')?.addEventListener('click', () => {
    navigate('invernadero');
  });

  document.getElementById('btn-open-settings-sidebar')?.addEventListener('click', openSettingsModal);
  document.getElementById('btn-open-settings-top')?.addEventListener('click', openSettingsModal);
  document.getElementById('btn-supabase-auth')?.addEventListener('click', () => {
    supabaseSync.openAuthModal();
  });

  window.addEventListener('hashchange', () => {
    currentRoute = parseRouteFromHash();
    renderApp();
  });

  // Re-render current section when store mutates
  store.subscribe(() => {
    renderApp();
  });

  // Lightweight 500ms tick updates only clocks (no DOM rebuild)
  timerEngine.subscribe(() => {
    syncTimerIndicators();
    if (currentRoute === 'invernadero') {
      const main = document.getElementById('main-content');
      if (main) updateGreenhouseClockTick(main);
    }
  });

  renderApp();

  supabaseSync.init(store, ({ status, message, user }) => {
    const subEl = document.getElementById('sidebar-sync-sub');
    if (subEl) subEl.textContent = message;
    const authBtn = document.getElementById('btn-supabase-auth');
    if (authBtn) {
      if (status === 'connected' && user && !user.is_anonymous) {
        authBtn.textContent = user.email ? user.email.split('@')[0] : 'Cuenta activa';
        authBtn.classList.remove('btn-outline');
        authBtn.classList.add('btn-secondary');
      } else if (status === 'connected') {
        authBtn.textContent = 'Nube activa';
        authBtn.classList.remove('btn-outline');
        authBtn.classList.add('btn-secondary');
      } else {
        authBtn.textContent = 'Iniciar sesión';
        authBtn.classList.add('btn-outline');
        authBtn.classList.remove('btn-secondary');
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', init);

})();
