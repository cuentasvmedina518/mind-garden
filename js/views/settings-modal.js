/**
 * Modal de Configuración (PRD Sección 7)
 */

import { store } from '../store.js';
import { escapeHtml, openModal, showToast } from '../ui.js';

export function openSettingsModal() {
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
