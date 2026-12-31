(() => {
  'use strict';

  // 首页轮播背景图片与角标文字，顺序播放；图片放在 source/images/hero/ 下。
  const HERO_SLIDES = [
    { src: '/images/hero/hero-1.webp', label: '尤诺 · 月夜' },
    { src: '/images/hero/hero-2.webp', label: '爱弥斯 · 星海机甲' },
    { src: '/images/hero/hero-3.webp', label: '长离 · 碧水廊庭' },
    { src: '/images/hero/hero-4.webp', label: '鸣潮 · 紫夜星光' },
    { src: '/images/hero/hero-5.webp', label: '鸣潮 · 二周年贺图' },
    { src: '/images/hero/hero-6.webp', label: '鸣潮 · 金枫执扇' },
    { src: '/images/hero/hero-7.webp', label: '鸣潮 · 云海青羽' },
    { src: '/images/hero/hero-8.webp', label: '秧秧 · 玄翎' },
  ];
  const INTERVAL = 6500;

  function formatCounter(index, total) {
    return `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  }

  function initHeroCta(header) {
    const siteInfo = header.querySelector('#site-info');
    if (!siteInfo || siteInfo.querySelector('.hero-cta-wrap')) return;

    const wrap = document.createElement('div');
    wrap.className = 'hero-cta-wrap';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hero-cta-btn';
    btn.innerHTML = '<span>浏览文章</span><i class="fas fa-arrow-down" aria-hidden="true"></i>';
    btn.addEventListener('click', () => {
      const target = document.getElementById('content-inner');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    wrap.appendChild(btn);

    const socialIcons = siteInfo.querySelector('#site_social_icons');
    if (socialIcons) {
      siteInfo.insertBefore(wrap, socialIcons);
    } else {
      siteInfo.appendChild(wrap);
    }
  }

  function initHeroCarousel() {
    const header = document.querySelector('#page-header.full_page');
    if (!header || header.querySelector('.hero-carousel') || !HERO_SLIDES.length) return;

    initHeroCta(header);

    const carousel = document.createElement('div');
    carousel.className = 'hero-carousel';
    carousel.setAttribute('aria-hidden', 'true');

    const slides = HERO_SLIDES.map((item, index) => {
      const slide = document.createElement('div');
      slide.className = 'hero-slide' + (index === 0 ? ' is-active' : '');
      slide.style.backgroundImage = `url("${item.src}")`;
      carousel.appendChild(slide);
      return slide;
    });

    header.insertBefore(carousel, header.firstChild);
    header.classList.add('hero-carousel-ready');

    HERO_SLIDES.slice(1).forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = 0;
    let timer = null;
    let isPaused = reduceMotion;
    let isHoverPaused = false;
    let dots = [];
    let pauseBtn = null;
    let caption = null;

    function updateCaption(index) {
      if (!caption) return;
      const item = HERO_SLIDES[index];
      caption.innerHTML = `<span class="hero-caption-count">${formatCounter(index, HERO_SLIDES.length)}</span><span class="hero-caption-sep" aria-hidden="true">·</span><span class="hero-caption-label">${item.label}</span>`;
    }

    function syncPauseState() {
      if (!pauseBtn) return;
      pauseBtn.setAttribute('aria-pressed', isPaused ? 'true' : 'false');
      pauseBtn.setAttribute('aria-label', isPaused ? '继续自动轮播' : '暂停自动轮播');
      pauseBtn.setAttribute('title', isPaused ? '继续自动轮播' : '暂停自动轮播');
      pauseBtn.innerHTML = isPaused
        ? '<i class="fas fa-play" aria-hidden="true"></i>'
        : '<i class="fas fa-pause" aria-hidden="true"></i>';
      header.classList.toggle('hero-carousel-paused', isPaused || isHoverPaused);
    }

    function show(index) {
      if (index === current) return;
      slides[current].classList.remove('is-active');
      if (dots[current]) {
        dots[current].classList.remove('is-active');
        dots[current].setAttribute('aria-pressed', 'false');
      }
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('is-active');
      if (dots[current]) {
        dots[current].classList.add('is-active');
        dots[current].setAttribute('aria-pressed', 'true');
      }
      updateCaption(current);
    }

    function next() {
      show((current + 1) % slides.length);
    }

    function prev() {
      show((current - 1 + slides.length) % slides.length);
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function start() {
      if (!isPaused && !isHoverPaused && !document.hidden && slides.length > 1 && !timer) {
        timer = setInterval(next, INTERVAL);
      }
    }

    function restart() {
      stop();
      start();
    }

    if (slides.length > 1) {
      const controls = document.createElement('div');
      controls.className = 'hero-carousel-dots';
      controls.setAttribute('role', 'group');
      controls.setAttribute('aria-label', '首页背景切换与控制');

      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'hero-carousel-ctrl';
      prevBtn.setAttribute('aria-label', '上一张背景');
      prevBtn.setAttribute('title', '上一张背景');
      prevBtn.innerHTML = '<i class="fas fa-chevron-left" aria-hidden="true"></i>';
      prevBtn.addEventListener('click', () => {
        prev();
        restart();
      });
      controls.appendChild(prevBtn);

      const dotGroup = document.createElement('div');
      dotGroup.className = 'hero-carousel-dot-group';
      dots = HERO_SLIDES.map((item, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'hero-carousel-dot' + (index === 0 ? ' is-active' : '');
        dot.setAttribute('aria-label', `切换到第 ${index + 1} 张背景：${item.label}`);
        dot.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
        dot.addEventListener('click', () => {
          show(index);
          restart();
        });
        dotGroup.appendChild(dot);
        return dot;
      });
      controls.appendChild(dotGroup);

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'hero-carousel-ctrl';
      nextBtn.setAttribute('aria-label', '下一张背景');
      nextBtn.setAttribute('title', '下一张背景');
      nextBtn.innerHTML = '<i class="fas fa-chevron-right" aria-hidden="true"></i>';
      nextBtn.addEventListener('click', () => {
        next();
        restart();
      });
      controls.appendChild(nextBtn);

      const divider = document.createElement('span');
      divider.className = 'hero-carousel-divider';
      divider.setAttribute('aria-hidden', 'true');
      controls.appendChild(divider);

      pauseBtn = document.createElement('button');
      pauseBtn.type = 'button';
      pauseBtn.className = 'hero-carousel-ctrl hero-carousel-pause';
      pauseBtn.addEventListener('click', () => {
        isPaused = !isPaused;
        syncPauseState();
        if (isPaused) stop();
        else start();
      });
      controls.appendChild(pauseBtn);

      controls.addEventListener('mouseenter', () => {
        isHoverPaused = true;
        stop();
        syncPauseState();
      });
      controls.addEventListener('mouseleave', () => {
        isHoverPaused = false;
        syncPauseState();
        start();
      });

      header.appendChild(controls);
      syncPauseState();
    }

    caption = document.createElement('div');
    caption.className = 'hero-slide-caption';
    caption.setAttribute('aria-live', 'polite');
    updateCaption(0);
    header.appendChild(caption);

    start();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });
  }

  function initThemeToggleButton() {
    const menus = document.getElementById('menus');
    if (!menus || document.getElementById('nav-theme-toggle')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'nav-theme-toggle';
    btn.className = 'site-page nav-theme-toggle';

    function syncIcon() {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      btn.setAttribute('aria-label', isDark ? '切换为浅色模式' : '切换为深色模式');
      btn.setAttribute('title', isDark ? '切换为浅色模式' : '切换为深色模式');
      btn.innerHTML = isDark
        ? '<i class="fas fa-sun fa-fw" aria-hidden="true"></i>'
        : '<i class="fas fa-moon fa-fw" aria-hidden="true"></i>';
    }

    btn.addEventListener('click', () => {
      const themeBtn = document.getElementById('darkmode');
      if (themeBtn) {
        themeBtn.click();
      } else {
        const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', nextTheme);
      }
      setTimeout(syncIcon, 0);
    });

    const toggleMenu = menus.querySelector('#toggle-menu');
    if (toggleMenu) {
      menus.insertBefore(btn, toggleMenu);
    } else {
      menus.appendChild(btn);
    }

    syncIcon();
    const observer = new MutationObserver(syncIcon);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  function init() {
    initThemeToggleButton();
    initHeroCarousel();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
