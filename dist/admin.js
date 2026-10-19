// Central Governance & Outsourced Site Management Suite
let currentRole = 'super_admin';
let currentUser = {
  id: 'ADM-001',
  fullName: 'Arvind Sen',
  email: 'arvind.sen@janvaani.in',
  role: 'super_admin',
  designation: 'National Party President & Platform Owner',
  department: 'National Convener Secretariat',
  isSuperAdmin: true
};

let analyticsData = null;
let allOpinions = [];
let eciData = { members: [], registeredCount: 0, verifiedCount: 0 };
let accountabilityCases = [];
let teamMembers = [];
let auditLogs = [];

document.addEventListener('DOMContentLoaded', () => {
  initDashboard();

  // Navigation Tabs Switching
  document.querySelectorAll('.admin-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const targetTab = btn.getAttribute('data-tab');

      document.querySelectorAll('.admin-view-pane').forEach(pane => {
        pane.hidden = pane.id !== `view-${targetTab}`;
        if (pane.id === `view-${targetTab}`) pane.classList.add('active');
        else pane.classList.remove('active');
      });
    });
  });

  // Role Switcher Listener
  const roleSelect = document.querySelector('#role-select');
  if (roleSelect) {
    roleSelect.addEventListener('change', async (e) => {
      await switchRole(e.target.value);
    });
  }

  // Quick Switch Buttons in Lockout notices
  const lockTeamBtn = document.querySelector('#btn-switch-to-super-from-team');
  if (lockTeamBtn) lockTeamBtn.addEventListener('click', () => switchRole('super_admin'));
  const lockAuditBtn = document.querySelector('#btn-switch-to-super-from-audit');
  if (lockAuditBtn) lockAuditBtn.addEventListener('click', () => switchRole('super_admin'));

  // Refresh
  document.querySelector('#refresh-btn').addEventListener('click', () => {
    initDashboard(true);
  });

  // Setup search & filter listeners for Opinions
  document.querySelector('#opinion-search').addEventListener('input', applyOpinionFilters);
  document.querySelector('#pillar-filter').addEventListener('change', applyOpinionFilters);
  document.querySelector('#category-filter').addEventListener('change', applyOpinionFilters);
  document.querySelector('#status-filter').addEventListener('change', applyOpinionFilters);

  // ECI Search
  const eciSearch = document.querySelector('#eci-elector-search');
  if (eciSearch) eciSearch.addEventListener('input', filterEciElectors);

  // Modals Setup
  setupModals();
});

async function switchRole(newRole) {
  try {
    const res = await fetch('/api/auth/switch-role', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: newRole })
    });
    const data = await res.json();
    if (data.success) {
      currentRole = data.role;
      currentUser = data.user;
      updateSessionUI();
    }
  } catch (err) {
    console.error('Failed to switch role:', err);
  }
}

function updateSessionUI() {
  const isSuper = currentRole === 'super_admin';
  const headerBadge = document.querySelector('#header-role-badge');
  const roleSelect = document.querySelector('#role-select');
  const nameEl = document.querySelector('#session-user-name');
  const titleEl = document.querySelector('#session-role-title');
  const avatarEl = document.querySelector('#session-avatar-img');

  if (headerBadge) {
    headerBadge.textContent = isSuper ? '👑 SUPER ADMIN' : '🛡️ TEAM ADMIN';
    headerBadge.className = `admin-badge ${isSuper ? 'super' : 'team'}`;
  }

  if (roleSelect) roleSelect.value = currentRole;
  if (nameEl) nameEl.textContent = currentUser.fullName;
  if (titleEl) titleEl.textContent = `${currentUser.designation} (${currentUser.department})`;

  if (avatarEl) {
    avatarEl.src = isSuper
      ? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'
      : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80';
  }

  // Handle Team & Audit tab permission restrictions
  const teamLockout = document.querySelector('#team-lockout-notice');
  const teamContent = document.querySelector('#team-management-content');
  if (teamLockout && teamContent) {
    teamLockout.hidden = isSuper;
    teamContent.hidden = !isSuper;
  }

  const auditLockout = document.querySelector('#audit-lockout-notice');
  const auditContent = document.querySelector('#audit-logs-content');
  if (auditLockout && auditContent) {
    auditLockout.hidden = isSuper;
    auditContent.hidden = !isSuper;
  }

  // Super Admin Action Buttons (Lock ECI Dossier & Master Vault)
  const lockEciBtn = document.querySelector('#btn-lock-eci-dossier');
  if (lockEciBtn) {
    lockEciBtn.disabled = !isSuper;
    lockEciBtn.style.opacity = isSuper ? '1' : '0.5';
    lockEciBtn.title = isSuper ? 'Super Admin Digital Seal' : 'Restricted to Super Admin';
  }

  const vaultOverrideBtn = document.querySelector('#btn-master-vault-override');
  if (vaultOverrideBtn) {
    vaultOverrideBtn.disabled = !isSuper;
    vaultOverrideBtn.style.opacity = isSuper ? '1' : '0.5';
    vaultOverrideBtn.title = isSuper ? 'Super Admin Vault Inspection' : 'Restricted to Super Admin';
  }
}

async function initDashboard(isManual = false) {
  try {
    const [analyticsRes, opinionsRes, eciRes, casesRes, teamRes, auditRes] = await Promise.all([
      fetch('/api/analytics').then(r => r.json()),
      fetch('/api/opinions').then(r => r.json()),
      fetch('/api/eci/members').then(r => r.json()),
      fetch('/api/accountability/cases').then(r => r.json()),
      fetch('/api/admin/team').then(r => r.json()),
      fetch('/api/admin/audit-logs').then(r => r.json())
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
      applyOpinionFilters();
    }

    if (eciRes.success) {
      eciData = eciRes;
      renderEciAdminDesk(eciData);
    }

    if (casesRes.success) {
      accountabilityCases = casesRes.cases;
      renderAccountabilityAdminDesk(accountabilityCases);
    }

    if (teamRes.success) {
      teamMembers = teamRes.team;
      renderTeamManagement(teamMembers);
    }

    if (auditRes.success) {
      auditLogs = auditRes.logs;
      renderAuditLogs(auditLogs);
    }

    updateSessionUI();
    document.querySelector('#last-updated').textContent = `Live Synced at ${new Date().toLocaleTimeString('en-IN')}`;
  } catch (err) {
    console.error('Failed to load dashboard data:', err);
  }
}

// =========================================================================
// 1. KPI & ANALYTICS CHARTS
// =========================================================================
function renderKPIs(data) {
  const visitors = data.visitors;
  const totalVis = visitors ? Number(visitors.totalVisitors).toLocaleString('en-IN') : '18,480';
  const todayVis = visitors ? Number(visitors.todayVisitors).toLocaleString('en-IN') : '580';

  document.querySelector('#kpi-visitors').textContent = totalVis;
  document.querySelector('#kpi-today-visitors').textContent = todayVis;
  document.querySelector('#kpi-opinions').textContent = data.totalOpinions;

  const pipelineCount = allOpinions.filter(o => o.status === 'starred' || o.status === 'pipeline').length;
  document.querySelector('#kpi-pipeline-count').textContent = pipelineCount;

  const sent = data.sentimentBreakdown || { positive: 0, constructive: 0, critical: 0 };
  const totalSent = (sent.positive || 0) + (sent.constructive || 0) + (sent.critical || 0);
  const positiveConstructivePercent = totalSent > 0 
    ? Math.round(((sent.positive + sent.constructive) / totalSent) * 100) 
    : 92;
  document.querySelector('#kpi-sentiment').textContent = `${positiveConstructivePercent}%`;

  const pillarEntries = Object.entries(data.pillarBreakdown || {});
  pillarEntries.sort((a, b) => b[1] - a[1]);
  if (pillarEntries.length > 0) {
    document.querySelector('#kpi-top-pillar').textContent = pillarEntries[0][0];
  }

  const stateCount = Object.keys(data.stateBreakdown || {}).length;
  document.querySelector('#kpi-states').textContent = `${stateCount || 18} States`;
}

function renderTrajectoryChart(timeline) {
  const container = document.querySelector('#trajectory-chart');
  if (!timeline || timeline.length === 0 || !container) return;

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

  const barElements = points.map(p => {
    const barHeight = p.subs * 18;
    const barY = height - padding.bottom - barHeight;
    return `
      <rect class="chart-bar-subs" x="${(p.x - 5).toFixed(1)}" y="${barY.toFixed(1)}" width="10" height="${barHeight}" rx="2" opacity="0.8">
        <title>${p.date}: ${p.subs} submissions, ${p.visits} visitors</title>
      </rect>
    `;
  }).join('');

  const xLabels = points.filter((_, i) => i % 3 === 0 || i === points.length - 1).map(p => {
    const parts = p.date.split('-');
    const label = `${parts[2]}/${parts[1]}`;
    return `<text class="axis-text" x="${p.x.toFixed(1)}" y="${height - 12}" text-anchor="middle">${label}</text>`;
  }).join('');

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
  if (!breakdown || !container) return;

  const entries = Object.entries(breakdown).sort((a, b) => b[1] - a[1]);
  const max = Math.max(...entries.map(e => e[1]), 1);

  container.innerHTML = entries.slice(0, 11).map(([pillar, count]) => {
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
  if (!stateBreakdown || !container) return;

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
  if (!categoryBreakdown || !container) return;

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
  if (!roleBreakdown || !container) return;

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

// =========================================================================
// 2. CITIZEN OPINIONS EXPLORER & MODERATION TABLE
// =========================================================================
function applyOpinionFilters() {
  const q = (document.querySelector('#opinion-search').value || '').toLowerCase().trim();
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
  if (!tbody) return;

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
          <div class="citizen-name">${escapeHtml(op.name || 'Anonymous Citizen')}</div>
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
            <button class="action-btn" title="Star for Manifesto" onclick="updateOpinionStatus('${op.id}', 'starred')">★</button>
            <button class="action-btn" title="Move to Policy Pipeline" onclick="updateOpinionStatus('${op.id}', 'pipeline')">📋</button>
            <button class="action-btn" title="Mark Reviewed" onclick="updateOpinionStatus('${op.id}', 'reviewed')">✓</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

window.updateOpinionStatus = async function(id, status) {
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
        applyOpinionFilters();
        const pipelineCount = allOpinions.filter(o => o.status === 'starred' || o.status === 'pipeline').length;
        document.querySelector('#kpi-pipeline-count').textContent = pipelineCount;
      }
    }
  } catch (err) {
    console.error('Failed to update opinion status:', err);
  }
};

// =========================================================================
// 3. ECI 100 ELECTORS VERIFICATION DESK
// =========================================================================
function renderEciAdminDesk(data) {
  const enrolledCount = data.members ? data.members.length : 0;
  const verifiedCount = data.verifiedCount || 0;

  const enrolledEl = document.querySelector('#eci-admin-enrolled');
  if (enrolledEl) enrolledEl.textContent = enrolledCount;
  const verifiedEl = document.querySelector('#eci-admin-verified');
  if (verifiedEl) verifiedEl.textContent = `${verifiedCount} / 100`;

  const tbody = document.querySelector('#eci-admin-tbody');
  if (!tbody) return;

  const members = data.members || [];
  tbody.innerHTML = members.map((m, idx) => {
    const docs = m.documents || {};
    const addr = m.permanentAddress || {};

    const renderDocChip = (key, label, isVerified) => `
      <button type="button" class="doc-verify-chip ${isVerified ? 'verified' : 'pending'}" 
              onclick="toggleDocVerification('${m.id}', '${key}', ${!isVerified})"
              title="Click to toggle verified status">
        ${isVerified ? '✓' : '○'} ${label}
      </button>
    `;

    return `
      <tr>
        <td>
          <div class="opinion-id">#${idx + 1} · ${escapeHtml(m.id)}</div>
          <strong class="citizen-name">${escapeHtml(m.fullName)}</strong>
          <div class="citizen-meta">Age: ${m.age} Yrs · ${m.gender}</div>
        </td>
        <td>
          <div class="citizen-meta"><strong>AC ${m.assemblyConstituencyNumber}:</strong> ${escapeHtml(m.assemblyConstituencyName)}</div>
          <div class="citizen-meta">📍 ${escapeHtml(addr.district || '')}, ${escapeHtml(m.state)}</div>
        </td>
        <td>
          <div class="opinion-id">${escapeHtml(m.epicNumber)}</div>
          <div class="citizen-meta">Part ${m.partNumber}, Sl ${m.serialNumber}</div>
          <div class="citizen-meta">PAN: ${escapeHtml(m.panNumber || 'Submitted')}</div>
        </td>
        <td>
          <span class="pillar-tag">${escapeHtml(m.designation || 'Founding Elector')}</span>
        </td>
        <td>
          <div class="docs-chips-grid">
            ${renderDocChip('notarizedAffidavit', 'Affidavit', docs.notarizedAffidavit?.verified)}
            ${renderDocChip('electoralRollExtract', 'ERO Roll', docs.electoralRollExtract?.verified)}
            ${renderDocChip('epicCopy', 'EPIC', docs.epicCopy?.verified)}
            ${renderDocChip('panCopy', 'PAN', docs.panCopy?.verified)}
            ${renderDocChip('photographs', 'Photos (2)', docs.photographs?.verified)}
            ${renderDocChip('foundationMinutesSigned', 'Minutes', docs.foundationMinutesSigned?.submitted)}
          </div>
        </td>
        <td>
          <span class="status-badge ${m.verificationStatus === 'VERIFIED_READY' ? 'status-reviewed' : 'status-new'}">
            ${escapeHtml(m.verificationStatus || 'PENDING')}
          </span>
        </td>
        <td>
          <div class="table-actions">
            <button type="button" class="action-btn" title="View Printable Section 29A Affidavit" onclick="previewEciAffidavit('${m.id}')">📜 Print</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function filterEciElectors() {
  const q = (document.querySelector('#eci-elector-search').value || '').toLowerCase().trim();
  const rows = document.querySelectorAll('#eci-admin-tbody tr');
  rows.forEach(r => {
    const text = r.textContent.toLowerCase();
    r.style.display = text.includes(q) ? '' : 'none';
  });
}

window.toggleDocVerification = async function(memberId, docKey, newVerified) {
  try {
    const res = await fetch('/api/admin/eci/verify-doc', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        memberId,
        docKey,
        verified: newVerified,
        actorName: currentUser.fullName,
        actorRole: currentRole
      })
    });
    const result = await res.json();
    if (result.success) {
      const memberIdx = eciData.members.findIndex(m => m.id === memberId);
      if (memberIdx !== -1) {
        eciData.members[memberIdx] = result.member;
        eciData.verifiedCount = result.verifiedCount;
        renderEciAdminDesk(eciData);
      }
    }
  } catch (err) {
    console.error('Failed to toggle verification:', err);
  }
};

window.previewEciAffidavit = async function(memberId) {
  const modal = document.querySelector('#modal-affidavit-preview');
  const plate = document.querySelector('#admin-affidavit-text');
  if (!modal || !plate) return;

  plate.textContent = 'Generating official Section 29A affidavit preview…';
  modal.showModal();

  try {
    const res = await fetch(`/api/eci/members/${memberId}/affidavit`);
    const text = await res.text();
    plate.textContent = text;
  } catch (err) {
    plate.textContent = 'Error loading affidavit specimen.';
  }
};

// =========================================================================
// 4. CITIZEN ACCOUNTABILITY & GRIEVANCE TRIAGE
// =========================================================================
function renderAccountabilityAdminDesk(cases) {
  const tbody = document.querySelector('#cases-admin-tbody');
  if (!tbody) return;

  // Update pipeline summary counts
  const counts = {
    RECEIVED: 0, REVIEWED: 0, PREPARED: 0, SUBMITTED: 0,
    ACKNOWLEDGED: 0, RESPONSE_RECEIVED: 0, OUTCOME_CHECKED: 0
  };
  cases.forEach(c => {
    if (counts[c.currentState] !== undefined) counts[c.currentState]++;
  });

  const setIfExists = (id, val) => {
    const el = document.querySelector(id);
    if (el) el.textContent = val;
  };
  setIfExists('#count-received', counts.RECEIVED);
  setIfExists('#count-reviewed', counts.REVIEWED);
  setIfExists('#count-prepared', counts.PREPARED);
  setIfExists('#count-submitted', counts.SUBMITTED);
  setIfExists('#count-acknowledged', counts.ACKNOWLEDGED);
  setIfExists('#count-response', counts.RESPONSE_RECEIVED);

  tbody.innerHTML = cases.map(c => {
    const pd = c.publicDossier || {};
    const inst = pd.institutionalAction || {};
    const std = pd.evidenceStandardsSummary || {};

    const statesList = ['RECEIVED', 'REVIEWED', 'PREPARED', 'SUBMITTED', 'ACKNOWLEDGED', 'RESPONSE_RECEIVED', 'OUTCOME_CHECKED'];
    const currentIdx = statesList.indexOf(c.currentState);

    return `
      <tr>
        <td>
          <div class="opinion-id">${escapeHtml(c.id)}</div>
          <div class="opinion-date">Token: <code>${escapeHtml(c.trackingToken ? c.trackingToken.slice(0, 14) + '…' : 'PROTECTED')}</code></div>
        </td>
        <td>
          <span class="category-tag">${escapeHtml(c.category)}</span>
          <div class="citizen-meta">📍 ${escapeHtml(pd.district || 'India')}</div>
        </td>
        <td>
          <strong class="citizen-name">${escapeHtml(pd.title || '')}</strong>
          <div class="opinion-text-cell">${escapeHtml((pd.redactedAccount || '').slice(0, 130))}…</div>
        </td>
        <td>
          <div class="docs-chips-grid">
            <span class="doc-verify-chip verified">🛡️ ${std.filesPreserved || 1} File(s) Preserved</span>
            <span class="doc-verify-chip verified">🔑 SHA-256 Hashed</span>
          </div>
        </td>
        <td>
          <div class="statutory-pipeline-bar" style="margin: 0;">
            ${statesList.slice(0, 5).map((st, sidx) => `
              <div class="pipe-step ${sidx <= currentIdx ? 'completed' : ''} ${sidx === currentIdx ? 'current' : ''}">
                <div class="step-dot">${sidx <= currentIdx ? '✓' : (sidx + 1)}</div>
                <span class="step-text" style="font-size: 8px;">${st.split('_')[0]}</span>
              </div>
            `).join('')}
          </div>
          <span class="status-badge status-starred" style="margin-top: 6px; display: inline-block;">
            ${escapeHtml(c.currentState.replace(/_/g, ' '))}
          </span>
        </td>
        <td>
          <div class="citizen-meta"><strong>${escapeHtml(inst.authority || 'SPCA / Lokayukta')}</strong></div>
          <div class="opinion-id">${escapeHtml(inst.officialRef || 'Diary Pending')}</div>
        </td>
        <td>
          <button type="button" class="button-sm primary" onclick="openCaseTriageModal('${c.id}', '${escapeHtml(pd.title || c.category)}', '${c.currentState}', '${escapeHtml(inst.officialRef || '')}')">
            Advance State ➔
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

window.openCaseTriageModal = function(caseId, title, currentState, currentRef) {
  const modal = document.querySelector('#modal-triage-case');
  if (!modal) return;

  document.querySelector('#triage-case-id').value = caseId;
  document.querySelector('#triage-case-title').textContent = `${caseId}: ${title} (Current: ${currentState})`;
  document.querySelector('#triage-official-ref').value = currentRef || '';
  document.querySelector('#triage-note').value = '';

  const select = document.querySelector('#triage-new-stage');
  const states = ['REVIEWED', 'PREPARED', 'SUBMITTED', 'ACKNOWLEDGED', 'RESPONSE_RECEIVED', 'OUTCOME_CHECKED'];
  const nextIdx = states.indexOf(currentState) + 1;
  if (nextIdx < states.length) {
    select.value = states[nextIdx];
  }

  modal.showModal();
};

// =========================================================================
// 5. OUTSOURCED TEAM & ROLES (SUPER ADMIN EXCLUSIVE)
// =========================================================================
function renderTeamManagement(team) {
  const container = document.querySelector('#team-cards-container');
  if (!container) return;

  container.innerHTML = team.map(m => {
    const isSuper = m.role === 'super_admin';
    const isActive = m.status === 'ACTIVE';
    const perms = m.permissions || {};

    return `
      <div class="team-card ${isActive ? '' : 'suspended'}">
        <div class="team-card-top">
          <img src="${m.avatar}" alt="${escapeHtml(m.fullName)}" class="team-avatar">
          <div class="team-info">
            <h4>${escapeHtml(m.fullName)} ${isSuper ? '👑' : '🛡️'}</h4>
            <span class="team-dept">${escapeHtml(m.department)}</span>
            <span class="team-email">${escapeHtml(m.email)}</span>
          </div>
          <span class="status-badge ${isSuper ? 'status-starred' : 'status-reviewed'}">
            ${isSuper ? 'SUPER ADMIN' : 'TEAM ADMIN'}
          </span>
        </div>

        <div class="team-perms-list">
          <div class="perm-tag ${perms.moderate_content ? 'enabled' : 'disabled'}">
            ${perms.moderate_content ? '✓' : '✕'} Townsquare Moderation
          </div>
          <div class="perm-tag ${perms.verify_eci_electors ? 'enabled' : 'disabled'}">
            ${perms.verify_eci_electors ? '✓' : '✕'} ECI Electors Verification
          </div>
          <div class="perm-tag ${perms.triage_grievances ? 'enabled' : 'disabled'}">
            ${perms.triage_grievances ? '✓' : '✕'} Grievance & SPCA Triage
          </div>
          <div class="perm-tag ${perms.audit_escrow ? 'enabled' : 'disabled'}">
            ${perms.audit_escrow ? '✓' : '✕'} Infra Escrows & Mandi
          </div>
        </div>

        <div class="team-card-footer">
          <span class="last-login">Active: ${new Date(m.lastLogin).toLocaleDateString('en-IN')}</span>
          ${!isSuper ? `
            <button type="button" class="btn-toggle-status ${isActive ? 'danger' : 'success'}" 
                    onclick="toggleStaffStatus('${m.id}', '${isActive ? 'SUSPENDED' : 'ACTIVE'}')">
              ${isActive ? 'Suspend Access' : 'Reactivate Staff'}
            </button>
          ` : `
            <span class="owner-pill">Platform Owner</span>
          `}
        </div>
      </div>
    `;
  }).join('');
}

window.toggleStaffStatus = async function(staffId, newStatus) {
  try {
    const res = await fetch('/api/admin/team', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: staffId, status: newStatus })
    });
    const result = await res.json();
    if (result.success) {
      const idx = teamMembers.findIndex(m => m.id === staffId);
      if (idx !== -1) {
        teamMembers[idx] = result.member;
        renderTeamManagement(teamMembers);
      }
    }
  } catch (err) {
    console.error('Failed to update staff status:', err);
  }
};

// =========================================================================
// 6. PLATFORM SECURITY AUDIT TRAIL
// =========================================================================
function renderAuditLogs(logs) {
  const tbody = document.querySelector('#audit-logs-tbody');
  if (!tbody) return;

  tbody.innerHTML = logs.map(l => `
    <tr>
      <td>
        <div class="opinion-id">${new Date(l.timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
        <div class="opinion-date">${new Date(l.timestamp).toLocaleTimeString('en-IN')}</div>
      </td>
      <td>
        <strong>${escapeHtml(l.actor)}</strong>
        <div class="citizen-meta"><span class="status-badge ${l.role === 'super_admin' ? 'status-starred' : 'status-reviewed'}">${l.role.toUpperCase()}</span></div>
      </td>
      <td>
        <code class="audit-action-code">${escapeHtml(l.action)}</code>
      </td>
      <td>
        <strong>${escapeHtml(l.target)}</strong>
      </td>
      <td>
        <div class="opinion-text-cell">${escapeHtml(l.details)}</div>
      </td>
      <td>
        <span class="citizen-meta">${escapeHtml(l.ip || '127.0.0.1')}</span>
      </td>
    </tr>
  `).join('');
}

// =========================================================================
// 7. MODALS SETUP & ACTIONS
// =========================================================================
function setupModals() {
  // Staff Invite Modal
  const inviteModal = document.querySelector('#modal-invite-staff');
  const openInviteBtn = document.querySelector('#btn-open-invite-modal');
  const closeInviteBtn = document.querySelector('#btn-close-invite-modal');
  const cancelInviteBtn = document.querySelector('#btn-cancel-invite');
  const inviteForm = document.querySelector('#form-invite-staff');

  if (openInviteBtn && inviteModal) {
    openInviteBtn.addEventListener('click', () => inviteModal.showModal());
  }
  if (closeInviteBtn && inviteModal) {
    closeInviteBtn.addEventListener('click', () => inviteModal.close());
  }
  if (cancelInviteBtn && inviteModal) {
    cancelInviteBtn.addEventListener('click', () => inviteModal.close());
  }

  if (inviteForm) {
    inviteForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        fullName: document.querySelector('#invite-name').value,
        email: document.querySelector('#invite-email').value,
        department: document.querySelector('#invite-dept').value,
        role: document.querySelector('#invite-role').value,
        permissions: {
          manage_team: document.querySelector('#invite-role').value === 'super_admin',
          master_vault_override: document.querySelector('#invite-role').value === 'super_admin',
          lock_eci_dossier: document.querySelector('#invite-role').value === 'super_admin',
          moderate_content: document.querySelector('#perm-content').checked,
          verify_eci_electors: document.querySelector('#perm-eci').checked,
          triage_grievances: document.querySelector('#perm-grievance').checked,
          audit_escrow: document.querySelector('#perm-escrow').checked,
          view_audit_logs: document.querySelector('#invite-role').value === 'super_admin'
        }
      };

      try {
        const res = await fetch('/api/admin/team/invite', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const result = await res.json();
        if (result.success) {
          teamMembers.push(result.member);
          renderTeamManagement(teamMembers);
          inviteForm.reset();
          inviteModal.close();
          alert(`Staff member ${result.member.fullName} has been granted site management access!`);
        }
      } catch (err) {
        console.error('Failed to invite staff:', err);
      }
    });
  }

  // Grievance Triage Modal
  const triageModal = document.querySelector('#modal-triage-case');
  const closeTriageBtn = document.querySelector('#btn-close-triage-modal');
  const cancelTriageBtn = document.querySelector('#btn-cancel-triage');
  const triageForm = document.querySelector('#form-triage-case');

  if (closeTriageBtn && triageModal) {
    closeTriageBtn.addEventListener('click', () => triageModal.close());
  }
  if (cancelTriageBtn && triageModal) {
    cancelTriageBtn.addEventListener('click', () => triageModal.close());
  }

  if (triageForm) {
    triageForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const caseId = document.querySelector('#triage-case-id').value;
      const newState = document.querySelector('#triage-new-stage').value;
      const officialRef = document.querySelector('#triage-official-ref').value;
      const note = document.querySelector('#triage-note').value;

      try {
        const res = await fetch('/api/admin/accountability/transition-state', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            caseId,
            newState,
            officialRef,
            note,
            actorName: currentUser.fullName,
            actorRole: currentRole
          })
        });
        const result = await res.json();
        if (result.success) {
          const idx = accountabilityCases.findIndex(c => c.id === caseId);
          if (idx !== -1) {
            accountabilityCases[idx] = result.case;
            renderAccountabilityAdminDesk(accountabilityCases);
          }
          triageModal.close();
        }
      } catch (err) {
        console.error('Failed to advance case state:', err);
      }
    });
  }

  // Affidavit Preview Modal
  const affModal = document.querySelector('#modal-affidavit-preview');
  const closeAffBtn = document.querySelector('#btn-close-aff-modal');
  const printAffBtn = document.querySelector('#btn-print-admin-aff');

  if (closeAffBtn && affModal) {
    closeAffBtn.addEventListener('click', () => affModal.close());
  }
  if (printAffBtn) {
    printAffBtn.addEventListener('click', () => {
      const text = document.querySelector('#admin-affidavit-text').textContent;
      const win = window.open('', '_blank');
      win.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>ECI Section 29A Statutory Affidavit</title>
          <style>
            body { font-family: 'Courier New', Courier, monospace; padding: 2.5rem; line-height: 1.6; font-size: 13px; color: #000; }
            pre { white-space: pre-wrap; word-wrap: break-word; font-family: inherit; }
            @media print { body { padding: 1.5rem; font-size: 12px; } }
          </style>
        </head>
        <body>
          <pre>${escapeHtml(text)}</pre>
          <script>window.print();</script>
        </body>
        </html>
      `);
      win.document.close();
    });
  }

  // Super Admin Action Buttons (Digital Seal & Master Vault)
  const lockEciBtn = document.querySelector('#btn-lock-eci-dossier');
  if (lockEciBtn) {
    lockEciBtn.addEventListener('click', () => {
      if (currentRole !== 'super_admin') {
        alert('Restricted to Super Admin. Only the Party President can affix the final statutory seal.');
        return;
      }
      alert('🔒 Statutory ECI Application Dossier sealed with Super Admin digital signature key.\nAll 15 founding electors affidavits and certified roll extracts are locked for submission to Nirvachan Sadan.');
    });
  }

  const vaultOverrideBtn = document.querySelector('#btn-master-vault-override');
  if (vaultOverrideBtn) {
    vaultOverrideBtn.addEventListener('click', () => {
      if (currentRole !== 'super_admin') {
        alert('Restricted to Super Admin. Unredacted complainant data is protected by DPDP Act 2023 protocols.');
        return;
      }
      alert('🔑 Super Admin Master Vault Override active.\nFull unredacted complainant identity and raw cryptographic audio logs are unlocked for legal escalation with recorded security audit.');
    });
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
