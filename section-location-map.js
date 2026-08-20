(function () {
  if (typeof mapboxgl === 'undefined' || typeof gsap === 'undefined') return;

  var mapElement = document.getElementById('loc-map');
  if (!mapElement) return;

  var token = 'pk.eyJ1IjoibWt5aWdpdG9nbHUiLCJhIjoiY21yZzk5NDk5MTlxMTJ6c2Q3c2doYm1xZyJ9.KiXTWdXl4WTSWPARfTUaog';
  var defaults = { lng: -75.6972, lat: 45.4215, zoom: 14, pitch: 45, bearing: -17.6 };

  mapboxgl.accessToken = token;

  var map = new mapboxgl.Map({
    container: 'loc-map',
    style: 'mapbox://styles/mapbox/light-v11',
    center: [defaults.lng, defaults.lat],
    zoom: defaults.zoom,
    pitch: defaults.pitch,
    bearing: defaults.bearing,
    attributionControl: false,
    antialias: true
  });

  map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'bottom-right');

  var marker = new mapboxgl.Marker({ color: '#3b2b74' })
    .setLngLat([defaults.lng, defaults.lat])
    .addTo(map);

  function goTo(lng, lat) {
    marker.setLngLat([lng, lat]);
    map.flyTo({
      center: [lng, lat],
      zoom: 16,
      pitch: 60,
      bearing: -17.6,
      speed: 2,
      curve: 1,
      essential: true
    });
  }

  function activateCard(card) {
    document.querySelectorAll('.loc_card').forEach(function (entry) {
      entry.classList.remove('loc_card--active');
      var entryImage = entry.querySelector('.loc_card_img');
      if (entryImage) {
        gsap.to(entryImage, { scale: 1, duration: 0.4, ease: 'power2.out' });
      }
    });

    card.classList.add('loc_card--active');

    var cardImage = card.querySelector('.loc_card_img');
    if (cardImage) {
      gsap.to(cardImage, { scale: 1.06, duration: 0.5, ease: 'power2.out' });
    }

    gsap.fromTo(card, { y: 4 }, { y: 0, duration: 0.4, ease: 'power2.out' });

    var hiddenValues = card.querySelectorAll('.loc_hidden');
    if (hiddenValues.length < 2) return;

    var lat = parseFloat(hiddenValues[0].textContent.trim());
    var lng = parseFloat(hiddenValues[1].textContent.trim());
    if (!isNaN(lat) && !isNaN(lng)) {
      goTo(lng, lat);
    }
  }

  map.on('load', function () {
    map.addLayer({
      id: '3d-buildings',
      source: 'composite',
      'source-layer': 'building',
      filter: ['==', 'extrude', 'true'],
      type: 'fill-extrusion',
      minzoom: 12,
      paint: {
        'fill-extrusion-color': '#e7e0f7',
        'fill-extrusion-height': ['get', 'height'],
        'fill-extrusion-base': ['get', 'min_height'],
        'fill-extrusion-opacity': 0.85
      }
    });

    map.setPaintProperty('water', 'fill-color', '#ddd8f0');

    var cards = Array.from(document.querySelectorAll('.loc_card'));
    gsap.set(cards, { opacity: 0, y: 30 });
    gsap.set('#loc-map', { opacity: 0, scale: 0.97 });

    var cardAnimation = {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power2.out'
    };

    var mapAnimation = {
      opacity: 1,
      scale: 1,
      duration: 0.8,
      ease: 'power2.out'
    };

    if (gsap.registerPlugin && typeof ScrollTrigger !== 'undefined') {
      gsap.to(cards, Object.assign(cardAnimation, {
        scrollTrigger: { trigger: '.loc_section', start: 'top 75%' }
      }));
      gsap.to('#loc-map', Object.assign(mapAnimation, {
        scrollTrigger: { trigger: '.loc_section', start: 'top 75%' }
      }));
    } else {
      gsap.to(cards, cardAnimation);
      gsap.to('#loc-map', mapAnimation);
    }

    if (cards.length) {
      activateCard(cards[0]);
    }

    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        activateCard(card);
      });
      card.addEventListener('mouseenter', function () {
        if (!card.classList.contains('loc_card--active')) {
          gsap.to(card, { y: -2, duration: 0.25, ease: 'power2.out' });
        }
      });
      card.addEventListener('mouseleave', function () {
        if (!card.classList.contains('loc_card--active')) {
          gsap.to(card, { y: 0, duration: 0.25, ease: 'power2.out' });
        }
      });
    });
  });
})();
