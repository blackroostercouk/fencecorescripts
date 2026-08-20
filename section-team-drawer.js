(function () {
  var overlay = document.getElementById('team-drawer-overlay');
  var panel = document.getElementById('team-drawer-panel');
  var closeButton = document.getElementById('team-drawer-close');
  var drawerPhoto = document.getElementById('team-drawer-photo');
  var drawerName = document.getElementById('team-drawer-name');
  var drawerJob = document.getElementById('team-drawer-job');
  var drawerBio = document.getElementById('team-drawer-bio');
  var drawerLinkedin = document.getElementById('team-drawer-linkedin');

  if (
    !overlay ||
    !panel ||
    !drawerPhoto ||
    !drawerName ||
    !drawerJob ||
    !drawerBio ||
    !drawerLinkedin ||
    typeof gsap === 'undefined'
  ) {
    return;
  }

  function openDrawer(card) {
    var nameNode = card.querySelector('.team_card_name');
    var titleNode = card.querySelector('.team_card_title');
    var imageNode = card.querySelector('.team_card_img');
    var hiddenNodes = card.querySelectorAll('.team_hidden');
    var bio = hiddenNodes[0] ? hiddenNodes[0].textContent.trim() : '';
    var linkedin = hiddenNodes[1] ? hiddenNodes[1].textContent.trim() : '';

    drawerName.textContent = nameNode ? nameNode.textContent.trim() : '';
    drawerJob.textContent = titleNode ? titleNode.textContent.trim() : '';
    drawerBio.textContent = bio;

    if (imageNode && imageNode.src && !imageNode.src.endsWith('#')) {
      drawerPhoto.src = imageNode.src;
      drawerPhoto.style.display = 'block';
    } else {
      drawerPhoto.style.display = 'none';
    }

    if (linkedin && linkedin !== 'linkedin' && linkedin.indexOf('http') === 0) {
      drawerLinkedin.href = linkedin;
      drawerLinkedin.style.display = 'inline-flex';
    } else {
      drawerLinkedin.style.display = 'none';
    }

    overlay.style.display = 'block';
    gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' });
    gsap.fromTo(panel, { x: '100%' }, { x: '0%', duration: 0.5, ease: 'power2.out' });
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    gsap.to(panel, { x: '100%', duration: 0.4, ease: 'power2.in' });
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.4,
      ease: 'power2.in',
      onComplete: function () {
        overlay.style.display = 'none';
        document.body.style.overflow = '';
      }
    });
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest('.team_card_plus');
    if (button) {
      var card = button.closest('.team_card');
      if (card) openDrawer(card);
      return;
    }

    if (overlay.style.display === 'block' && !event.target.closest('#team-drawer-panel')) {
      closeDrawer();
    }
  });

  if (closeButton) {
    closeButton.addEventListener('click', closeDrawer);
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && overlay.style.display === 'block') {
      closeDrawer();
    }
  });
})();
