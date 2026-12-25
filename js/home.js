// Home dashboard: hero slider, updates feed (data/updates.json), service worker registration.
(function () {
  'use strict';

  if ('scrollRestoration' in history && !location.hash) history.scrollRestoration = 'manual';

  function initUpdates() {
    var list = document.getElementById('updatesList');
    if (!list || window.location.protocol === 'file:') return;

    var updatesUrl = new URL('data/updates.json', window.location.href);
    fetch(updatesUrl.toString(), { cache: 'no-store' })
      .then(function (res) { return res.ok ? res.json() : Promise.reject(new Error('Failed to load updates')); })
      .then(function (data) {
        var items = Array.isArray(data && data.items) ? data.items : [];
        var cleanItems = items
          .map(function (x) { return typeof x === 'string' ? x.trim() : ''; })
          .filter(function (x) { return x.length > 0; })
          .slice(0, 20);
        if (cleanItems.length === 0) return;

        list.textContent = '';
        cleanItems.forEach(function (text) {
          var li = document.createElement('li');
          li.textContent = text;
          list.appendChild(li);
        });
      })
      .catch(function () {
        // Keep the fallback items already in the markup.
      });
  }

  function initSlider() {
    var slider = document.getElementById('heroSlider');
    if (!slider) return;
    var slides = slider.querySelectorAll('.hero-slide');
    var dotsContainer = slider.querySelector('.slider-dots');
    var prevBtn = slider.querySelector('.slider-arrow-prev');
    var nextBtn = slider.querySelector('.slider-arrow-next');
    if (slides.length < 2) return;

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var current = 0;
    var interval = null;

    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Show photo ' + (i + 1));
      dot.addEventListener('click', function () { stopAuto(); goTo(i); startAuto(); });
      dotsContainer.appendChild(dot);
    });
    var dots = dotsContainer.querySelectorAll('button');

    function goTo(index) {
      current = index;
      slides.forEach(function (s, i) {
        var on = i === index;
        s.classList.toggle('active', on);
        s.setAttribute('aria-hidden', on ? 'false' : 'true');
      });
      dots.forEach(function (d, i) {
        if (i === index) d.setAttribute('aria-current', 'true');
        else d.removeAttribute('aria-current');
      });
    }
    function next() { goTo((current + 1) % slides.length); }
    function prev() { goTo((current - 1 + slides.length) % slides.length); }
    function startAuto() { if (!reduceMotion && !interval) interval = setInterval(next, 4000); }
    function stopAuto() { clearInterval(interval); interval = null; }

    if (nextBtn) nextBtn.addEventListener('click', function () { stopAuto(); next(); startAuto(); });
    if (prevBtn) prevBtn.addEventListener('click', function () { stopAuto(); prev(); startAuto(); });

    // Pause while the user is interacting with the carousel
    slider.addEventListener('mouseenter', stopAuto);
    slider.addEventListener('mouseleave', startAuto);
    slider.addEventListener('focusin', stopAuto);
    slider.addEventListener('focusout', startAuto);
    document.addEventListener('visibilitychange', function () { document.hidden ? stopAuto() : startAuto(); });

    var touchStartX = 0;
    slider.addEventListener('touchstart', function (e) { touchStartX = e.changedTouches[0].screenX; stopAuto(); }, { passive: true });
    slider.addEventListener('touchend', function (e) {
      var diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 40) { diff > 0 ? next() : prev(); }
      startAuto();
    }, { passive: true });

    goTo(0);
    startAuto();
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(function () {
        // The page remains fully usable when service workers are unavailable.
      });
    });
  }

  registerServiceWorker();
  document.addEventListener('DOMContentLoaded', function () {
    initUpdates();
    initSlider();
  });
})();
