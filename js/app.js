/**
 * Controlador principal de MIND GARDEN
 * Gestiona el menú de 5 secciones independientes, estado global reactivo y sincronización del temporizador.
 */

import { store } from './store.js';
import { supabaseSync } from './supabase-sync.js';
import { timerEngine, formatSecondsClock } from './timer.js';
import { renderGardenView } from './views/garden.js';
import { renderSeedsView } from './views/seeds.js';
import { renderGreenhouseView, updateGreenhouseClockTick } from './views/greenhouse.js';
import { renderHerbariumView } from './views/herbarium.js';
import { renderEvolutionView } from './views/evolution.js';
import { openSettingsModal } from './views/settings-modal.js';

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

export function navigate(route, params = {}) {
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
