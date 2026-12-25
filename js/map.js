// Campus map: category switching, directions and "from my location".
(function () {
  'use strict';

  const frame = document.getElementById('campusMap');
  const loading = document.getElementById('mapLoading');
  const caption = document.getElementById('mapCaption');
  const filters = document.getElementById('placeFilters');
  const locateBtn = document.getElementById('locateBtn');
  const locateStatus = document.getElementById('locateStatus');
  if (!frame) return;

  const campusSrc = frame.getAttribute('src');
  const destination = 'KL University Vaddeswaram';

  frame.addEventListener('load', () => { if (loading) loading.hidden = true; });

  function setMap(src, label) {
    if (loading) loading.hidden = false;
    frame.src = src;
    if (caption) {
      caption.innerHTML = '<i class="fas fa-location-dot" aria-hidden="true"></i> Showing: <strong></strong>';
      caption.querySelector('strong').textContent = label;
    }
  }

  if (filters) {
    filters.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-place]');
      if (!chip || chip.getAttribute('aria-pressed') === 'true') return;
      filters.querySelectorAll('[data-place]').forEach(c => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
      const query = chip.dataset.query;
      const src = query ? 'https://www.google.com/maps?q=' + encodeURIComponent(query) + '&output=embed' : campusSrc;
      setMap(src, chip.dataset.label);
    });
  }

  if (locateBtn) {
    if (!('geolocation' in navigator)) {
      locateBtn.disabled = true;
      if (locateStatus) locateStatus.textContent = 'Location is not available in this browser.';
      return;
    }
    locateBtn.addEventListener('click', () => {
      const label = locateBtn.innerHTML;
      locateBtn.disabled = true;
      locateBtn.innerHTML = '<span class="spinner spinner--btn" aria-hidden="true"></span> Finding you…';
      if (locateStatus) locateStatus.textContent = '';

      navigator.geolocation.getCurrentPosition((pos) => {
        const origin = pos.coords.latitude.toFixed(6) + ',' + pos.coords.longitude.toFixed(6);
        const url = 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(origin) + '&destination=' + encodeURIComponent(destination);
        locateBtn.disabled = false;
        locateBtn.innerHTML = label;
        if (locateStatus) locateStatus.textContent = 'Opening directions from your location…';
        window.open(url, '_blank', 'noopener');
      }, (err) => {
        locateBtn.disabled = false;
        locateBtn.innerHTML = label;
        if (locateStatus) {
          locateStatus.textContent = err.code === err.PERMISSION_DENIED
            ? 'Location permission was denied. Use "Directions to KLU" instead.'
            : 'Could not get your location. Please try again.';
        }
      }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
    });
  }
})();
