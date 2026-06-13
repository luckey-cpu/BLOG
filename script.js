const state = {
  posts: [
    {
      id: 'post-01',
      title: 'Building inclusive digital products with accessibility in mind',
      author: 'Maya Kurtz',
      date: 'June 12, 2026',
      category: 'Technology',
      readTime: '7 min read',
      summary: 'Learn practical strategies for writing cleaner UI, improving contrast, and making your content accessible to every reader.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
      trending: true,
      views: 765,
    },
    {
      id: 'post-02',
      title: 'How AI is reshaping learning experiences for the next generation',
      author: 'Ethan Blake',
      date: 'June 5, 2026',
      category: 'AI',
      readTime: '6 min read',
      summary: 'AI-powered study helpers, intelligent content, and adaptive learning paths are changing education for every student and teacher.',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981d?auto=format&fit=crop&w=900&q=80',
      trending: true,
      views: 890,
    },
    {
      id: 'post-03',
      title: 'Lifestyle habits that power more creative and focused work sessions',
      author: 'Noah Jain',
      date: 'May 29, 2026',
      category: 'Lifestyle',
      readTime: '5 min read',
      summary: 'Small daily rituals, restful pauses, and thoughtful environments can improve your creative flow and retention.',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
      trending: false,
      views: 403,
    },
  ],
  trending: [],
  comments: [
    { name: 'Ariana', text: 'This design is so polished. I love the animations and readability!', time: '2 hours ago' },
    { name: 'Julian', text: 'The reading mode is exactly what I need for long posts.', time: '5 hours ago' },
  ],
  settings: {
    theme: 'dark',
    readingMode: false,
    focusMode: false,
    fontSize: 100,
    highContrast: false,
  },
  likes: {},
  bookmarks: {},
  views: {},
};

const selectors = {
  body: document.body,
  searchPanel: document.getElementById('searchPanel'),
  searchToggle: document.getElementById('searchToggle'),
  closeSearch: document.getElementById('closeSearch'),
  searchInput: document.getElementById('searchInput'),
  themeToggle: document.getElementById('themeToggle'),
  readModeButton: document.getElementById('readModeButton'),
  fontDecrease: document.getElementById('fontDecrease'),
  fontIncrease: document.getElementById('fontIncrease'),
  contrastToggle: document.getElementById('contrastToggle'),
  focusToggle: document.getElementById('focusToggle'),
  postGrid: document.getElementById('postGrid'),
  trendingList: document.getElementById('trendingList'),
  newsletterForm: document.getElementById('newsletterForm'),
  newsletterEmail: document.getElementById('newsletterEmail'),
  commentForm: document.getElementById('commentForm'),
  commentName: document.getElementById('commentName'),
  commentText: document.getElementById('commentText'),
  commentList: document.getElementById('commentList'),
  backToTop: document.getElementById('backToTop'),
  progressBar: document.querySelector('.progress-bar'),
  liveTime: document.getElementById('liveTime'),
  streakCount: document.getElementById('streakCount'),
  viewCounter: document.getElementById('viewCounter'),
  quoteText: document.getElementById('quoteText'),
  dashboardArticles: document.getElementById('dashboardArticles'),
  dashboardBookmarks: document.getElementById('dashboardBookmarks'),
  dashboardLikes: document.getElementById('dashboardLikes'),
};

const toast = document.querySelector('.toast');
const quotes = [
  'Write with clarity, read with curiosity.',
  'Small habits create powerful stories.',
  'A better blog is built with kindness and precision.',
  'Every article can be an invitation to learn something new.',
];

const storage = {
  save: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
  load: (key, fallback) => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : fallback;
    } catch (error) {
      return fallback;
    }
  },
};

const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
};

const updateTheme = () => {
  const theme = state.settings.theme;
  selectors.body.classList.toggle('light', theme === 'light');
  selectors.body.setAttribute('data-theme', theme);
  selectors.themeToggle.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
};

const updateReadingMode = () => {
  selectors.body.classList.toggle('reading-mode', state.settings.readingMode);
  showToast(state.settings.readingMode ? 'Reading mode enabled' : 'Reading mode disabled');
};

const updateFocusMode = () => {
  selectors.body.classList.toggle('focus-mode', state.settings.focusMode);
  showToast(state.settings.focusMode ? 'Focus mode activated' : 'Focus mode deactivated');
};

const updateContrastMode = () => {
  selectors.body.classList.toggle('high-contrast', state.settings.highContrast);
  showToast(state.settings.highContrast ? 'High contrast enabled' : 'High contrast disabled');
};

const adjustFontSize = (target) => {
  state.settings.fontSize = Math.min(125, Math.max(85, state.settings.fontSize + target));
  document.documentElement.style.fontSize = `${state.settings.fontSize}%`;
  storage.save('novaBlogSettings', state.settings);
};

const computePostHTML = (post) => {
  const liked = state.likes[post.id];
  const bookmarked = state.bookmarks[post.id];
  const viewCount = state.views[post.id] || post.views;
  return `
    <article class="post-card" data-id="${post.id}">
      <img src="${post.image}" alt="Featured image for ${post.title}" loading="lazy" />
      <div class="badge">${post.category}</div>
      <div class="post-meta">
        <span><i class="fas fa-user"></i>${post.author}</span>
        <span><i class="fas fa-calendar-alt"></i>${post.date}</span>
        <span><i class="fas fa-clock"></i>${post.readTime}</span>
      </div>
      <h3 class="post-title">${post.title}</h3>
      <p class="post-description">${post.summary}</p>
      <div class="post-actions">
        <div class="action-group">
          <button class="icon-button like-button" aria-label="Like article" data-action="like" data-id="${post.id}"><i class="fas fa-heart"></i> ${liked ? liked : 0}</button>
          <button class="icon-button bookmark-button" aria-label="Bookmark article" data-action="bookmark" data-id="${post.id}"><i class="fas fa-bookmark"></i></button>
        </div>
        <div class="action-group">
          <a href="#" class="pill-button read-more" data-id="${post.id}">Read More</a>
          <button class="icon-button share-button" aria-label="Share article" data-id="${post.id}" data-title="${encodeURIComponent(post.title)}"><i class="fas fa-share-alt"></i></button>
        </div>
      </div>
      <div class="post-meta" style="justify-content: space-between; gap: 0.5rem;">
        <span><i class="fas fa-eye"></i>${viewCount} views</span>
      </div>
    </article>`;
};

const renderPosts = (filterText = '', category = 'all') => {
  const search = filterText.trim().toLowerCase();
  const html = state.posts
    .filter((post) => {
      const matchesCategory = category === 'all' || post.category === category;
      const matchesSearch = [post.title, post.author, post.category, post.summary].some((value) => value.toLowerCase().includes(search));
      return matchesCategory && matchesSearch;
    })
    .map(computePostHTML)
    .join('');
  selectors.postGrid.innerHTML = html || '<p class="no-results">No posts matched your search.</p>';
};

const renderTrending = () => {
  selectors.trendingList.innerHTML = state.posts
    .sort((a, b) => b.views - a.views)
    .slice(0, 3)
    .map((post) => `
      <li class="trending-item">
        <img src="${post.image}" alt="${post.title}" />
        <a href="#" data-id="${post.id}" class="trending-link">${post.title}</a>
      </li>`)
    .join('');
};

const renderComments = () => {
  selectors.commentList.innerHTML = state.comments
    .map((comment) => `
      <li class="comment-item">
        <strong>${comment.name}</strong>
        <p>${comment.text}</p>
        <time>${comment.time}</time>
      </li>`)
    .join('');
};

const syncDashboard = () => {
  selectors.dashboardArticles.textContent = state.posts.length;
  selectors.dashboardBookmarks.textContent = Object.keys(state.bookmarks).filter(Boolean).length;
  selectors.dashboardLikes.textContent = Object.values(state.likes).reduce((sum, value) => sum + value, 0);
  selectors.viewCounter.textContent = Object.values(state.views).reduce((sum, view) => sum + view, 0);
};

const saveSettings = () => storage.save('novaBlogSettings', state.settings);

const loadSettings = () => {
  const saved = storage.load('novaBlogSettings', null);
  if (saved) state.settings = { ...state.settings, ...saved };
  state.likes = storage.load('novaBlogLikes', {});
  state.bookmarks = storage.load('novaBlogBookmarks', {});
  state.views = storage.load('novaBlogViews', {});
};

const updateTime = () => {
  const now = new Date();
  selectors.liveTime.textContent = now.toLocaleString([], { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
};

const updateQuote = () => {
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  selectors.quoteText.textContent = quote;
};

const updateStreak = () => {
  const today = new Date().toISOString().slice(0, 10);
  const lastVisit = localStorage.getItem('novaBlogLastVisit');
  let streak = Number(localStorage.getItem('novaBlogStreak') || 0);
  if (lastVisit === today) {
    // keep existing streak
  } else if (lastVisit === new Date(Date.now() - 86400000).toISOString().slice(0, 10)) {
    streak += 1;
  } else {
    streak = 1;
  }
  localStorage.setItem('novaBlogLastVisit', today);
  localStorage.setItem('novaBlogStreak', streak);
  selectors.streakCount.textContent = streak;
};

const toggleSearch = () => {
  selectors.searchPanel.classList.toggle('active');
  selectors.searchInput.focus();
};

const updateScrollProgress = () => {
  const scrollTop = window.pageYOffset;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  selectors.progressBar.style.width = `${progress}%`;
  selectors.backToTop.classList.toggle('show', scrollTop > 420);
};

const handleActionClick = (event) => {
  const target = event.target.closest('[data-action], .read-more, .share-button, .trending-link');
  if (!target) return;
  event.preventDefault();

  const action = target.dataset.action;
  const id = target.dataset.id;
  const title = target.dataset.title && decodeURIComponent(target.dataset.title);
  if (action === 'like') {
    state.likes[id] = (state.likes[id] || 0) + 1;
    storage.save('novaBlogLikes', state.likes);
    renderPosts(selectors.searchInput.value, currentCategory);
    syncDashboard();
    showToast('Article liked');
    return;
  }

  if (action === 'bookmark') {
    state.bookmarks[id] = !state.bookmarks[id];
    storage.save('novaBlogBookmarks', state.bookmarks);
    syncDashboard();
    showToast(state.bookmarks[id] ? 'Added to bookmarks' : 'Removed from bookmarks');
    return;
  }

  if (target.classList.contains('read-more')) {
    state.views[id] = (state.views[id] || state.posts.find((post) => post.id === id)?.views || 0) + 1;
    storage.save('novaBlogViews', state.views);
    syncDashboard();
    showToast('Enjoy your read!');
    return;
  }

  if (target.classList.contains('share-button')) {
    const shareUrl = `${window.location.origin}${window.location.pathname}?article=${id}`;
    navigator.clipboard.writeText(shareUrl).then(() => showToast('Link copied to clipboard')); 
    return;
  }

  if (target.classList.contains('trending-link')) {
    const postElement = document.querySelector(`.post-card[data-id="${id}"]`);
    postElement?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
};

const validateEmail = (email) => /
^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

let currentCategory = 'all';

const initCategoryFilters = () => {
  document.querySelectorAll('.category-pill').forEach((button) => {
    button.addEventListener('click', () => {
      currentCategory = button.dataset.category;
      document.querySelectorAll('.category-pill').forEach((pill) => pill.classList.remove('active'));
      button.classList.add('active');
      renderPosts(selectors.searchInput.value, currentCategory);
    });
  });
};

const initKeyboardShortcuts = () => {
  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    switch (event.key.toLowerCase()) {
      case 'd':
        state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
        updateTheme();
        saveSettings();
        break;
      case 'r':
        state.settings.readingMode = !state.settings.readingMode;
        updateReadingMode();
        saveSettings();
        break;
      case '+':
      case '=':
        adjustFontSize(10);
        break;
      case '-':
        adjustFontSize(-10);
        break;
      case 'h':
        state.settings.highContrast = !state.settings.highContrast;
        updateContrastMode();
        saveSettings();
        break;
      default:
        break;
    }
  });
};

const init = () => {
  loadSettings();
  updateTheme();
  updateReadingMode();
  updateFocusMode();
  updateContrastMode();
  document.documentElement.style.fontSize = `${state.settings.fontSize}%`;

  updateTime();
  setInterval(updateTime, 60000);
  updateQuote();
  updateStreak();

  renderPosts();
  renderTrending();
  renderComments();
  syncDashboard();
  initCategoryFilters();
  initKeyboardShortcuts();

  setTimeout(() => selectors.body.classList.remove('loading'), 600);
};

selectors.themeToggle.addEventListener('click', () => {
  state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
  updateTheme();
  saveSettings();
});

selectors.readModeButton.addEventListener('click', () => {
  state.settings.readingMode = !state.settings.readingMode;
  updateReadingMode();
  saveSettings();
});

selectors.focusToggle.addEventListener('click', () => {
  state.settings.focusMode = !state.settings.focusMode;
  updateFocusMode();
  saveSettings();
});

selectors.fontDecrease.addEventListener('click', () => adjustFontSize(-10));
selectors.fontIncrease.addEventListener('click', () => adjustFontSize(10));
selectors.contrastToggle.addEventListener('click', () => {
  state.settings.highContrast = !state.settings.highContrast;
  updateContrastMode();
  saveSettings();
});
selectors.searchToggle.addEventListener('click', toggleSearch);
selectors.closeSearch.addEventListener('click', () => selectors.searchPanel.classList.remove('active'));
selectors.searchInput.addEventListener('input', () => renderPosts(selectors.searchInput.value, currentCategory));
selectors.backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
selectors.newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = selectors.newsletterEmail.value.trim();
  if (!validateEmail(email)) {
    showToast('Please enter a valid email address.');
    return;
  }
  selectors.newsletterEmail.value = '';
  showToast('Subscribed successfully!');
});
selectors.commentForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = selectors.commentName.value.trim();
  const text = selectors.commentText.value.trim();
  if (!name || !text) {
    showToast('Please complete both fields.');
    return;
  }
  const timestamp = new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  state.comments.unshift({ name, text, time: timestamp });
  renderComments();
  selectors.commentForm.reset();
  showToast('Comment added successfully.');
});

window.addEventListener('scroll', updateScrollProgress);
window.addEventListener('click', handleActionClick);
window.addEventListener('load', init);
