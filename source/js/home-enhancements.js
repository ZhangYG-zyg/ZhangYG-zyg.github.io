(() => {
  'use strict';

  function initHomeCategoryFilter() {
    const isHome = Boolean(document.querySelector('#page-header.full_page'));
    const container = document.querySelector('#recent-posts');
    const itemsWrap = container && container.querySelector('.recent-post-items');
    if (!isHome || !itemsWrap || container.querySelector('.post-filter-bar')) return;

    const cards = Array.from(itemsWrap.querySelectorAll(':scope > .recent-post-item:not(.ads-wrap)'));
    if (cards.length < 2) return;

    const counts = new Map();
    const cardCats = new Map();

    cards.forEach((card) => {
      const catNames = Array.from(card.querySelectorAll('.article-meta__categories'))
        .map((el) => el.textContent.trim())
        .filter(Boolean);
      const uniqueCats = Array.from(new Set(catNames));
      cardCats.set(card, uniqueCats);
      uniqueCats.forEach((cat) => {
        counts.set(cat, (counts.get(cat) || 0) + 1);
      });
    });

    if (counts.size < 2) return;

    const bar = document.createElement('div');
    bar.className = 'post-filter-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', '文章分类筛选');

    const group = document.createElement('div');
    group.className = 'post-filter-group';

    const entries = [['__all__', '全部', cards.length]];
    Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN'))
      .forEach(([name, count]) => entries.push([name, name, count]));

    const buttons = [];

    function applyFilter(key) {
      buttons.forEach(({ btn, value }) => {
        const active = value === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      cards.forEach((card) => {
        const matched = key === '__all__' || (cardCats.get(card) || []).includes(key);
        if (matched) {
          card.hidden = false;
          card.classList.remove('is-filter-enter');
          void card.offsetWidth;
          card.classList.add('is-filter-enter');
        } else {
          card.hidden = true;
          card.classList.remove('is-filter-enter');
        }
      });
    }

    entries.forEach(([value, label, count], index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'post-filter-btn' + (index === 0 ? ' is-active' : '');
      btn.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
      btn.innerHTML = `<span class="post-filter-label">${label}</span><span class="post-filter-count">${count}</span>`;
      btn.addEventListener('click', () => applyFilter(value));
      group.appendChild(btn);
      buttons.push({ btn, value });
    });

    const moreLink = document.createElement('a');
    moreLink.className = 'post-filter-more';
    moreLink.href = '/categories/';
    moreLink.innerHTML = '<span>全部分类</span><i class="fas fa-arrow-right" aria-hidden="true"></i>';

    bar.appendChild(group);
    bar.appendChild(moreLink);
    container.insertBefore(bar, itemsWrap);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHomeCategoryFilter);
  } else {
    initHomeCategoryFilter();
  }
})();
