/* B3 Portfolio · interactions */
(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- theme ---------- */
  const html = document.documentElement;
  const themeToggle = $('#themeToggle');
  const themeIcon = themeToggle ? $('.theme-icon', themeToggle) : null;
  const savedTheme = localStorage.getItem('b3-theme');

  function applyTheme(theme) {
    html.dataset.theme = theme;
    if (!themeToggle) return;
    const night = theme === 'night';
    themeToggle.setAttribute('aria-pressed', String(night));
    themeToggle.setAttribute('aria-label', night ? '切换日间主题' : '切换夜间主题');
    if (themeIcon) themeIcon.textContent = night ? '☀' : '☾';
  }

  applyTheme(savedTheme === 'night' ? 'night' : 'day');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = html.dataset.theme === 'night' ? 'day' : 'night';
      applyTheme(next);
      localStorage.setItem('b3-theme', next);
    });
  }

  /* ---------- scroll state ---------- */
  const header = $('#siteHeader');
  const progressBar = $('#progressBar');
  const backToTop = $('#backToTop');

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
    if (header) header.classList.toggle('scrolled', window.scrollY > 16);
    if (backToTop) backToTop.classList.toggle('show', window.scrollY > 700);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- reveal ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
  $$('.reveal').forEach((el) => revealObserver.observe(el));

  /* ---------- nav active ---------- */
  const navLinks = $$('.nav-link');
  const sections = ['top', 'about', 'works', 'playground', 'process', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
    });
  }, { rootMargin: '-38% 0px -56% 0px' });
  sections.forEach((section) => sectionObserver.observe(section));

  /* ---------- snowfall ---------- */
  function initSnow() {
    const layer = $('#snowLayer');
    if (!layer || reduceMotion) return;
    const count = window.innerWidth < 700 ? 24 : 48;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement('span');
      const size = 2 + Math.random() * 5;
      const duration = 9 + Math.random() * 13;
      flake.className = 'snowflake';
      flake.style.left = `${Math.random() * 100}vw`;
      flake.style.setProperty('--size', `${size.toFixed(1)}px`);
      flake.style.setProperty('--duration', `${duration.toFixed(1)}s`);
      flake.style.setProperty('--delay', `${(-Math.random() * duration).toFixed(1)}s`);
      flake.style.setProperty('--drift', `${Math.round((Math.random() - .5) * 140)}px`);
      flake.style.setProperty('--opacity', (0.35 + Math.random() * 0.5).toFixed(2));
      fragment.appendChild(flake);
    }
    layer.appendChild(fragment);
  }
  initSnow();

  /* ---------- 3D guide: pre-rendered turntable ---------- */
  const guideFrame = $('#guideFrame');
  const spinSlider = $('#guideSpinSlider');
  const spinValue = $('#guideSpinValue');
  const FRAME_COUNT = 12;
  const FRAME_STEP = 30;
  let guideAngle = 0;
  let guideScale = 1;

  function renderGuide() {
    if (!guideFrame) return;
    guideAngle = ((guideAngle % 360) + 360) % 360;
    const index = Math.round(guideAngle / FRAME_STEP) % FRAME_COUNT;
    guideFrame.src = `assets/guide-frames/frame-${String(index).padStart(2, '0')}.png`;
    guideFrame.style.transform = `scale(${guideScale})`;
    if (spinSlider) spinSlider.value = String(guideAngle);
    if (spinValue) spinValue.textContent = `${guideAngle}°`;
  }

  function rotateGuide(delta) { guideAngle += delta; renderGuide(); }
  function zoomGuide(delta) { guideScale = Math.max(1, Math.min(1.3, guideScale + delta)); renderGuide(); }
  function resetGuide() { guideAngle = 0; guideScale = 1; renderGuide(); }

  if (spinSlider) spinSlider.addEventListener('input', () => {
    guideAngle = Number(spinSlider.value) || 0;
    renderGuide();
  });

  $$('.guide-controls button').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.guideOrbit === 'left') rotateGuide(-FRAME_STEP);
      if (button.dataset.guideOrbit === 'right') rotateGuide(FRAME_STEP);
      if (button.dataset.guideOrbit === 'up') zoomGuide(0.05);
      if (button.dataset.guideOrbit === 'down') zoomGuide(-0.05);
      if (button.dataset.guideZoom === 'in') zoomGuide(0.05);
      if (button.dataset.guideZoom === 'out') zoomGuide(-0.05);
      if (button.hasAttribute('data-guide-reset')) resetGuide();
    });
  });

  if (guideFrame) {
    guideFrame.addEventListener('keydown', (event) => {
      let handled = true;
      switch (event.key) {
        case 'ArrowLeft': rotateGuide(-FRAME_STEP); break;
        case 'ArrowRight': rotateGuide(FRAME_STEP); break;
        case 'ArrowUp': zoomGuide(0.05); break;
        case 'ArrowDown': zoomGuide(-0.05); break;
        case '+':
        case '=': zoomGuide(0.05); break;
        case '-':
        case '_': zoomGuide(-0.05); break;
        case 'r':
        case 'R': resetGuide(); break;
        case 'Enter': {
          const works = $('#works');
          if (works) works.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
          break;
        }
        default: handled = false;
      }
      if (handled) {
        event.preventDefault();
        event.stopPropagation();
      }
    });
  }

  renderGuide();

  /* ---------- about interactive timeline ---------- */
  $$('.tl-head').forEach((head) => {
    head.addEventListener('click', () => {
      const item = head.closest('.tl-item');
      if (!item) return;
      const wasOpen = item.classList.contains('open');
      $$('.tl-item').forEach((other) => {
        other.classList.remove('open');
        const button = $('.tl-head', other);
        if (button) button.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        head.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- playground: game links are standard anchors ---------- */
  // 开始游戏 / 重新进入使用 <a target="_blank"> 直接打开 assets/game.html，
  // 避免预览面板拦截 window.open。

  /* ---------- skill bars ---------- */
  const skillBars = $$('.skill-bar i');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      skillObserver.unobserve(entry.target);
    });
  }, { threshold: 0.5 });
  skillBars.forEach((bar) => skillObserver.observe(bar));

  /* ---------- copy email ---------- */
  const copyBtn = $('#copyEmail');
  const toast = $('#toast');

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('show'), 1800);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'xiehuixuan2003@163.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('已复制邮箱');
      } catch (_) {
        const input = document.createElement('textarea');
        input.value = email;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        input.remove();
        showToast('已复制邮箱');
      }
    });
  }
})();
