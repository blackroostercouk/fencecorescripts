document.addEventListener('DOMContentLoaded', function () {
  if (typeof gsap === 'undefined') return;

  document.querySelectorAll('[data-marquee-scroll-direction-target]').forEach(function (marquee) {
    var content = marquee.querySelector('[data-marquee-collection-target]');
    var scroller = marquee.querySelector('[data-marquee-scroll-target]');
    if (!content || !scroller) return;

    if (marquee.dataset.marqueeInitialized === 'true') return;
    marquee.dataset.marqueeInitialized = 'true';

    var duplicateAmount = parseInt(marquee.dataset.marqueeDuplicate || '0', 10);
    if (duplicateAmount > 0) {
      var fragment = document.createDocumentFragment();
      for (var i = 0; i < duplicateAmount; i += 1) {
        fragment.appendChild(content.cloneNode(true));
      }
      scroller.appendChild(fragment);
    }

    requestAnimationFrame(function () {
      var width = content.offsetWidth;
      if (!width) return;

      var speedMultiplier = window.innerWidth < 479 ? 0.25 : window.innerWidth < 991 ? 0.5 : 1;
      var pixelsPerSecond = 80 * speedMultiplier;
      var duration = width / pixelsPerSecond;
      var direction = marquee.dataset.marqueeScrollDirectionTarget === 'right' ? 1 : -1;

      gsap.to(scroller, {
        x: direction === 1 ? width : -width,
        repeat: -1,
        duration: duration,
        ease: 'linear',
        modifiers: {
          x: gsap.utils.unitize(function (value) {
            var numeric = parseFloat(value);
            var wrapped = numeric % width;
            return direction === 1 ? wrapped - width : wrapped;
          })
        }
      });
    });
  });
});
