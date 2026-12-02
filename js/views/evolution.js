/**
 * Sección 5: MI EVOLUCIÓN
 * Estadísticas reales, 5 gráficas calculadas sobre datos persistidos y reporte comparativo experimental.
 * (PRD 6.5 y 13.2: prohibido mostrar datos de ejemplo como resultados reales).
 */

import { store, GOAL_CATEGORIES } from '../store.js';
import { escapeHtml, formatDateTime } from '../ui.js';

const evolFilters = {
  range: '7', // '7' | '30' | 'custom' | 'all'
  startDate: '',
  endDate: '',
};

export function renderEvolutionView(container) {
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
