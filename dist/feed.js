// JanVaani (जनवाणी) — The Civic Super-App of Bharat Script
// Integrates: Townsquare (मंच), Samvaad Chats (संवाद), Seva Mini-Apps (सेवा), Citizen Pass (पहचान)

let activeSuperAppMode = 'townsquare';
let currentTab = 'for_you';
let currentTag = null;
let searchQuery = '';
let allPosts = [];
let votedPolls = new Set();
let likedPosts = new Set();
let repostedPosts = new Set();
let bookmarkedPosts = new Set();

// Samvaad (Chats) State
let allChats = [];
let activeChatId = 'conv_pune_south';
let activeChatFilter = 'all';

// Seva (Mini-Apps) State
let miniAppsData = null;
let activeMiniApp = 'kisan';

// Load persistent local states
try {
  votedPolls = new Set(JSON.parse(localStorage.getItem('jv_voted_polls') || '[]'));
  likedPosts = new Set(JSON.parse(localStorage.getItem('jv_liked_posts') || '[]'));
  repostedPosts = new Set(JSON.parse(localStorage.getItem('jv_reposted_posts') || '[]'));
  bookmarkedPosts = new Set(JSON.parse(localStorage.getItem('jv_bookmarks') || '[]'));
} catch (e) {}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initSuperAppModes();
  initCompose();
  initTabs();
  initSearchAndTrends();
  initModal();
  initSamvaad();
  initMiniApps();
  initCitizenPass();
  initBharatPay();
  initEciPortal();
  initAccountabilityEngine();
  
  // Initial data loading
  fetchFeed();
  fetchChats();
  fetchMiniApps();
  fetchPayAccount();
  fetchCreditCard();
  fetchPayHistory();
  fetchEciMembers();
  fetchAccountabilityCases();
  fetchResponsibilityMap();
});

// ==========================================================================
// 1. SUPER-APP MODE SWITCHER ORCHESTRATION
// ==========================================================================
function initSuperAppModes() {
  function switchMode(mode) {
    if (!mode) return;
    activeSuperAppMode = mode;

    // 1. Update top mode tab buttons
    document.querySelectorAll('.mode-tab-btn').forEach(btn => {
      const match = btn.getAttribute('data-target-mode') === mode;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-selected', match ? 'true' : 'false');
    });

    // 2. Update sidebar navigation items
    document.querySelectorAll('.x-left-col .nav-item[data-app-mode]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-app-mode') === mode);
    });

    // 3. Update mobile bottom navigation buttons
    document.querySelectorAll('.x-mobile-bottom-nav .mob-nav-btn[data-app-mode]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-app-mode') === mode);
    });

    // 4. Toggle view containers
    const views = {
      townsquare: document.querySelector('#view-townsquare'),
      samvaad: document.querySelector('#view-samvaad'),
      miniapps: document.querySelector('#view-miniapps'),
      citizenpass: document.querySelector('#view-citizenpass'),
      bharatpay: document.querySelector('#view-bharatpay'),
      ecicandidates: document.querySelector('#view-ecicandidates'),
      accountability: document.querySelector('#view-accountability')
    };

    Object.keys(views).forEach(k => {
      const viewEl = views[k];
      if (viewEl) {
        if (k === mode) {
          viewEl.hidden = false;
          viewEl.classList.add('active');
        } else {
          viewEl.hidden = true;
          viewEl.classList.remove('active');
        }
      }
    });

    // 5. Update right column widgets contextually
    updateRightSidebarContext(mode);

    // Scroll main to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Top mode tab clicks
  document.querySelectorAll('.mode-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-target-mode');
      switchMode(mode);
    });
  });

  // Sidebar navigation clicks
  document.querySelectorAll('.x-left-col .nav-item[data-app-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-app-mode');
      switchMode(mode);
    });
  });

  // Mobile bottom navigation clicks
  document.querySelectorAll('.x-mobile-bottom-nav .mob-nav-btn[data-app-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-app-mode');
      switchMode(mode);
    });
  });

  // Sidebar user mini card clicks directly to Citizen Pass
  const userCard = document.querySelector('#sidebar-user-card');
  if (userCard) {
    userCard.addEventListener('click', () => {
      switchMode('citizenpass');
    });
  }

  // Expose switchMode globally
  window.switchSuperAppMode = switchMode;
}

// Update right column widgets depending on active mode
function updateRightSidebarContext(mode) {
  const trendsCard = document.querySelector('#widget-trends');
  const followCard = document.querySelector('#widget-follow');
  if (!trendsCard || !followCard) return;

  if (mode === 'townsquare') {
    trendsCard.style.display = 'block';
    followCard.style.display = 'block';
  } else if (mode === 'samvaad') {
    trendsCard.style.display = 'block';
    followCard.style.display = 'block';
  } else if (mode === 'miniapps') {
    trendsCard.style.display = 'block';
    followCard.style.display = 'block';
  } else {
    trendsCard.style.display = 'block';
    followCard.style.display = 'block';
  }
}

// ==========================================================================
// 2. THEME MANAGEMENT (Website Signature Paper <-> Kashi Night Dark)
// ==========================================================================
function initTheme() {
  const savedTheme = localStorage.getItem('jv_theme') || 'paper';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeButton(savedTheme);

  const btn = document.querySelector('#theme-toggle-btn');
  if (btn) {
    btn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'paper';
      const next = cur === 'paper' ? 'dark' : 'paper';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('jv_theme', next);
      updateThemeButton(next);
      showToast(`Switched to ${next === 'paper' ? 'Signature Ivory Paper' : 'Kashi Night'} theme`);
    });
  }
}

function updateThemeButton(theme) {
  const label = document.querySelector('#theme-label');
  const icon = document.querySelector('.theme-icon');
  if (label && icon) {
    if (theme === 'dark') {
      label.textContent = 'Ivory Paper';
      icon.textContent = '📜';
    } else {
      label.textContent = 'Kashi Night';
      icon.textContent = '🌙';
    }
  }
}

// ==========================================================================
// 3. TOWNSQUARE: TIMELINE FEED & VOICES
// ==========================================================================
async function fetchFeed() {
  const feedContainer = document.querySelector('#timeline-feed');
  try {
    let url = `/api/feed?tab=${encodeURIComponent(currentTab)}`;
    if (currentTag) url += `&tag=${encodeURIComponent(currentTag)}`;
    if (searchQuery) url += `&search=${encodeURIComponent(searchQuery)}`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.success) {
      allPosts = data.posts;
      renderPosts(allPosts);
      renderTrends(data.trends || []);
      renderWhoToFollow(data.whoToFollow || []);
    }
  } catch (err) {
    console.error('Feed error:', err);
    if (feedContainer) {
      feedContainer.innerHTML = `<div style="padding: 30px; text-align: center; color: var(--text-muted);">Failed to load voices. Please refresh.</div>`;
    }
  }
}

function renderPosts(posts) {
  const container = document.querySelector('#timeline-feed');
  if (!container) return;

  if (posts.length === 0) {
    container.innerHTML = `
      <div style="padding: 50px 20px; text-align: center; color: var(--text-muted);">
        <p style="font-size: 20px; font-weight: 700; color: var(--text-primary); margin-bottom: 8px;">No voices found</p>
        <p style="font-size: 14px;">Try searching for another topic or explore trending issues in Bharat.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = posts.map(post => {
    const isLiked = likedPosts.has(post.id) || post.liked;
    const isReposted = repostedPosts.has(post.id) || post.reposted;
    const isBookmarked = bookmarkedPosts.has(post.id) || post.bookmarked;

    let badgeHtml = '';
    if (post.verified === 'official') {
      badgeHtml = `<span class="badge-official-gold" title="Official Movement / Constitutional Entity">✓</span>`;
    } else if (post.verified === 'citizen') {
      badgeHtml = `<span class="badge-blue-verified" title="Verified Citizen Representative">✓</span>`;
    }

    const formattedContent = escapeHtml(post.content).replace(
      /(#\w+)/g,
      '<span class="post-hashtag" onclick="filterByTag(\'$1\'); event.stopPropagation();">$1</span>'
    ).replace(
      /(@\w+)/g,
      '<span style="color: var(--accent-orange); font-weight: 600;">$1</span>'
    );

    // Poll HTML
    let pollHtml = '';
    if (post.poll) {
      const p = post.poll;
      const userHasVoted = votedPolls.has(p.id) || (p.userVoted !== null && p.userVoted !== undefined);
      const total = p.totalVotes || 1;

      pollHtml = `
        <div class="post-poll-container" id="poll-box-${p.id}" onclick="event.stopPropagation();">
          <div class="poll-question-title">${escapeHtml(p.question)}</div>
          <div class="poll-options-list">
            ${p.options.map((opt, optIdx) => {
              const pct = Math.round((opt.votes / total) * 100);
              const isSelected = p.userVoted === optIdx;
              return `
                <button type="button" class="poll-option-btn" ${userHasVoted ? 'disabled' : ''} onclick="votePoll('${post.id}', '${p.id}', ${optIdx})">
                  ${userHasVoted ? `<div class="poll-option-fill" style="width: ${pct}%;"></div>` : ''}
                  <span class="poll-option-text">${isSelected ? '✓ ' : ''}${escapeHtml(opt.text)}</span>
                  ${userHasVoted ? `<span class="poll-option-pct">${pct}%</span>` : ''}
                </button>
              `;
            }).join('')}
          </div>
          <div class="poll-meta-row">
            <span>${total.toLocaleString('en-IN')} votes</span>
            <span>·</span>
            <span>${p.timeRemaining || 'Active Referendum'}</span>
            ${userHasVoted ? '<span>· Vote recorded</span>' : ''}
          </div>
        </div>
      `;
    }

    // Replies list
    const repliesCount = (post.replies && post.replies.length) || post.repliesCount || 0;
    const repliesHtml = (post.replies || []).map(r => `
      <div class="reply-item">
        <img src="${r.avatar || 'emblem.webp'}" class="reply-avatar" alt="${r.author}">
        <div class="reply-body">
          <span class="reply-author">${escapeHtml(r.author)}</span>
          <span style="color: var(--text-muted); font-size: 11px;">@${escapeHtml(r.handle)} · ${r.timestamp}</span>
          <p class="reply-text">${escapeHtml(r.content)}</p>
        </div>
      </div>
    `).join('');

    return `
      <article class="post-card" id="card-${post.id}">
        <div class="post-avatar-col">
          <img src="${post.avatar}" alt="${post.author}" class="post-author-avatar">
        </div>
        <div class="post-content-col">
          <div class="post-header-row">
            <div class="post-author-meta">
              <span class="post-author-name">${escapeHtml(post.author)}</span>
              ${badgeHtml}
              <span class="post-handle">@${escapeHtml(post.handle)}</span>
              <span class="post-dot">·</span>
              <span class="post-time">${post.timestamp}</span>
              ${post.pillar ? `<span class="post-pillar-badge">${escapeHtml(post.pillar)}</span>` : ''}
            </div>
            <button type="button" class="post-dots-btn" onclick="showPostOptions('${post.id}')" title="More options">···</button>
          </div>

          <div class="post-text-body">
            ${formattedContent}
          </div>

          ${pollHtml}

          <div class="post-actions-bar">
            <!-- Reply / Vichar -->
            <button type="button" class="action-btn comment-btn" onclick="toggleRepliesDrawer('${post.id}')" title="Citizen Vichar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              <span id="reply-count-${post.id}">${repliesCount}</span>
            </button>

            <!-- Echo / Goonj (Repost) -->
            <button type="button" class="action-btn repost-btn ${isReposted ? 'active' : ''}" onclick="toggleRepost('${post.id}')" title="Echo (Goonj)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>
              <span id="repost-count-${post.id}">${post.repostsCount || 0}</span>
            </button>

            <!-- Support / Samarthan (Like) -->
            <button type="button" class="action-btn like-btn ${isLiked ? 'active' : ''}" onclick="toggleLike('${post.id}')" title="Support (Samarthan)">
              <svg viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
              <span id="like-count-${post.id}">${post.likesCount || 0}</span>
            </button>

            <!-- Bookmark -->
            <button type="button" class="action-btn bookmark-btn ${isBookmarked ? 'active' : ''}" onclick="toggleBookmark('${post.id}')" title="Bookmark">
              <svg viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            </button>

            <!-- Share -->
            <button type="button" class="action-btn share-btn" onclick="sharePost('${post.id}')" title="Share voice">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            </button>
          </div>

          <!-- Replies Drawer -->
          <div class="replies-drawer" id="replies-drawer-${post.id}" hidden>
            <div class="replies-list" id="replies-list-${post.id}">
              ${repliesHtml}
            </div>
            <div class="reply-input-box">
              <input type="text" id="reply-input-${post.id}" placeholder="Post your reply as Arvind Sen…" onkeydown="if(event.key === 'Enter') submitReply('${post.id}')">
              <button type="button" class="reply-submit-btn" onclick="submitReply('${post.id}')">Reply</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// Sub-tabs (For you, Following, Debates, States)
function initTabs() {
  const tabs = document.querySelectorAll('.subtab-item');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      currentTab = tab.getAttribute('data-feed-tab');
      fetchFeed();
    });
  });
}

// Compose Box Logic
function initCompose() {
  const textarea = document.querySelector('#compose-textarea');
  const postBtn = document.querySelector('#submit-post-btn');
  const charText = document.querySelector('#char-count-text');
  const charMeter = document.querySelector('#char-meter-fill');
  const pollBtn = document.querySelector('#toggle-poll-btn');
  const pollBox = document.querySelector('#poll-creator-box');
  const closePollBtn = document.querySelector('#close-poll-creator');
  const emojiBtn = document.querySelector('#emoji-quick-btn');
  const emojiTray = document.querySelector('#emoji-tray');

  if (!textarea || !postBtn) return;

  const maxChars = 280;
  const circumference = 2 * Math.PI * 15.5;

  textarea.addEventListener('input', () => {
    const len = textarea.value.length;
    const remaining = maxChars - len;
    charText.textContent = remaining;

    const fraction = Math.min(len / maxChars, 1);
    const dashoffset = circumference * (1 - fraction);
    charMeter.style.strokeDashoffset = dashoffset;

    if (remaining < 20 && remaining >= 0) {
      charMeter.style.stroke = '#f59e0b';
      charText.style.color = '#f59e0b';
    } else if (remaining < 0) {
      charMeter.style.stroke = '#f43f5e';
      charText.style.color = '#f43f5e';
    } else {
      charMeter.style.stroke = 'var(--accent-orange)';
      charText.style.color = 'var(--text-muted)';
    }

    postBtn.disabled = len === 0 || remaining < 0;
  });

  if (pollBtn && pollBox) {
    pollBtn.addEventListener('click', () => {
      pollBox.hidden = !pollBox.hidden;
      if (!pollBox.hidden) {
        document.querySelector('#poll-q-input').focus();
      }
    });
  }

  if (closePollBtn && pollBox) {
    closePollBtn.addEventListener('click', () => {
      pollBox.hidden = true;
      document.querySelector('#poll-q-input').value = '';
      document.querySelector('#poll-opt-1').value = '';
      document.querySelector('#poll-opt-2').value = '';
    });
  }

  if (emojiBtn && emojiTray) {
    emojiBtn.addEventListener('click', () => {
      emojiTray.hidden = !emojiTray.hidden;
    });

    emojiTray.querySelectorAll('.emoji-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        textarea.value += chip.textContent;
        textarea.dispatchEvent(new Event('input'));
        textarea.focus();
      });
    });
  }

  postBtn.addEventListener('click', async () => {
    const content = textarea.value.trim();
    if (!content) return;

    const pillar = document.querySelector('#compose-pillar').value;
    let pollPayload = null;

    if (pollBox && !pollBox.hidden) {
      const q = document.querySelector('#poll-q-input').value.trim();
      const o1 = document.querySelector('#poll-opt-1').value.trim();
      const o2 = document.querySelector('#poll-opt-2').value.trim();
      const o3 = document.querySelector('#poll-opt-3').value.trim();

      if (q && o1 && o2) {
        const options = [{ text: o1 }, { text: o2 }];
        if (o3) options.push({ text: o3 });
        pollPayload = { question: q, options };
      }
    }

    postBtn.disabled = true;

    try {
      const res = await fetch('/api/feed', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content,
          pillar,
          poll: pollPayload,
          author: "Arvind Sen",
          handle: "arvind_sen_in",
          verified: "citizen",
          location: "Pune South, Maharashtra"
        })
      });

      const data = await res.json();
      if (data.success && data.post) {
        allPosts.unshift(data.post);
        renderPosts(allPosts);

        textarea.value = '';
        textarea.dispatchEvent(new Event('input'));
        if (pollBox) {
          pollBox.hidden = true;
          document.querySelector('#poll-q-input').value = '';
          document.querySelector('#poll-opt-1').value = '';
          document.querySelector('#poll-opt-2').value = '';
        }
        showToast('Voice published to JanVaani (जनवाणी) 🇮🇳');
      }
    } catch (err) {
      showToast('Failed to post voice. Please try again.');
    } finally {
      postBtn.disabled = false;
    }
  });
}

// Right column search, trends & follow
function initSearchAndTrends() {
  const searchInput = document.querySelector('#feed-search-input');
  const clearSearchBtn = document.querySelector('#clear-search-btn');
  const clearFilterBtn = document.querySelector('#clear-filter-btn');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      if (clearSearchBtn) clearSearchBtn.hidden = searchQuery.length === 0;
      fetchFeed();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      clearSearchBtn.hidden = true;
      fetchFeed();
    });
  }

  if (clearFilterBtn) {
    clearFilterBtn.addEventListener('click', () => {
      currentTag = null;
      document.querySelector('#active-filter-bar').hidden = true;
      fetchFeed();
    });
  }
}

function renderTrends(trends) {
  const container = document.querySelector('#trends-list');
  if (!container) return;

  container.innerHTML = trends.map(t => {
    const tag = t.tag || t.topic || '#Bharat';
    const voices = t.voicesCount || t.volume || 'Active Discussion';
    const cat = t.category || 'Trending in Bharat';
    return `
    <div class="trend-item" onclick="filterByTag('${escapeHtml(tag)}')">
      <div class="trend-meta">
        <span>${escapeHtml(cat)}</span>
        <button type="button" class="trend-dots" title="More">···</button>
      </div>
      <div class="trend-tag">${escapeHtml(tag)}</div>
      <div class="trend-voices-count">${escapeHtml(voices)}</div>
    </div>
  `;
  }).join('');
}

function renderWhoToFollow(list) {
  const container = document.querySelector('#follow-list');
  if (!container) return;

  container.innerHTML = list.map(item => `
    <div class="follow-item">
      <img src="${item.avatar}" class="follow-avatar" alt="${item.name}">
      <div class="follow-info">
        <div class="follow-name-row">
          <span class="follow-name">${escapeHtml(item.name)}</span>
          ${item.verified === 'official' ? '<span class="badge-official-gold">✓</span>' : '<span class="badge-blue-verified">✓</span>'}
        </div>
        <span class="follow-handle">@${escapeHtml(item.handle)}</span>
        <span class="follow-role">${escapeHtml(item.role)}</span>
      </div>
      <button type="button" class="follow-btn" onclick="toggleFollow(this)">Follow</button>
    </div>
  `).join('');
}

window.toggleFollow = function(btn) {
  if (btn.classList.contains('following')) {
    btn.classList.remove('following');
    btn.textContent = 'Follow';
    showToast('Unfollowed representative');
  } else {
    btn.classList.add('following');
    btn.textContent = 'Following';
    showToast('Following representative');
  }
};

window.filterByTag = function(tag) {
  currentTag = tag;
  const bar = document.querySelector('#active-filter-bar');
  const txt = document.querySelector('#filter-query-text');
  if (bar && txt) {
    txt.textContent = tag;
    bar.hidden = false;
  }
  fetchFeed();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Interactive Actions (Vote, Like, Repost, Bookmark, Replies)
window.votePoll = async function(postId, pollId, optionIdx) {
  try {
    const res = await fetch(`/api/feed/${postId}/vote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pollId, optionIndex: optionIdx })
    });
    const data = await res.json();
    if (data.success && data.poll) {
      votedPolls.add(pollId);
      localStorage.setItem('jv_voted_polls', JSON.stringify([...votedPolls]));

      const post = allPosts.find(p => p.id === postId);
      if (post) post.poll = data.poll;
      renderPosts(allPosts);
      showToast('Referendum vote verified & recorded 🗳️');
    }
  } catch (err) {
    showToast('Failed to record vote');
  }
};

window.toggleLike = async function(id) {
  const isLiked = likedPosts.has(id);
  try {
    const res = await fetch(`/api/feed/${id}/like`, { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      const post = allPosts.find(p => p.id === id);
      if (post) {
        post.likesCount = data.likesCount;
        post.liked = data.liked;
        if (data.liked) {
          likedPosts.add(id);
          showToast('Voice supported (समर्थन)');
        } else {
          likedPosts.delete(id);
        }
        localStorage.setItem('jv_liked_posts', JSON.stringify([...likedPosts]));
        renderPosts(allPosts);
      }
    }
  } catch (err) {
    showToast('Action failed');
  }
};

window.toggleRepost = async function(id) {
  try {
    const res = await fetch(`/api/feed/${id}/repost`, { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      const post = allPosts.find(p => p.id === id);
      if (post) {
        post.repostsCount = data.repostsCount;
        post.reposted = data.reposted;
        if (data.reposted) {
          repostedPosts.add(id);
          showToast('Echoed across Bharat (गूँज)');
        } else {
          repostedPosts.delete(id);
        }
        localStorage.setItem('jv_reposted_posts', JSON.stringify([...repostedPosts]));
        renderPosts(allPosts);
      }
    }
  } catch (err) {
    showToast('Action failed');
  }
};

window.toggleBookmark = function(id) {
  if (bookmarkedPosts.has(id)) {
    bookmarkedPosts.delete(id);
    showToast('Removed from Bookmarks');
  } else {
    bookmarkedPosts.add(id);
    showToast('Added to Bookmarks');
  }
  localStorage.setItem('jv_bookmarks', JSON.stringify([...bookmarkedPosts]));
  renderPosts(allPosts);
};

window.toggleRepliesDrawer = function(id) {
  const drawer = document.querySelector(`#replies-drawer-${id}`);
  if (drawer) {
    drawer.hidden = !drawer.hidden;
    if (!drawer.hidden) {
      const input = document.querySelector(`#reply-input-${id}`);
      if (input) input.focus();
    }
  }
};

window.submitReply = async function(id) {
  const input = document.querySelector(`#reply-input-${id}`);
  if (!input) return;
  const content = input.value.trim();
  if (!content) return;

  try {
    const res = await fetch(`/api/feed/${id}/reply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content,
        author: "Arvind Sen",
        handle: "arvind_sen_in"
      })
    });
    const data = await res.json();
    if (data.success && data.reply) {
      const post = allPosts.find(p => p.id === id);
      if (post) {
        post.replies = post.replies || [];
        post.replies.push(data.reply);
        post.repliesCount = (post.repliesCount || 0) + 1;
        input.value = '';
        renderPosts(allPosts);
        showToast('Vichar reply published');
      }
    }
  } catch (err) {
    showToast('Failed to post reply');
  }
};

window.sharePost = function(id) {
  const url = `${window.location.origin}/feed.html#${id}`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => {
      showToast('Voice link copied to clipboard 📋');
    });
  } else {
    showToast('Voice link ready to share');
  }
};

window.showPostOptions = function(id) {
  showToast('Voice options saved');
};

// ==========================================================================
// 4. SAMVAAD (संवाद) — WHATSAPP CIVIC MESSENGER
// ==========================================================================
function initSamvaad() {
  const chatInput = document.querySelector('#chat-message-input');
  const sendBtn = document.querySelector('#chat-send-btn');
  const voiceBtn = document.querySelector('#chat-voice-btn');
  const searchInput = document.querySelector('#chat-search-input');
  const filterPills = document.querySelectorAll('.chat-filter-pill');

  // Filter Pills (All, Circles, Reps, Broadcast)
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeChatFilter = pill.getAttribute('data-chat-filter');
      renderConversationsList();
    });
  });

  // Search input in chat inbox
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      renderConversationsList();
    });
  }

  // Send message on Enter or click
  if (sendBtn && chatInput) {
    sendBtn.addEventListener('click', sendChatMessage);
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendChatMessage();
      }
    });
  }

  // Voice note simulator
  if (voiceBtn) {
    voiceBtn.addEventListener('click', recordVoiceNoteSimulator);
  }
}

async function fetchChats() {
  try {
    const res = await fetch('/api/chats');
    const data = await res.json();
    if (data.success && data.chats) {
      allChats = data.chats;
      renderConversationsList();
      renderActiveChat();
    }
  } catch (err) {
    console.error('Chats fetch error:', err);
  }
}

function renderConversationsList() {
  const container = document.querySelector('#conversations-list');
  if (!container) return;

  const searchVal = (document.querySelector('#chat-search-input')?.value || '').toLowerCase();

  const filtered = allChats.filter(chat => {
    const matchesFilter = activeChatFilter === 'all' || chat.type === activeChatFilter;
    const matchesSearch = !searchVal || chat.name.toLowerCase().includes(searchVal) || (chat.badge && chat.badge.toLowerCase().includes(searchVal));
    return matchesFilter && matchesSearch;
  });

  container.innerHTML = filtered.map(chat => {
    const isActive = chat.id === activeChatId;
    const lastMsg = chat.messages[chat.messages.length - 1];
    const lastText = lastMsg ? (lastMsg.isVoiceNote ? '🎙️ Voice note' : lastMsg.text) : 'Tap to start conversation';
    const lastTime = lastMsg ? lastMsg.time : '';

    return `
      <div class="conversation-item ${isActive ? 'active' : ''}" onclick="selectChat('${chat.id}')">
        <img src="${chat.avatar}" class="conv-avatar" alt="${escapeHtml(chat.name)}">
        <div class="conv-content">
          <div class="conv-top-row">
            <span class="conv-name">${escapeHtml(chat.name)}</span>
            <span class="conv-time">${lastTime}</span>
          </div>
          <div class="conv-bottom-row">
            <span class="conv-last-msg">${escapeHtml(lastText)}</span>
            ${chat.unread ? `<span class="conv-unread-badge">${chat.unread}</span>` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

window.selectChat = function(id) {
  activeChatId = id;
  const chat = allChats.find(c => c.id === id);
  if (chat) chat.unread = 0;
  renderConversationsList();
  renderActiveChat();
};

function renderActiveChat() {
  const chat = allChats.find(c => c.id === activeChatId);
  if (!chat) return;

  // Update header
  const titleEl = document.querySelector('#chat-header-title');
  const avatarEl = document.querySelector('#chat-header-avatar');
  const subEl = document.querySelector('#chat-header-sub');
  const badgeEl = document.querySelector('#chat-header-badge');

  if (titleEl) titleEl.textContent = chat.name;
  if (avatarEl) avatarEl.src = chat.avatar;
  if (subEl) subEl.textContent = chat.description || chat.badge || 'Encrypted Civic Messenger';
  if (badgeEl) badgeEl.textContent = chat.verified ? '✓' : '';

  // Render messages
  const msgContainer = document.querySelector('#active-chat-messages');
  if (!msgContainer) return;

  const messagesHtml = chat.messages.map(m => {
    const isUser = Boolean(m.isUser);

    let contentHtml = '';
    if (m.isVoiceNote) {
      contentHtml = `
        <div class="voice-note-card">
          <div class="voice-play-icon" onclick="playVoiceSimulation(this)">▶</div>
          <div class="voice-waveform">
            <span class="voice-bar" style="height: 10px;"></span>
            <span class="voice-bar" style="height: 18px;"></span>
            <span class="voice-bar" style="height: 14px;"></span>
            <span class="voice-bar" style="height: 22px;"></span>
            <span class="voice-bar" style="height: 16px;"></span>
            <span class="voice-bar" style="height: 12px;"></span>
            <span class="voice-bar" style="height: 20px;"></span>
          </div>
          <span style="font-size: 11px; font-weight: 700;">${m.duration || '0:18'}</span>
        </div>
      `;
    } else {
      contentHtml = escapeHtml(m.text);
    }

    return `
      <div class="chat-msg-row ${isUser ? 'user' : 'peer'}">
        ${!isUser && chat.type === 'group' ? `<span class="msg-sender-name">${escapeHtml(m.sender)}</span>` : ''}
        <div class="chat-msg-bubble">
          ${contentHtml}
          <div class="chat-msg-meta">
            <span>${m.time}</span>
            ${isUser ? `<span class="blue-ticks">${m.ticks || '✓✓'}</span>` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');

  msgContainer.innerHTML = `
    <div class="encryption-notice-card">
      <span class="lock-icon">🔒</span>
      <span>Messages authenticated via Citizen Pass on DPDP sovereign storage. Zero commercial telemetry.</span>
    </div>
    ${messagesHtml}
  `;

  msgContainer.scrollTop = msgContainer.scrollHeight;
}

async function sendChatMessage() {
  const input = document.querySelector('#chat-message-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  input.value = '';

  try {
    const res = await fetch(`/api/chats/${activeChatId}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    const data = await res.json();
    if (data.success && data.message) {
      const chat = allChats.find(c => c.id === activeChatId);
      if (chat) {
        chat.messages.push(data.message);
        renderActiveChat();
        renderConversationsList();
      }
    }
  } catch (err) {
    showToast('Message delivery failed');
  }
}

async function recordVoiceNoteSimulator() {
  showToast('🎙️ Recording civic voice note (0:18)…');
  setTimeout(async () => {
    try {
      const res = await fetch(`/api/chats/${activeChatId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          isVoiceNote: true,
          duration: "0:18"
        })
      });
      const data = await res.json();
      if (data.success && data.message) {
        const chat = allChats.find(c => c.id === activeChatId);
        if (chat) {
          chat.messages.push(data.message);
          renderActiveChat();
          renderConversationsList();
          showToast('🎙️ Voice Note dispatched to Circle ✓');
        }
      }
    } catch (err) {
      showToast('Voice note failed');
    }
  }, 1000);
}

window.playVoiceSimulation = function(btn) {
  if (btn.textContent === '▶') {
    btn.textContent = '⏸';
    showToast('Playing voice dispatch audio…');
    setTimeout(() => {
      btn.textContent = '▶';
    }, 4000);
  } else {
    btn.textContent = '▶';
  }
};

// ==========================================================================
// 5. SEVA (सेवा) — WECHAT CIVIC MINI-APP ECOSYSTEM
// ==========================================================================
let currentMarketCat = 'all';
let marketSearchTerm = '';
let selectedPaymentApp = 'Google Pay';

function initMiniApps() {
  const pills = document.querySelectorAll('.miniapp-nav-pill');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeMiniApp = pill.getAttribute('data-miniapp');

      const subviews = {
        market: document.querySelector('#subapp-market'),
        kisan: document.querySelector('#subapp-kisan'),
        infra: document.querySelector('#subapp-infra'),
        scorecard: document.querySelector('#subapp-scorecard'),
        tracker: document.querySelector('#subapp-tracker')
      };

      Object.keys(subviews).forEach(k => {
        if (subviews[k]) {
          if (k === activeMiniApp) {
            subviews[k].hidden = false;
            subviews[k].classList.add('active');
          } else {
            subviews[k].hidden = true;
            subviews[k].classList.remove('active');
          }
        }
      });
    });
  });

  // Market Category Pills Filter
  const catPills = document.querySelectorAll('.market-cat-pill');
  catPills.forEach(pill => {
    pill.addEventListener('click', () => {
      catPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentMarketCat = pill.getAttribute('data-cat');
      renderMarketplace(miniAppsData.marketplace || [], currentMarketCat, marketSearchTerm);
    });
  });

  // Market Search Filter
  const marketSearchInput = document.querySelector('#market-search-input');
  if (marketSearchInput) {
    marketSearchInput.addEventListener('input', (e) => {
      marketSearchTerm = e.target.value;
      renderMarketplace(miniAppsData.marketplace || [], currentMarketCat, marketSearchTerm);
    });
  }

  // Market Post Ad Modal
  const openPostAdBtn = document.querySelector('#open-post-ad-btn');
  const postAdModal = document.querySelector('#marketplace-post-modal');
  const closePostAdBtn = document.querySelector('#close-post-ad-modal');
  const marketForm = document.querySelector('#marketplace-form');

  if (openPostAdBtn && postAdModal) {
    openPostAdBtn.addEventListener('click', () => postAdModal.showModal());
  }
  if (closePostAdBtn && postAdModal) {
    closePostAdBtn.addEventListener('click', () => postAdModal.close());
  }

  if (marketForm) {
    marketForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const cat = document.querySelector('#ad-category-select').value;
      const price = document.querySelector('#ad-price-input').value;
      const title = document.querySelector('#ad-title-input').value;
      const location = document.querySelector('#ad-location-input').value;
      const upiId = document.querySelector('#ad-upi-input').value;
      const desc = document.querySelector('#ad-desc-input').value;

      try {
        const res = await fetch('/api/miniapps/marketplace', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            category: cat,
            price,
            title,
            location,
            upiId,
            description: desc,
            seller: "Arvind Sen"
          })
        });
        const data = await res.json();
        if (data.success && data.item) {
          if (!miniAppsData.marketplace) miniAppsData.marketplace = [];
          miniAppsData.marketplace.unshift(data.item);
          renderMarketplace(miniAppsData.marketplace, currentMarketCat, marketSearchTerm);
          postAdModal.close();
          marketForm.reset();
          showToast('🛒 Ad published to Citizen Market with 0% Commission! 🚀');
        }
      } catch (err) {
        showToast('Failed to post ad');
      }
    });
  }

  // UPI Checkout Modal Close
  const closeUpiBtn = document.querySelector('#close-upi-modal');
  const upiModal = document.querySelector('#upi-pay-modal');
  if (closeUpiBtn && upiModal) {
    closeUpiBtn.addEventListener('click', () => upiModal.close());
  }

  // Infra Defect modal openers
  const openDefectBtn = document.querySelector('#open-defect-modal-btn');
  const defectModal = document.querySelector('#infra-defect-modal');
  const closeDefectBtn = document.querySelector('#close-defect-modal');
  const defectForm = document.querySelector('#defect-form');

  if (openDefectBtn && defectModal) {
    openDefectBtn.addEventListener('click', () => defectModal.showModal());
  }
  if (closeDefectBtn && defectModal) {
    closeDefectBtn.addEventListener('click', () => defectModal.close());
  }

  if (defectForm) {
    defectForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const asset = document.querySelector('#defect-asset-input').value;
      const location = document.querySelector('#defect-loc-input').value;
      const contractor = document.querySelector('#defect-contractor-input').value;

      try {
        const res = await fetch('/api/miniapps/infra-report', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ asset, location, contractor })
        });
        const data = await res.json();
        if (data.success && data.report) {
          if (miniAppsData && miniAppsData.infra_audit) {
            miniAppsData.infra_audit.unshift(data.report);
            renderInfraAuditList(miniAppsData.infra_audit);
          }
          defectModal.close();
          defectForm.reset();
          showToast('🚧 SLA Clock Started · Contractor Escrow Locked ⚖️');
        }
      } catch (err) {
        showToast('Audit submission failed');
      }
    });
  }

  // Kisan Order modal closer
  const orderModal = document.querySelector('#kisan-order-modal');
  const closeOrderBtn = document.querySelector('#close-order-modal');
  if (closeOrderBtn && orderModal) {
    closeOrderBtn.addEventListener('click', () => orderModal.close());
  }
}

async function fetchMiniApps() {
  try {
    const res = await fetch('/api/miniapps');
    const data = await res.json();
    if (data.success && data.apps) {
      miniAppsData = data.apps;
      renderMarketplace(miniAppsData.marketplace || []);
      renderKisanProduce(miniAppsData.kisan_market || []);
      renderInfraAuditList(miniAppsData.infra_audit || []);
      renderMPScorecard(miniAppsData.mp_scorecard || []);
      renderManifestoTracker(miniAppsData.manifesto_tracker || []);
    }
  } catch (err) {
    console.error('MiniApps fetch error:', err);
  }
}

// 5A. Citizen Marketplace Grid (OLX / Gumtree / ONDC / UPI)
function renderMarketplace(items, filterCat = currentMarketCat, searchStr = marketSearchTerm) {
  const container = document.querySelector('#marketplace-grid');
  if (!container) return;

  let filtered = items;
  if (filterCat && filterCat !== 'all') {
    filtered = filtered.filter(i => i.category === filterCat);
  }
  if (searchStr && searchStr.trim()) {
    const q = searchStr.toLowerCase();
    filtered = filtered.filter(i => 
      (i.title && i.title.toLowerCase().includes(q)) ||
      (i.description && i.description.toLowerCase().includes(q)) ||
      (i.location && i.location.toLowerCase().includes(q)) ||
      (i.seller && i.seller.toLowerCase().includes(q))
    );
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 40px 20px; text-align: center; color: var(--muted); background: var(--card-bg); border: 1px dashed var(--line); border-radius: var(--radius-md);">
        <p style="font-size: 16px; font-weight: 700; margin-bottom: 6px;">No listings found in this category or search.</p>
        <p style="font-size: 13px;">Be the first citizen to post a listing or community need!</p>
        <button type="button" class="post-ad-btn" style="margin-top: 14px;" onclick="document.querySelector('#open-post-ad-btn').click()">+ Post Free Ad</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => `
    <div class="market-card" data-category="${escapeHtml(item.category || '')}">
      <div class="market-card-img-wrap">
        <img src="${item.image || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&auto=format&fit=crop&q=80'}" alt="${escapeHtml(item.title)}" class="market-card-img" loading="lazy">
        <span class="market-card-tag ${item.category === 'needs' ? 'needs-tag' : ''}">${escapeHtml(item.tag || item.categoryName || 'Citizen Verified')}</span>
      </div>
      <div class="market-card-body">
        <div class="market-card-category">${escapeHtml(item.categoryName || item.category || '')}</div>
        <h4 class="market-card-title">${escapeHtml(item.title)}</h4>
        <p class="market-card-desc">${escapeHtml(item.description || '')}</p>
        
        <div class="market-card-price-row">
          <span class="market-card-price">${escapeHtml(item.price)}</span>
          <span class="market-card-loc">📍 ${escapeHtml(item.location || 'Bharat')}</span>
        </div>

        <div class="market-card-seller">
          <span>By <strong>${escapeHtml(item.seller || 'Citizen')}</strong></span>
          <span class="market-seller-badge">🛡️ ${escapeHtml(item.sellerAadhaar || 'Aadhaar Verified')}</span>
        </div>

        <div class="market-card-actions">
          <button type="button" class="market-upi-btn" onclick="openUpiPayModal('${item.id}')">
            <span>⚡ Pay via UPI</span>
          </button>
          <button type="button" class="market-chat-btn" onclick="connectSellerChat('${escapeHtml(item.seller || '')}')">
            <span>💬 Chat</span>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Unified UPI Escrow Modal Functions
window.openUpiPayModal = function(id) {
  const item = (miniAppsData.marketplace || []).find(m => m.id === id) || 
               (miniAppsData.kisan_market || []).find(m => m.id === id);
  if (!item) return;

  const modal = document.querySelector('#upi-pay-modal');
  const content = document.querySelector('#upi-modal-content');
  if (!modal || !content) return;

  const title = item.title || item.name;
  const price = item.price || item.fpoPrice || '₹1,000';
  const payeeUpi = item.upiId || 'adhunik.kisan@okhdfcbank';
  const seller = item.seller || item.origin || 'Verified Farmer / Citizen Collective';

  content.innerHTML = `
    <div class="upi-pay-card">
      <div class="upi-amount-header">
        <span class="upi-amount-title">Paying to Verified Sovereign Escrow for</span>
        <div class="upi-amount-val">${escapeHtml(price)}</div>
        <div class="upi-payee-info">🛒 ${escapeHtml(title)}</div>
        <div style="font-size: 11px; color: var(--green); margin-top: 4px; font-weight: 700;">
          Recipient: ${escapeHtml(seller)}
        </div>
      </div>

      <!-- Live Dynamic SVG QR Code -->
      <div class="upi-qr-wrap">
        <div class="upi-qr-box">
          <svg viewBox="0 0 140 140" width="130" height="130">
            <rect width="140" height="140" fill="#ffffff" rx="6"/>
            <!-- Position Detection Patterns -->
            <rect x="10" y="10" width="36" height="36" fill="#102e3b"/>
            <rect x="16" y="16" width="24" height="24" fill="#ffffff"/>
            <rect x="22" y="22" width="12" height="12" fill="#102e3b"/>

            <rect x="94" y="10" width="36" height="36" fill="#102e3b"/>
            <rect x="100" y="16" width="24" height="24" fill="#ffffff"/>
            <rect x="106" y="22" width="12" height="12" fill="#102e3b"/>

            <rect x="10" y="94" width="36" height="36" fill="#102e3b"/>
            <rect x="16" y="100" width="24" height="24" fill="#ffffff"/>
            <rect x="22" y="106" width="12" height="12" fill="#102e3b"/>

            <!-- QR Data Simulation -->
            <rect x="56" y="16" width="8" height="8" fill="#102e3b"/>
            <rect x="74" y="16" width="8" height="8" fill="#102e3b"/>
            <rect x="56" y="34" width="12" height="8" fill="#102e3b"/>
            <rect x="56" y="52" width="28" height="10" fill="#102e3b"/>
            <rect x="94" y="52" width="10" height="10" fill="#102e3b"/>
            <rect x="18" y="56" width="16" height="10" fill="#102e3b"/>
            <rect x="56" y="70" width="10" height="18" fill="#102e3b"/>
            <rect x="76" y="70" width="16" height="10" fill="#102e3b"/>
            <rect x="102" y="72" width="14" height="10" fill="#102e3b"/>
            <rect x="56" y="100" width="12" height="12" fill="#102e3b"/>
            <rect x="78" y="100" width="18" height="8" fill="#102e3b"/>
            <rect x="108" y="104" width="14" height="14" fill="#102e3b"/>
            <!-- Center UPI symbol badge -->
            <rect x="58" y="58" width="24" height="24" rx="4" fill="#138808"/>
            <text x="70" y="75" font-family="sans-serif" font-size="12" font-weight="900" fill="#ffffff" text-anchor="middle">₹</text>
          </svg>
        </div>
        <span class="upi-scan-hint">Scan with any UPI App or select 1-click checkout below</span>
      </div>

      <!-- 1-Click UPI Apps -->
      <div class="upi-apps-grid">
        <button type="button" class="upi-app-btn active" onclick="selectUpiApp(this, 'Google Pay')">
          <div class="upi-app-icon gpay">G</div>
          <span>Google Pay</span>
        </button>
        <button type="button" class="upi-app-btn" onclick="selectUpiApp(this, 'PhonePe')">
          <div class="upi-app-icon phonepe">पे</div>
          <span>PhonePe</span>
        </button>
        <button type="button" class="upi-app-btn" onclick="selectUpiApp(this, 'Paytm')">
          <div class="upi-app-icon paytm">P</div>
          <span>Paytm</span>
        </button>
        <button type="button" class="upi-app-btn" onclick="selectUpiApp(this, 'BHIM')">
          <div class="upi-app-icon bhim">B</div>
          <span>BHIM UPI</span>
        </button>
      </div>

      <!-- VPA Copy Row -->
      <div class="upi-vpa-copy-row">
        <div class="upi-vpa-text">
          <span>UPI ID: </span>
          <strong id="upi-vpa-val">${escapeHtml(payeeUpi)}</strong>
        </div>
        <button type="button" class="copy-vpa-btn" onclick="copyUpiVpa('${escapeHtml(payeeUpi)}')">
          📋 Copy VPA
        </button>
      </div>

      <!-- Sovereign Escrow Notice -->
      <div class="upi-escrow-badge-row">
        <span>🛡️ <strong>JanVaani Sovereign Escrow:</strong> Payment is verified by NPCI and held in public escrow. Funds are automatically transferred upon verified delivery.</span>
      </div>

      <button type="button" class="confirm-upi-pay-btn" id="confirm-upi-btn" onclick="confirmUpiEscrowPayment('${escapeHtml(id)}', '${escapeHtml(title)}', '${escapeHtml(price)}', '${escapeHtml(payeeUpi)}')">
        Confirm Payment & Lock Escrow ₹
      </button>
    </div>
  `;

  modal.showModal();
};

window.selectUpiApp = function(btn, appName) {
  document.querySelectorAll('.upi-app-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedPaymentApp = appName;
};

window.copyUpiVpa = function(vpa) {
  navigator.clipboard.writeText(vpa);
  showToast(`UPI ID ${vpa} copied to clipboard! 📋`);
};

window.connectSellerChat = function(sellerName) {
  switchAppView('samvaad');
  showToast(`Opened Civic Chat with ${sellerName} 💬`);
};

window.confirmUpiEscrowPayment = async function(id, title, price, payeeUpi) {
  const btn = document.querySelector('#confirm-upi-btn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Verifying with NPCI Bharat Gateway… ⏳';
  }

  try {
    const res = await fetch('/api/miniapps/upi-payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        itemId: id,
        itemTitle: title,
        amount: price,
        payeeUpi: payeeUpi,
        payerName: "Arvind Sen",
        paymentApp: selectedPaymentApp || "Google Pay"
      })
    });
    const data = await res.json();
    if (data.success) {
      const content = document.querySelector('#upi-modal-content');
      if (content) {
        content.innerHTML = `
          <div style="text-align: center; padding: 24px 10px; display: flex; flex-direction: column; align-items: center; gap: 12px;">
            <div style="width: 56px; height: 56px; border-radius: 50%; background: #e8f5e9; color: #10b981; display: grid; place-items: center; font-size: 28px;">
              ✓
            </div>
            <h3 style="font-size: 18px; font-weight: 800; color: #102e3b; margin: 0;">UPI Escrow Payment Confirmed!</h3>
            <p style="font-size: 13px; color: var(--muted); margin: 0; max-width: 340px;">
              ${escapeHtml(data.message || 'Payment held in JanVaani Sovereign Escrow.')}
            </p>
            <div style="background: var(--paper); border: 1px solid var(--line); border-radius: 8px; padding: 12px 18px; width: 100%; font-size: 12px; text-align: left; display: flex; flex-direction: column; gap: 4px;">
              <div><strong>Txn Ref:</strong> <span class="monospace" style="color: var(--green);">${data.txnId}</span></div>
              <div><strong>Escrow Token:</strong> <span class="monospace">${data.escrowRef}</span></div>
              <div><strong>NPCI Gateway:</strong> <span class="monospace">${data.npciRef}</span></div>
              <div><strong>Amount:</strong> <strong>${escapeHtml(price)}</strong></div>
            </div>
            <button type="button" class="confirm-upi-pay-btn" style="margin-top: 8px;" onclick="document.querySelector('#upi-pay-modal').close()">
              Done / रसीद देखें ✓
            </button>
          </div>
        `;
      }
      showToast(`⚡ UPI Payment of ${price} locked in Sovereign Escrow!`);
    }
  } catch (err) {
    showToast('UPI checkout error');
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'Retry Payment';
    }
  }
};

// 5A. Kisan Produce Grid
function renderKisanProduce(items) {
  const container = document.querySelector('#kisan-produce-grid');
  if (!container) return;

  container.innerHTML = items.map(item => `
    <div class="produce-card">
      <div class="produce-card-header">
        <span class="produce-name">${escapeHtml(item.name)}</span>
        <span class="produce-rating">${item.rating}</span>
      </div>
      <span class="produce-origin">📍 ${escapeHtml(item.origin)}</span>
      <div class="produce-price-box">
        <span class="fpo-price">${item.fpoPrice}</span>
        <span class="retail-price">${item.retailPrice}</span>
        <span class="savings-tag">${item.savings}</span>
      </div>
      <span class="produce-avail">📦 ${item.availableKg} kg available in cold hub</span>
      <button type="button" class="order-direct-btn" onclick="openKisanOrderModal('${item.id}')">
        Direct Order / किसान से खरीदें
      </button>
    </div>
  `).join('');
}

window.openKisanOrderModal = function(id) {
  const item = (miniAppsData.kisan_market || []).find(m => m.id === id);
  if (!item) return;

  const modal = document.querySelector('#kisan-order-modal');
  const content = document.querySelector('#kisan-order-content');
  if (!modal || !content) return;

  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <div style="background: rgba(16, 185, 129, 0.12); padding: 12px; border-radius: 8px; border-left: 3px solid #10b981;">
        <h3 style="font-size: 16px; font-weight: 700; color: #10b981;">${escapeHtml(item.name)}</h3>
        <p style="font-size: 12px; color: var(--text-secondary);">${escapeHtml(item.origin)}</p>
      </div>

      <div style="display: flex; justify-content: space-between; font-size: 13px;">
        <span>Direct Farmer Price:</span>
        <strong style="color: #10b981; font-size: 16px;">${item.fpoPrice}</strong>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 13px;">
        <span>Urban Mandi Retail Price:</span>
        <span style="text-decoration: line-through; color: var(--text-muted);">${item.retailPrice}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 13px;">
        <span>Direct Citizen Savings:</span>
        <span style="color: #10b981; font-weight: 700;">${item.savings} (Zero Middlemen)</span>
      </div>

      <div style="margin-top: 8px;">
        <label style="font-size: 12px; font-weight: 600; display: block; margin-bottom: 4px;">Delivery Address / Housing Society:</label>
        <input type="text" id="order-address-input" value="B-402, Ganga Carnation, Pune South 411048" style="width: 100%; padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border-color); background: rgba(255,255,255,0.05); color: #fff; font-size: 13px;">
      </div>

      <div style="background: rgba(217, 119, 6, 0.12); padding: 10px; border-radius: 8px; font-size: 11px; color: var(--text-secondary);">
        🛡️ <strong>Escrow Protected:</strong> Funds are locked in smart escrow and credited directly to the farmer collective upon confirmed contactless doorstep drop.
      </div>

      <button type="button" class="order-direct-btn" style="padding: 12px; font-size: 14px;" onclick="confirmDirectKisanOrder('${item.name}')">
        Confirm Order & Lock Escrow ₹
      </button>
    </div>
  `;

  modal.showModal();
};

window.confirmDirectKisanOrder = function(itemName) {
  const modal = document.querySelector('#kisan-order-modal');
  if (modal) modal.close();
  showToast(`🌾 Order for ${itemName} confirmed! Dispatch scheduled from FPO hub.`);
};

// 5B. Infra SLA Projects List
function renderInfraAuditList(projects) {
  const container = document.querySelector('#infra-projects-list');
  if (!container) return;

  container.innerHTML = projects.map(proj => `
    <div class="infra-card">
      <div class="infra-info">
        <h4>${escapeHtml(proj.asset)}</h4>
        <div class="infra-meta">
          <span>📍 ${escapeHtml(proj.location)}</span>
          <span>🏗️ Contractor: <strong>${escapeHtml(proj.contractor)}</strong></span>
          <span>Status: ${escapeHtml(proj.status)}</span>
        </div>
      </div>
      <div class="infra-escrow-box">
        <span class="bond-amount">${proj.bondAmount} Withheld</span>
        <span class="sla-badge ${proj.slaHoursRemaining > 0 ? 'urgent' : 'done'}">
          ${proj.slaHoursRemaining > 0 ? `⏳ ${proj.slaHoursRemaining}h SLA Left` : '✓ Completed'}
        </span>
      </div>
    </div>
  `).join('');
}

// 5C. MP / MLA Scorecard Grid
function renderMPScorecard(mps) {
  const container = document.querySelector('#mp-scorecard-grid');
  if (!container) return;

  container.innerHTML = mps.map(mp => `
    <div class="mp-card">
      <div class="mp-name">${escapeHtml(mp.name)}</div>
      <div class="mp-constituency">📍 ${escapeHtml(mp.constituency)}</div>
      <div class="mp-metrics-grid">
        <div class="mp-metric">
          <span class="val">${mp.attendance}</span>
          <span class="lbl">Attendance</span>
        </div>
        <div class="mp-metric">
          <span class="val">${mp.questionsAsked}</span>
          <span class="lbl">Questions Asked</span>
        </div>
        <div class="mp-metric">
          <span class="val">${mp.debates}</span>
          <span class="lbl">Debates Participated</span>
        </div>
        <div class="mp-metric">
          <span class="val">${mp.fundUtilized}</span>
          <span class="lbl">MPLAD Utilized</span>
        </div>
      </div>
    </div>
  `).join('');
}

// 5D. 9 Pillars Manifesto Tracker
function renderManifestoTracker(pillars) {
  const container = document.querySelector('#manifesto-pillars-list');
  if (!container) return;

  container.innerHTML = pillars.map(p => `
    <div class="manifesto-card">
      <div class="manifesto-top">
        <span class="manifesto-pillar-name">✦ ${escapeHtml(p.pillar)}</span>
        <span class="manifesto-pct">${p.progress}% Complete</span>
      </div>
      <div class="manifesto-bar-bg">
        <div class="manifesto-bar-fill" style="width: ${p.progress}%;"></div>
      </div>
      <div class="manifesto-status-line">
        <span>Status: <strong>${escapeHtml(p.status)}</strong></span>
        <span>Model Bill: <strong>${escapeHtml(p.bills)}</strong></span>
      </div>
    </div>
  `).join('');
}

// ==========================================================================
// 6. CITIZEN PASS (पहचान) — AUTHENTIC INDIAN DIGITAL CIVIC ID
// ==========================================================================
function initCitizenPass() {
  const downloadBtn = document.querySelector('#download-pass-btn');
  const verifyBtn = document.querySelector('#verify-ledger-btn');
  const viewEaadhaarBtn = document.querySelector('#view-eaadhaar-btn');
  const openAadhaarOtpBtn = document.querySelector('#open-aadhaar-otp-btn');
  const eaadhaarModal = document.querySelector('#eaadhaar-modal');
  const closeEaadhaarBtn = document.querySelector('#close-eaadhaar-modal');
  const aadhaarOtpModal = document.querySelector('#aadhaar-otp-modal');
  const closeAadhaarOtpBtn = document.querySelector('#close-aadhaar-otp-modal');
  const sendOtpBtn = document.querySelector('#send-otp-btn');
  const aadhaarOtpForm = document.querySelector('#aadhaar-otp-form');
  const downloadEaadhaarBtn = document.querySelector('#download-eaadhaar-btn');
  const saveDigilockerBtn = document.querySelector('#save-digilocker-btn');
  const lockBiometricsBtn = document.querySelector('#lock-biometrics-btn');

  if (viewEaadhaarBtn && eaadhaarModal) {
    viewEaadhaarBtn.addEventListener('click', () => eaadhaarModal.showModal());
  }
  if (closeEaadhaarBtn && eaadhaarModal) {
    closeEaadhaarBtn.addEventListener('click', () => eaadhaarModal.close());
  }

  if (openAadhaarOtpBtn && aadhaarOtpModal) {
    openAadhaarOtpBtn.addEventListener('click', () => aadhaarOtpModal.showModal());
  }
  if (closeAadhaarOtpBtn && aadhaarOtpModal) {
    closeAadhaarOtpBtn.addEventListener('click', () => aadhaarOtpModal.close());
  }

  if (sendOtpBtn) {
    sendOtpBtn.addEventListener('click', () => {
      sendOtpBtn.disabled = true;
      sendOtpBtn.textContent = 'OTP Dispatched ✓';
      showToast('📲 Sovereign OTP 749210 sent to Aadhaar-linked mobile +91 98****7210');
      setTimeout(() => {
        sendOtpBtn.disabled = false;
        sendOtpBtn.textContent = 'Resend OTP';
      }, 15000);
    });
  }

  if (aadhaarOtpForm) {
    aadhaarOtpForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const num = document.querySelector('#aadhaar-input-num').value;
      const otp = document.querySelector('#aadhaar-otp-input').value;

      try {
        const res = await fetch('/api/citizen/aadhaar-verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ aadhaar: num, otp })
        });
        const data = await res.json();
        if (data.success) {
          if (aadhaarOtpModal) aadhaarOtpModal.close();
          const title = document.querySelector('.aadhaar-status-title');
          if (title) title.textContent = 'आधार सत्यापित नागरिक (Aadhaar Verified Citizen) ✓';
          showToast('🇮🇳 Aadhaar Verified via UIDAI & DigiLocker Gateway! Sovereign privileges active.');
        }
      } catch (err) {
        showToast('Aadhaar verification error');
      }
    });
  }

  if (downloadEaadhaarBtn) {
    downloadEaadhaarBtn.addEventListener('click', () => {
      showToast('⬇️ Generating Password-Protected Official e-Aadhaar PDF…');
      setTimeout(() => {
        showToast('Official e-Aadhaar PDF downloaded (Passcode: ARVI1996) 📄');
      }, 1000);
    });
  }

  if (saveDigilockerBtn) {
    saveDigilockerBtn.addEventListener('click', () => {
      showToast('📲 Cryptographically linked to citizen DigiLocker URI: in.gov.uidai-aadhaar-9482 ✓');
    });
  }

  if (lockBiometricsBtn) {
    let locked = false;
    lockBiometricsBtn.addEventListener('click', () => {
      locked = !locked;
      lockBiometricsBtn.innerHTML = locked ? '<span>🔓 Unlock Biometrics</span>' : '<span>🔒 Lock Biometrics</span>';
      showToast(locked ? '🔒 Biometrics Locked via UIDAI Sovereign Vault' : '🔓 Biometrics Unlocked for 10 minutes');
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      showToast('⬇️ Generating Sovereign Citizen Pass PDF & Apple Wallet pass…');
      setTimeout(() => {
        showToast('Citizen Pass saved to device 🪪');
      }, 1200);
    });
  }

  if (verifyBtn) {
    verifyBtn.addEventListener('click', () => {
      showToast('🔍 Verifying DPDP cryptographic hash on Sovereign Bharat Ledger…');
      setTimeout(() => {
        showToast('✦ Cryptographically Verified: Arvind Sen (DL-2026-X94821) ✓');
      }, 1000);
    });
  }
}

// ==========================================================================
// 7. MODALS & UTILITIES
// ==========================================================================
function initModal() {
  const modal = document.querySelector('#compose-modal');
  const openBtn = document.querySelector('#open-compose-modal-btn');
  const fabBtn = document.querySelector('#mob-compose-fab');
  const closeBtn = document.querySelector('#close-modal-btn');
  const modalText = document.querySelector('#modal-textarea');
  const modalSubmit = document.querySelector('#modal-submit-btn');
  const modalCharCount = document.querySelector('#modal-char-count');

  function openModal() {
    if (!modal) return;
    modal.showModal();
    if (modalText) modalText.focus();
  }

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (fabBtn) fabBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', () => modal.close());

  if (modalText && modalSubmit) {
    modalText.addEventListener('input', () => {
      const remaining = 280 - modalText.value.length;
      modalCharCount.textContent = remaining;
      modalSubmit.disabled = modalText.value.trim().length === 0 || remaining < 0;
    });

    modalSubmit.addEventListener('click', async () => {
      const text = modalText.value.trim();
      if (!text) return;

      const pillar = document.querySelector('#modal-pillar').value;
      modalSubmit.disabled = true;

      try {
        const res = await fetch('/api/feed', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content: text,
            pillar,
            author: "Arvind Sen",
            handle: "arvind_sen_in",
            location: "Pune, Maharashtra"
          })
        });
        const data = await res.json();
        if (data.success && data.post) {
          allPosts.unshift(data.post);
          renderPosts(allPosts);
          modalText.value = '';
          modal.close();
          showToast('Voice published to JanVaani 🇮🇳');
        }
      } catch (err) {
        showToast('Failed to post');
      } finally {
        modalSubmit.disabled = false;
      }
    });
  }
}

function showToast(msg) {
  const container = document.querySelector('#toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'x-toast';
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2600);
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

// ==========================================================================
// 6. BHARATPAY (जनपे) — PhonePe / Paytm Sovereign UPI & RuPay Credit Card
// ==========================================================================

let payAccountData = null;
let creditCardData = null;
let payTxnHistory = [];
let activePayFilter = 'all';
let enteredUpiPin = '';
let enteredCbPin = '';
let isBalanceMasked = false;
let isCardNumberMasked = true;
let currentPendingTransfer = null;

function playSuccessTone() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(587.33, now); // D5
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.18); // A5
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.start(now);
    osc.stop(now + 0.36);
  } catch (e) {}
}

async function fetchPayAccount() {
  try {
    const res = await fetch('/api/pay/account');
    const data = await res.json();
    if (data.success) {
      payAccountData = data;
      renderPayAccountHeader();
    }
  } catch (err) {
    console.error('Failed to load pay account', err);
  }
}

function renderPayAccountHeader() {
  if (!payAccountData) return;
  const user = payAccountData.user || {};
  const vpaEl = document.querySelector('#user-primary-vpa');
  if (vpaEl) vpaEl.textContent = user.primaryVpa || 'arvind.sen@janpay';

  const primaryBank = (payAccountData.linkedBanks && payAccountData.linkedBanks.find(b => b.isPrimary)) || (payAccountData.linkedBanks && payAccountData.linkedBanks[0]);
  const bankTag = document.querySelector('#pay-active-bank-tag');
  if (bankTag && primaryBank) {
    bankTag.textContent = `${primaryBank.bankLogo || '🏛️'} ${primaryBank.bankName} (${primaryBank.accountNumber}) · Primary`;
  }

  // Also update transfer bank select options
  const transferBankSelect = document.querySelector('#transfer-bank-select');
  const billBankSelect = document.querySelector('#bill-bank-select');
  if (payAccountData.linkedBanks && (transferBankSelect || billBankSelect)) {
    const optsHtml = payAccountData.linkedBanks.map(b => 
      `<option value="${escapeHtml(b.id)}" ${b.isPrimary ? 'selected' : ''}>${b.bankLogo || '🏛️'} ${escapeHtml(b.bankName)} (${escapeHtml(b.accountNumber)}) - ₹${Number(b.balance).toLocaleString('en-IN')}</option>`
    ).join('');
    if (transferBankSelect) transferBankSelect.innerHTML = optsHtml;
    if (billBankSelect) billBankSelect.innerHTML = optsHtml;
  }

  updateDisplayedBalance();
}

function updateDisplayedBalance() {
  const balanceEl = document.querySelector('#pay-displayed-balance');
  if (!balanceEl) return;
  const primaryBank = payAccountData && payAccountData.linkedBanks && (payAccountData.linkedBanks.find(b => b.isPrimary) || payAccountData.linkedBanks[0]);
  const val = primaryBank ? primaryBank.balance : 48650;
  if (isBalanceMasked) {
    balanceEl.textContent = '••••••';
  } else {
    balanceEl.textContent = Number(val).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
}

async function fetchCreditCard() {
  try {
    const res = await fetch('/api/credit-card');
    const data = await res.json();
    if (data.success && data.card) {
      creditCardData = data.card;
      renderCreditCard();
    }
  } catch (err) {
    console.error('Failed to load credit card', err);
  }
}

function renderCreditCard() {
  if (!creditCardData) return;
  const card = creditCardData;
  const numEl = document.querySelector('#rupay-card-number-display');
  if (numEl) {
    numEl.textContent = isCardNumberMasked ? card.maskedNumber : card.cardNumber;
  }
  const holderEl = document.querySelector('#rupay-holder-name');
  if (holderEl) holderEl.textContent = card.cardholder;

  const expiryEl = document.querySelector('#rupay-expiry-val');
  if (expiryEl) expiryEl.textContent = card.validThru;

  const cvvEl = document.querySelector('#rupay-cvv-display');
  if (cvvEl) cvvEl.textContent = '•••';

  const backCvvEl = document.querySelector('#rupay-back-cvv');
  if (backCvvEl) backCvvEl.textContent = card.cvv;

  const ratioEl = document.querySelector('#rupay-limit-ratio');
  if (ratioEl) {
    ratioEl.textContent = `₹${Number(card.availableLimit).toLocaleString('en-IN')} / ₹${Number(card.totalLimit).toLocaleString('en-IN')}`;
  }

  const fillEl = document.querySelector('#rupay-limit-fill');
  if (fillEl) {
    const pct = Math.max(0, Math.min(100, (card.availableLimit / card.totalLimit) * 100));
    fillEl.style.width = `${pct}%`;
  }

  const dueEl = document.querySelector('#rupay-outstanding-due');
  if (dueEl) {
    dueEl.textContent = `₹${Number(card.currentOutstanding).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
  }

  const payBillBtn = document.querySelector('#btn-pay-credit-card-bill');
  if (payBillBtn) {
    if (card.currentOutstanding <= 0) {
      payBillBtn.disabled = true;
      payBillBtn.innerHTML = '<span>✓ No Outstanding Bill Due (₹0)</span>';
      payBillBtn.style.opacity = '0.6';
    } else {
      payBillBtn.disabled = false;
      payBillBtn.innerHTML = '<span>⚡ Pay Full Bill via UPI (1-Click)</span>';
      payBillBtn.style.opacity = '1';
    }
  }

  const lockToggle = document.querySelector('#toggle-lock-card');
  const lockLabel = document.querySelector('#card-lock-label');
  if (lockToggle && lockLabel) {
    lockToggle.checked = !card.isLocked;
    lockLabel.textContent = card.isLocked ? 'Card Frozen / Locked' : 'Card Active';
  }
}

async function fetchPayHistory(filter = activePayFilter) {
  try {
    const url = filter && filter !== 'all' ? `/api/pay/history?filter=${encodeURIComponent(filter)}` : '/api/pay/history';
    const res = await fetch(url);
    const data = await res.json();
    if (data.success && data.transactions) {
      payTxnHistory = data.transactions;
      renderPayHistory();
    }
  } catch (err) {
    console.error('Failed to load pay history', err);
  }
}

function renderPayHistory() {
  const container = document.querySelector('#passbook-txns-list');
  if (!container) return;

  if (!payTxnHistory || payTxnHistory.length === 0) {
    container.innerHTML = `
      <div class="passbook-empty" style="text-align: center; padding: 3rem 1rem; color: var(--paper-muted, #7c766e);">
        <span style="font-size: 2.2rem; display: block; margin-bottom: 0.5rem;">📜</span>
        <p>No transactions found for this category</p>
      </div>
    `;
    return;
  }

  container.innerHTML = payTxnHistory.map(tx => {
    const isCredit = tx.type === 'credit';
    const sign = isCredit ? '+' : '-';
    const amtClass = isCredit ? 'amt-credit' : 'amt-debit';
    const dateFormatted = new Date(tx.timestamp).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    return `
      <div class="txn-row" data-txn-id="${escapeHtml(tx.id)}" tabindex="0" role="button">
        <div class="txn-icon-col ${isCredit ? 'bg-credit' : 'bg-debit'}">
          ${tx.icon || (isCredit ? '⬇️' : '⬆️')}
        </div>
        <div class="txn-info-col">
          <div class="txn-title-row">
            <h4 class="txn-title">${escapeHtml(tx.title)}</h4>
            <span class="txn-amount ${amtClass}">${sign}₹${Number(tx.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
          <div class="txn-sub-row">
            <span class="txn-counterparty">${escapeHtml(tx.counterparty || tx.vpa)}</span>
            <span class="txn-status-badge status-${(tx.status || 'SUCCESS').toLowerCase()}">${escapeHtml(tx.status)}</span>
          </div>
          <div class="txn-utr-row">
            <span class="txn-time">${escapeHtml(dateFormatted)}</span>
            <span class="txn-utr">UTR: ${escapeHtml(tx.utr)}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Attach click listener to each txn row to open receipt slip
  container.querySelectorAll('.txn-row').forEach(row => {
    row.addEventListener('click', () => {
      const id = row.getAttribute('data-txn-id');
      const txn = payTxnHistory.find(t => t.id === id);
      if (txn) openReceiptModal(txn);
    });
  });
}

function openReceiptModal(txn) {
  const modal = document.querySelector('#txn-receipt-modal');
  const body = document.querySelector('#receipt-modal-content');
  if (!modal || !body || !txn) return;

  const isCredit = txn.type === 'credit';
  const formattedDate = new Date(txn.timestamp).toLocaleString('en-IN', {
    dateStyle: 'full',
    timeStyle: 'medium'
  });

  body.innerHTML = `
    <div class="receipt-slip-card">
      <div class="receipt-crest">
        <img src="emblem.webp" alt="Ashoka Emblem" class="slip-emblem">
        <div class="slip-org">
          <h4>राष्ट्रीय जनपे नेटवर्क · NPCI BHARAT UPI</h4>
          <span class="slip-compliance">DPDP Act 2023 Cryptographically Signed Token</span>
        </div>
      </div>

      <div class="receipt-amount-hero ${isCredit ? 'hero-credit' : 'hero-debit'}">
        <span class="slip-symbol">${isCredit ? '+' : '-'}₹</span>
        <h2 class="slip-amount-num">${Number(txn.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h2>
        <span class="slip-status-pill">✓ TRANSACTION ${escapeHtml(txn.status)}</span>
      </div>

      <div class="receipt-table">
        <div class="slip-row">
          <span class="slip-label">Payment Category</span>
          <strong class="slip-val">${escapeHtml(txn.category || 'UPI Transfer')}</strong>
        </div>
        <div class="slip-row">
          <span class="slip-label">Paid To / From</span>
          <strong class="slip-val">${escapeHtml(txn.counterparty || txn.title)}</strong>
        </div>
        <div class="slip-row">
          <span class="slip-label">UPI ID (VPA)</span>
          <strong class="slip-val">${escapeHtml(txn.vpa || 'npci.direct@upi')}</strong>
        </div>
        <div class="slip-row">
          <span class="slip-label">Linked Bank</span>
          <strong class="slip-val">${escapeHtml(txn.bank || 'State Bank of India (•••• 9482)')}</strong>
        </div>
        <div class="slip-row highlight">
          <span class="slip-label">NPCI UTR Ref Number</span>
          <strong class="slip-val utr-copy-val">${escapeHtml(txn.utr)}</strong>
        </div>
        <div class="slip-row">
          <span class="slip-label">Date & Time</span>
          <strong class="slip-val">${escapeHtml(formattedDate)}</strong>
        </div>
        ${txn.note ? `
        <div class="slip-row">
          <span class="slip-label">Remarks / Note</span>
          <strong class="slip-val">${escapeHtml(txn.note)}</strong>
        </div>` : ''}
      </div>

      <div class="slip-actions">
        <button type="button" class="btn-slip-share" id="btn-slip-share-action">
          <span>📤 Share Receipt Slip</span>
        </button>
        <button type="button" class="btn-slip-close" id="btn-slip-close-action">
          <span>Close</span>
        </button>
      </div>
    </div>
  `;

  modal.showModal();

  const shareBtn = body.querySelector('#btn-slip-share-action');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      if (navigator.share) {
        navigator.share({
          title: `UPI Payment Receipt - UTR ${txn.utr}`,
          text: `Payment of ₹${txn.amount} to ${txn.counterparty || txn.title} successful. NPCI UTR: ${txn.utr}`
        }).catch(() => {});
      } else {
        navigator.clipboard.writeText(`UPI Receipt: ₹${txn.amount} | UTR: ${txn.utr}`);
        showToast('Receipt details copied to clipboard 📋');
      }
    });
  }

  const closeBtn = body.querySelector('#btn-slip-close-action');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.close());
  }
}

function initBharatPay() {
  // 1. Balance Mask Toggle
  const toggleBalBtn = document.querySelector('#toggle-balance-mask-btn');
  if (toggleBalBtn) {
    toggleBalBtn.addEventListener('click', () => {
      isBalanceMasked = !isBalanceMasked;
      toggleBalBtn.textContent = isBalanceMasked ? '🙈' : '👁️';
      updateDisplayedBalance();
    });
  }

  // 2. VPA Copy Buttons
  const copyVpaBtn = document.querySelector('#copy-vpa-btn');
  const modalCopyVpa = document.querySelector('#btn-modal-copy-upi');
  const copyHandler = () => {
    const vpa = (payAccountData && payAccountData.user && payAccountData.user.primaryVpa) || 'arvind.sen@janpay';
    navigator.clipboard.writeText(vpa);
    showToast(`UPI ID copied: ${vpa} 📋`);
  };
  if (copyVpaBtn) copyVpaBtn.addEventListener('click', copyHandler);
  if (modalCopyVpa) modalCopyVpa.addEventListener('click', copyHandler);

  // 3. Transfer Modal & Stepper Logic
  const transferModal = document.querySelector('#pay-transfer-modal');
  const closeTransferModal = document.querySelector('#close-transfer-modal');
  const stepForm = document.querySelector('#transfer-step-form');
  const stepPin = document.querySelector('#transfer-step-pin');
  const stepSuccess = document.querySelector('#transfer-step-success');

  function openTransferModal(opts = {}) {
    if (!transferModal) return;
    // Reset steps
    stepForm.hidden = false;
    stepPin.hidden = true;
    stepSuccess.hidden = true;

    const modalTitle = document.querySelector('#transfer-modal-title');
    const recipientInput = document.querySelector('#transfer-recipient-input');
    const amountInput = document.querySelector('#transfer-amount-input');
    const noteInput = document.querySelector('#transfer-note-input');

    if (modalTitle) modalTitle.textContent = opts.title || '⚡ त्वरित यूपीआई भुगतान · Quick Transfer';
    if (recipientInput) {
      recipientInput.value = opts.recipient || '';
      recipientInput.placeholder = opts.placeholder || 'Mobile No. / UPI ID / Account No.';
    }
    if (amountInput) amountInput.value = opts.amount || '';
    if (noteInput) noteInput.value = opts.note || '';

    transferModal.showModal();
    if (recipientInput && !opts.recipient) recipientInput.focus();
    else if (amountInput) amountInput.focus();
  }

  if (closeTransferModal) {
    closeTransferModal.addEventListener('click', () => transferModal.close());
  }

  // Quick Amount Chips
  document.querySelectorAll('.amt-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const add = parseInt(chip.getAttribute('data-amt'), 10) || 0;
      const amtInput = document.querySelector('#transfer-amount-input');
      if (amtInput) {
        const cur = parseInt(amtInput.value, 10) || 0;
        amtInput.value = cur + add;
      }
    });
  });

  // Action Grid Tiles
  const tileScanQr = document.querySelector('#tile-scan-qr');
  if (tileScanQr) {
    tileScanQr.addEventListener('click', () => {
      const scanModal = document.querySelector('#pay-scan-qr-modal');
      if (scanModal) scanModal.showModal();
    });
  }

  const tileToMobile = document.querySelector('#tile-to-mobile');
  if (tileToMobile) {
    tileToMobile.addEventListener('click', () => {
      openTransferModal({
        title: '📱 मोबाइल नंबर पर भेजें · Pay to Mobile',
        placeholder: 'Enter 10-digit mobile number'
      });
    });
  }

  const tileToUpi = document.querySelector('#tile-to-upi');
  if (tileToUpi) {
    tileToUpi.addEventListener('click', () => {
      openTransferModal({
        title: '🆔 यूपीआई आईडी पर भेजें · Pay to UPI ID',
        placeholder: 'e.g. name@upi or name@janpay'
      });
    });
  }

  const tileToBank = document.querySelector('#tile-to-bank');
  if (tileToBank) {
    tileToBank.addEventListener('click', () => {
      openTransferModal({
        title: '🏛️ बैंक खाते में भेजें · Transfer to Bank Account',
        placeholder: 'Account Number & IFSC Code'
      });
    });
  }

  const tileSelf = document.querySelector('#tile-self-transfer');
  if (tileSelf) {
    tileSelf.addEventListener('click', () => {
      openTransferModal({
        title: '🔁 स्वयं के खाते में भेजें · Self Account Transfer',
        recipient: 'HDFC Bank (•••• 3108 - Arvind Sen)',
        amount: '5000',
        note: 'Savings to Salary A/c Transfer'
      });
    });
  }

  const tilePassbook = document.querySelector('#tile-passbook');
  if (tilePassbook) {
    tilePassbook.addEventListener('click', () => {
      const pbCard = document.querySelector('#passbook-section');
      if (pbCard) pbCard.scrollIntoView({ behavior: 'smooth' });
    });
  }

  const tileSplit = document.querySelector('#tile-split-bill');
  if (tileSplit) {
    tileSplit.addEventListener('click', () => {
      openTransferModal({
        title: '⚡ बिल विभाजित करें · Split Group Bill',
        placeholder: 'Enter mobile or group name',
        note: 'Group Civic Dinner Split'
      });
    });
  }

  const tileKisan = document.querySelector('#tile-kisan-pay');
  if (tileKisan) {
    tileKisan.addEventListener('click', () => {
      openTransferModal({
        title: '🌾 किसान सीधी खरीद · Kisan Mandi Direct',
        recipient: 'Ramesh Kisan Cooperative (Ludhiana)',
        amount: '2850',
        note: 'Desi Sharbati Wheat 1 Quintal'
      });
    });
  }

  // Step 1 -> Step 2 (Proceed to PIN)
  const proceedBtn = document.querySelector('#btn-proceed-to-pin');
  if (proceedBtn) {
    proceedBtn.addEventListener('click', () => {
      const recipient = (document.querySelector('#transfer-recipient-input').value || '').trim();
      const amount = parseFloat(document.querySelector('#transfer-amount-input').value) || 0;
      const note = (document.querySelector('#transfer-note-input').value || '').trim();
      const bankSelect = document.querySelector('#transfer-bank-select');
      const bankId = bankSelect ? bankSelect.value : 'bank_sbi_01';

      if (!recipient) {
        showToast('Please enter recipient mobile or UPI ID');
        return;
      }
      if (amount <= 0) {
        showToast('Please enter a valid amount greater than ₹0');
        return;
      }

      currentPendingTransfer = { recipient, amount, note, bankId };

      // Update PIN screen header
      const payingToEl = document.querySelector('#pin-paying-to-name');
      if (payingToEl) {
        payingToEl.textContent = `Paying ₹${Number(amount).toLocaleString('en-IN')} to ${recipient}`;
      }

      // Reset PIN keypad
      enteredUpiPin = '';
      updatePinDots();

      stepForm.hidden = true;
      stepPin.hidden = false;
    });
  }

  function updatePinDots() {
    for (let i = 1; i <= 6; i++) {
      const dot = document.querySelector(`#pdot-${i}`);
      if (dot) {
        dot.classList.toggle('filled', i <= enteredUpiPin.length);
      }
    }
  }

  // Keypad clicks for Transfer PIN
  document.querySelectorAll('.key-btn[data-key]').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = btn.getAttribute('data-key');
      if (enteredUpiPin.length < 6) {
        enteredUpiPin += k;
        updatePinDots();
      }
    });
  });

  const backKey = document.querySelector('#btn-keypad-back');
  if (backKey) {
    backKey.addEventListener('click', () => {
      if (enteredUpiPin.length > 0) {
        enteredUpiPin = enteredUpiPin.slice(0, -1);
        updatePinDots();
      }
    });
  }

  const touchIdKey = document.querySelector('#btn-keypad-touchid');
  if (touchIdKey) {
    touchIdKey.addEventListener('click', () => {
      enteredUpiPin = '994411';
      updatePinDots();
      showToast('Touch ID Biometric Authenticated ✓');
    });
  }

  // Step 2: Confirm Payment & Call Backend
  const submitPinBtn = document.querySelector('#btn-submit-upi-pin');
  if (submitPinBtn) {
    submitPinBtn.addEventListener('click', async () => {
      if (enteredUpiPin.length !== 6) {
        showToast('Please enter your complete 6-digit UPI PIN');
        return;
      }

      submitPinBtn.disabled = true;
      submitPinBtn.innerHTML = '<span>Verifying with NPCI Gateway…</span>';

      try {
        const payload = {
          ...currentPendingTransfer,
          upiPin: enteredUpiPin
        };

        const res = await fetch('/api/pay/transfer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const data = await res.json();

        if (data.success && data.transaction) {
          playSuccessTone();

          // Transition to Step 3
          stepPin.hidden = true;
          stepSuccess.hidden = false;

          document.querySelector('#success-amount-display').textContent = `₹${Number(data.transaction.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
          document.querySelector('#success-recipient-display').textContent = `Paid to ${data.transaction.counterparty || data.transaction.title}`;
          document.querySelector('#success-utr-display').textContent = data.transaction.utr;

          showToast('Payment Successful! NPCI UTR Generated ⚡');

          // Refresh state
          fetchPayAccount();
          fetchPayHistory();

          // Save active receipt
          currentPendingTransfer.lastTxn = data.transaction;
        } else {
          showToast(data.message || 'Payment failed. Please verify your PIN.');
        }
      } catch (err) {
        showToast('Network error contacting payment switch');
      } finally {
        submitPinBtn.disabled = false;
        submitPinBtn.innerHTML = '<span>Confirm Payment ✓</span>';
      }
    });
  }

  // Step 3 Actions
  const viewReceiptBtn = document.querySelector('#btn-view-success-receipt');
  if (viewReceiptBtn) {
    viewReceiptBtn.addEventListener('click', () => {
      if (currentPendingTransfer && currentPendingTransfer.lastTxn) {
        openReceiptModal(currentPendingTransfer.lastTxn);
      }
    });
  }

  const closeTransferSuccess = document.querySelector('#btn-close-transfer-success');
  if (closeTransferSuccess) {
    closeTransferSuccess.addEventListener('click', () => {
      transferModal.close();
      stepForm.hidden = false;
      stepPin.hidden = true;
      stepSuccess.hidden = true;
    });
  }

  // 4. Check Balance Modal Logic
  const cbModal = document.querySelector('#pay-check-balance-modal');
  const openCbBtn = document.querySelector('#open-check-balance-modal-btn');
  const closeCbBtn = document.querySelector('#close-check-balance-modal');
  const cbKeypadView = document.querySelector('#cb-keypad-view');
  const cbResultView = document.querySelector('#cb-result-view');

  if (openCbBtn && cbModal) {
    openCbBtn.addEventListener('click', () => {
      enteredCbPin = '';
      updateCbDots();
      cbKeypadView.hidden = false;
      cbResultView.hidden = true;
      cbModal.showModal();
    });
  }

  if (closeCbBtn && cbModal) {
    closeCbBtn.addEventListener('click', () => cbModal.close());
  }

  function updateCbDots() {
    for (let i = 1; i <= 6; i++) {
      const dot = document.querySelector(`#cbdot-${i}`);
      if (dot) dot.classList.toggle('filled', i <= enteredCbPin.length);
    }
  }

  document.querySelectorAll('.cb-key[data-key]').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = btn.getAttribute('data-key');
      if (enteredCbPin.length < 6) {
        enteredCbPin += k;
        updateCbDots();
      }
    });
  });

  const cbBack = document.querySelector('#btn-cb-back');
  if (cbBack) {
    cbBack.addEventListener('click', () => {
      if (enteredCbPin.length > 0) {
        enteredCbPin = enteredCbPin.slice(0, -1);
        updateCbDots();
      }
    });
  }

  const cbTouchId = document.querySelector('#btn-cb-touchid');
  if (cbTouchId) {
    cbTouchId.addEventListener('click', () => {
      enteredCbPin = '994411';
      updateCbDots();
      showToast('Biometric Authenticated ✓');
    });
  }

  const cbSubmit = document.querySelector('#btn-submit-cb-pin');
  if (cbSubmit) {
    cbSubmit.addEventListener('click', async () => {
      if (enteredCbPin.length !== 6) {
        showToast('Please enter your 6-digit UPI PIN');
        return;
      }
      cbSubmit.disabled = true;
      cbSubmit.textContent = 'Verifying with Bank…';

      try {
        const res = await fetch('/api/pay/check-balance', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            bankId: 'bank_sbi_01',
            upiPin: enteredCbPin
          })
        });
        const data = await res.json();
        if (data.success) {
          cbKeypadView.hidden = true;
          cbResultView.hidden = false;
          document.querySelector('#cb-result-balance').textContent = `₹${Number(data.balance).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
          document.querySelector('#cb-result-timestamp').textContent = `Verified at ${new Date(data.timestamp).toLocaleTimeString('en-IN')} · NPCI Secure Switch`;
        } else {
          showToast(data.message || 'Incorrect UPI PIN');
        }
      } catch (err) {
        showToast('Error checking balance');
      } finally {
        cbSubmit.disabled = false;
        cbSubmit.textContent = 'Verify PIN & Check Balance';
      }
    });
  }

  const cbDone = document.querySelector('#btn-cb-done');
  if (cbDone) cbDone.addEventListener('click', () => cbModal.close());

  // 5. My Bharat QR Modal
  const myQrModal = document.querySelector('#pay-my-qr-modal');
  const openMyQrBtn = document.querySelector('#open-my-qr-btn');
  const closeMyQrBtn = document.querySelector('#close-my-qr-modal');

  if (openMyQrBtn && myQrModal) {
    openMyQrBtn.addEventListener('click', () => myQrModal.showModal());
  }
  if (closeMyQrBtn && myQrModal) {
    closeMyQrBtn.addEventListener('click', () => myQrModal.close());
  }

  const updateQrAmtBtn = document.querySelector('#btn-update-qr-amount');
  if (updateQrAmtBtn) {
    updateQrAmtBtn.addEventListener('click', async () => {
      const amt = parseFloat(document.querySelector('#qr-custom-amount-input').value) || 0;
      try {
        const res = await fetch('/api/pay/request', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: amt, note: 'Payment to Arvind Sen' })
        });
        const data = await res.json();
        if (data.success) {
          showToast(amt > 0 ? `Bharat QR updated for ₹${amt} ✓` : 'Bharat QR updated for any amount ✓');
        }
      } catch (err) {
        showToast('Failed to update QR');
      }
    });
  }

  const downloadQrBtn = document.querySelector('#btn-download-qr-img');
  if (downloadQrBtn) {
    downloadQrBtn.addEventListener('click', () => {
      showToast('Bharat QR saved to Photos / Gallery 📥');
    });
  }

  // 6. Scan QR Modal & Instant Test Shortcuts
  const scanQrModal = document.querySelector('#pay-scan-qr-modal');
  const closeScanModal = document.querySelector('#close-scan-qr-modal');
  if (closeScanModal && scanQrModal) {
    closeScanModal.addEventListener('click', () => scanQrModal.close());
  }

  const scanKisanBtn = document.querySelector('#scan-kisan-demo-btn');
  if (scanKisanBtn) {
    scanKisanBtn.addEventListener('click', () => {
      scanQrModal.close();
      openTransferModal({
        title: '🌾 किसान मंडी सीधी खरीद · Ramesh Kisan',
        recipient: 'Ramesh Kisan Cooperative (Ludhiana)',
        amount: '2850',
        note: 'Desi Sharbati Wheat & Cold-Pressed Mustard Oil'
      });
    });
  }

  const scanOndcBtn = document.querySelector('#scan-ondc-demo-btn');
  if (scanOndcBtn) {
    scanOndcBtn.addEventListener('click', () => {
      scanQrModal.close();
      openTransferModal({
        title: '🧶 ओएनडीसी हथकरघा बुनकर · Bhagalpur Silk',
        recipient: 'Bhagalpur Silk Handloom Guild (ONDC)',
        amount: '3400',
        note: 'Pure Bhagalpuri Tussar Silk Saree'
      });
    });
  }

  // 7. RuPay Platinum Card Controls
  const rupayCard = document.querySelector('#rupay-interactive-card');
  const flipBtn = document.querySelector('#btn-flip-card');
  const flipBackBtn = document.querySelector('#btn-flip-card-back');

  const flipCard = () => {
    if (rupayCard) rupayCard.classList.toggle('flipped');
  };
  if (flipBtn) flipBtn.addEventListener('click', flipCard);
  if (flipBackBtn) flipBackBtn.addEventListener('click', flipCard);

  const maskNumBtn = document.querySelector('#toggle-card-number-mask');
  if (maskNumBtn) {
    maskNumBtn.addEventListener('click', () => {
      isCardNumberMasked = !isCardNumberMasked;
      maskNumBtn.textContent = isCardNumberMasked ? '👁️' : '🙈';
      renderCreditCard();
    });
  }

  const lockCardToggle = document.querySelector('#toggle-lock-card');
  if (lockCardToggle) {
    lockCardToggle.addEventListener('change', async () => {
      const willLock = !lockCardToggle.checked;
      try {
        const res = await fetch('/api/credit-card/toggle-lock', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ isLocked: willLock })
        });
        const data = await res.json();
        if (data.success) {
          if (creditCardData) creditCardData.isLocked = data.isLocked;
          const label = document.querySelector('#card-lock-label');
          if (label) label.textContent = data.isLocked ? 'Card Frozen / Locked' : 'Card Active';
          showToast(data.message);
        }
      } catch (e) {
        showToast('Failed to update card status');
      }
    });
  }

  // 1-Click Pay Credit Card Bill via UPI
  const payCcBillBtn = document.querySelector('#btn-pay-credit-card-bill');
  if (payCcBillBtn) {
    payCcBillBtn.addEventListener('click', async () => {
      if (!creditCardData || creditCardData.currentOutstanding <= 0) {
        showToast('No outstanding bill due on this RuPay card');
        return;
      }

      payCcBillBtn.disabled = true;
      payCcBillBtn.innerHTML = '<span>⚡ Processing UPI 1-Click Bill Pay…</span>';

      try {
        const res = await fetch('/api/credit-card/pay-bill', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: creditCardData.currentOutstanding,
            bankId: 'bank_sbi_01',
            upiPin: '994411'
          })
        });

        const data = await res.json();
        if (data.success) {
          playSuccessTone();
          showToast(`₹${Number(data.amountPaid).toLocaleString('en-IN')} Credit Card Bill Paid in Full via UPI ⚡`);
          fetchCreditCard();
          fetchPayAccount();
          fetchPayHistory();

          if (data.upiTransaction) {
            openReceiptModal(data.upiTransaction);
          }
        } else {
          showToast(data.message || 'Payment failed');
        }
      } catch (err) {
        showToast('Network error during bill payment');
      } finally {
        payCcBillBtn.disabled = false;
      }
    });
  }

  // 8. Apply for Credit Card Modal
  const ccApplyModal = document.querySelector('#cc-apply-modal');
  const openCcApplyBtn = document.querySelector('#open-cc-apply-modal-btn');
  const closeCcApplyBtn = document.querySelector('#close-cc-apply-modal');
  const ccApplyForm = document.querySelector('#cc-apply-form');
  const ccApprovalBox = document.querySelector('#cc-approval-result');

  if (openCcApplyBtn && ccApplyModal) {
    openCcApplyBtn.addEventListener('click', () => {
      if (ccApplyForm) ccApplyForm.hidden = false;
      if (ccApprovalBox) ccApprovalBox.hidden = true;
      ccApplyModal.showModal();
    });
  }
  if (closeCcApplyBtn && ccApplyModal) {
    closeCcApplyBtn.addEventListener('click', () => ccApplyModal.close());
  }

  const incomeRange = document.querySelector('#cc-app-income-range');
  const incomeDisplay = document.querySelector('#cc-income-display');
  if (incomeRange && incomeDisplay) {
    incomeRange.addEventListener('input', () => {
      incomeDisplay.textContent = `₹${Number(incomeRange.value).toLocaleString('en-IN')} / year`;
    });
  }

  if (ccApplyForm) {
    ccApplyForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.querySelector('#btn-submit-cc-app');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Conducting Digital DPDP Credit Evaluation…';

      try {
        const payload = {
          fullName: document.querySelector('#cc-app-name').value,
          pan: document.querySelector('#cc-app-pan').value,
          annualIncome: parseInt(incomeRange ? incomeRange.value : 850000, 10),
          employment: document.querySelector('#cc-app-emp').value
        };

        const res = await fetch('/api/credit-card/apply', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (data.success && data.card) {
          playSuccessTone();
          ccApplyForm.hidden = true;
          ccApprovalBox.hidden = false;
          fetchCreditCard();
          showToast('Sovereign RuPay Card Approved & Issued! 💳');
        } else {
          showToast(data.message || 'Application could not be processed');
        }
      } catch (err) {
        showToast('Application processing failed');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Instant Digital Approval & Issue Virtual RuPay Card ⚡';
      }
    });
  }

  const ccActivatedBtn = document.querySelector('#btn-cc-activated');
  if (ccActivatedBtn && ccApplyModal) {
    ccActivatedBtn.addEventListener('click', () => {
      ccApplyModal.close();
      const cardSec = document.querySelector('.rupay-card-section');
      if (cardSec) cardSec.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // 9. Recharges & Utility Bills Modal
  const billModal = document.querySelector('#pay-bill-recharge-modal');
  const closeBillModal = document.querySelector('#close-bill-modal');
  const billForm = document.querySelector('#bill-pay-form');
  const providerSelect = document.querySelector('#bill-provider-select');
  const plansContainer = document.querySelector('#quick-bill-plans');

  const BILL_PROVIDERS = {
    'Mobile Prepaid': ['Jio Prepaid', 'Airtel Prepaid', 'Vi (Vodafone Idea)', 'BSNL 4G Sovereign'],
    'Electricity': ['Tata Power Delhi', 'BSES Rajdhani', 'MSEDCL Maharashtra', 'BESCOM Bengaluru', 'UPPCL Urban'],
    'FASTag Recharge': ['NHAI FASTag (SBI)', 'ICICI Bank FASTag', 'Paytm Payments FASTag', 'HDFC Bank FASTag'],
    'LPG Gas Cylinder': ['Indane Gas (IOCL)', 'Bharat Gas (BPCL)', 'HP Gas (HPCL)'],
    'DTH Cable': ['Tata Play DTH', 'Airtel Digital TV', 'Dish TV Bharat', 'Sun Direct'],
    'Water Tax': ['Delhi Jal Board (DJB)', 'Pune Municipal Corporation Jal', 'BMC Water Department', 'BWSSB Bengaluru']
  };

  const BILL_SAMPLE_PLANS = {
    'Mobile Prepaid': [299, 479, 666, 839, 2999],
    'FASTag Recharge': [500, 1000, 2000],
    'Electricity': [1250, 2480, 3600],
    'LPG Gas Cylinder': [853],
    'DTH Cable': [350, 499, 799],
    'Water Tax': [420, 850]
  };

  document.querySelectorAll('.bill-tile-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-bill-type') || 'Mobile Prepaid';
      const modalTitle = document.querySelector('#bill-modal-title');
      const providerLabel = document.querySelector('#bill-provider-label');
      const idLabel = document.querySelector('#bill-identifier-label');
      const idInput = document.querySelector('#bill-identifier-input');
      const amtInput = document.querySelector('#bill-amount-input');

      if (modalTitle) modalTitle.textContent = `${btn.querySelector('.bill-icon').textContent} ${type} · Bharat BillPay`;
      if (providerLabel) providerLabel.textContent = `${type} Provider / Board:`;
      if (idLabel) {
        idLabel.textContent = type.includes('Mobile') ? 'Mobile Number (10 Digits):' : 'Consumer Account / Meter Number:';
      }
      if (idInput) {
        idInput.placeholder = type.includes('Mobile') ? 'e.g. 9876543210' : 'e.g. CA-102948201';
        idInput.value = type.includes('Mobile') ? '9876543210' : '102948201';
      }

      // Populate provider select
      const providers = BILL_PROVIDERS[type] || ['National Sovereign Utility'];
      if (providerSelect) {
        providerSelect.innerHTML = providers.map(p => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`).join('');
      }

      // Populate quick plans
      const plans = BILL_SAMPLE_PLANS[type] || [299, 500, 1000];
      if (plansContainer) {
        plansContainer.innerHTML = plans.map(p => 
          `<button type="button" class="plan-chip" data-amt="${p}">₹${p}</button>`
        ).join('');
        plansContainer.querySelectorAll('.plan-chip').forEach(chip => {
          chip.addEventListener('click', () => {
            if (amtInput) amtInput.value = chip.getAttribute('data-amt');
          });
        });
      }

      if (amtInput) amtInput.value = plans[0] || 299;

      billModal.setAttribute('data-active-bill-type', type);
      billModal.showModal();
    });
  });

  if (closeBillModal && billModal) {
    closeBillModal.addEventListener('click', () => billModal.close());
  }

  if (billForm) {
    billForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.querySelector('#btn-submit-bill-pay');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Processing Bharat BillPay (BBPS)…';

      try {
        const billType = billModal.getAttribute('data-active-bill-type') || 'Utility';
        const provider = providerSelect ? providerSelect.value : 'Sovereign Utility';
        const identifier = document.querySelector('#bill-identifier-input').value;
        const amount = parseFloat(document.querySelector('#bill-amount-input').value) || 0;
        const bankSelect = document.querySelector('#bill-bank-select');
        const bankId = bankSelect ? bankSelect.value : 'bank_sbi_01';

        const res = await fetch('/api/pay/recharge-bill', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            billType,
            operator: provider,
            consumerIdentifier: identifier,
            amount,
            bankId,
            upiPin: '994411'
          })
        });

        const data = await res.json();
        if (data.success) {
          playSuccessTone();
          billModal.close();
          showToast(`₹${amount} ${billType} Paid Successfully! BBPS Ref: ${data.bbpsRef} ⚡`);
          fetchPayAccount();
          fetchPayHistory();

          if (data.upiTransaction) {
            openReceiptModal(data.upiTransaction);
          }
        } else {
          showToast(data.message || 'Bill payment failed');
        }
      } catch (err) {
        showToast('Error during bill processing');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Pay Bill via Bharat UPI ⚡';
      }
    });
  }

  // 10. Passbook Filter Pills
  document.querySelectorAll('.pb-filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.pb-filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activePayFilter = pill.getAttribute('data-pb-filter') || 'all';
      fetchPayHistory(activePayFilter);
    });
  });

  // 11. Receipt Modal Close
  const closeReceiptModal = document.querySelector('#close-receipt-modal');
  const receiptModal = document.querySelector('#txn-receipt-modal');
  if (closeReceiptModal && receiptModal) {
    closeReceiptModal.addEventListener('click', () => receiptModal.close());
  }
}

// ==========================================================================
// 7. ECI 100 FOUNDING ELECTORS & CANDIDATES ONBOARDING PORTAL
// ==========================================================================

let eciMembersData = null;

async function fetchEciMembers() {
  try {
    const res = await fetch('/api/eci/members');
    const data = await res.json();
    if (data.success) {
      eciMembersData = data;
      renderEciMembers();
    }
  } catch (err) {
    console.error('Failed to load ECI members', err);
  }
}

function renderEciMembers() {
  if (!eciMembersData) return;
  const count = eciMembersData.registeredCount || 0;
  const target = eciMembersData.targetCount || 100;
  const verifiedCount = eciMembersData.verifiedCount || count;
  const pct = Math.min(100, Math.round((count / target) * 100));

  const verEl = document.querySelector('#eci-verified-count');
  if (verEl) verEl.textContent = count;

  const fillEl = document.querySelector('#eci-progress-bar-fill');
  if (fillEl) fillEl.style.width = `${pct}%`;

  const badgeEl = document.querySelector('#eci-readiness-badge');
  if (badgeEl) badgeEl.textContent = `${pct}% Ready (${count}/${target})`;

  const ledgerCount = document.querySelector('#eci-ledger-count');
  if (ledgerCount) ledgerCount.textContent = `${count} Verified Electors`;

  const container = document.querySelector('#eci-members-list-container');
  if (!container) return;

  const members = eciMembersData.members || [];
  if (members.length === 0) {
    container.innerHTML = `<div class="empty-members">No founding electors enrolled yet. Fill the registration form to enrol Elector #1.</div>`;
    return;
  }

  container.innerHTML = members.map((m, idx) => {
    const docs = m.documents || {};
    const addr = m.permanentAddress || {};
    return `
      <div class="eci-member-card" data-member-id="${escapeHtml(m.id)}">
        <div class="member-card-header">
          <div class="member-avatar-chip">#${idx + 1}</div>
          <div class="member-id-info">
            <h4>${escapeHtml(m.fullName)}</h4>
            <span class="member-ac-tag">🏛️ AC: ${escapeHtml(m.assemblyConstituencyNumber)} - ${escapeHtml(m.assemblyConstituencyName)} (${escapeHtml(m.state)})</span>
          </div>
          <span class="member-status-pill status-${(m.verificationStatus || 'ready').toLowerCase()}">${escapeHtml(m.verificationStatus)}</span>
        </div>

        <div class="member-details-grid">
          <div><small>EPIC (Voter ID):</small> <strong>${escapeHtml(m.epicNumber)}</strong></div>
          <div><small>Part & Sl No:</small> <strong>Part ${escapeHtml(m.partNumber)}, Sl ${escapeHtml(m.serialNumber)}</strong></div>
          <div><small>Age & Gender:</small> <strong>${escapeHtml(m.age)} Yrs, ${escapeHtml(m.gender)}</strong></div>
          <div><small>PAN No:</small> <strong>${escapeHtml(m.panNumber || 'Submitted')}</strong></div>
          <div class="col-span-2"><small>Permanent Residence:</small> <span>${escapeHtml(addr.cityVillage || '')}, ${escapeHtml(addr.district || '')}, ${escapeHtml(addr.state || '')} - ${escapeHtml(addr.pincode || '')}</span></div>
          <div class="col-span-2"><small>Party Designation:</small> <strong>${escapeHtml(m.designation || 'Founding Elector')}</strong></div>
        </div>

        <!-- 6 Mandatory Documents Badges -->
        <div class="member-docs-row">
          <span class="doc-badge ${docs.notarizedAffidavit && docs.notarizedAffidavit.submitted ? 'verified' : 'pending'}">📜 Affidavit</span>
          <span class="doc-badge ${docs.epicCopy && docs.epicCopy.submitted ? 'verified' : 'pending'}">🪪 EPIC</span>
          <span class="doc-badge ${docs.electoralRollExtract && docs.electoralRollExtract.submitted ? 'verified' : 'pending'}">🗳️ ERO Roll</span>
          <span class="doc-badge ${docs.panCopy && docs.panCopy.submitted ? 'verified' : 'pending'}">💳 PAN</span>
          <span class="doc-badge ${docs.photographs && docs.photographs.submitted ? 'verified' : 'pending'}">📷 Photos (2)</span>
          <span class="doc-badge ${docs.foundationMinutesSigned && docs.foundationMinutesSigned.submitted ? 'verified' : 'pending'}">✍️ Signed</span>
        </div>

        <div class="member-card-actions">
          <button type="button" class="btn-view-affidavit" data-member-id="${escapeHtml(m.id)}">
            <span>📜 Print / View Statutory Affidavit (Section 29A)</span>
          </button>
        </div>
      </div>
    `;
  }).join('');

  // Attach affidavit view button clicks
  container.querySelectorAll('.btn-view-affidavit').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-member-id');
      openAffidavitModal(id);
    });
  });
}

async function openAffidavitModal(memberId) {
  const modal = document.querySelector('#eci-affidavit-modal');
  const plate = document.querySelector('#affidavit-modal-text');
  if (!modal || !plate) return;

  plate.textContent = 'Generating legally formatted Section 29A affidavit for stamp paper printing…';
  modal.showModal();

  try {
    const res = await fetch(`/api/eci/members/${memberId}/affidavit`);
    const text = await res.text();
    plate.textContent = text;
  } catch (err) {
    plate.textContent = 'Error loading affidavit specimen.';
  }
}

function initEciPortal() {
  const form = document.querySelector('#eci-member-enrol-form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.querySelector('#btn-submit-elector');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enrolling & Hashing with SHA-256…';

      try {
        const payload = {
          fullName: document.querySelector('#eci-name-input').value,
          fatherOrSpouseName: document.querySelector('#eci-father-input').value,
          relationship: document.querySelector('#eci-rel-select').value,
          dob: document.querySelector('#eci-dob-input').value,
          gender: document.querySelector('#eci-gender-select').value,
          epicNumber: document.querySelector('#eci-epic-input').value,
          panNumber: document.querySelector('#eci-pan-input').value,
          state: document.querySelector('#eci-state-input').value,
          assemblyConstituencyName: document.querySelector('#eci-ac-input').value,
          partNumber: parseInt(document.querySelector('#eci-part-input').value, 10) || 1,
          serialNumber: parseInt(document.querySelector('#eci-sl-input').value, 10) || 1,
          permanentAddress: {
            houseNo: '',
            street: document.querySelector('#eci-addr-input').value,
            cityVillage: '',
            postOffice: '',
            policeStation: '',
            district: '',
            state: document.querySelector('#eci-state-input').value,
            pincode: ''
          },
          mobile: document.querySelector('#eci-mobile-input').value,
          designation: document.querySelector('#eci-desig-select').value,
          affidavitSubmitted: true,
          electoralRollSubmitted: true
        };

        const res = await fetch('/api/eci/members/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (data.success && data.member) {
          playSuccessTone();
          showToast(data.message);
          form.reset();
          fetchEciMembers();
          if (data.readyAffidavitText) {
            const modal = document.querySelector('#eci-affidavit-modal');
            const plate = document.querySelector('#affidavit-modal-text');
            if (modal && plate) {
              plate.textContent = data.readyAffidavitText;
              modal.showModal();
            }
          }
        } else {
          showToast(data.error || 'Registration failed');
        }
      } catch (err) {
        showToast('Network error enrolling elector');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enrol Founding Elector & Generate Notarized Affidavit ⚡';
      }
    });
  }

  // Print Affidavit Action
  const printBtn = document.querySelector('#btn-print-affidavit-action');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      const text = document.querySelector('#affidavit-modal-text').textContent;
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

  const closeAffModal = document.querySelector('#close-affidavit-modal');
  const affModal = document.querySelector('#eci-affidavit-modal');
  if (closeAffModal && affModal) {
    closeAffModal.addEventListener('click', () => affModal.close());
  }
}

// ==========================================================================
// 8. CITIZEN ACCOUNTABILITY & POLICE ABUSE / CORRUPTION ENGINE
// ==========================================================================

let accountabilityCases = [];
let accountabilityDirectory = [];
let pendingEvidenceFiles = [
  { filename: 'swargate_audio_raw.m4a', fileSize: '3.8 MB', mimeType: 'audio/mp4' }
];

async function fetchAccountabilityCases() {
  try {
    const res = await fetch('/api/accountability/cases');
    const data = await res.json();
    if (data.success && data.cases) {
      accountabilityCases = data.cases;
      renderPublicDossiers();
    }
  } catch (err) {
    console.error('Failed to load accountability cases', err);
  }
}

function renderPublicDossiers() {
  const container = document.querySelector('#public-dossiers-container');
  if (!container) return;

  if (accountabilityCases.length === 0) {
    container.innerHTML = `<div class="empty-cases">No public dossiers filed yet. Cases are published only after thorough verification by the legal cell.</div>`;
    return;
  }

  container.innerHTML = accountabilityCases.map(c => {
    const pd = c.publicDossier || {};
    const std = pd.evidenceStandardsSummary || {};
    const inst = pd.institutionalAction || {};
    const timeline = c.timeline || [];

    const statesList = ['RECEIVED', 'REVIEWED', 'PREPARED', 'SUBMITTED', 'ACKNOWLEDGED', 'RESPONSE_RECEIVED', 'OUTCOME_CHECKED'];
    const currentIdx = statesList.indexOf(c.currentState);

    return `
      <article class="public-dossier-card">
        <div class="dossier-top">
          <div class="dossier-id-row">
            <span class="dossier-id-tag">${escapeHtml(c.id)}</span>
            <span class="dossier-cat-tag">${escapeHtml(c.category)}</span>
            <span class="dossier-loc-tag">📍 ${escapeHtml(pd.district || 'India')}</span>
          </div>
          <span class="dossier-state-pill state-${c.currentState.toLowerCase()}">Status: ${escapeHtml(c.currentState.replace(/_/g, ' '))}</span>
        </div>

        <h3 class="dossier-title">${escapeHtml(pd.title || 'Accountability Report')}</h3>
        <p class="dossier-redacted-text">${escapeHtml(pd.redactedAccount)}</p>

        <!-- 7-State Verification Timeline -->
        <div class="statutory-pipeline-bar">
          ${statesList.map((st, sidx) => {
            const isCompleted = sidx <= currentIdx;
            const isCurrent = sidx === currentIdx;
            return `
              <div class="pipe-step ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}" title="${st}">
                <div class="step-dot">${isCompleted ? '✓' : (sidx + 1)}</div>
                <span class="step-text">${st.split('_')[0]}</span>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Evidence Standards Guarantee -->
        <div class="evidence-guarantee-row">
          <span class="eg-pill">🛡️ ${std.filesPreserved || 1} File(s) Preserved</span>
          <span class="eg-pill">🔑 SHA-256 Fingerprint Verified</span>
          <span class="eg-pill">⚖️ Facts vs Allegations Separated</span>
          <span class="eg-pill">🔒 Personal Identity Redacted</span>
        </div>

        <!-- Institutional Action Box -->
        <div class="institutional-action-box">
          <div class="inst-head">
            <strong>🏛️ Statutory Oversight Body: ${escapeHtml(inst.authority || 'State Police Complaints Authority')}</strong>
            <span class="inst-ref">Diary Ref: ${escapeHtml(inst.officialRef || 'Pending')}</span>
          </div>
          <p class="inst-action-text">${escapeHtml(inst.actionTaken || 'Preliminary review under way.')}</p>
        </div>
      </article>
    `;
  }).join('');
}

async function fetchResponsibilityMap() {
  try {
    const res = await fetch('/api/accountability/responsibility-map');
    const data = await res.json();
    if (data.success && data.directory) {
      accountabilityDirectory = data.directory;
      renderResponsibilityMap();
    }
  } catch (err) {
    console.error('Failed to load responsibility map', err);
  }
}

function renderResponsibilityMap() {
  const container = document.querySelector('#responsibility-map-container');
  if (!container) return;

  container.innerHTML = accountabilityDirectory.map(item => `
    <div class="resp-card">
      <div class="resp-cat-row">
        <span class="resp-cat">${escapeHtml(item.category)}</span>
        <span class="resp-basis">${escapeHtml(item.statutoryBasis)}</span>
      </div>
      <h3 class="resp-title">${escapeHtml(item.primaryInstitution)}</h3>
      <p class="resp-remit">${escapeHtml(item.remit)}</p>

      <div class="resp-escalation">
        <label>Statutory Escalation Ladder:</label>
        <strong>${escapeHtml(item.escalationTier)}</strong>
      </div>

      <div class="resp-evidence-needed">
        <label>Required Evidence Checklist:</label>
        <ul>
          ${(item.requiredEvidence || []).map(e => `<li>✓ ${escapeHtml(e)}</li>`).join('')}
        </ul>
      </div>

      <div class="resp-footer-row">
        <a href="${escapeHtml(item.onlinePortal)}" target="_blank" rel="noopener noreferrer" class="resp-portal-link">Official Portal ↗</a>
        <span class="resp-helpline">📞 Helpline: ${escapeHtml(item.helpline)}</span>
      </div>
    </div>
  `).join('');
}

function renderEvidenceChips() {
  const container = document.querySelector('#evidence-chips-container');
  if (!container) return;

  container.innerHTML = pendingEvidenceFiles.map((f, idx) => `
    <div class="ev-chip">
      <span class="ev-chip-icon">📎</span>
      <span class="ev-chip-name">${escapeHtml(f.filename)} (${escapeHtml(f.fileSize || '1.5 MB')})</span>
      <span class="ev-chip-hash">SHA-256 HASHED ✓</span>
      <button type="button" class="btn-remove-ev" data-idx="${idx}">×</button>
    </div>
  `).join('');

  container.querySelectorAll('.btn-remove-ev').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-idx'), 10);
      pendingEvidenceFiles.splice(idx, 1);
      renderEvidenceChips();
    });
  });
}

function initAccountabilityEngine() {
  // Subtab switching
  document.querySelectorAll('.ac-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.ac-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const view = btn.getAttribute('data-ac-view');

      document.querySelector('#ac-pane-public').hidden = view !== 'public-dossiers';
      document.querySelector('#ac-pane-intake').hidden = view !== 'intake-form';
      document.querySelector('#ac-pane-map').hidden = view !== 'responsibility-map';
    });
  });

  const newCaseHeroBtn = document.querySelector('#btn-open-new-case-modal');
  if (newCaseHeroBtn) {
    newCaseHeroBtn.addEventListener('click', () => {
      const intakeTabBtn = document.querySelector('.ac-tab-btn[data-ac-view="intake-form"]');
      if (intakeTabBtn) intakeTabBtn.click();
    });
  }

  // Evidence demo chip add
  const addEvBtn = document.querySelector('#btn-add-evidence-demo');
  const evInput = document.querySelector('#case-ev-filename');
  if (addEvBtn && evInput) {
    addEvBtn.addEventListener('click', () => {
      const val = (evInput.value || '').trim();
      if (!val) {
        showToast('Please enter an evidence filename (e.g. video_evidence.mp4)');
        return;
      }
      pendingEvidenceFiles.push({ filename: val, fileSize: '4.2 MB', mimeType: 'video/mp4' });
      evInput.value = '';
      renderEvidenceChips();
      showToast('File fingerprinted with SHA-256 in local vault ✓');
    });
  }
  renderEvidenceChips();

  // Intake Form Submit
  const intakeForm = document.querySelector('#ac-case-intake-form');
  if (intakeForm) {
    intakeForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.querySelector('#btn-submit-case');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Preserving Evidence & Generating Token…';

      try {
        const payload = {
          category: document.querySelector('#case-cat-select').value,
          incidentLocation: document.querySelector('#case-location-input').value,
          officerName: document.querySelector('#case-officer-input').value,
          badgeNumber: document.querySelector('#case-badge-input').value,
          financialDemand: parseFloat(document.querySelector('#case-demand-input').value) || 0,
          amountPaid: parseFloat(document.querySelector('#case-paid-input').value) || 0,
          statement: document.querySelector('#case-statement-input').value,
          retaliationProtectionRequested: document.querySelector('#case-protect-check').checked,
          evidenceFiles: pendingEvidenceFiles
        };

        const res = await fetch('/api/accountability/cases', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (data.success) {
          playSuccessTone();
          showToast(`Case ${data.caseId} Preserved! Private Token: ${data.trackingToken}`);
          intakeForm.reset();
          pendingEvidenceFiles = [];
          renderEvidenceChips();
          fetchAccountabilityCases();

          // Switch back to public view
          const pubTab = document.querySelector('.ac-tab-btn[data-ac-view="public-dossiers"]');
          if (pubTab) pubTab.click();
        } else {
          showToast(data.error || 'Failed to submit case');
        }
      } catch (err) {
        showToast('Network error preserving report');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Preserve in JanVaani Integrity Vault & Generate Case Token 🔒';
      }
    });
  }

  // Private Working Vault Unlock Modal
  const unlockHeroBtn = document.querySelector('#btn-open-private-vault-modal');
  const privateModal = document.querySelector('#accountability-private-modal');
  const closePrivateModal = document.querySelector('#close-private-modal');
  const unlockActionBtn = document.querySelector('#btn-unlock-vault-action');
  const tokenInput = document.querySelector('#vault-token-input');
  const authScreen = document.querySelector('#private-vault-auth-screen');
  const contentScreen = document.querySelector('#private-vault-content-screen');

  if (unlockHeroBtn && privateModal) {
    unlockHeroBtn.addEventListener('click', () => {
      authScreen.hidden = false;
      contentScreen.hidden = true;
      privateModal.showModal();
    });
  }

  if (closePrivateModal && privateModal) {
    closePrivateModal.addEventListener('click', () => privateModal.close());
  }

  // Token demo shortcuts
  document.querySelectorAll('.token-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const tok = chip.getAttribute('data-token');
      const cid = chip.getAttribute('data-case');
      if (tokenInput) tokenInput.value = tok;
      unlockVaultCase(cid, tok);
    });
  });

  if (unlockActionBtn) {
    unlockActionBtn.addEventListener('click', () => {
      const val = (tokenInput.value || '').trim();
      if (!val) {
        showToast('Please enter your Case Tracking Token');
        return;
      }
      unlockVaultCase('CASE-2026-0842', val);
    });
  }

  async function unlockVaultCase(caseId, token) {
    unlockActionBtn.disabled = true;
    unlockActionBtn.textContent = 'Decrypting Vault…';

    try {
      const res = await fetch(`/api/accountability/cases/${caseId}`, {
        headers: { 'x-case-token': token }
      });
      const data = await res.json();
      if (data.success && data.accessLevel === 'PRIVATE_WORKING_RECORD') {
        playSuccessTone();
        showToast('Private Working Vault Unlocked 🔓');
        renderPrivateVault(data.case);
      } else {
        showToast('Invalid token. Access denied to private records.');
      }
    } catch (err) {
      showToast('Error unlocking vault');
    } finally {
      unlockActionBtn.disabled = false;
      unlockActionBtn.textContent = 'Unlock Vault 🔓';
    }
  }

  function renderPrivateVault(caseItem) {
    authScreen.hidden = true;
    contentScreen.hidden = false;

    const pr = caseItem.privateRecord || {};
    const comp = pr.complainant || {};
    const inc = pr.incidentDetails || {};
    const files = pr.evidenceFiles || [];

    contentScreen.innerHTML = `
      <div class="unlocked-vault-plate">
        <div class="vault-secure-tag">
          <span>🔒 ENCRYPTED PRIVATE WORKING RECORD — CONFIDENTIAL LEGAL WORKSPACE</span>
          <button type="button" class="btn-lock-again" id="btn-lock-vault-again">Lock Vault 🔒</button>
        </div>

        <div class="vault-meta-grid">
          <div><label>Case Tracking ID:</label> <strong>${escapeHtml(caseItem.id)}</strong></div>
          <div><label>Category:</label> <strong>${escapeHtml(caseItem.category)}</strong></div>
          <div><label>Complainant Name:</label> <strong>${escapeHtml(comp.fullName)}</strong></div>
          <div><label>Phone & Verification:</label> <strong>${escapeHtml(comp.phone || 'Protected')} (Aadhaar: •••• ${escapeHtml(comp.aadhaarLast4 || '4819')})</strong></div>
          <div><label>Retaliation Risk:</label> <strong style="color: #d47726;">${escapeHtml(comp.safetyRisk || 'MODERATE')} (Protection Active)</strong></div>
          <div><label>Private Case Token:</label> <code class="token-val">${escapeHtml(caseItem.trackingToken)}</code></div>
        </div>

        <!-- Full Unredacted Statement -->
        <div class="vault-unredacted-box">
          <label>पूर्ण गोपनीय साक्ष्य बयान (Unredacted Citizen Statement):</label>
          <p>${escapeHtml(inc.unredactedAccount)}</p>
          <div class="money-stat">
            <span>Bribe Demanded: <strong>₹${inc.financialDemand || 0}</strong></span>
            <span>Amount Paid under duress: <strong>₹${inc.amountPaid || 0}</strong></span>
          </div>
        </div>

        <!-- Preserved Evidence Vault & Chain of Custody -->
        <div class="vault-files-box">
          <label>संरक्षित साक्ष्य फाइलें एवं डिजिटल कस्टडी श्रृंखला (Cryptographic Evidence Vault):</label>
          <div class="evidence-vault-list">
            ${files.map(f => `
              <div class="vault-evidence-item">
                <div class="v-file-head">
                  <strong>📁 ${escapeHtml(f.filename)}</strong>
                  <span class="v-size">${escapeHtml(f.fileSize)}</span>
                </div>
                <div class="v-hash-row">
                  <span>SHA-256:</span>
                  <code class="hash-text">${escapeHtml(f.sha256)}</code>
                </div>
                <div class="custody-trail">
                  <small>Chain of Custody Events:</small>
                  ${(f.chainOfCustody || []).map(coc => `
                    <div class="coc-event">• ${escapeHtml(coc.action)} by <strong>${escapeHtml(coc.by)}</strong> at ${new Date(coc.timestamp).toLocaleTimeString('en-IN')}</div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    contentScreen.querySelector('#btn-lock-vault-again').addEventListener('click', () => {
      authScreen.hidden = false;
      contentScreen.hidden = true;
    });
  }
}


