document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('[data-services-toggle]');
  if (!toggle || typeof gsap === 'undefined') return;

  var buttons = Array.from(toggle.querySelectorAll('[data-toggle-btn]'));
  if (buttons.length < 2) return;

  var panels = Array.from(document.querySelectorAll('[data-services-panel]')).sort(function (a, b) {
    return parseInt(a.dataset.servicesPanel || '0', 10) - parseInt(b.dataset.servicesPanel || '0', 10);
  });
  if (!panels.length) return;

  var ctas = Array.from(document.querySelectorAll('[data-services-cta]')).sort(function (a, b) {
    return parseInt(a.dataset.servicesCta || '0', 10) - parseInt(b.dataset.servicesCta || '0', 10);
  });

  toggle.style.setProperty('--toggle-count', buttons.length);

  var activeIndex = 0;
  var animating = false;

  panels.forEach(function (panel, index) {
    panel.style.display = index === 0 ? 'flex' : 'none';
  });

  if (ctas.length && ctas[0].parentElement) {
    var ctaParent = ctas[0].parentElement;
    ctaParent.style.display = 'grid';
    ctaParent.style.gridTemplateColumns = '1fr';
    ctas.forEach(function (cta) {
      cta.style.gridArea = '1 / 1';
    });
  }

  ctas.forEach(function (cta, index) {
    cta.style.opacity = index === 0 ? '1' : '0';
    cta.style.visibility = index === 0 ? '' : 'hidden';
    cta.style.pointerEvents = index === 0 ? '' : 'none';
  });

  function activateButton(index) {
    toggle.style.setProperty('--toggle-active', index);
    buttons.forEach(function (button, buttonIndex) {
      var active = buttonIndex === index;
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
      button.tabIndex = active ? 0 : -1;
      button.style.color = active ? '#000' : '#828282';
      if (active) {
        button.setAttribute('data-toggle-active', '');
      } else {
        button.removeAttribute('data-toggle-active');
      }
    });
  }

  function switchTo(index) {
    if (index === activeIndex || animating || !panels[index]) return;

    animating = true;

    var direction = index > activeIndex ? 1 : -1;
    var outgoingPanel = panels[activeIndex];
    var incomingPanel = panels[index];
    var outgoingCta = ctas[activeIndex] || null;
    var incomingCta = ctas[index] || null;
    var outgoingCards = Array.from(outgoingPanel.children);
    var incomingCards = Array.from(incomingPanel.children);

    activeIndex = index;
    activateButton(index);

    if (outgoingCta) {
      gsap.to(outgoingCta, {
        opacity: 0,
        y: direction * -10,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: function () {
          outgoingCta.style.visibility = 'hidden';
          outgoingCta.style.pointerEvents = 'none';
          gsap.set(outgoingCta, { clearProps: 'opacity,y' });
        }
      });
    }

    gsap.timeline({
      onComplete: function () {
        outgoingPanel.style.display = 'none';
        gsap.set(outgoingCards, { clearProps: 'all' });

        incomingPanel.style.display = 'flex';
        gsap.set(incomingCards, { opacity: 0, y: direction * 22 });

        gsap.timeline({
          onComplete: function () {
            animating = false;
            if (incomingCta) {
              incomingCta.style.visibility = '';
              incomingCta.style.pointerEvents = '';
              gsap.fromTo(
                incomingCta,
                { opacity: 0, y: direction * 10 },
                { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' }
              );
            }
          }
        }).to(incomingCards, {
          opacity: 1,
          y: 0,
          duration: 0.38,
          stagger: 0.08,
          ease: 'power2.out'
        });
      }
    }).to(outgoingCards, {
      opacity: 0,
      y: direction * -18,
      duration: 0.2,
      stagger: 0.04,
      ease: 'power2.in'
    });
  }

  activateButton(0);

  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () {
      switchTo(index);
    });

    button.addEventListener('keydown', function (event) {
      var direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      if (!direction) return;
      event.preventDefault();
      var nextIndex = (activeIndex + direction + buttons.length) % buttons.length;
      switchTo(nextIndex);
      buttons[nextIndex].focus();
    });
  });
});
