document.addEventListener('DOMContentLoaded', function () {
  if (typeof gsap === 'undefined') return;

  var items = Array.from(document.querySelectorAll('[data-faq="item"]'));
  if (!items.length) return;

  items.forEach(function (item) {
    var trigger = item.querySelector('[data-faq="trigger"]');
    var body = item.querySelector('[data-faq="content"]');
    var arrow = item.querySelector('.faq_item_arrow');
    if (!trigger || !body) return;

    trigger.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');

      items.forEach(function (entry) {
        if (!entry.classList.contains('is-open')) return;
        entry.classList.remove('is-open');
        var entryBody = entry.querySelector('[data-faq="content"]');
        var entryArrow = entry.querySelector('.faq_item_arrow');
        if (entryBody) {
          gsap.to(entryBody, { height: 0, duration: 0.35, ease: 'power2.inOut' });
        }
        if (entryArrow) {
          gsap.to(entryArrow, { rotation: 0, duration: 0.35, ease: 'power2.inOut' });
        }
      });

      if (!isOpen) {
        item.classList.add('is-open');
        gsap.to(body, { height: 'auto', duration: 0.4, ease: 'power2.inOut' });
        if (arrow) {
          gsap.to(arrow, { rotation: 180, duration: 0.4, ease: 'power2.inOut' });
        }
      }
    });
  });
});
