// Transport: bus shifts, routes and stop timings.
(function () {
  'use strict';

  // Shift, route and stop data (unchanged from the original page)
        const shifts = [
    {
        id: 'vijayawada-morning',
        name: 'VIJAYAWADA MORNING SHIFT',
        routes: [
            {
                id: '1A',
                name: 'Route 1A',
                stops: [
                    { name: 'KCP Quarters', time: '05:40 AM' },
                    { name: 'Vuyyuru Bus Stand', time: '06:00 AM' },
                    { name: 'Vuyyuru Centre', time: '06:15 AM' },
                    { name: 'Gannavaram', time: '06:45 AM' },
                    { name: 'Ramavarappadu', time: '07:15 AM' }
                ]
            },
            {
                id: '1B',
                name: 'Route 1B',
                stops: [
                    { name: 'Currency Nagar', time: '05:45 AM' },
                    { name: 'Benz Circle', time: '06:00 AM' },
                    { name: 'Nirmala Convent', time: '06:20 AM' },
                    { name: 'Christurajupuram', time: '06:40 AM' }
                ]
            },
            {
                id: '1C',
                name: 'Route 1C',
                stops: [
                    { name: 'KCP Quarters', time: '06:00 AM' },
                    { name: 'Vuyyuru Bus Stand', time: '06:20 AM' },
                    { name: 'Gannavaram', time: '06:40 AM' },
                    { name: 'Ramavarappadu', time: '07:10 AM' }
                ]
            },
            {
                id: '1D',
                name: 'Route 1D',
                stops: [
                    { name: 'Ramavarappadu', time: '06:30 AM' },
                    { name: 'Gannavaram', time: '06:50 AM' },
                    { name: 'Vuyyuru Centre', time: '07:10 AM' },
                    { name: 'Vuyyuru Bus Stand', time: '07:30 AM' }
                ]
            },
            {
                id: '1E',
                name: 'Route 1E',
                stops: [
                    { name: 'Benz Circle', time: '06:15 AM' },
                    { name: 'Nirmala Convent', time: '06:30 AM' },
                    { name: 'Christurajupuram', time: '06:50 AM' },
                    { name: 'Currency Nagar', time: '07:05 AM' }
                ]
            },
            {
                id: '1F',
                name: 'Route 1F',
                stops: [
                    { name: 'Vuyyuru Bus Stand', time: '06:45 AM' },
                    { name: 'Gannavaram', time: '07:05 AM' },
                    { name: 'Ramavarappadu', time: '07:25 AM' },
                    { name: 'KCP Quarters', time: '07:45 AM' }
                ]
            },
            {
                id: '1G',
                name: 'Route 1G',
                stops: [
                    { name: 'Vuyyuru Centre', time: '06:00 AM' },
                    { name: 'Gannavaram', time: '06:25 AM' },
                    { name: 'Vuyyuru Bus Stand', time: '06:50 AM' },
                    { name: 'KCP Quarters', time: '07:10 AM' }
                ]
            }
        ]
    },
    {
        id: 'guntur-morning',
        name: 'GUNTUR MORNING SHIFT',
        routes: [
            {
                id: '2A',
                name: 'Route 2A',
                stops: [
                    { name: 'Guntur Bus Stand', time: '05:30 AM' },
                    { name: 'Lakshmipuram', time: '05:50 AM' },
                    { name: 'Stambalagaruvu', time: '06:10 AM' },
                    { name: 'Nallapadu', time: '06:30 AM' }
                ]
            },
            {
                id: '2B',
                name: 'Route 2B',
                stops: [
                    { name: 'Guntur Bus Stand', time: '06:00 AM' },
                    { name: 'Lakshmipuram', time: '06:20 AM' },
                    { name: 'Stambalagaruvu', time: '06:40 AM' },
                    { name: 'Nallapadu', time: '07:00 AM' }
                ]
            },
            {
                id: '2C',
                name: 'Route 2C',
                stops: [
                    { name: 'Guntur Bus Stand', time: '06:15 AM' },
                    { name: 'Lakshmipuram', time: '06:35 AM' },
                    { name: 'Stambalagaruvu', time: '06:55 AM' },
                    { name: 'Nallapadu', time: '07:15 AM' }
                ]
            },
            {
                id: '2D',
                name: 'Route 2D',
                stops: [
                    { name: 'Guntur Bus Stand', time: '06:30 AM' },
                    { name: 'Lakshmipuram', time: '06:50 AM' },
                    { name: 'Stambalagaruvu', time: '07:10 AM' },
                    { name: 'Nallapadu', time: '07:30 AM' }
                ]
            },
            {
                id: '2E',
                name: 'Route 2E',
                stops: [
                    { name: 'Guntur Bus Stand', time: '07:00 AM' },
                    { name: 'Lakshmipuram', time: '07:20 AM' },
                    { name: 'Stambalagaruvu', time: '07:40 AM' },
                    { name: 'Nallapadu', time: '08:00 AM' }
                ]
            },
            {
                id: '2F',
                name: 'Route 2F',
                stops: [
                    { name: 'Guntur Bus Stand', time: '07:10 AM' },
                    { name: 'Lakshmipuram', time: '07:30 AM' },
                    { name: 'Stambalagaruvu', time: '07:50 AM' },
                    { name: 'Nallapadu', time: '08:10 AM' }
                ]
            },
            {
                id: '2G',
                name: 'Route 2G',
                stops: [
                    { name: 'Guntur Bus Stand', time: '07:30 AM' },
                    { name: 'Lakshmipuram', time: '07:50 AM' },
                    { name: 'Stambalagaruvu', time: '08:10 AM' },
                    { name: 'Nallapadu', time: '08:30 AM' }
                ]
            }
        ]
    },
    {
        id: 'tenali-morning',
        name: 'TENALI MORNING SHIFT',
        routes: [
            {
            id: '9A',
            name: 'Route 9-A',
            stops: [
                { name: 'Chinnaravuri Park', time: '05:40 AM' },
                { name: 'Swaraj Talkies', time: '' },
                { name: 'Bilal Hotel', time: '' }
            ]
        },
        {
            id: '9B',
            name: 'Route 9-B',
            stops: [
                { name: 'Montessori', time: '05:40 AM' },
                { name: 'Sivaji Bomma', time: '' },
                { name: 'ASN College', time: '' }
            ]
        },
        {
            id: '9C',
            name: 'Route 9-C',
            stops: [
                { name: 'Angalakuduru', time: '05:40 AM' },
                { name: 'Sultanabad', time: '' },
                { name: 'Chenchupeta', time: '' },
                { name: 'Railway Station Road', time: '' }
            ]
        },
        {
            id: '9D',
            name: 'Route 9-D',
            stops: [
                { name: 'Bus Stand', time: '05:50 AM' },
                { name: 'VSR & NVR College', time: '' },
                { name: 'Katevaram', time: '' },
                { name: 'Somasundarapalem', time: '' },
                { name: 'Nandivelagu X Roads', time: '' },
                { name: 'Chintalapudi', time: '' },
                { name: 'Duggirala Lakulu', time: '' },
                { name: 'Duggirala HP Gas Agency', time: '' },
                { name: 'CCL Factory', time: '' },
                { name: 'Tummapudi', time: '' },
                { name: 'Revendrapadu Vanthena', time: '' },
                { name: 'Pedavadlapudi Centre', time: '' },
                { name: 'Atmakur By Pass', time: '' }
                ]
            },
            {
                id: '2F',
                name: 'Route 2F',
                stops: [
                    { name: 'Guntur Bus Stand', time: '07:10 AM' },
                    { name: 'Lakshmipuram', time: '07:30 AM' },
                    { name: 'Stambalagaruvu', time: '07:50 AM' },
                    { name: 'Nallapadu', time: '08:10 AM' }
                ]
            },
            {
                id: '2G',
                name: 'Route 2G',
                stops: [
                    { name: 'Guntur Bus Stand', time: '07:30 AM' },
                    { name: 'Lakshmipuram', time: '07:50 AM' },
                    { name: 'Stambalagaruvu', time: '08:10 AM' },
                    { name: 'Nallapadu', time: '08:30 AM' }
                ]
            }
        ]
    },
    {
        id: 'thullur-morning',
        name: 'THULLUR MORNING SHIFT',
        routes: [
            {
            id: 'thullur-1',
            name: 'Route 1',
            stops: [
                { name: 'Thullur', time: '05:50 AM' },
                { name: 'Dondapadu', time: '' },
                { name: 'Thulluru Tidko Houses', time: '' },
                { name: 'Thulluru', time: '' },
                { name: 'Rayapudi', time: '' },
                { name: 'High Court Road', time: '' },
                { name: 'Modilingaya Palem', time: '' },
                { name: 'Velagapudi', time: '' },
                { name: 'Malkapuram', time: '' },
                { name: 'Mandadam', time: '' },
                { name: 'Venkatapalem X Road', time: '' },
                { name: 'Krishnayapalem', time: '' },
                { name: 'Penumaka Boddu Rai Centre', time: '' },
                { name: 'Undavalli Village', time: '' },
                { name: 'Undavalli Centre', time: '' },
                { name: 'Sitanagaram Work Shop', time: '' },
                { name: 'Tadepalli Boys Hostel', time: '' },
                
                
                ]
            }
        ]
    },
    {
        id: 'vijayawada-general',
        name: 'VIJAYAWADA GENERAL SHIFT',
        routes: [
            {
                id: '2A',
                name: 'Route 2A',
                stops: [
                    { name: 'Guntur Bus Stand', time: '05:30 AM' },
                    { name: 'Lakshmipuram', time: '05:50 AM' },
                    { name: 'Stambalagaruvu', time: '06:10 AM' },
                    { name: 'Nallapadu', time: '06:30 AM' }
                ]
            },
            {
                id: '2B',
                name: 'Route 2B',
                stops: [
                    { name: 'Guntur Bus Stand', time: '06:00 AM' },
                    { name: 'Lakshmipuram', time: '06:20 AM' },
                    { name: 'Stambalagaruvu', time: '06:40 AM' },
                    { name: 'Nallapadu', time: '07:00 AM' }
                ]
            },
            {
                id: '2C',
                name: 'Route 2C',
                stops: [
                    { name: 'Guntur Bus Stand', time: '06:15 AM' },
                    { name: 'Lakshmipuram', time: '06:35 AM' },
                    { name: 'Stambalagaruvu', time: '06:55 AM' },
                    { name: 'Nallapadu', time: '07:15 AM' }
                ]
            },
            {
                id: '2D',
                name: 'Route 2D',
                stops: [
                    { name: 'Guntur Bus Stand', time: '06:30 AM' },
                    { name: 'Lakshmipuram', time: '06:50 AM' },
                    { name: 'Stambalagaruvu', time: '07:10 AM' },
                    { name: 'Nallapadu', time: '07:30 AM' }
                ]
            },
            {
                id: '2E',
                name: 'Route 2E',
                stops: [
                    { name: 'Guntur Bus Stand', time: '07:00 AM' },
                    { name: 'Lakshmipuram', time: '07:20 AM' },
                    { name: 'Stambalagaruvu', time: '07:40 AM' },
                    { name: 'Nallapadu', time: '08:00 AM' }
                ]
            },
            {
                id: '2F',
                name: 'Route 2F',
                stops: [
                    { name: 'Guntur Bus Stand', time: '07:10 AM' },
                    { name: 'Lakshmipuram', time: '07:30 AM' },
                    { name: 'Stambalagaruvu', time: '07:50 AM' },
                    { name: 'Nallapadu', time: '08:10 AM' }
                ]
            },
            {
                id: '2G',
                name: 'Route 2G',
                stops: [
                    { name: 'Guntur Bus Stand', time: '07:30 AM' },
                    { name: 'Lakshmipuram', time: '07:50 AM' },
                    { name: 'Stambalagaruvu', time: '08:10 AM' },
                    { name: 'Nallapadu', time: '08:30 AM' }
                ]
            }
        ]
    },
    {
        id: 'guntur-general',
        name: 'GUNTUR GENERAL SHIFT',
        routes: [
            {
                id: '2A',
                name: 'Route 2A',
                stops: [
                    { name: 'Guntur Bus Stand', time: '05:30 AM' },
                    { name: 'Lakshmipuram', time: '05:50 AM' },
                    { name: 'Stambalagaruvu', time: '06:10 AM' },
                    { name: 'Nallapadu', time: '06:30 AM' }
                ]
            },
            {
                id: '2B',
                name: 'Route 2B',
                stops: [
                    { name: 'Guntur Bus Stand', time: '06:00 AM' },
                    { name: 'Lakshmipuram', time: '06:20 AM' },
                    { name: 'Stambalagaruvu', time: '06:40 AM' },
                    { name: 'Nallapadu', time: '07:00 AM' }
                ]
            },
            {
                id: '2C',
                name: 'Route 2C',
                stops: [
                    { name: 'Guntur Bus Stand', time: '06:15 AM' },
                    { name: 'Lakshmipuram', time: '06:35 AM' },
                    { name: 'Stambalagaruvu', time: '06:55 AM' },
                    { name: 'Nallapadu', time: '07:15 AM' }
                ]
            },
            {
                id: '2D',
                name: 'Route 2D',
                stops: [
                    { name: 'Guntur Bus Stand', time: '06:30 AM' },
                    { name: 'Lakshmipuram', time: '06:50 AM' },
                    { name: 'Stambalagaruvu', time: '07:10 AM' },
                    { name: 'Nallapadu', time: '07:30 AM' }
                ]
            },
            {
                id: '2E',
                name: 'Route 2E',
                stops: [
                    { name: 'Guntur Bus Stand', time: '07:00 AM' },
                    { name: 'Lakshmipuram', time: '07:20 AM' },
                    { name: 'Stambalagaruvu', time: '07:40 AM' },
                    { name: 'Nallapadu', time: '08:00 AM' }
                ]
            },
            {
                id: '2F',
                name: 'Route 2F',
                stops: [
                    { name: 'Guntur Bus Stand', time: '07:10 AM' },
                    { name: 'Lakshmipuram', time: '07:30 AM' },
                    { name: 'Stambalagaruvu', time: '07:50 AM' },
                    { name: 'Nallapadu', time: '08:10 AM' }
                ]
            },
            {
                id: '2G',
                name: 'Route 2G',
                stops: [
                    { name: 'Guntur Bus Stand', time: '07:30 AM' },
                    { name: 'Lakshmipuram', time: '07:50 AM' },
                    { name: 'Stambalagaruvu', time: '08:10 AM' },
                    { name: 'Nallapadu', time: '08:30 AM' }
                ]
            }
        ]
    },
    {
        id: 'tenali-general',
        name: 'TENALI GENERAL SHIFT',
       routes: [
            {
            id: '9A',
            name: 'Route 9-A',
            stops: [
                { name: 'Chinnaravuri Park', time: '07:30 AM' },
                { name: 'Sai Baba Temple (Swaraj Theatre)', time: '' },
                { name: 'Bilal Hotel (Kotha Vanthena)', time: '' },
                { name: 'KL University', time: '' }
            ]
        },
        {
            id: '9B',
            name: 'Route 9-B',
            stops: [
                { name: 'Montessori (Krishna Temple)', time: '07:30 AM' },
                { name: 'Round Centre (Sivaji Bomma)', time: '' },
                { name: 'KL University', time: '' }
            ]
        },
        {
            id: '9C',
            name: 'Route 9-C',
            stops: [
                { name: 'Angalakuduru', time: '07:25 AM' },
                { name: 'Sultana Bad', time: '' },
                { name: 'Govt. Hospital', time: '' },
                { name: 'Donka Road', time: '' },
                { name: 'Chenchu pet', time: '' },
                { name: 'Station Road', time: '' },
                { name: 'KL University', time: '' }
            ]
        },
        {
            id: '9D',
            name: 'Route 9-D',
            stops: [
                { name: 'Aitha Nagar', time: '07:30 AM' },
                { name: 'SBI', time: '' },
                { name: 'A.S.N. College (Chakali Cheruvu)', time: '' },
                { name: 'Samrat Hotel', time: '' },
                { name: 'KL University', time: '' }
            ]
        },
        {
            id: '9E',
            name: 'Route 9-E',
            stops: [
                { name: 'Bus Stand', time: '07:30 AM' },
                { name: 'VSR College', time: '' },
                { name: 'Jashuva Nagar', time: '' },
                { name: 'Katevaram', time: '' },
                { name: 'Nandivelugu', time: '' },
                { name: 'Chinthalapudi', time: '' },
                { name: 'Duggirala (Cinema Hall)', time: '' },
                { name: 'Coffee Factory', time: '' },
                { name: 'Mormapudi', time: '' },
                { name: 'Tummapudi', time: '' },
                { name: 'KL University', time: '' }
            ]
        },
        {
            id: '9E1',
            name: 'Route 9-E1',
            stops: [
                { name: 'Revendrapadu', time: '08:10 AM' },
                { name: 'Pedavadlapudi', time: '' },
                { name: 'Atmakur Bye pass', time: '' },
                { name: 'KL University', time: '' }
                ]
            }
        ]
    }
];

  const shiftsView = document.getElementById('shiftsView');
  const routeView = document.getElementById('routeView');
  const shiftsList = document.getElementById('shiftsList');
  const routeTabs = document.getElementById('routeTabs');
  const routeStops = document.getElementById('routeStops');
  const routeSummary = document.getElementById('routeSummary');
  const routeShiftTitle = document.getElementById('routeShiftTitle');
  const backButton = document.getElementById('backButton');
  const filterChips = document.getElementById('shiftFilters');
  const searchInput = document.getElementById('stopSearch');
  const searchClear = document.getElementById('stopSearchClear');
  const searchResults = document.getElementById('searchResults');

  let currentShift = null;
  let currentRouteId = null;
  let activeFilter = 'all';

  // ---- Helpers ------------------------------------------------------------
  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function toMinutes(time) {
    const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec((time || '').trim());
    if (!m) return null;
    let h = Number(m[1]) % 12;
    if (m[3].toUpperCase() === 'PM') h += 12;
    return h * 60 + Number(m[2]);
  }

  function shiftCity(shift) {
    const city = shift.name.replace(/\s+(MORNING|GENERAL)\s+SHIFT$/i, '');
    return city.charAt(0) + city.slice(1).toLowerCase();
  }

  function shiftType(shift) {
    return /MORNING/i.test(shift.name) ? 'morning' : (/GENERAL/i.test(shift.name) ? 'general' : 'other');
  }

  function firstDeparture(shift) {
    let best = null;
    shift.routes.forEach(r => {
      const t = r.stops[0] && r.stops[0].time;
      const mins = toMinutes(t);
      if (mins !== null && (best === null || mins < best.mins)) best = { mins, time: t };
    });
    return best ? best.time : '';
  }

  // ---- Shift list -----------------------------------------------------------
  function renderShiftsList() {
    const visible = shifts.filter(s => activeFilter === 'all' || shiftType(s) === activeFilter);
    if (visible.length === 0) {
      shiftsList.innerHTML = '<div class="empty-state"><i class="fas fa-bus" aria-hidden="true"></i><strong>No shifts in this category</strong></div>';
      return;
    }
    shiftsList.innerHTML = visible.map(shift => {
      const type = shiftType(shift);
      const stopCount = shift.routes.reduce((n, r) => n + r.stops.length, 0);
      const departs = firstDeparture(shift);
      return `
        <li>
          <button class="tile shift-card" type="button" data-shift="${escapeHTML(shift.id)}">
            <span class="icon-chip ${type === 'morning' ? 'is-amber' : 'is-blue'}" aria-hidden="true"><i class="fas ${type === 'morning' ? 'fa-sun' : 'fa-bus'}"></i></span>
            <span class="shift-card__body">
              <span class="shift-card__title">${escapeHTML(shiftCity(shift))}</span>
              <span class="shift-card__meta">
                <span class="badge ${type === 'morning' ? 'is-warning' : 'is-blue'}">${type === 'morning' ? 'Morning shift' : 'General shift'}</span>
                <span>${shift.routes.length} routes &middot; ${stopCount} stops</span>
              </span>
            </span>
            ${departs ? `<span class="shift-card__time"><small>First bus</small>${escapeHTML(departs)}</span>` : ''}
            <i class="fas fa-chevron-right shift-card__arrow" aria-hidden="true"></i>
          </button>
        </li>`;
    }).join('');
  }

  // ---- Route view -----------------------------------------------------------
  function showShift(shiftId, routeId, fromHistory) {
    currentShift = shifts.find(s => s.id === shiftId);
    if (!currentShift) return;
    shiftsView.classList.add('hidden');
    routeView.classList.remove('hidden');
    routeShiftTitle.textContent = `${shiftCity(currentShift)} · ${shiftType(currentShift) === 'morning' ? 'Morning' : 'General'} shift`;
    renderRoutes(routeId);
    if (!fromHistory && history.pushState) history.pushState({ shift: shiftId }, '', '#' + shiftId);
    window.scrollTo({ top: 0 });
    // Move focus only for user-initiated navigation (not deep links / history)
    if (!fromHistory) backButton.focus({ preventScroll: true });
  }

  function renderRoutes(routeId) {
    routeTabs.innerHTML = currentShift.routes.map(route => `
      <button class="chip" type="button" role="tab" id="tab-${escapeHTML(route.id)}" data-route="${escapeHTML(route.id)}" aria-selected="false">
        <i class="fas fa-route" aria-hidden="true"></i>${escapeHTML(route.name)}
      </button>`).join('');
    showRoute(routeId && currentShift.routes.some(r => r.id === routeId) ? routeId : currentShift.routes[0].id);
  }

  function showRoute(routeId) {
    const route = currentShift.routes.find(r => r.id === routeId);
    if (!route) return;
    currentRouteId = routeId;

    routeTabs.querySelectorAll('.chip').forEach(tab => {
      const on = tab.dataset.route === routeId;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.classList.toggle('is-active', on);
      if (on) tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });

    const first = route.stops[0];
    const last = route.stops[route.stops.length - 1];
    routeSummary.innerHTML = `
      <div class="route-summary__item"><small>Departs</small><strong>${escapeHTML(first && first.time ? first.time : '—')}</strong></div>
      <div class="route-summary__item"><small>From</small><strong>${escapeHTML(first ? first.name : '—')}</strong></div>
      <div class="route-summary__item"><small>To</small><strong>${escapeHTML(last ? last.name : '—')}</strong></div>
      <div class="route-summary__item"><small>Stops</small><strong>${route.stops.length}</strong></div>`;

    routeStops.innerHTML = route.stops.map((stop, index) => `
      <li class="stop${index === 0 ? ' is-first' : ''}${index === route.stops.length - 1 ? ' is-last' : ''}">
        <span class="stop__dot" aria-hidden="true"></span>
        <span class="stop__name">${escapeHTML(stop.name)}</span>
        ${stop.time ? `<span class="stop__time"><i class="far fa-clock" aria-hidden="true"></i> ${escapeHTML(stop.time)}</span>` : ''}
      </li>`).join('');
  }

  function goBack(fromHistory) {
    currentShift = null;
    currentRouteId = null;
    shiftsView.classList.remove('hidden');
    routeView.classList.add('hidden');
    if (!fromHistory && location.hash && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
  }

  // ---- Stop search ------------------------------------------------------------
  function runSearch() {
    const q = searchInput.value.trim().toLowerCase();
    searchClear.hidden = q.length === 0;
    if (!q) {
      searchResults.innerHTML = '';
      searchResults.hidden = true;
      shiftsList.hidden = false;
      return;
    }
    const matches = [];
    shifts.forEach(shift => shift.routes.forEach(route => route.stops.forEach(stop => {
      if (stop.name.toLowerCase().includes(q)) matches.push({ shift, route, stop });
    })));

    shiftsList.hidden = true;
    searchResults.hidden = false;
    if (matches.length === 0) {
      searchResults.innerHTML = `<div class="empty-state"><i class="fas fa-location-dot" aria-hidden="true"></i><strong>No stops match “${escapeHTML(searchInput.value.trim())}”</strong><span>Try a shorter name, e.g. “Benz” or “Guntur”.</span></div>`;
      return;
    }
    searchResults.innerHTML = `<p class="search-count">${matches.length} stop${matches.length === 1 ? '' : 's'} found</p><ul class="match-list">` +
      matches.slice(0, 60).map(m => `
        <li>
          <button class="match" type="button" data-shift="${escapeHTML(m.shift.id)}" data-route="${escapeHTML(m.route.id)}">
            <span class="match__main"><strong>${escapeHTML(m.stop.name)}</strong><small>${escapeHTML(m.route.name)} &middot; ${escapeHTML(shiftCity(m.shift))} ${shiftType(m.shift) === 'morning' ? 'morning' : 'general'}</small></span>
            ${m.stop.time ? `<span class="match__time">${escapeHTML(m.stop.time)}</span>` : ''}
          </button>
        </li>`).join('') + '</ul>';
  }

  // ---- Events (delegated) -------------------------------------------------------
  shiftsList.addEventListener('click', e => {
    const card = e.target.closest('[data-shift]');
    if (card) showShift(card.dataset.shift);
  });
  searchResults.addEventListener('click', e => {
    const item = e.target.closest('[data-shift]');
    if (item) showShift(item.dataset.shift, item.dataset.route);
  });
  routeTabs.addEventListener('click', e => {
    const tab = e.target.closest('[data-route]');
    if (tab) showRoute(tab.dataset.route);
  });
  backButton.addEventListener('click', () => {
    if (history.state && history.state.shift) history.back();
    else goBack();
  });
  window.addEventListener('popstate', e => {
    if (e.state && e.state.shift) showShift(e.state.shift, null, true);
    else goBack(true);
  });
  filterChips.addEventListener('click', e => {
    const chip = e.target.closest('[data-filter]');
    if (!chip) return;
    activeFilter = chip.dataset.filter;
    filterChips.querySelectorAll('[data-filter]').forEach(c => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
    renderShiftsList();
  });
  searchInput.addEventListener('input', runSearch);
  searchClear.addEventListener('click', () => { searchInput.value = ''; runSearch(); searchInput.focus(); });

  // Initialize
  renderShiftsList();
  const initial = location.hash.slice(1);
  if (initial && shifts.some(s => s.id === initial)) showShift(initial, null, true);

  // Kept for compatibility with any external callers of the old globals
  window.showShift = id => showShift(id);
  window.showRoute = id => currentShift && showRoute(id);
  window.goBack = () => goBack();
})();
