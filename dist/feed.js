// JanVaani (जनवाणी) — The Political Twitter of Bharat Script
let currentTab = 'for_you';
let currentTag = null;
let searchQuery = '';
let allPosts = [];
let votedPolls = new Set();
let likedPosts = new Set();
let repostedPosts = new Set();
let bookmarkedPosts = new Set();

// Load persistent local states
try {
  votedPolls = new Set(JSON.parse(localStorage.getItem('jv_voted_polls') || '[]'));
  likedPosts = new Set(JSON.parse(localStorage.getItem('jv_liked_posts') || '[]'));
  repostedPosts = new Set(JSON.parse(localStorage.getItem('jv_reposted_posts') || '[]'));
  bookmarkedPosts = new Set(JSON.parse(localStorage.getItem('jv_bookmarks') || '[]'));
} catch (e) {}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initCompose();
  initTabs();
  initSearchAndTrends();
  initModal();
  fetchFeed();
});

// --- Theme Management ---
function initTheme() {
  const savedTheme = localStorage.getItem('jv_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeButton(savedTheme);

  const btn = document.querySelector('#theme-toggle-btn');
  if (btn) {
    btn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('jv_theme', next);
      updateThemeButton(next);
      showToast(`Switched to ${next === 'dark' ? 'Dim Dark' : 'Clean Light'} theme`);
    });
  }
}

function updateThemeButton(theme) {
  const label = document.querySelector('#theme-label');
  const icon = document.querySelector('.theme-icon');
  if (label && icon) {
    if (theme === 'dark') {
      label.textContent = 'Light Mode';
      icon.textContent = '☀️';
    } else {
      label.textContent = 'Dim Mode';
      icon.textContent = '🌙';
    }
  }
}

// --- Fetch Feed ---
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
    feedContainer.innerHTML = `<div style="padding: 30px; text-align: center; color: var(--text-muted);">Failed to load voices. Please refresh.</div>`;
  }
}

// --- Render Posts ---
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

    // Verified badge
    let badgeHtml = '';
    if (post.verified === 'official') {
      badgeHtml = `<span class="badge-official-gold" title="Official Movement / Constitutional Entity">✓</span>`;
    } else if (post.verified === 'citizen') {
      badgeHtml = `<span class="badge-blue-verified" title="Verified Citizen Representative">✓</span>`;
    }

    // Rich text highlighting hashtags and mentions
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
      const userHasVoted = votedPolls.has(p.id) || p.userVoted !== null && p.userVoted !== undefined;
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
            <span>${p.timeRemaining || 'Active'}</span>
            ${userHasVoted ? '<span>· Vote recorded</span>' : ''}
          </div>
        </div>
      `;
    }

    // Replies list
    const repliesCount = (post.replies && post.replies.length) || post.repliesCount || 0;
    const repliesHtml = (post.replies || []).map(r => `
      <div class="reply-item">
        <img src="${r.avatar}" class="reply-avatar" alt="${r.author}">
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
            <button type="button" class="post-options-btn" onclick="showPostOptions('${post.id}'); event.stopPropagation();">···</button>
          </div>

          <div class="post-text">${formattedContent}</div>

          ${pollHtml}

          <!-- 5-Action Bar -->
          <div class="post-actions-bar" onclick="event.stopPropagation();">
            <!-- Reply -->
            <button type="button" class="action-item reply" onclick="toggleRepliesDrawer('${post.id}')" title="Reply">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              <span id="reply-count-${post.id}">${repliesCount}</span>
            </button>

            <!-- Repost -->
            <button type="button" class="action-item repost ${isReposted ? 'active' : ''}" id="repost-btn-${post.id}" onclick="toggleRepost('${post.id}')" title="Repost">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m17 2 4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
              <span id="repost-count-${post.id}">${post.reposts || 0}</span>
            </button>

            <!-- Like -->
            <button type="button" class="action-item like ${isLiked ? 'active' : ''}" id="like-btn-${post.id}" onclick="toggleLike('${post.id}')" title="Endorse Voice">
              <svg viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.9"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              <span id="like-count-${post.id}">${post.likes || 0}</span>
            </button>

            <!-- Views -->
            <div class="action-item views" title="Impressions">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 20V10M18 20V4M6 20v-4"/></svg>
              <span>${post.views || '1.2K'}</span>
            </div>

            <!-- Bookmark / Share -->
            <button type="button" class="action-item share" onclick="sharePost('${post.id}')" title="Share / Copy Link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/></svg>
            </button>
          </div>

          <!-- Inline Replies Drawer (Hidden by default) -->
          <div id="replies-drawer-${post.id}" class="post-replies-drawer" hidden onclick="event.stopPropagation();">
            <div class="inline-reply-box">
              <input type="text" id="reply-input-${post.id}" class="inline-reply-input" placeholder="Post your constructive reply…">
              <button type="button" class="inline-reply-submit" onclick="submitReply('${post.id}')">Reply</button>
            </div>
            <div id="replies-list-${post.id}">
              ${repliesHtml}
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// --- Render Trends in Bharat ---
function renderTrends(trends) {
  const container = document.querySelector('#trends-list');
  if (!container) return;

  container.innerHTML = trends.map(t => `
    <div class="trend-item" onclick="filterByTag('${t.topic}')">
      <div>
        <div class="trend-category">${t.category}</div>
        <div class="trend-topic">${t.topic}</div>
        <div class="trend-volume">${t.volume}</div>
      </div>
      <button type="button" class="card-action-icon">···</button>
    </div>
  `).join('');
}

// --- Render Who To Follow ---
function renderWhoToFollow(leaders) {
  const container = document.querySelector('#follow-list');
  if (!container) return;

  container.innerHTML = leaders.map((l, idx) => `
    <div class="follow-item">
      <img src="${l.avatar}" alt="${l.name}" class="follow-avatar">
      <div class="follow-info">
        <div class="follow-name-row">
          <span class="follow-name">${escapeHtml(l.name)}</span>
          ${l.verified === 'official' ? '<span class="badge-official-gold">✓</span>' : '<span class="badge-blue-verified">✓</span>'}
        </div>
        <div class="follow-handle">@${escapeHtml(l.handle)}</div>
        <div class="follow-bio">${escapeHtml(l.bio)}</div>
      </div>
      <button type="button" class="follow-btn ${l.following ? 'following' : ''}" id="follow-btn-${idx}" onclick="toggleFollow(${idx})">
        ${l.following ? 'Following' : 'Follow'}
      </button>
    </div>
  `).join('');
}

window.toggleFollow = function(idx) {
  const btn = document.querySelector(`#follow-btn-${idx}`);
  if (!btn) return;
  const isFollowing = btn.classList.contains('following');
  if (isFollowing) {
    btn.classList.remove('following');
    btn.textContent = 'Follow';
    showToast('Unfollowed');
  } else {
    btn.classList.add('following');
    btn.textContent = 'Following';
    showToast('Following representative');
  }
};

// --- Compose Box Setup ---
function initCompose() {
  const textarea = document.querySelector('#compose-textarea');
  const meterFill = document.querySelector('#char-meter-fill');
  const countText = document.querySelector('#char-count-text');
  const postBtn = document.querySelector('#submit-post-btn');

  const maxChars = 280;
  const circumference = 2 * Math.PI * 15.5; // ~97.4

  if (textarea) {
    textarea.addEventListener('input', () => {
      // Auto resize height
      textarea.style.height = 'auto';
      textarea.style.height = textarea.scrollHeight + 'px';

      const len = textarea.value.length;
      const remaining = maxChars - len;
      countText.textContent = remaining;

      // Circle dashoffset
      const progress = Math.min(len / maxChars, 1);
      const offset = circumference * (1 - progress);
      meterFill.style.strokeDashoffset = offset;

      if (remaining < 20) {
        meterFill.style.stroke = '#ef4444';
      } else if (remaining < 50) {
        meterFill.style.stroke = '#f59e0b';
      } else {
        meterFill.style.stroke = 'var(--accent-orange)';
      }

      postBtn.disabled = len === 0 || remaining < 0;
    });
  }

  // Poll toggle
  const pollBtn = document.querySelector('#toggle-poll-btn');
  const pollBox = document.querySelector('#poll-creator-box');
  const closePollBtn = document.querySelector('#close-poll-creator');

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
    });
  }

  // Emoji tray
  const emojiBtn = document.querySelector('#emoji-quick-btn');
  const emojiTray = document.querySelector('#emoji-tray');
  if (emojiBtn && emojiTray) {
    emojiBtn.addEventListener('click', () => {
      emojiTray.hidden = !emojiTray.hidden;
    });
    emojiTray.addEventListener('click', e => {
      if (e.target.classList.contains('emoji-chip')) {
        textarea.value += e.target.textContent;
        textarea.dispatchEvent(new Event('input'));
      }
    });
  }

  // Location quick tag
  const locBtn = document.querySelector('#location-quick-btn');
  if (locBtn && textarea) {
    locBtn.addEventListener('click', () => {
      if (!textarea.value.includes('📍')) {
        textarea.value += ' 📍 Pune, Maharashtra';
        textarea.dispatchEvent(new Event('input'));
        showToast('Tagged location: Pune, Maharashtra');
      }
    });
  }

  // Submit Post
  if (postBtn && textarea) {
    postBtn.addEventListener('click', async () => {
      const text = textarea.value.trim();
      if (!text) return;

      postBtn.disabled = true;
      postBtn.textContent = 'Posting…';

      const pillar = document.querySelector('#compose-pillar').value;
      const pollBoxOpen = !pollBox.hidden;
      let pollData = null;

      if (pollBoxOpen) {
        const q = document.querySelector('#poll-q-input').value.trim();
        const o1 = document.querySelector('#poll-opt-1').value.trim();
        const o2 = document.querySelector('#poll-opt-2').value.trim();
        const o3 = document.querySelector('#poll-opt-3').value.trim();

        if (q && o1 && o2) {
          const opts = [o1, o2];
          if (o3) opts.push(o3);
          pollData = { question: q, options: opts };
        }
      }

      try {
        const res = await fetch('/api/feed', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content: text,
            pillar,
            poll: pollData,
            author: "Arvind Sen",
            handle: "arvind_sen_in",
            location: "Pune, Maharashtra"
          })
        });
        const data = await res.json();
        if (data.success && data.post) {
          allPosts.unshift(data.post);
          renderPosts(allPosts);
          textarea.value = '';
          textarea.style.height = 'auto';
          textarea.dispatchEvent(new Event('input'));
          if (pollBox) pollBox.hidden = true;
          showToast('Voice published to JanVaani 🇮🇳');
        }
      } catch (err) {
        showToast('Failed to post voice');
      } finally {
        postBtn.disabled = false;
        postBtn.textContent = 'Post Voice';
      }
    });
  }
}

// --- Tabs Management ---
function initTabs() {
  document.querySelectorAll('.tab-item').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-item').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      currentTab = btn.dataset.feedTab;
      fetchFeed();
    });
  });

  // Pillars button in sidebar
  const pillarsNavBtn = document.querySelector('[data-action="pillars-filter"]');
  if (pillarsNavBtn) {
    pillarsNavBtn.addEventListener('click', () => {
      const debatesTab = document.querySelector('[data-feed-tab="debates"]');
      if (debatesTab) debatesTab.click();
    });
  }
}

// --- Search and Trends ---
function initSearchAndTrends() {
  const searchInput = document.querySelector('#feed-search-input');
  const clearBtn = document.querySelector('#clear-search-btn');

  let debounceTimer = null;
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      clearBtn.hidden = !searchInput.value;
      debounceTimer = setTimeout(() => {
        searchQuery = searchInput.value.trim();
        fetchFeed();
      }, 250);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      clearBtn.hidden = true;
      searchQuery = '';
      fetchFeed();
    });
  }

  // Clear tag filter button
  const clearFilterBtn = document.querySelector('#clear-filter-btn');
  if (clearFilterBtn) {
    clearFilterBtn.addEventListener('click', () => {
      currentTag = null;
      document.querySelector('#active-filter-bar').hidden = true;
      fetchFeed();
    });
  }
}

window.filterByTag = function(tag) {
  currentTag = tag;
  const bar = document.querySelector('#active-filter-bar');
  const text = document.querySelector('#filter-query-text');
  if (bar && text) {
    text.textContent = tag;
    bar.hidden = false;
  }
  fetchFeed();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// --- Post Actions: Like, Repost, Vote, Reply, Share ---
window.toggleLike = async function(id) {
  const btn = document.querySelector(`#like-btn-${id}`);
  const count = document.querySelector(`#like-count-${id}`);
  const post = allPosts.find(p => p.id === id);
  if (!post) return;

  const isLiked = likedPosts.has(id);
  if (isLiked) {
    likedPosts.delete(id);
    post.likes = Math.max(0, post.likes - 1);
    btn.classList.remove('active');
  } else {
    likedPosts.add(id);
    post.likes += 1;
    btn.classList.add('active');
  }
  count.textContent = post.likes;
  localStorage.setItem('jv_liked_posts', JSON.stringify([...likedPosts]));

  // Background sync
  fetch(`/api/feed/${id}/like`, { method: 'POST' }).catch(() => {});
};

window.toggleRepost = async function(id) {
  const btn = document.querySelector(`#repost-btn-${id}`);
  const count = document.querySelector(`#repost-count-${id}`);
  const post = allPosts.find(p => p.id === id);
  if (!post) return;

  const isReposted = repostedPosts.has(id);
  if (isReposted) {
    repostedPosts.delete(id);
    post.reposts = Math.max(0, post.reposts - 1);
    btn.classList.remove('active');
    showToast('Undo Repost');
  } else {
    repostedPosts.add(id);
    post.reposts += 1;
    btn.classList.add('active');
    showToast('Reposted to your followers 🔁');
  }
  count.textContent = post.reposts;
  localStorage.setItem('jv_reposted_posts', JSON.stringify([...repostedPosts]));

  // Background sync
  fetch(`/api/feed/${id}/repost`, { method: 'POST' }).catch(() => {});
};

window.votePoll = async function(postId, pollId, optionIndex) {
  if (votedPolls.has(pollId)) return;
  votedPolls.add(pollId);
  localStorage.setItem('jv_voted_polls', JSON.stringify([...votedPolls]));

  try {
    const res = await fetch(`/api/feed/${postId}/vote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ optionIndex })
    });
    const data = await res.json();
    if (data.success && data.poll) {
      const p = allPosts.find(x => x.id === postId);
      if (p) p.poll = data.poll;
      renderPosts(allPosts);
      showToast('Referendum vote recorded 📊');
    }
  } catch (err) {
    console.error('Vote failed:', err);
  }
};

window.toggleRepliesDrawer = function(id) {
  const drawer = document.querySelector(`#replies-drawer-${id}`);
  if (!drawer) return;
  drawer.hidden = !drawer.hidden;
  if (!drawer.hidden) {
    const input = document.querySelector(`#reply-input-${id}`);
    if (input) input.focus();
  }
};

window.submitReply = async function(id) {
  const input = document.querySelector(`#reply-input-${id}`);
  if (!input || !input.value.trim()) return;

  const content = input.value.trim();
  input.value = '';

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
        document.querySelector(`#reply-count-${id}`).textContent = post.repliesCount;

        const repliesList = document.querySelector(`#replies-list-${id}`);
        if (repliesList) {
          repliesList.innerHTML += `
            <div class="reply-item">
              <img src="${data.reply.avatar}" class="reply-avatar" alt="You">
              <div class="reply-body">
                <span class="reply-author">${escapeHtml(data.reply.author)}</span>
                <span style="color: var(--text-muted); font-size: 11px;">@${escapeHtml(data.reply.handle)} · Just now</span>
                <p class="reply-text">${escapeHtml(data.reply.content)}</p>
              </div>
            </div>
          `;
        }
        showToast('Reply published');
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

// --- Modal Setup ---
function initModal() {
  const modal = document.querySelector('#compose-modal');
  const openBtn = document.querySelector('#open-compose-modal-btn');
  const fabBtn = document.querySelector('#mob-compose-fab');
  const closeBtn = document.querySelector('#close-modal-btn');
  const modalText = document.querySelector('#modal-textarea');
  const modalSubmit = document.querySelector('#modal-submit-btn');
  const modalCharCount = document.querySelector('#modal-char-count');

  function openModal() {
    modal.showModal();
    modalText.focus();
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

// --- Toast Notification Helper ---
function showToast(msg) {
  const container = document.querySelector('#toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'x-toast';
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2400);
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
