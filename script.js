/* ============================================
   AuraFlow – script.js
   Shared JavaScript: Particles, Theme, Quotes,
   Nav, Music, Mood, Dashboard Stats
   ============================================ */

/* ── 1. PARTICLE / GLITTER SYSTEM ── */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W = window.innerWidth, H = window.innerHeight;
  canvas.width = W; canvas.height = H;

  window.addEventListener('resize', () => {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W; canvas.height = H;
  });

  // Star/glitter particles
  const NUM = 120;
  const particles = Array.from({ length: NUM }, () => newParticle(true));

  function newParticle(random) {
    return {
      x: random ? Math.random() * W : Math.random() * W,
      y: random ? Math.random() * H : H + 10,
      r: Math.random() * 2.2 + 0.3,
      alpha: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 0.25 + 0.05,
      drift: (Math.random() - 0.5) * 0.3,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinkleOffset: Math.random() * Math.PI * 2,
      color: randomColor()
    };
  }

  function randomColor() {
    const colors = [
      'rgba(199,125,255,',   // lavender
      'rgba(255,110,247,',   // neon pink
      'rgba(157,78,221,',    // violet
      'rgba(162,210,255,',   // ice blue
      'rgba(255,255,255,',   // white sparkle
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  let t = 0;
  function animate() {
    ctx.clearRect(0, 0, W, H);
    t += 0.016;

    particles.forEach((p, i) => {
      // Twinkle
      const alpha = p.alpha * (0.5 + 0.5 * Math.sin(t * p.twinkleSpeed * 60 + p.twinkleOffset));

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + alpha + ')';
      ctx.fill();

      // Glow for bigger stars
      if (p.r > 1.5) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
        ctx.fillStyle = p.color + (alpha * 0.15) + ')';
        ctx.fill();
      }

      p.y -= p.speed;
      p.x += p.drift;

      if (p.y < -10) {
        particles[i] = newParticle(false);
      }
    });

    // Occasional shooting star
    if (Math.random() < 0.003) drawShootingStar(ctx, W, H);

    requestAnimationFrame(animate);
  }

  animate();
})();

function drawShootingStar(ctx, W, H) {
  const x = Math.random() * W;
  const y = Math.random() * H * 0.5;
  const len = Math.random() * 120 + 60;
  const grad = ctx.createLinearGradient(x, y, x + len, y + len * 0.4);
  grad.addColorStop(0, 'rgba(255,255,255,0)');
  grad.addColorStop(0.5, 'rgba(199,125,255,0.8)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + len, y + len * 0.4);
  ctx.strokeStyle = grad;
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

/* ── 2. NAVBAR SETUP ── */
(function initNav() {
  // Active link
  const links = document.querySelectorAll('.nav-links a');
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    if (a.getAttribute('href') === currentPage) a.classList.add('active');
  });

  // Date display
  const dateEl = document.getElementById('nav-date');
  if (dateEl) {
    const opts = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
    dateEl.textContent = new Date().toLocaleDateString('en-US', opts);
  }

  // Hamburger
  const ham = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-links');
  if (ham && navMenu) {
    ham.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
    // Close on nav link click (mobile)
    navMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navMenu.classList.remove('open'));
    });
  }
})();

/* ── 3. THEME TOGGLE ── */
(function initTheme() {
  const saved = localStorage.getItem('auraflow-theme') || 'dark';
  if (saved === 'light') document.body.classList.add('theme-light');
  updateThemeIcon();
})();

function toggleTheme() {
  document.body.classList.toggle('theme-light');
  const isLight = document.body.classList.contains('theme-light');
  localStorage.setItem('auraflow-theme', isLight ? 'light' : 'dark');
  updateThemeIcon();
}

function updateThemeIcon() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const isLight = document.body.classList.contains('theme-light');
  btn.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}

/* ── 4. MUSIC BUTTON ── */
function openLofi() {
  window.open('https://www.youtube.com/watch?v=jfKfPfyJRdk', '_blank');
}

/* ── 5. MOTIVATIONAL QUOTES ── */
const QUOTES = {
  default: [
    { text: "Small steps every day lead to extraordinary results.", author: "— AuraFlow" },
    { text: "Your habits today are your future tomorrow.", author: "— Unknown" },
    { text: "Progress, not perfection. Always.", author: "— AuraFlow" },
    { text: "Every morning is a chance to bloom.", author: "— AuraFlow" },
    { text: "Discipline is choosing your goals over your mood.", author: "— Unknown" },
    { text: "Build the life you want, one habit at a time.", author: "— AuraFlow" },
    { text: "Stars can't shine without a little darkness.", author: "— Unknown" },
    { text: "Be the energy you want to attract.", author: "— AuraFlow" },
    { text: "Create with intention. Live with purpose.", author: "— AuraFlow" },
    { text: "Your potential is endless. Begin.", author: "— AuraFlow" },
  ],
  happy: [
    { text: "Your joy is your superpower. Radiate it.", author: "— AuraFlow" },
    { text: "Happiness amplifies everything beautiful you do.", author: "— AuraFlow" },
    { text: "This is your moment. Own it with a smile.", author: "— AuraFlow" },
  ],
  motivated: [
    { text: "Momentum is your best friend right now. Keep going.", author: "— AuraFlow" },
    { text: "Channel this fire into your goals.", author: "— AuraFlow" },
    { text: "You were made for more. Prove it today.", author: "— AuraFlow" },
  ],
  tired: [
    { text: "Rest is productive. Restore so you can soar.", author: "— AuraFlow" },
    { text: "Even the moon has phases. Be gentle with yourself.", author: "— AuraFlow" },
    { text: "Take a breath. You've done more than you know.", author: "— AuraFlow" },
  ],
  stressed: [
    { text: "One breath. One task. One moment at a time.", author: "— AuraFlow" },
    { text: "The storm always passes. You are stronger than you feel.", author: "— AuraFlow" },
    { text: "Release what you can't control. Focus on what you can.", author: "— AuraFlow" },
  ]
};

let currentMood = 'default';
let lastQuoteIdx = -1;

function getRandomQuote(mood) {
  const pool = QUOTES[mood] || QUOTES.default;
  let idx;
  do { idx = Math.floor(Math.random() * pool.length); } while (idx === lastQuoteIdx && pool.length > 1);
  lastQuoteIdx = idx;
  return pool[idx];
}

function refreshQuote(mood) {
  mood = mood || currentMood;
  const q = getRandomQuote(mood);
  const textEl = document.getElementById('quote-text');
  const authEl = document.getElementById('quote-author');
  if (!textEl) return;

  textEl.style.opacity = '0';
  if (authEl) authEl.style.opacity = '0';

  setTimeout(() => {
    textEl.textContent = '"' + q.text + '"';
    if (authEl) authEl.textContent = q.author;
    textEl.style.opacity = '1';
    if (authEl) authEl.style.opacity = '1';
  }, 300);
}

/* ── 6. MOOD SELECTOR ── */
const MOOD_COLORS = {
  happy:     { glow: 'rgba(255,220,80,0.2)',  accent: '#ffd750' },
  motivated: { glow: 'rgba(80,255,200,0.2)',  accent: '#50ffc8' },
  tired:     { glow: 'rgba(100,120,255,0.2)', accent: '#8888ff' },
  stressed:  { glow: 'rgba(255,80,120,0.2)',  accent: '#ff6b8a' },
  default:   { glow: 'rgba(199,125,255,0.2)', accent: '#c77dff' },
};

function selectMood(mood) {
  currentMood = mood;
  localStorage.setItem('auraflow-mood', mood);

  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
  const activeBtn = document.querySelector(`.mood-btn[data-mood="${mood}"]`);
  if (activeBtn) activeBtn.classList.add('active');

  // Apply subtle glow overlay
  const colors = MOOD_COLORS[mood] || MOOD_COLORS.default;
  document.documentElement.style.setProperty('--mood-glow', colors.glow);

  refreshQuote(mood);
}

// Restore mood
(function restoreMood() {
  const saved = localStorage.getItem('auraflow-mood');
  if (saved) {
    setTimeout(() => selectMood(saved), 100);
  } else {
    setTimeout(() => refreshQuote('default'), 100);
  }
})();

/* ── 7. LOCAL STORAGE HELPERS ── */
function loadData(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

/* ── 8. HOME DASHBOARD STATS ── */
function updateDashboardStats() {
  const tasks   = loadData('auraflow-tasks', []);
  const habits  = loadData('auraflow-habits', []);
  const today   = new Date().toDateString();

  const totalTasks     = tasks.length;
  const completedTasks = tasks.filter(t => t.done).length;
  const tasksPercent   = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Streak: count habits completed today
  const todayHabits = habits.filter(h => h.completedDates && h.completedDates.includes(today)).length;

  // Calculate max streak
  let maxStreak = 0;
  habits.forEach(h => {
    if (h.streak > maxStreak) maxStreak = h.streak;
  });

  setEl('stat-total-tasks', totalTasks);
  setEl('stat-completed-tasks', completedTasks);
  setEl('stat-streak', maxStreak + ' days');
  setEl('stat-productivity', tasksPercent + '%');

  // Progress bar
  const bar = document.getElementById('overall-progress-bar');
  if (bar) bar.style.width = tasksPercent + '%';
}

function setEl(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

// Call if on home page
if (document.getElementById('stat-total-tasks')) {
  updateDashboardStats();
}

/* ── 9. ENTRANCE ANIMATIONS ── */
(function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });
})();
