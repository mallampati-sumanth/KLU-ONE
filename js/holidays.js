// Holidays: upcoming/past status, next-holiday card, search and filters.
(function () {
  'use strict';

  const items = Array.from(document.querySelectorAll('.holiday'));
  const sections = Array.from(document.querySelectorAll('.month-section'));
  const search = document.getElementById('holidaySearch');
  const monthFilter = document.getElementById('monthFilter');
  const statusFilters = document.getElementById('statusFilters');
  const typeFilters = document.getElementById('typeFilters');
  const count = document.getElementById('holidayCount');
  const empty = document.getElementById('holidayEmpty');
  const resetBtn = document.getElementById('holidayReset');
  const nextCard = document.getElementById('nextHoliday');
  if (!items.length) return;

  const state = { q: '', month: 'all', status: 'all', type: 'all' };

  function parse(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const DAY = 86400000;

  // Status label is text (Today / In N days / Past), never colour alone
  let next = null;
  items.forEach(li => {
    const start = parse(li.dataset.start);
    const end = parse(li.dataset.end);
    const badge = li.querySelector('[data-status]');
    let status;
    if (end < today) {
      status = 'past';
      badge.textContent = 'Past';
    } else if (start <= today) {
      status = 'today';
      badge.textContent = 'Today';
      badge.classList.add('is-success');
    } else {
      status = 'upcoming';
      const days = Math.round((start - today) / DAY);
      badge.textContent = days === 1 ? 'Tomorrow' : `In ${days} days`;
      badge.classList.add('is-brand');
      if (!next) next = { li, days };
    }
    li.dataset.status = status;
    li.classList.add('is-' + status);
    if (status === 'today' && (!next || next.days !== 0)) next = { li, days: 0 };
  });

  if (nextCard) {
    const todayItem = items.find(li => li.dataset.status === 'today');
    const target = todayItem ? { li: todayItem, days: 0 } : next;
    if (target) {
      const name = target.li.querySelector('.holiday-name').textContent;
      const when = target.li.querySelector('.holiday-when').textContent;
      nextCard.innerHTML = `
        <span class="next-holiday__icon" aria-hidden="true"><i class="fas fa-champagne-glasses"></i></span>
        <div class="next-holiday__body">
          <span class="next-holiday__label">${target.days === 0 ? 'Holiday today' : 'Next holiday'}</span>
          <strong></strong>
          <span class="next-holiday__when"></span>
        </div>
        <span class="next-holiday__count">${target.days === 0 ? 'Today' : `${target.days}<small>day${target.days === 1 ? '' : 's'}</small>`}</span>`;
      nextCard.querySelector('strong').textContent = name;
      nextCard.querySelector('.next-holiday__when').textContent = when;
    } else {
      nextCard.innerHTML = `
        <span class="next-holiday__icon" aria-hidden="true"><i class="fas fa-calendar-check"></i></span>
        <div class="next-holiday__body"><span class="next-holiday__label">All caught up</span><strong>All listed holidays have passed</strong></div>`;
    }
    nextCard.hidden = false;
  }

  function apply() {
    const q = state.q.trim().toLowerCase();
    let shown = 0;
    items.forEach(li => {
      const section = li.closest('.month-section');
      const matches =
        (!q || li.dataset.name.includes(q) || li.textContent.toLowerCase().includes(q)) &&
        (state.month === 'all' || section.dataset.month === state.month) &&
        (state.type === 'all' || li.dataset.type === state.type) &&
        (state.status === 'all' ||
          (state.status === 'past' && li.dataset.status === 'past') ||
          (state.status === 'upcoming' && li.dataset.status !== 'past'));
      li.hidden = !matches;
      if (matches) shown++;
    });
    sections.forEach(s => {
      const visible = s.querySelectorAll('.holiday:not([hidden])').length;
      s.hidden = visible === 0;
      const c = s.querySelector('.month-count');
      if (c) c.textContent = visible;
    });
    count.textContent = `${shown} holiday${shown === 1 ? '' : 's'}`;
    empty.hidden = shown !== 0;
  }

  function bindChips(group, key, attr) {
    group.addEventListener('click', e => {
      const chip = e.target.closest('[' + attr + ']');
      if (!chip) return;
      state[key] = chip.getAttribute(attr);
      group.querySelectorAll('[' + attr + ']').forEach(c => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
      apply();
    });
  }

  search.addEventListener('input', () => { state.q = search.value; apply(); });
  monthFilter.addEventListener('change', () => { state.month = monthFilter.value; apply(); });
  bindChips(statusFilters, 'status', 'data-status-filter');
  bindChips(typeFilters, 'type', 'data-type-filter');
  resetBtn.addEventListener('click', () => {
    state.q = ''; state.month = 'all'; state.status = 'all'; state.type = 'all';
    search.value = '';
    monthFilter.value = 'all';
    [statusFilters, typeFilters].forEach(g => g.querySelectorAll('.chip').forEach((c, i) => c.setAttribute('aria-pressed', i === 0 ? 'true' : 'false')));
    apply();
  });

  apply();
})();
