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

    // ---- APK download feedback + analytics (delegated, one handler) -------
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.apk-btn');
      if (!btn) return;

      if (typeof window.gtag === 'function') {
        window.gtag('event', 'apk_download', { event_category: 'engagement', event_label: 'KLU ONE APK' });
      }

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

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
