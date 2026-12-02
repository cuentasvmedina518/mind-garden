/**
 * Sección 4: HERBARIO
 * Carrusel destacado inspirado en GBIF + Grilla de 4 columnas con plantas desbloqueadas y bloqueadas.
 */

import { store } from '../store.js';
import { renderPlantSVG, STAGE_NAMES } from '../svg-plants.js';
import { escapeHtml, formatShortDate, openModal } from '../ui.js';

const herbState = {
  carouselIdx: 0,
  filter: 'todas', // 'todas' | 'desbloqueadas' | 'bloqueadas'
};

export function renderHerbariumView(container, navigate) {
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
