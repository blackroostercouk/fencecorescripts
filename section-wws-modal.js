(function () {
  var overlay = document.getElementById('wws-modal-overlay');
  var modal = document.querySelector('.wws_modal');
  var title = document.getElementById('wws-modal-title');
  var body = document.getElementById('wws-modal-body');
  var isOpen = false;

  if (!overlay || !modal || !title || !body || typeof gsap === 'undefined') return;

  function show(modalTitle, modalHtml) {
    gsap.killTweensOf(overlay);
    gsap.killTweensOf(modal);

    isOpen = true;
    title.textContent = modalTitle;
    body.innerHTML = modalHtml;
    overlay.style.display = 'block';
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
    gsap.fromTo(modal, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' });
  }

  function hide() {
    if (!isOpen) return;

    isOpen = false;
    gsap.killTweensOf(overlay);
    gsap.killTweensOf(modal);

    gsap.to(overlay, {
      opacity: 0,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: function () {
        overlay.style.display = 'none';
        document.body.style.overflow = '';
      }
    });

    gsap.to(modal, {
      opacity: 0,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: function () {
        modal.style.display = 'none';
      }
    });
  }

  overlay.style.display = 'none';
  modal.style.display = 'none';

  document.addEventListener('click', function (event) {
    var pill = event.target.closest('.wws_pill');
    if (pill) {
      var textNode = pill.querySelector('.wws_pill_text');
      var dataNode = pill.querySelector('.wws_pill_data');
      show(textNode ? textNode.textContent.trim() : '', dataNode ? dataNode.innerHTML : '');
      return;
    }

    if (!isOpen) return;
    if (event.target.closest('#wws-modal-close')) {
      hide();
      return;
    }
    if (!event.target.closest('.wws_modal')) {
      hide();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') hide();
  });
})();
