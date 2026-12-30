(() => {
  'use strict';

  // 首页轮播背景图片，顺序播放；图片放在 source/images/hero/ 下。
  const HERO_IMAGES = [
    '/images/hero/hero-1.webp',
    '/images/hero/hero-2.webp',
    '/images/hero/hero-3.webp',
    '/images/hero/hero-4.webp',
    '/images/hero/hero-5.webp',
    '/images/hero/hero-6.webp',
    '/images/hero/hero-7.webp',
    '/images/hero/hero-8.webp',
  ];
  const INTERVAL = 6000;

  function initHeroCarousel() {
    const header = document.querySelector('#page-header.full_page');
    if (!header || header.querySelector('.hero-carousel') || !HERO_IMAGES.length) return;

    const carousel = document.createElement('div');
    carousel.className = 'hero-carousel';
    carousel.setAttribute('aria-hidden', 'true');

    const slides = HERO_IMAGES.map((src, index) => {
      const slide = document.createElement('div');
      slide.className = 'hero-slide' + (index === 0 ? ' is-active' : '');
      slide.style.backgroundImage = `url("${src}")`;
      carousel.appendChild(slide);
      return slide;
    });

    header.insertBefore(carousel, header.firstChild);
    header.classList.add('hero-carousel-ready');

    HERO_IMAGES.slice(1).forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = 0;
    let timer = null;
    let dots = [];

    if (slides.length > 1) {
      const dotNav = document.createElement('div');
      dotNav.className = 'hero-carousel-dots';
      dotNav.setAttribute('role', 'group');
      dotNav.setAttribute('aria-label', '首页背景切换');

      dots = HERO_IMAGES.map((_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'hero-carousel-dot' + (index === 0 ? ' is-active' : '');
        dot.setAttribute('aria-label', `切换到第 ${index + 1} 张背景`);
        dot.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
        dot.addEventListener('click', () => {
          show(index);
          restart();
        });
        dotNav.appendChild(dot);
        return dot;
      });
      header.appendChild(dotNav);
    }

    function show(index) {
      if (index === current) return;
      slides[current].classList.remove('is-active');
      dots[current] && (dots[current].classList.remove('is-active'), dots[current].setAttribute('aria-pressed', 'false'));
      current = index;
      slides[current].classList.add('is-active');
      dots[current] && (dots[current].classList.add('is-active'), dots[current].setAttribute('aria-pressed', 'true'));
    }

    function next() {
      show((current + 1) % slides.length);
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function start() {
      if (!reduceMotion && slides.length > 1 && !timer) {
        timer = setInterval(next, INTERVAL);
      }
    }

    function restart() {
      stop();
      start();
    }

    start();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroCarousel);
  } else {
    initHeroCarousel();
  }
})();
