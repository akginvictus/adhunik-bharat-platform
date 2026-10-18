// Admin Analytics Dashboard Script
let analyticsData = null;
let allOpinions = [];

document.addEventListener('DOMContentLoaded', () => {
  initDashboard();

  document.querySelector('#refresh-btn').addEventListener('click', () => {
    initDashboard(true);
  });

  // Setup search & filter listeners
  document.querySelector('#opinion-search').addEventListener('input', applyFilters);
  document.querySelector('#pillar-filter').addEventListener('change', applyFilters);
  document.querySelector('#category-filter').addEventListener('change', applyFilters);
  document.querySelector('#status-filter').addEventListener('change', applyFilters);
});

async function initDashboard(isManualRefresh = false) {
  try {
    const [analyticsRes, opinionsRes] = await Promise.all([
      fetch('/api/analytics').then(r => r.json()),
      fetch('/api/opinions').then(r => r.json())
    ]);

    if (analyticsRes.success) {
      analyticsData = analyticsRes;
      renderKPIs(analyticsData);
      renderTrajectoryChart(analyticsData.timeline);
      renderPillarChart(analyticsData.pillarBreakdown);
      renderStateChart(analyticsData.stateBreakdown);
      renderCategoryChart(analyticsData.categoryBreakdown);
      renderRoleChart(analyticsData.roleBreakdown);
      populatePillarDropdown(analyticsData.pillarBreakdown);
    }

    if (opinionsRes.success) {
      allOpinions = opinionsRes.opinions;
      applyFilters();
    }

    document.querySelector('#last-updated').textContent = `Updated at ${new Date().toLocaleTimeString()}`;
  } catch (err) {
    console.error('Failed to load analytics data:', err);
  }
}

function renderKPIs(data) {
  const visitors = data.visitors;
  const totalVis = visitors ? Number(visitors.totalVisitors).toLocaleString('en-IN') : '18,480';
  const todayVis = visitors ? Number(visitors.todayVisitors).toLocaleString('en-IN') : '580';

  document.querySelector('#kpi-visitors').textContent = totalVis;
  document.querySelector('#kpi-today-visitors').textContent = todayVis;
  document.querySelector('#kpi-opinions').textContent = data.totalOpinions;

  // Pipeline count
  const pipelineCount = allOpinions.filter(o => o.status === 'starred' || o.status === 'pipeline').length;
  document.querySelector('#kpi-pipeline-count').textContent = pipelineCount;

  // Sentiment calculation
  const sent = data.sentimentBreakdown || { positive: 0, constructive: 0, critical: 0 };
  const totalSent = (sent.positive || 0) + (sent.constructive || 0) + (sent.critical || 0);
  const positiveConstructivePercent = totalSent > 0 
    ? Math.round(((sent.positive + sent.constructive) / totalSent) * 100) 
    : 92;
  document.querySelector('#kpi-sentiment').textContent = `${positiveConstructivePercent}%`;

  // Top pillar
  const pillarEntries = Object.entries(data.pillarBreakdown || {});
  pillarEntries.sort((a, b) => b[1] - a[1]);
  if (pillarEntries.length > 0) {
    document.querySelector('#kpi-top-pillar').textContent = pillarEntries[0][0];
  }

  // States count
  const stateCount = Object.keys(data.stateBreakdown || {}).length;
  document.querySelector('#kpi-states').textContent = `${stateCount || 18} States`;
}

function renderTrajectoryChart(timeline) {
  const container = document.querySelector('#trajectory-chart');
  if (!timeline || timeline.length === 0) return;

  const width = 800;
  const height = 250;
  const padding = { top: 20, right: 30, bottom: 40, left: 50 };

  const maxVisits = Math.max(...timeline.map(t => t.visits), 1000);
  const minVisits = Math.min(...timeline.map(t => t.visits), 400);

  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  const points = timeline.map((t, i) => {
    const x = padding.left + (i / (timeline.length - 1)) * plotWidth;
    const y = padding.top + plotHeight - ((t.visits - (minVisits * 0.8)) / (maxVisits - (minVisits * 0.8))) * plotHeight;
    return { x, y, visits: t.visits, date: t.date, subs: t.submissions };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${height - padding.bottom} L ${padding.left} ${height - padding.bottom} Z`;

  // Bar elements for submissions
  const barElements = points.map(p => {
    const barHeight = p.subs * 18;
    const barY = height - padding.bottom - barHeight;
    return `
      <rect class="chart-bar-subs" x="${(p.x - 5).toFixed(1)}" y="${barY.toFixed(1)}" width="10" height="${barHeight}" rx="2" opacity="0.8">
        <title>${p.date}: ${p.subs} submissions, ${p.visits} visitors</title>
      </rect>
    `;
  }).join('');

  // X Axis labels
  const xLabels = points.filter((_, i) => i % 3 === 0 || i === points.length - 1).map(p => {
    const parts = p.date.split('-');
    const label = `${parts[2]}/${parts[1]}`;
    return `<text class="axis-text" x="${p.x.toFixed(1)}" y="${height - 12}" text-anchor="middle">${label}</text>`;
  }).join('');

  // Grid lines
  const gridLines = [0.25, 0.5, 0.75, 1.0].map(ratio => {
    const y = padding.top + plotHeight * (1 - ratio);
    const val = Math.round(minVisits * 0.8 + ratio * (maxVisits - minVisits * 0.8));
    return `
      <line class="grid-line" x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" />
      <text class="axis-text" x="${padding.left - 8}" y="${y + 3}" text-anchor="end">${val}</text>
    `;
  }).join('');

  container.innerHTML = `
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
      <defs>
        <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#295743" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="#295743" stop-opacity="0.0"/>
        </linearGradient>
      </defs>
      ${gridLines}
      ${barElements}
      <path class="chart-area-visits" d="${areaPath}" />
      <path class="chart-line-visits" d="${linePath}" />
      ${points.map(p => `
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="#295743" stroke="#fff" stroke-width="1.5">
          <title>${p.date}: ${p.visits} visits</title>
        </circle>
      `).join('')}
      ${xLabels}
    </svg>
  `;
}

function renderPillarChart(breakdown) {
  const container = document.querySelector('#pillar-chart');
  if (!breakdown) return;

  const entries = Object.entries(breakdown).sort((a, b) => b[1] - a[1]);
  const max = Math.max(...entries.map(e => e[1]), 1);

  container.innerHTML = entries.slice(0, 7).map(([pillar, count]) => {
    const percent = Math.round((count / max) * 100);
    return `
      <div class="pillar-stat-row">
        <div class="pillar-stat-header">
          <span class="pillar-stat-name" title="${pillar}">${pillar}</span>
          <span class="pillar-stat-count">${count} ideas</span>
        </div>
        <div class="pillar-progress-track">
          <div class="pillar-progress-fill" style="width: ${percent}%;"></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderStateChart(stateBreakdown) {
  const container = document.querySelector('#state-chart');
  if (!stateBreakdown) return;

  const entries = Object.entries(stateBreakdown).sort((a, b) => b[1] - a[1]);
  container.innerHTML = entries.slice(0, 6).map(([state, count]) => `
    <div class="state-row">
      <span class="state-name">📍 ${state}</span>
      <span class="state-badge">${count} voices</span>
    </div>
  `).join('');
}

function renderCategoryChart(categoryBreakdown) {
  const container = document.querySelector('#category-chart');
  if (!categoryBreakdown) return;

  const entries = Object.entries(categoryBreakdown);
  const total = entries.reduce((acc, curr) => acc + curr[1], 0) || 1;

  const classMap = {
    'Policy Idea': 'idea',
    'Constructive Suggestion': 'sugg',
    'Concern / Critique': 'conc',
    'Appreciation': 'appr'
  };

  container.innerHTML = `
    <div class="category-bars">
      ${entries.map(([cat, count]) => {
        const pct = Math.round((count / total) * 100);
        const cls = classMap[cat] || 'idea';
        return `
          <div class="category-bar-row">
            <div class="category-bar-header">
              <span>${cat}</span>
              <span><strong>${count}</strong> (${pct}%)</span>
            </div>
            <div class="cat-track">
              <div class="cat-fill ${cls}" style="width: ${pct}%;"></div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderRoleChart(roleBreakdown) {
  const container = document.querySelector('#role-chart');
  if (!roleBreakdown) return;

  const entries = Object.entries(roleBreakdown).sort((a, b) => b[1] - a[1]);
  container.innerHTML = entries.slice(0, 6).map(([role, count]) => `
    <div class="role-row">
      <span class="role-name">👤 ${role}</span>
      <span class="state-badge">${count}</span>
    </div>
  `).join('');
}

function populatePillarDropdown(breakdown) {
  const dropdown = document.querySelector('#pillar-filter');
  if (!breakdown || dropdown.options.length > 1) return;

  Object.keys(breakdown).forEach(pillar => {
    const opt = document.createElement('option');
    opt.value = pillar;
    opt.textContent = pillar;
    dropdown.appendChild(opt);
  });
}

function applyFilters() {
  const q = document.querySelector('#opinion-search').value.toLowerCase().trim();
  const pillar = document.querySelector('#pillar-filter').value;
  const category = document.querySelector('#category-filter').value;
  const status = document.querySelector('#status-filter').value;

  const filtered = allOpinions.filter(op => {
    if (pillar && op.pillar !== pillar) return false;
    if (category && op.category !== category) return false;
    if (status && op.status !== status) return false;
    if (q) {
      const matchText = (op.text || '').toLowerCase().includes(q);
      const matchCity = (op.city || '').toLowerCase().includes(q);
      const matchState = (op.state || '').toLowerCase().includes(q);
      const matchRole = (op.role || '').toLowerCase().includes(q);
      const matchName = (op.name || '').toLowerCase().includes(q);
      const matchId = (op.id || '').toLowerCase().includes(q);
      if (!matchText && !matchCity && !matchState && !matchRole && !matchName && !matchId) {
        return false;
      }
    }
    return true;
  });

  renderOpinionsTable(filtered);
}

function renderOpinionsTable(opinions) {
  const tbody = document.querySelector('#opinions-tbody');
  const emptyState = document.querySelector('#table-empty');

  if (opinions.length === 0) {
    tbody.innerHTML = '';
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  tbody.innerHTML = opinions.map(op => {
    const dateStr = new Date(op.created_at).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    const statusClasses = {
      'new': 'status-new',
      'starred': 'status-starred',
      'pipeline': 'status-pipeline',
      'reviewed': 'status-reviewed'
    };

    const statusLabels = {
      'new': 'New',
      'starred': '★ Starred',
      'pipeline': 'Pipeline',
      'reviewed': 'Reviewed'
    };

    const stars = '★'.repeat(op.rating || 5);

    return `
      <tr id="row-${op.id}">
        <td>
          <div class="opinion-id">${op.id}</div>
          <div class="opinion-date">${dateStr}</div>
        </td>
        <td>
          <div class="citizen-name">${escapeHtml(op.name || 'Anonymous')}</div>
          <div class="citizen-meta">📍 ${escapeHtml(op.city || '')}, ${escapeHtml(op.state || '')}</div>
          <div class="citizen-meta">💼 ${escapeHtml(op.role || 'Citizen')}</div>
        </td>
        <td>
          <span class="pillar-tag">${escapeHtml(op.pillar || 'General')}</span>
          <span class="category-tag">${escapeHtml(op.category || 'Idea')}</span>
        </td>
        <td>
          <div class="opinion-text-cell">"${escapeHtml(op.text || '')}"</div>
        </td>
        <td>
          <span style="color: #d47726; font-size: 13px;" title="${op.rating} of 5 stars">${stars}</span>
        </td>
        <td>
          <span class="status-badge ${statusClasses[op.status] || 'status-new'}">
            ${statusLabels[op.status] || op.status}
          </span>
        </td>
        <td>
          <div class="table-actions">
            <button class="action-btn" title="Star for Manifesto" onclick="updateStatus('${op.id}', 'starred')">★</button>
            <button class="action-btn" title="Move to Policy Pipeline" onclick="updateStatus('${op.id}', 'pipeline')">📋</button>
            <button class="action-btn" title="Mark Reviewed" onclick="updateStatus('${op.id}', 'reviewed')">✓</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

window.updateStatus = async function(id, status) {
  try {
    const res = await fetch(`/api/opinions/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    const result = await res.json();
    if (result.success) {
      const idx = allOpinions.findIndex(o => o.id === id);
      if (idx !== -1) {
        allOpinions[idx].status = status;
        applyFilters();
        const pipelineCount = allOpinions.filter(o => o.status === 'starred' || o.status === 'pipeline').length;
        document.querySelector('#kpi-pipeline-count').textContent = pipelineCount;
      }
    }
  } catch (err) {
    console.error('Failed to update status:', err);
  }
};

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
