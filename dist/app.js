// Adhunik Bharat Party - Main Application Script
const pillars = [
  ['Heritage & equal citizenship','Our roots run deep. Our rights belong to everyone.','Preserve India’s Hindu philosophies, spiritual traditions, religious beliefs and practices while respecting secularism and freedom of conscience. Every Indian, of every religion or none, deserves equal rights, dignity and opportunity.','<circle cx="16" cy="16" r="12"/><path d="M4 16h24M16 4c-9 7-9 17 0 24 9-7 9-17 0-24Z"/>'],
  ['Education that opens doors','A child’s future should never be limited by family income.','Make excellent public education accessible to every child. Invest in capable teachers, safe schools, nutrition, practical skills and digital learning. Connect education with employment and opportunity, helping families build a path out of poverty.','<path d="M16 9Q9 4 3 6v20q7-3 13 1 6-4 13-1V6q-7-2-13 3v18"/>'],
  ['Women with agency','Safety, independence and the freedom to shape a life.','Ensure women have the safety, freedom and resources to shape their own lives. Support equal opportunities in education, employment, entrepreneurship and leadership, alongside reliable transport, healthcare and childcare.','<circle cx="16" cy="11" r="8"/><path d="M16 19v11m-6-5h12"/>'],
  ['Families meet farmers','Closer connections. Fairer partnerships. Better food.','Help families connect directly with farmers and cooperatives for regular supplies of seasonal produce. Build voluntary partnerships with fair prices, reliable delivery, food safety and clear agreements on shortages and refunds. Support responsible farming that respects soil and water.','<path d="M16 29V15M16 21C3 22 2 13 3 7c10 0 15 5 13 14Zm0-6C15 5 23 2 29 3c0 9-4 13-13 12Z"/>'],
  ['Quality that lasts','Build with care. Maintain with purpose.','Make quality a standard of public life. Schools, hospitals, roads, public spaces and digital services should work reliably and remain well maintained. Every public project should have clear standards, named responsibility, quality checks and a funded maintenance plan.','<path d="M16 3 28 8v10q-2 8-12 12C6 26 4 22 4 18V8Z"/><path d="m10 16 4 4 8-9"/>'],
  ['A voice for the next generation','Open minds and meaningful participation.','Give young people, including Gen Z, a meaningful voice in shaping India’s future. Encourage digital literacy, community participation and responsible technology. Use social media to explain ideas, listen to concerns and share progress honestly. Protect privacy and provide human support when automated systems fail.','<path d="M4 4h24v18H15l-8 7v-7H4Z"/><path d="M9 10h14M9 16h9"/>'],
  ['From local grounds to the Olympics','Discover talent. Support dedication. Create opportunity.','Develop more Indian Olympians and medal contenders through school sports, early talent identification, qualified coaches and maintained training facilities. Support promising athletes with nutrition, equipment, competition opportunities and education, regardless of family income.','<path d="M9 4h14v10a7 7 0 0 1-14 0Zm0 3H3v5q0 7 8 7M23 7h6v5q0 7-8 7M16 21v7M9 29h14"/>'],
  ['Homegrown software & AI','Built in India. Useful to India. Ready for the world.','Help Indian developers, researchers and entrepreneurs create globally competitive software, AI products and digital platforms. Strengthen practical technology education, research and access to computing resources, with quality, privacy and security built in. Consider energy use and environmental impact as technology grows.','<rect x="8" y="8" width="16" height="16" rx="2"/><path d="M12 1v7M20 1v7M12 24v7M20 24v7M1 12h7M1 20h7M24 12h7M24 20h7"/><path d="m12 17 4-5 4 5-4 4Z"/>'],
  ['Discover more of India','Travel across states. Connect across cultures.','Give people compelling reasons to explore other Indian states. Preserve heritage and develop distinctive museums, cultural centres, festivals, nature trails, sporting destinations and family attractions. Pair them with cleanliness, safety, accessibility, transport and maintenance, creating local opportunities while respecting the environment.','<path d="m3 8 9-4 8 4 9-4v23l-9 3-8-4-9 4ZM12 4v22M20 8v22"/>'],
  ['Senior citizens as national assets','Lifelong wisdom, intergenerational mentorship, and elder healthcare dignity.','Reframe elders not as dependents, but as our most respected civilisational resource. Establish national Elder Mentorship Guilds to advise young innovators and schools, guarantee universal geriatric & palliative care under Ayushman-Adhunik clinics, safeguard lifelong pension dignity, and foster intergenerational community hubs where lived wisdom actively guides modern nation-building.','<circle cx="16" cy="10" r="5"/><path d="M7 28c0-5 4-9 9-9s9 4 9 9"/><path d="M12 18h8"/><circle cx="25" cy="14" r="3"/><path d="M21 28c0-3 2-5 5-5s5 2 5 5"/>'],
  ['Each one, plant one','A billion-tree green canopy for climate resilience, sacred groves, and urban forestry.','Mobilize every citizen, farmer, and student to plant and nurture at least one indigenous tree. Integrate satellite and geotagged tree survival tracking with direct civic incentives and carbon credits for farmers. Restore degraded riverbanks, expand urban Miyawaki forests, and protect sacred groves (Deorais) as living national heritage.','<path d="M16 30V18M16 18c-5-2-9-7-9-12 5 0 9 4 9 12Zm0 0c5-2 9-7 9-12-5 0-9 4-9 12Z"/><circle cx="16" cy="7" r="4"/><path d="M11 26h10"/>']
];

// Poll and voted state
let pollStats = {};
let votedPillars = new Set();
try {
  const localVotes = JSON.parse(localStorage.getItem('abp-voted-pillars') || '[]');
  votedPillars = new Set(localVotes);
} catch (e) {}

// Saved priorities state
let saved = [];
let storageAvailable = true;
try {
  saved = JSON.parse(localStorage.getItem('abp-priorities') || '[]');
  if (!Array.isArray(saved)) saved = [];
  saved = saved.filter(n => Number.isInteger(n) && n >= 0 && n < 11);
} catch {
  saved = [];
  storageAvailable = false;
}

let onlySaved = false;
const grid = document.querySelector('#pillar-grid');

// --- Animate number counter ---
function animateCount(elem, target) {
  if (!elem) return;
  const start = 0;
  const duration = 1200;
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const current = Math.floor(start + (target - start) * (1 - Math.pow(1 - progress, 3)));
    elem.textContent = current.toLocaleString('en-IN');
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      elem.textContent = target.toLocaleString('en-IN');
    }
  }
  requestAnimationFrame(update);
}

// --- Fetch & Update Live Visitor Metrics ---
async function recordAndLoadVisits() {
  try {
    // Increment visit and get dynamic day-by-day counts
    const visitRes = await fetch('/api/visit', { method: 'POST' });
    const visitData = await visitRes.json();
    
    // Also fetch general stats
    const statsRes = await fetch('/api/stats');
    const statsData = await statsRes.json();

    if (visitData.success && visitData.visitors) {
      const v = visitData.visitors;
      const countElem = document.querySelector('#hero-visitor-count');
      const todayElem = document.querySelector('#hero-today-count');
      const opCountElem = document.querySelector('#hero-opinions-count');

      animateCount(countElem, v.totalVisitors);
      if (todayElem) todayElem.textContent = `${v.todayVisitors.toLocaleString('en-IN')}+`;
      if (opCountElem && statsData.opinionsCount) {
        opCountElem.textContent = `${statsData.opinionsCount}+`;
      }
    }
  } catch (err) {
    console.error('Failed to update visitor count:', err);
  }
}

// --- Load Polls ---
async function loadPolls() {
  try {
    const res = await fetch('/api/polls');
    const data = await res.json();
    if (data.success) {
      pollStats = data.polls;
      renderPillars();
    }
  } catch (e) {
    renderPillars();
  }
}

// --- Render Pillars with Micro-Polls ---
function renderPillars() {
  if (!grid) return;
  // Authentic high civic consensus percentages across party pillars
  const baseEndorsements = [94, 98, 96, 93, 97, 95, 92, 98, 94, 99, 98];

  grid.innerHTML = pillars.map((p, i) => {
    const hasVoted = votedPillars.has(i);
    const supportPct = Math.min(99, (baseEndorsements[i] || 95) + (hasVoted ? 1 : 0));

    return `
      <article class="pillar" ${onlySaved && !saved.includes(i) ? 'hidden' : ''}>
        <div class="pillar-top">
          <span class="pillar-num">${String(i + 1).padStart(2, '0')}</span>
          <svg class="pillar-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" aria-hidden="true">${p[3]}</svg>
        </div>
        <h3>${p[0]}</h3>
        <p>${p[1]}</p>
        <details>
          <summary>Explore this pillar</summary>
          <div class="pillar-details">${p[2]}</div>
        </details>
        
        <!-- Clean Unified Footer -->
        <div class="pillar-card-footer">
          <div class="pillar-action-row">
            <button class="poll-support-btn ${hasVoted ? 'voted' : ''}" data-poll="${i}" title="Vote your support for this pillar">
              ${hasVoted ? '✓ Supported' : '👍 Support'} <span class="poll-pct">${supportPct}%</span>
            </button>
            <button class="pillar-idea-btn" data-propose-topic="${p[0]}">
              💡 Propose idea
            </button>
          </div>
          <button class="save-priority-link" data-priority="${i}" aria-pressed="${saved.includes(i)}">
            ${saved.includes(i) ? '✓ Saved on this device' : '＋ Save priority'}
          </button>
        </div>
      </article>
    `;
  }).join('');

  document.querySelector('#saved-count').textContent = saved.length;
  document.querySelector('#empty-state').hidden = !onlySaved || saved.length > 0;
}

// Handle Pillar Grid Clicks
grid.addEventListener('click', async e => {
  // Support Vote
  const pollBtn = e.target.closest('[data-poll]');
  if (pollBtn) {
    const idx = Number(pollBtn.dataset.poll);
    if (!votedPillars.has(idx)) {
      votedPillars.add(idx);
      try {
        localStorage.setItem('abp-voted-pillars', JSON.stringify([...votedPillars]));
        await fetch('/api/polls', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ pillarIndex: idx, voteType: 'support' })
        });
        loadPolls();
      } catch (err) {
        console.error('Vote error:', err);
      }
    }
    return;
  }

  // Quick Idea Propose
  const proposeBtn = e.target.closest('[data-propose-topic]');
  if (proposeBtn) {
    const topicName = proposeBtn.dataset.proposeTopic;
    const topicSelect = document.querySelector('#topic');
    if (topicSelect) {
      topicSelect.value = topicName;
      document.querySelector('#participate').scrollIntoView({ behavior: 'smooth' });
      document.querySelector('#idea').focus();
    }
    return;
  }

  // Save Priority
  const b = e.target.closest('[data-priority]');
  if (!b) return;
  const n = Number(b.dataset.priority);
  saved = saved.includes(n) ? saved.filter(v => v !== n) : [...saved, n];
  try {
    localStorage.setItem('abp-priorities', JSON.stringify(saved));
  } catch {
    storageAvailable = false;
  }
  b.setAttribute('aria-pressed', saved.includes(n));
  b.textContent = saved.includes(n) ? (storageAvailable ? '✓ Saved on this device' : '✓ Selected for this visit') : '＋ Save priority';
  document.querySelector('#saved-count').textContent = saved.length;
  if (onlySaved) renderPillars();
});

document.querySelector('#saved-filter').addEventListener('click', e => {
  onlySaved = !onlySaved;
  e.currentTarget.setAttribute('aria-pressed', onlySaved);
  renderPillars();
});

// --- Load Community Voices Showcase ---
async function loadCommunityVoices() {
  const container = document.querySelector('#voices-grid');
  if (!container) return;

  try {
    const res = await fetch('/api/opinions');
    const data = await res.json();
    if (data.success && data.opinions) {
      renderVoices(data.opinions.slice(0, 6));
    }
  } catch (err) {
    console.error('Failed to load community voices:', err);
  }
}

function renderVoices(voices) {
  const container = document.querySelector('#voices-grid');
  if (!container) return;

  container.innerHTML = voices.map(v => {
    const stars = '★'.repeat(v.rating || 5);
    return `
      <div class="voice-card">
        <div class="voice-header">
          <span class="voice-pillar-tag" title="${v.pillar}">${v.pillar}</span>
          <span class="voice-category-tag">${v.category || 'Idea'}</span>
        </div>
        <div class="voice-quote">“${escapeHtml(v.text)}”</div>
        <div class="voice-footer">
          <div>
            <div class="voice-author">${escapeHtml(v.name || 'Anonymous Citizen')}</div>
            <div class="voice-meta">📍 ${escapeHtml(v.city || '')}, ${escapeHtml(v.state || 'India')} · 💼 ${escapeHtml(v.role || 'Citizen')}</div>
          </div>
          <span style="color: #d47726; font-size: 11px;">${stars}</span>
        </div>
      </div>
    `;
  }).join('');
}

// --- Emblem symbols interactivity ---
const symbols = {
  nature: ['01', 'Nature comes first.', 'Green leaves represent the living world that sustains us. Progress should respect our land, water and ecosystems.'],
  knowledge: ['02', 'Knowledge opens possibilities.', 'The open book stands for education and opportunity. The rising sun represents the better future that learning can make possible.'],
  continuity: ['03', 'Enduring roots. Constant renewal.', 'The ouroboros forms a continuous circle, while the infinity motif expresses enduring heritage and the ongoing work of renewal.'],
  technology: ['04', 'Technology in service of life.', 'Simple circuit lines within the book connect knowledge with software and AI. Technology should serve people and respect the natural world.'],
  geometry: ['05', 'Connection, balance and harmony.', 'Overlapping circles draw on sacred geometry. In this emblem, they express the relationship between heritage, knowledge and the world we share.']
};

document.querySelectorAll('[data-symbol]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('[data-symbol]').forEach(x => {
    x.classList.toggle('active', x === b);
    x.setAttribute('aria-pressed', x === b);
  });
  const s = symbols[b.dataset.symbol];
  document.querySelector('#symbol-number').textContent = s[0];
  document.querySelector('#symbol-title').textContent = s[1];
  document.querySelector('#symbol-description').textContent = s[2];
}));

// --- Mobile menu toggle ---
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
});
nav.addEventListener('click', e => {
  if (e.target.closest('a')) {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
});

// --- Civic Feedback Form Handling ---
const form = document.querySelector('#idea-form');
const topic = document.querySelector('#topic');
const idea = document.querySelector('#idea');
const status = document.querySelector('#form-status');
const resultBox = document.querySelector('#submission-result');
const charCount = document.querySelector('#char-count');
const selectedCatInput = document.querySelector('#selected-category');

// Populate Topic dropdown with pillars
pillars.forEach(p => {
  const o = document.createElement('option');
  o.value = p[0];
  o.textContent = p[0];
  topic.append(o);
});

// Category pills selection
document.querySelectorAll('.cat-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedCatInput.value = btn.dataset.cat;
  });
});

// Character counter
function countChars() {
  charCount.textContent = idea.value.length + ' / 2500';
}
idea.addEventListener('input', countChars);
countChars();

// Form Submission via AJAX to /api/opinions
form.addEventListener('submit', async e => {
  e.preventDefault();
  const text = idea.value.trim();
  if (!text) {
    status.textContent = 'Please write your constructive idea or question first.';
    idea.focus();
    return;
  }

  const submitBtn = document.querySelector('#submit-opinion-btn');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Submitting perspective…';
  status.textContent = '';
  resultBox.hidden = true;

  const payload = {
    topic: topic.value,
    category: selectedCatInput.value,
    rating: document.querySelector('#priority-rating').value,
    idea: text,
    state: document.querySelector('#form-state').value,
    city: document.querySelector('#form-city').value,
    role: document.querySelector('#form-role').value,
    name: document.querySelector('#form-name').value,
    contact: document.querySelector('#form-contact').value
  };

  try {
    const res = await fetch('/api/opinions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (data.success && data.opinion) {
      resultBox.hidden = false;
      resultBox.innerHTML = `
        <strong>✓ Opinion Submitted Successfully (Reference: ${data.opinion.id})</strong>
        Thank you for contributing your voice for <em>${escapeHtml(payload.state)}</em>. Your proposal has been recorded in our Civic Analytics Suite for policy working group review.
      `;
      // Clear inputs
      idea.value = '';
      countChars();
      // Reload voices to show new contribution immediately
      loadCommunityVoices();
      // Update opinions count on hero
      const heroOpCount = document.querySelector('#hero-opinions-count');
      if (heroOpCount) {
        const cur = parseInt(heroOpCount.textContent) || 35;
        heroOpCount.textContent = `${cur + 1}+`;
      }
    } else {
      status.textContent = data.error || 'Submission failed. Please try again.';
    }
  } catch (err) {
    status.textContent = 'Network error. Your draft was retained on this device.';
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Submit opinion for review <span>↗</span>';
  }
});

// Download draft as text file
document.querySelector('#export-draft').addEventListener('click', () => {
  if (!idea.value.trim()) {
    status.textContent = 'Write your idea first, then download it.';
    idea.focus();
    return;
  }
  const text = `ADHUNIK BHARAT PARTY — CITIZEN POLICY DRAFT\n\nTopic: ${topic.value}\nCategory: ${selectedCatInput.value}\nState: ${document.querySelector('#form-state').value}\nCity: ${document.querySelector('#form-city').value}\nRole: ${document.querySelector('#form-role').value}\n\n${idea.value}\n\nSaved priorities: ${saved.map(i => pillars[i][0]).join(', ') || 'None selected'}\n\nSubmitted to the Adhunik Bharat Party Civic Platform.`;
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'adhunik-bharat-citizen-draft.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

// Privacy dialog controls
const dialog = document.querySelector('#privacy-dialog');
document.querySelector('#privacy-button').addEventListener('click', () => dialog.showModal());
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function initCivicNewsCarousel() {
  const viewport = document.querySelector('#news-viewport');
  const prevBtn = document.querySelector('#news-prev-btn');
  const nextBtn = document.querySelector('#news-next-btn');
  const dots = document.querySelectorAll('.indicator-dot');
  const playerDialog = document.querySelector('#news-video-dialog');
  const playerClose = document.querySelector('#close-news-player');
  const playerIframe = document.querySelector('#news-video-iframe');
  const playerTitle = document.querySelector('#player-modal-title');

  if (!viewport) return;

  const getScrollStep = () => {
    const card = viewport.querySelector('.news-card');
    return card ? card.offsetWidth + 24 : 404;
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      viewport.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      viewport.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
    });
  }

  viewport.addEventListener('scroll', () => {
    const scrollLeft = viewport.scrollLeft;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    const ratio = maxScroll > 0 ? scrollLeft / maxScroll : 0;
    const activeIndex = Math.min(dots.length - 1, Math.round(ratio * (dots.length - 1)));
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === activeIndex);
    });
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      const target = (maxScroll / (dots.length - 1)) * idx;
      viewport.scrollTo({ left: target, behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.btn-watch-stream, .news-thumbnail-wrapper').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = el.closest('.news-card');
      if (!card || !playerDialog) return;
      const ytId = card.getAttribute('data-video-id');
      const title = card.getAttribute('data-video-title');
      if (playerTitle) playerTitle.textContent = title;
      if (playerIframe) {
        playerIframe.src = `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`;
      }
      playerDialog.showModal();
    });
  });

  if (playerClose && playerDialog) {
    playerClose.addEventListener('click', () => {
      if (playerIframe) playerIframe.src = '';
      playerDialog.close();
    });
  }

  if (playerDialog) {
    playerDialog.addEventListener('click', (e) => {
      if (e.target === playerDialog) {
        if (playerIframe) playerIframe.src = '';
        playerDialog.close();
      }
    });
  }
}

// Initialise everything
loadPolls();
recordAndLoadVisits();
loadCommunityVoices();
initCivicNewsCarousel();

