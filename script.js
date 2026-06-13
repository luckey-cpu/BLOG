/**
 * ================================================
 * LUMINARY BLOG — script.js
 * Vanilla JavaScript — No external APIs or libs
 * ================================================
 */

'use strict';

/* ══════════════════════════════════════
   DATA: Blog Posts
   ══════════════════════════════════════ */
const POSTS = [
  {
    id: 1,
    title: 'The Quantum Leap: How Quantum Computing Will Reshape Cybersecurity',
    author: 'Alex Rivera',
    authorInitials: 'AR',
    authorClass: 'avatar-blue',
    date: 'June 10, 2026',
    dateISO: '2026-06-10',
    category: 'Technology',
    badgeClass: 'badge-technology',
    readingTime: '7 min read',
    summary: 'Quantum computers pose an existential threat to current encryption standards. Explore how the industry is racing to develop post-quantum cryptographic algorithms that can withstand the unprecedented computational power of tomorrow\'s machines.',
    fullContent: `
      <p>The race is on. Quantum computers — machines that harness the principles of quantum mechanics to perform calculations exponentially faster than classical computers — are no longer a distant theoretical concept. They are being actively developed by IBM, Google, and a growing ecosystem of startups, and their implications for cybersecurity are nothing short of revolutionary.</p>
      <p>Today's most widely used encryption standards, including RSA and elliptic-curve cryptography (ECC), derive their security from the mathematical difficulty of factoring large prime numbers. A sufficiently powerful quantum computer running <em>Shor's algorithm</em> could break these schemes in hours — or even minutes — rendering decades of secure communication infrastructure obsolete overnight.</p>
      <p>This is why NIST (the National Institute of Standards and Technology) has been leading a multi-year effort to standardize <strong>post-quantum cryptographic (PQC)</strong> algorithms. In 2024, they finalized the first set of quantum-resistant standards, including CRYSTALS-Kyber for key encapsulation and CRYSTALS-Dilithium for digital signatures. These algorithms are based on mathematical problems — like learning with errors (LWE) — that are believed to be hard even for quantum computers.</p>
      <p>Organizations must begin transitioning now. The concept of "harvest now, decrypt later" means adversaries could be storing encrypted traffic today, waiting for the day a quantum computer powerful enough to break it becomes available. The window to act is narrower than most security teams realize. Audit your cryptographic dependencies, prioritize crypto-agility in your architecture, and start piloting PQC algorithms in non-critical systems today.</p>
      <p>The quantum future is coming. The question is whether your organization will be ready for it.</p>
    `,
    gradient: 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #3b82f6 100%)',
    bgEmoji: '💻',
  },
  {
    id: 2,
    title: 'Beyond ChatGPT: The Rise of Agentic AI and Why It Changes Everything',
    author: 'Priya Menon',
    authorInitials: 'PM',
    authorClass: 'avatar-purple',
    date: 'June 5, 2026',
    dateISO: '2026-06-05',
    category: 'AI',
    badgeClass: 'badge-ai',
    readingTime: '9 min read',
    summary: 'Large Language Models that just answer questions are yesterday\'s news. The next frontier is Agentic AI — systems that autonomously plan, reason, use tools, and execute multi-step tasks in the real world. Here\'s what that means for humanity.',
    fullContent: `
      <p>When ChatGPT launched in late 2022, it captured the world's imagination by demonstrating that an AI could hold a coherent conversation, write code, and draft essays with surprising fluency. But conversation is just the beginning. The next paradigm — <strong>Agentic AI</strong> — represents a qualitative leap: AI systems that don't just respond but <em>act</em>.</p>
      <p>An AI agent is a system capable of perceiving its environment, forming plans, taking actions (like browsing the web, writing code, sending emails, or calling APIs), and iterating based on feedback — all to achieve a specified goal with minimal human intervention. Companies like Anthropic, OpenAI, Google DeepMind, and dozens of startups are in a fierce race to build reliable, safe, and capable agents.</p>
      <p>What makes this so profound is the concept of <strong>tool use</strong> and <strong>long-horizon planning</strong>. Early LLMs were stateless text transformers. Modern agents maintain memory, access external knowledge bases, orchestrate sub-agents, and execute complex workflows. A research agent might autonomously query databases, synthesize findings, write a report, and even flag uncertainties for human review — all in one seamless flow.</p>
      <p>The implications span every industry. In software engineering, agentic systems can autonomously write, test, debug, and deploy code. In scientific research, they can design experiments and analyze results. In business operations, they can manage supply chains, draft contracts, and monitor market conditions.</p>
      <p>But with great power comes great responsibility. Ensuring AI agents act safely, remain aligned with human values, and don't cause unintended consequences at scale is the defining challenge of our era. The field of AI Safety has never been more critical. The conversation we need to have — about oversight, accountability, and the societal structures needed to govern agentic AI — is overdue. Let's start having it.</p>
    `,
    gradient: 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #8b5cf6 100%)',
    bgEmoji: '🤖',
  },
  {
    id: 3,
    title: 'The Digital Minimalism Manifesto: Reclaiming Your Mind from the Algorithm',
    author: 'Jordan Lee',
    authorInitials: 'JL',
    authorClass: 'avatar-green',
    date: 'May 28, 2026',
    dateISO: '2026-05-28',
    category: 'Lifestyle',
    badgeClass: 'badge-lifestyle',
    readingTime: '6 min read',
    summary: 'Your attention is the most valuable resource you own, yet social media platforms are designed by teams of engineers and psychologists to capture as much of it as possible. It\'s time to fight back — thoughtfully, intentionally, and effectively.',
    fullContent: `
      <p>Cal Newport coined the term "digital minimalism" in 2016, but its relevance has only intensified as the attention economy has matured into a sophisticated machine for monetizing human cognition. Every infinite scroll, every notification badge, every algorithmically-optimized recommendation is the product of deliberate design choices engineered to keep you engaged — not informed, not fulfilled, just <em>engaged</em>.</p>
      <p>The data is striking. Adults in the United States now spend an average of over 7 hours per day staring at screens. Social media platforms like TikTok and Instagram are designed to trigger dopamine responses similar to slot machines. The result is a generation experiencing record levels of anxiety, shortened attention spans, and a diminished capacity for deep, focused work.</p>
      <p>Digital minimalism is not about rejecting technology — it's about being <strong>intentional</strong> with it. The practice centers on a simple principle: use technology that genuinely serves your deeply held values, and abandon the rest. This requires first clarifying what those values are — creativity, connection, craft, community — and then ruthlessly auditing your digital life against them.</p>
      <p>Practical starting points: conduct a 30-day digital declutter (remove all optional apps and reintroduce only those that pass the value test). Replace social media browsing with intentional leisure — books, walks, hobbies, real conversations. Create phone-free zones (bedroom, dining table). Use tools like website blockers during focused work sessions. Practice single-tasking.</p>
      <p>The goal is not a spartan, joyless relationship with technology. It is a rich, deliberate one. When you choose how to spend your attention, you choose how to spend your life. That choice is yours — if you're willing to claim it.</p>
    `,
    gradient: 'linear-gradient(135deg, #064e3b 0%, #059669 50%, #10b981 100%)',
    bgEmoji: '🌿',
  },
];

/* ══════════════════════════════════════
   STATE
   ══════════════════════════════════════ */
let currentFilter = 'all';
let currentSearch = '';
let isReadingMode = false;

/* ══════════════════════════════════════
   UTILITY HELPERS
   ══════════════════════════════════════ */

/**
 * Show a toast notification
 * @param {string} message  - Text to display
 * @param {string} [icon]   - Emoji icon prefix
 */
function showToast(message, icon = '✦') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = '';
  const iconSpan = document.createElement('span');
  iconSpan.textContent = icon;
  iconSpan.setAttribute('aria-hidden', 'true');
  const msgSpan = document.createElement('span');
  msgSpan.textContent = ' ' + message;
  toast.appendChild(iconSpan);
  toast.appendChild(msgSpan);
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/** Smooth scroll to an element */
function smoothScrollTo(el) {
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/** Get likes from localStorage */
function getLikes() {
  try {
    return JSON.parse(localStorage.getItem('luminary_likes') || '{}');
  } catch {
    return {};
  }
}

/** Save likes to localStorage */
function saveLikes(likes) {
  try {
    localStorage.setItem('luminary_likes', JSON.stringify(likes));
  } catch {
    /* localStorage unavailable */
  }
}

/** Get like count for a post */
function getLikeCount(postId) {
  const likes = getLikes();
  return likes[`count_${postId}`] || getDefaultLikeCount(postId);
}

/** Default like counts */
function getDefaultLikeCount(postId) {
  const defaults = { 1: 142, 2: 287, 3: 98 };
  return defaults[postId] || 50;
}

/** Check if post is liked */
function isPostLiked(postId) {
  const likes = getLikes();
  return !!likes[`liked_${postId}`];
}

/* ══════════════════════════════════════
   THEME (DARK / LIGHT MODE)
   ══════════════════════════════════════ */
function initTheme() {
  let saved;
  try {
    saved = localStorage.getItem('luminary_theme');
  } catch { saved = null; }

  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefersDark ? 'dark' : 'light');
  applyTheme(theme, false);
}

function applyTheme(theme, animate = true) {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('luminary_theme', theme);
  } catch { /* noop */ }

  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    btn.setAttribute('title', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  if (animate) {
    root.style.transition = 'background 0.35s ease, color 0.35s ease';
    setTimeout(() => { root.style.transition = ''; }, 400);
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(current === 'dark' ? 'light' : 'dark');
  showToast(current === 'dark' ? 'Light mode activated' : 'Dark mode activated', current === 'dark' ? '☀️' : '🌙');
}

/* ══════════════════════════════════════
   READING PROGRESS BAR
   ══════════════════════════════════════ */
function initProgressBar() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;

  function updateProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
    bar.style.width = pct + '%';
    bar.setAttribute('aria-valuenow', pct);
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

/* ══════════════════════════════════════
   BACK TO TOP BUTTON
   ══════════════════════════════════════ */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  function toggle() {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
}

/* ══════════════════════════════════════
   NAVBAR — Scroll Effects
   ══════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function onScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ══════════════════════════════════════
   MOBILE NAV — Hamburger
   ══════════════════════════════════════ */
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));

    // Trap focus when open (accessibility)
    if (isOpen) {
      mobileNav.querySelector('a')?.focus();
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hamburger.classList.contains('open')) {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.focus();
    }
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ══════════════════════════════════════
   PAGE NAVIGATION (SPA-like)
   ══════════════════════════════════════ */
const SECTIONS = {
  home:       document.getElementById ? null : null,
  categories: null,
  about:      null,
  contact:    null,
};

function navigateTo(page) {
  // Update all section visibility
  const sectionMap = {
    home:       'section-home',
    categories: 'section-categories',
    about:      'section-about',
    contact:    'section-contact',
  };

  // Hide hero only on non-home pages
  const hero = document.getElementById('hero');
  if (hero) {
    hero.style.display = (page === 'home') ? '' : 'none';
  }

  Object.entries(sectionMap).forEach(([key, id]) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (key === page) {
      el.classList.add('active');
      if (key !== 'home') {
        el.style.paddingTop = '40px';
        el.style.minHeight = '60vh';
      }
    } else {
      el.classList.remove('active');
    }
  });

  // Update nav link active states
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Trigger reveal animations
  setTimeout(initRevealAnimations, 100);
}

function initNavLinks() {
  // All navigation links (including footer)
  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-page]');
    if (!link) return;
    e.preventDefault();
    navigateTo(link.dataset.page);

    // Close mobile nav
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');
    if (hamburger && mobileNav) {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  // Footer category quick-links
  document.querySelectorAll('.footer-cat-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo('home');
      setTimeout(() => {
        applyFilter(link.dataset.filter);
        smoothScrollTo(document.getElementById('posts-grid'));
      }, 300);
    });
  });

  // Hero CTA buttons
  const heroReadBtn = document.getElementById('hero-read-btn');
  const heroExploreBtn = document.getElementById('hero-explore-btn');
  if (heroReadBtn) {
    heroReadBtn.addEventListener('click', () => {
      smoothScrollTo(document.getElementById('search-wrapper'));
    });
  }
  if (heroExploreBtn) {
    heroExploreBtn.addEventListener('click', () => navigateTo('categories'));
  }

  // Logo links
  ['nav-logo', 'footer-logo'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('home');
      });
    }
  });

  // Categories page: clicking a category card → go home and filter
  document.addEventListener('click', (e) => {
    const catCard = e.target.closest('.category-card');
    if (!catCard) return;
    navigateTo('home');
    setTimeout(() => {
      applyFilter(catCard.dataset.category);
      smoothScrollTo(document.getElementById('posts-grid'));
    }, 300);
  });

  // Keyboard: category card
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.category-card')) {
      e.preventDefault();
      e.target.closest('.category-card').click();
    }
  });
}

/* ══════════════════════════════════════
   RENDER BLOG CARDS
   ══════════════════════════════════════ */
function renderCards(posts) {
  const grid = document.getElementById('posts-grid');
  const noResults = document.getElementById('no-results');
  if (!grid) return;

  grid.innerHTML = '';

  if (posts.length === 0) {
    noResults && noResults.classList.add('visible');
    return;
  }

  noResults && noResults.classList.remove('visible');

  const likes = getLikes();

  posts.forEach((post, index) => {
    const liked = isPostLiked(post.id);
    const likeCount = getLikeCount(post.id);

    const card = document.createElement('article');
    card.className = 'blog-card reveal';
    card.setAttribute('role', 'listitem');
    card.setAttribute('data-id', post.id);
    card.setAttribute('data-category', post.category);
    card.style.animationDelay = `${index * 0.1}s`;
    card.setAttribute('aria-label', `${post.title} by ${post.author}`);

    card.innerHTML = `
      <div class="card-image-wrapper">
        <div class="card-image" style="
          background: ${post.gradient};
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: clamp(3rem, 8vw, 5rem);
          width: 100%;
          height: 100%;
        " role="img" aria-label="${post.category} category illustration">${post.bgEmoji}</div>
        <div class="card-image-overlay" aria-hidden="true"></div>
        <span class="card-category-badge ${post.badgeClass}">${post.category}</span>
      </div>

      <div class="card-body">
        <div class="card-meta">
          <div class="card-author">
            <div class="author-avatar ${post.authorClass}" aria-hidden="true">${post.authorInitials}</div>
            <span class="author-name">${post.author}</span>
          </div>
          <span class="meta-sep" aria-hidden="true"></span>
          <time class="card-date" datetime="${post.dateISO}">${post.date}</time>
          <span class="card-reading-time" aria-label="${post.readingTime}">
            <span aria-hidden="true">⏱</span> ${post.readingTime}
          </span>
        </div>

        <h3 class="card-title">${post.title}</h3>
        <p class="card-summary">${post.summary}</p>

        <div class="card-footer">
          <button
            class="read-more-btn"
            data-post-id="${post.id}"
            id="read-more-${post.id}"
            aria-label="Read full article: ${post.title}"
          >
            Read more
            <span class="arrow" aria-hidden="true">→</span>
          </button>

          <button
            class="like-btn ${liked ? 'liked' : ''}"
            data-post-id="${post.id}"
            id="like-btn-${post.id}"
            aria-label="${liked ? 'Unlike' : 'Like'} this article. ${likeCount} likes."
            aria-pressed="${liked}"
          >
            <span class="like-icon" aria-hidden="true">${liked ? '❤️' : '🤍'}</span>
            <span class="like-count" id="like-count-${post.id}">${likeCount}</span>
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  // Trigger reveal
  setTimeout(initRevealAnimations, 50);

  // Attach card-level events
  attachCardEvents();
}

/* ══════════════════════════════════════
   CARD EVENTS (Read More + Like)
   ══════════════════════════════════════ */
function attachCardEvents() {
  // Read More
  document.querySelectorAll('.read-more-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const postId = parseInt(btn.dataset.postId, 10);
      openModal(postId);
    });
  });

  // Open modal on card click (except on buttons)
  document.querySelectorAll('.blog-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const postId = parseInt(card.dataset.id, 10);
      openModal(postId);
    });

    // Keyboard accessibility
    card.setAttribute('tabindex', '0');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const postId = parseInt(card.dataset.id, 10);
        openModal(postId);
      }
    });
  });

  // Like buttons
  document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const postId = parseInt(btn.dataset.postId, 10);
      toggleLike(postId, btn);
    });
  });
}

/* ══════════════════════════════════════
   LIKE FUNCTIONALITY
   ══════════════════════════════════════ */
function toggleLike(postId, btn) {
  const likes = getLikes();
  const isLiked = !!likes[`liked_${postId}`];
  const currentCount = getLikeCount(postId);

  const newLiked = !isLiked;
  const newCount = newLiked ? currentCount + 1 : Math.max(0, currentCount - 1);

  // Save to localStorage
  likes[`liked_${postId}`] = newLiked;
  likes[`count_${postId}`] = newCount;
  saveLikes(likes);

  // Update UI
  const likeIcon = btn.querySelector('.like-icon');
  const likeCount = document.getElementById(`like-count-${postId}`);

  btn.classList.toggle('liked', newLiked);
  btn.setAttribute('aria-pressed', String(newLiked));
  btn.setAttribute('aria-label', `${newLiked ? 'Unlike' : 'Like'} this article. ${newCount} likes.`);

  if (likeIcon) likeIcon.textContent = newLiked ? '❤️' : '🤍';
  if (likeCount) likeCount.textContent = newCount;

  // Re-trigger heart animation by removing and adding class
  if (newLiked) {
    likeIcon.classList.remove('pop');
    void likeIcon.offsetWidth; // reflow
    likeIcon.classList.add('pop');
    showToast('Added to your favorites!', '❤️');
  } else {
    showToast('Removed from favorites', '🤍');
  }
}

/* ══════════════════════════════════════
   SEARCH FUNCTIONALITY
   ══════════════════════════════════════ */
function initSearch() {
  const input = document.getElementById('search-input');
  const clearBtn = document.getElementById('search-clear');
  if (!input) return;

  input.addEventListener('input', () => {
    currentSearch = input.value.trim().toLowerCase();
    clearBtn && clearBtn.classList.toggle('visible', currentSearch.length > 0);
    applyFiltersAndSearch();
  });

  clearBtn && clearBtn.addEventListener('click', () => {
    input.value = '';
    currentSearch = '';
    clearBtn.classList.remove('visible');
    input.focus();
    applyFiltersAndSearch();
  });
}

/* ══════════════════════════════════════
   CATEGORY FILTER
   ══════════════════════════════════════ */
function applyFilter(filter) {
  currentFilter = filter;

  document.querySelectorAll('.filter-btn').forEach(btn => {
    const isActive = btn.dataset.filter === filter;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  applyFiltersAndSearch();
}

function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });
}

function applyFiltersAndSearch() {
  let filtered = POSTS;

  if (currentFilter !== 'all') {
    filtered = filtered.filter(p => p.category === currentFilter);
  }

  if (currentSearch) {
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(currentSearch) ||
      p.author.toLowerCase().includes(currentSearch) ||
      p.summary.toLowerCase().includes(currentSearch) ||
      p.category.toLowerCase().includes(currentSearch)
    );
  }

  renderCards(filtered);
}

/* ══════════════════════════════════════
   ARTICLE MODAL
   ══════════════════════════════════════ */
function openModal(postId) {
  const post = POSTS.find(p => p.id === postId);
  if (!post) return;

  const overlay = document.getElementById('modal-overlay');
  const modalImg = document.getElementById('modal-img');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title-text');
  const modalMeta = document.getElementById('modal-meta');
  const modalText = document.getElementById('modal-text');
  const modalBox = document.getElementById('modal-box');

  if (!overlay || !modalTitle) return;

  // Set content
  if (modalImg) {
    modalImg.style.background = post.gradient;
    modalImg.style.display = 'flex';
    modalImg.style.alignItems = 'center';
    modalImg.style.justifyContent = 'center';
    modalImg.style.fontSize = '4rem';
    modalImg.style.border = 'none';
    modalImg.src = '';
    modalImg.alt = '';
    // Use a div approach instead for the emoji in the modal
    const existingEmoji = overlay.querySelector('.modal-img-emoji');
    if (existingEmoji) existingEmoji.remove();

    const emojiEl = document.createElement('div');
    emojiEl.className = 'modal-img-emoji';
    emojiEl.setAttribute('aria-hidden', 'true');
    emojiEl.textContent = post.bgEmoji;
    emojiEl.style.cssText = `
      position: absolute; top: 0; left: 0; width: 100%;
      aspect-ratio: 16/7;
      background: ${post.gradient};
      display: flex; align-items: center; justify-content: center;
      font-size: 5rem;
      border-radius: 32px 32px 0 0;
    `;
    modalImg.style.display = 'none';
    modalBox.insertBefore(emojiEl, modalBox.firstChild);
  }

  if (modalCategory) {
    modalCategory.className = `modal-category ${post.badgeClass}`;
    modalCategory.textContent = post.category;
  }

  modalTitle.textContent = post.title;

  if (modalMeta) {
    modalMeta.innerHTML = `
      <div class="card-author" style="display:flex;align-items:center;gap:8px;">
        <div class="author-avatar ${post.authorClass}" style="width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.7rem;font-weight:700;color:#fff;">${post.authorInitials}</div>
        <span style="font-weight:600;color:var(--text-secondary)">${post.author}</span>
      </div>
      <span aria-hidden="true">·</span>
      <time datetime="${post.dateISO}">${post.date}</time>
      <span aria-hidden="true">·</span>
      <span>⏱ ${post.readingTime}</span>
    `;
  }

  if (modalText) {
    modalText.innerHTML = post.fullContent;
  }

  // Open modal
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // Focus for accessibility
  setTimeout(() => {
    const closeBtn = document.getElementById('modal-close');
    if (closeBtn) closeBtn.focus();
  }, 100);
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;

  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  // Remove emoji element if present
  const existingEmoji = overlay.querySelector('.modal-img-emoji');
  if (existingEmoji) existingEmoji.remove();

  const modalImg = document.getElementById('modal-img');
  if (modalImg) modalImg.style.display = '';
}

function initModal() {
  const closeBtn = document.getElementById('modal-close');
  const overlay = document.getElementById('modal-overlay');

  closeBtn && closeBtn.addEventListener('click', closeModal);

  overlay && overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

/* ══════════════════════════════════════
   READING MODE
   ══════════════════════════════════════ */
function initReadingMode() {
  const btn = document.getElementById('reading-toggle');
  if (!btn) return;

  // Restore saved state
  try {
    if (localStorage.getItem('luminary_reading_mode') === 'true') {
      enableReadingMode(false);
    }
  } catch { /* noop */ }

  btn.addEventListener('click', () => {
    isReadingMode ? disableReadingMode() : enableReadingMode();
  });
}

function enableReadingMode(animate = true) {
  isReadingMode = true;
  document.body.classList.add('reading-mode');
  const btn = document.getElementById('reading-toggle');
  const text = document.getElementById('reading-btn-text');
  if (btn) { btn.classList.add('active'); btn.setAttribute('aria-pressed', 'true'); }
  if (text) text.textContent = 'Exit Reading Mode';
  try { localStorage.setItem('luminary_reading_mode', 'true'); } catch { /* noop */ }
  if (animate) showToast('Reading mode on — distraction-free!', '📖');
}

function disableReadingMode() {
  isReadingMode = false;
  document.body.classList.remove('reading-mode');
  const btn = document.getElementById('reading-toggle');
  const text = document.getElementById('reading-btn-text');
  if (btn) { btn.classList.remove('active'); btn.setAttribute('aria-pressed', 'false'); }
  if (text) text.textContent = 'Enable Reading Mode';
  try { localStorage.setItem('luminary_reading_mode', 'false'); } catch { /* noop */ }
  showToast('Reading mode off', '🖥');
}

/* ══════════════════════════════════════
   SCROLL REVEAL ANIMATIONS
   ══════════════════════════════════════ */
function initRevealAnimations() {
  const elements = document.querySelectorAll('.reveal:not(.visible)');
  if (!elements.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(el => observer.observe(el));
  } else {
    // Fallback: show all immediately
    elements.forEach(el => el.classList.add('visible'));
  }
}

/* ══════════════════════════════════════
   FOOTER YEAR
   ══════════════════════════════════════ */
function setFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ══════════════════════════════════════
   COUNTER ANIMATION (hero stats)
   ══════════════════════════════════════ */
function animateCounters() {
  document.querySelectorAll('.stat-value').forEach(el => {
    const text = el.textContent.trim();
    if (/^\d+/.test(text)) {
      const target = parseInt(text, 10);
      const suffix = text.replace(/^\d+/, '');
      let current = 0;
      const step = Math.ceil(target / 30);
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current + suffix;
        if (current >= target) clearInterval(timer);
      }, 40);
    }
  });
}

/* ══════════════════════════════════════
   INIT — DOMContentLoaded
   ══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

  // 1. Apply saved theme immediately
  initTheme();

  // 2. Theme toggle
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }

  // 3. Render initial posts
  renderCards(POSTS);

  // 4. Init all features
  initNavbar();
  initMobileNav();
  initNavLinks();
  initSearch();
  initFilters();
  initProgressBar();
  initBackToTop();
  initModal();
  initReadingMode();
  initRevealAnimations();
  setFooterYear();

  // 5. Animate hero counters after a short delay
  setTimeout(animateCounters, 600);

  // 6. Smooth scroll for hero read btn
  const heroReadBtn = document.getElementById('hero-read-btn');
  if (heroReadBtn) {
    heroReadBtn.addEventListener('click', () => {
      const target = document.getElementById('search-wrapper');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // 7. Keyboard shortcut: / to focus search
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      const input = document.getElementById('search-input');
      if (input) {
        input.focus();
        smoothScrollTo(document.getElementById('search-wrapper'));
      }
    }
  });

  // 8. Prevent default on all '#' hrefs to avoid page jump
  document.querySelectorAll('a[href="#"]').forEach(a => {
    a.addEventListener('click', e => e.preventDefault());
  });

  // Console branding (non-intrusive)
  console.log(
    '%c✦ Luminary Blog %c— Built with ♥ using HTML, CSS & Vanilla JS',
    'color: #6366f1; font-weight: 800; font-size: 14px;',
    'color: #94a3b8; font-size: 12px;'
  );
});
