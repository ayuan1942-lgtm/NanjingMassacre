/* ============================================================
   南京大屠杀纪念网站 · 交互脚本
   ============================================================ */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. 雪花飘落 ---------- */
  const canvas = document.getElementById('snow-canvas');
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    let flakes = [];
    let w, h;
    const FLAKE_COUNT = 90;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    function initFlakes() {
      flakes = Array.from({ length: FLAKE_COUNT }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.8 + 0.4,
        vy: Math.random() * 0.5 + 0.2,
        vx: (Math.random() - 0.5) * 0.3,
        drift: Math.random() * Math.PI * 2,
        o: Math.random() * 0.5 + 0.15
      }));
    }
    function drawSnow() {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.drift += 0.01;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.drift) * 0.25;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        if (f.x > w + 4) f.x = -4;
        if (f.x < -4) f.x = w + 4;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(232,228,220,' + f.o + ')';
        ctx.fill();
      }
      requestAnimationFrame(drawSnow);
    }
    resize();
    initFlakes();
    drawSnow();
    window.addEventListener('resize', resize);
  }

  /* ---------- 2. 滚动渐显 ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- 3. 数字滚动 ---------- */
  const counters = document.querySelectorAll('[data-count]');
  function animateCount(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    if (reduceMotion) { el.textContent = target; return; }
    const duration = 1600;
    const start = performance.now();
    function frame(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if ('IntersectionObserver' in window) {
    const counterIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          counterIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => counterIO.observe(c));
  } else {
    counters.forEach((c) => animateCount(c));
  }

  /* ---------- 4. 导航：滚动状态 / 高亮 / 移动端菜单 ---------- */
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('progressBar');
  const navLinks = document.querySelectorAll('.site-nav a');
  const sections = [...document.querySelectorAll('main section[id]')];

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 60);
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (docH > 0 ? (y / docH) * 100 : 0) + '%';

    let current = '';
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= 140) current = s.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const navToggle = document.getElementById('navToggle');
  const nav = document.querySelector('.site-nav');
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }));

  /* ---------- 5. 遇难者名单墙（象征性名字生成） ---------- */
  const wall = document.getElementById('wallOfNames');
  if (wall) {
    const surnames = ['李', '王', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴', '徐', '孙', '朱', '马', '胡', '郭', '何', '林', '罗', '郑', '梁', '谢', '宋', '唐', '许', '韩', '冯', '邓', '曹', '彭'];
    const given = ['德', '秀', '桂', '春', '福', '寿', '小', '阿', '文', '玉', '国', '志', '建', '永', '海', '根', '兰', '英', '珍', '凤'];
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 360; i++) {
      const span = document.createElement('span');
      span.className = 'wall-name' + (i % 5 === 0 ? ' dim' : '');
      span.textContent = surnames[i % surnames.length] + given[(i * 7) % given.length] + given[(i * 3 + 1) % given.length];
      fragment.appendChild(span);
    }
    wall.appendChild(fragment);
  }

  /* ---------- 6. 铁证分类标签页 ---------- */
  const tabs = document.querySelectorAll('.evidence-tab');
  const panels = document.querySelectorAll('.evidence-panel');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const name = tab.getAttribute('data-tab');
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
      });
      panels.forEach((p) => {
        const on = p.id === 'panel-' + name;
        p.classList.toggle('active', on);
        p.hidden = !on;
        if (on) {
          p.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
        }
      });
    });
  });

  /* ---------- 7. 默哀模式（60 秒倒计时 + 合成钟声） ---------- */
  const silenceBtn = document.getElementById('silenceBtn');
  const overlay = document.getElementById('silenceOverlay');
  const countdownEl = document.getElementById('silenceCountdown');
  const exitBtn = document.getElementById('silenceExit');
  let silenceTimer = null;
  let audioCtx = null;

  function playBell() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      // 合成低沉钟声：基频 + 泛音，缓慢衰减
      [110, 220, 329.6].forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.18 / (idx + 1), now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 5);
      });
    } catch (e) { /* 音频不可用时静默降级 */ }
  }

  function stopSilence() {
    if (silenceTimer) { clearInterval(silenceTimer); silenceTimer = null; }
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (audioCtx && audioCtx.state === 'running') audioCtx.suspend();
  }

  function startSilence() {
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    let remaining = 60;
    countdownEl.textContent = remaining;
    playBell(); // 起始钟声（警报意涵）
    silenceTimer = setInterval(() => {
      remaining -= 1;
      countdownEl.textContent = remaining > 0 ? remaining : '—';
      if (remaining === 30) playBell();
      if (remaining <= 0) {
        clearInterval(silenceTimer);
        silenceTimer = null;
        playBell();
      }
    }, 1000);
  }

  silenceBtn.addEventListener('click', startSilence);
  exitBtn.addEventListener('click', stopSilence);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('show')) stopSilence();
  });

})();
