// Shared app shell behaviour: drawer menu, header state, active links, APK download feedback.
(function () {
  'use strict';

  function init() {
    var header = document.querySelector('.app-header');
    var menuBtn = document.getElementById('mobileMenuBtn');
    var drawer = document.getElementById('mobileMenu');
    var overlay = document.getElementById('mobileMenuOverlay');
    var closeBtn = document.getElementById('mobileMenuClose');
    var lastFocus = null;

    markActiveLinks();

    // ---- Drawer -----------------------------------------------------------
    function isOpen() { return drawer && drawer.classList.contains('is-open'); }

    function openMenu() {
      if (!drawer) return;
      lastFocus = document.activeElement;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      if (overlay) overlay.classList.add('is-open');
      document.body.classList.add('has-drawer-open');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
      var first = drawer.querySelector('a, button');
      if (first) first.focus({ preventScroll: true });
    }

    function closeMenu() {
      if (!isOpen()) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      if (overlay) overlay.classList.remove('is-open');
      document.body.classList.remove('has-drawer-open');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
    }

    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', function () { isOpen() ? closeMenu() : openMenu(); });
      if (closeBtn) closeBtn.addEventListener('click', closeMenu);
      if (overlay) overlay.addEventListener('click', closeMenu);
      drawer.addEventListener('click', function (e) {
        if (e.target.closest('a')) closeMenu();
      });

      document.addEventListener('keydown', function (e) {
        if (!isOpen()) return;
        if (e.key === 'Escape') { closeMenu(); return; }
        if (e.key !== 'Tab') return;
        // Keep keyboard focus inside the open drawer
        var items = drawer.querySelectorAll('a[href], button:not([disabled])');
        if (!items.length) return;
        var first = items[0];
        var last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });

      // Close the drawer if the viewport grows into desktop layout
      var desktopQuery = window.matchMedia('(min-width: 1100px)');
      var onChange = function (q) { if (q.matches) closeMenu(); };
      if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', onChange);
      else if (desktopQuery.addListener) desktopQuery.addListener(onChange);
    }

    // ---- Header elevation on scroll ---------------------------------------
    if (header) {
      var ticking = false;
      var update = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 4);
        ticking = false;
      };
      window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
      }, { passive: true });
      update();
    }

    // ---- APK download feedback (analytics is handled in initAnalytics) ---
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.apk-btn');
      if (!btn) return;

      if (btn.classList.contains('downloading') || btn.classList.contains('download-done')) return;

      var label = btn.querySelector('.btn-label');
      var icon = btn.querySelector('i');
      var originalText = label ? label.textContent : '';

      btn.classList.add('downloading');
      if (label) label.textContent = 'Downloading…';
      if (icon) icon.className = 'fas fa-arrow-down';

      setTimeout(function () {
        btn.classList.remove('downloading');
        btn.classList.add('download-done');
        if (label) label.textContent = 'Downloaded!';
        if (icon) icon.className = 'fas fa-check';

        setTimeout(function () {
          btn.classList.remove('download-done');
          if (label) label.textContent = originalText;
          if (icon) icon.className = 'fas fa-download';
        }, 3000);
      }, 1800);
    });
  }

  // Highlight links that point at the current page (static aria-current is the primary source)
  function markActiveLinks() {
    var page = document.body.getAttribute('data-page');
    if (!page) return;
    document.querySelectorAll('[data-nav="' + page + '"]').forEach(function (link) {
      link.setAttribute('aria-current', 'page');
    });
  }

  // ---- Analytics: GA4 events for feature usage (one delegated listener) -----
  function track(name, params) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', name, Object.assign({ page: document.body.getAttribute('data-page') || '' }, params || {}));
  }
  window.kluTrack = track;

  function initAnalytics() {
    var CALCULATORS = {
      calculateSGPA: 'sgpa', calculateCGPA: 'cgpa', calculatePercentage: 'cgpa_to_percent',
      calculateTracker: 'attendance_planner', calculatePasteAttendance: 'erp_paste'
    };

    document.addEventListener('click', function (e) {
      var t = e.target;
      var el;

      if ((el = t.closest('.apk-btn'))) {
        // event_label kept from the original event so existing GA reports continue
        var where = el.closest('.app-header') ? 'header' : el.closest('.drawer') ? 'menu' : el.closest('.apk-cta') ? 'home_banner' : el.closest('.hero') ? 'home_hero' : 'other';
        track('apk_download', { event_category: 'engagement', event_label: 'KLU ONE APK', location: where });
        return;
      }
      if ((el = t.closest('a[href*="newerp.kluniversity.in"], a[href*="lms.kluniversity.in"], a[href*="academics.klef.in"]'))) {
        var portal = /newerp/.test(el.href) ? 'erp' : /lms\./.test(el.href) ? 'lms' : 'academics';
        track('portal_click', { portal: portal, location: el.closest('.bottom-nav') ? 'bottom_nav' : el.closest('.desktop-nav') ? 'header' : el.closest('.drawer') ? 'menu' : 'page' });
        return;
      }
      if ((el = t.closest('button[id]')) && CALCULATORS[el.id]) { track('calculator_used', { calculator: CALCULATORS[el.id] }); return; }
      if ((el = t.closest('#addSubject, #removeSubject'))) { track('sgpa_subject_' + (el.id === 'addSubject' ? 'add' : 'remove')); return; }

      if (t.closest('#hodSearchBtn')) { track('cabin_search', { method: 'hod' }); return; }
      if (t.closest('#facultySearchBtn')) { track('cabin_search', { method: 'faculty' }); return; }
      if (t.closest('#quickSearchSuggestions .suggestion-item')) { track('cabin_search', { method: 'quick' }); return; }
      if ((el = t.closest('#deptChips .chip'))) { track('cabin_department_browse', { department: el.dataset.dept }); return; }
      if (t.closest('#deptBrowse .faculty-row')) { track('cabin_search', { method: 'department_list' }); return; }

      if ((el = t.closest('.hostel-card'))) { track('mess_menu_view', { hostel: el.dataset.hostel }); return; }
      if ((el = t.closest('.day-button'))) { track('mess_day_select', { day: el.dataset.day }); return; }

      if ((el = t.closest('#shiftsList [data-shift], #searchResults [data-shift]'))) { track('transport_route_view', { shift: el.dataset.shift, from: el.closest('#searchResults') ? 'stop_search' : 'list' }); return; }

      if ((el = t.closest('#placeFilters [data-place]'))) { track('map_category', { category: el.dataset.place }); return; }
      if (t.closest('#directionsLink')) { track('map_directions', { from: 'button' }); return; }
      if (t.closest('#locateBtn')) { track('map_directions', { from: 'my_location' }); return; }

      if ((el = t.closest('[data-type-filter], [data-status-filter]'))) { track('holiday_filter', { filter: el.dataset.typeFilter || el.dataset.statusFilter }); return; }
    }, true); // capture phase: page scripts call stopPropagation on some buttons (e.g. mess hostel cards)

    // LTPS attendance uses a form submit rather than a button id
    document.addEventListener('submit', function (e) {
      if (e.target.id === 'form') track('calculator_used', { calculator: 'ltps_attendance' });
    });
  }

  // ---- Live APK download count from GitHub Releases --------------------------
  // Shows PREVIOUS_DOWNLOADS (installs before the APK moved to GitHub Releases)
  // plus download_count of every .apk asset across all releases; cached for 1 hour.
  var PREVIOUS_DOWNLOADS = 1235;

  function initApkCount() {
    var targets = document.querySelectorAll('[data-apk-count]');
    if (!targets.length) return;
    var KEY = 'kluone-apk-downloads';
    var TTL = 60 * 60 * 1000;

    function render(releaseDownloads) {
      var total = PREVIOUS_DOWNLOADS + (releaseDownloads > 0 ? releaseDownloads : 0);
      var text = total.toLocaleString('en-IN') + ' app downloads';
      targets.forEach(function (el) {
        el.innerHTML = '<i class="fas fa-circle-down" aria-hidden="true"></i> ';
        el.appendChild(document.createTextNode(text));
        el.hidden = false;
      });
    }

    // Show the baseline straight away; refine once GitHub responds
    render(0);
    if (!window.fetch) return;

    try {
      var cached = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (cached && Date.now() - cached.t < TTL) { render(cached.n); return; }
      if (cached) render(cached.n);
    } catch (e) { /* storage unavailable */ }

    fetch('https://api.github.com/repos/mallampati-sumanth/KLU-ONE/releases?per_page=100', { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
      .then(function (releases) {
        var total = 0;
        releases.forEach(function (rel) {
          (rel.assets || []).forEach(function (a) { if (/\.apk$/i.test(a.name)) total += a.download_count || 0; });
        });
        try { localStorage.setItem(KEY, JSON.stringify({ n: total, t: Date.now() })); } catch (e) { /* ignore */ }
        render(total);
      })
      .catch(function () { /* keep the count hidden if GitHub is unreachable */ });
  }

  function boot() { init(); initAnalytics(); initApkCount(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
