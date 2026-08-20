document.addEventListener('DOMContentLoaded', function () {
  var wrapper = document.querySelector('[data-pitfalls]');
  if (!wrapper || typeof gsap === 'undefined') return;

  var cards = Array.from(wrapper.querySelectorAll('[data-pitfall-card]'));
  var circles = Array.from(wrapper.querySelectorAll('[data-pitfall-circle]'));
  if (!cards.length) return;

  var cardCount = cards.length;
  var activeIndex = 0;

  function setCircle(index, active) {
    circles.forEach(function (circle, circleIndex) {
      if (circleIndex % cardCount !== index) return;
      circle.style.background = active ? '#3b2b74' : '#e7e0f7';
      circle.style.color = active ? '#fff' : '#000';
    });
  }

  function closeCard(index) {
    var card = cards[index];
    if (!card) return;
    var content = card.querySelector('[data-pitfall-content]');
    var chevron = card.querySelector('[data-pitfall-chevron]');
    if (!content) return;

    gsap.to(content, {
      height: 0,
      opacity: 0,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: function () {
        content.style.display = 'none';
        gsap.set(content, { clearProps: 'height,opacity,overflow' });
      }
    });

    if (chevron) {
      gsap.to(chevron, { rotation: 0, duration: 0.25, ease: 'power2.in' });
    }

    setCircle(index, false);
  }

  function openCard(index) {
    var card = cards[index];
    if (!card) return;
    var content = card.querySelector('[data-pitfall-content]');
    var chevron = card.querySelector('[data-pitfall-chevron]');
    if (!content) return;

    gsap.set(content, { display: 'flex', height: 0, opacity: 0, overflow: 'hidden' });
    gsap.to(content, {
      height: 'auto',
      opacity: 1,
      duration: 0.4,
      ease: 'power2.out',
      onComplete: function () {
        gsap.set(content, { clearProps: 'height,overflow' });
      }
    });

    if (chevron) {
      gsap.to(chevron, { rotation: 180, duration: 0.35, ease: 'power2.out' });
    }

    setCircle(index, true);
  }

  function activate(index) {
    if (index === activeIndex) return;
    closeCard(activeIndex);
    activeIndex = index;
    openCard(index);
  }

  cards.forEach(function (card, index) {
    var content = card.querySelector('[data-pitfall-content]');
    var chevron = card.querySelector('[data-pitfall-chevron]');

    if (index === 0) {
      if (content) content.style.display = 'flex';
      if (chevron) gsap.set(chevron, { rotation: 180 });
      setCircle(0, true);
    } else {
      if (content) content.style.display = 'none';
      if (chevron) gsap.set(chevron, { rotation: 0 });
      setCircle(index, false);
    }

    var trigger = card.querySelector('[data-pitfall-trigger]');
    if (trigger) {
      trigger.addEventListener('click', function () {
        activate(index);
      });
    }
  });

  circles.forEach(function (circle, index) {
    circle.addEventListener('click', function () {
      activate(index % cardCount);
    });
  });
});
