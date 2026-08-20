document.addEventListener('DOMContentLoaded', function () {
  var button = document.querySelector('.top-button_container, .scroll_top');
  if (!button) return;

  button.addEventListener('click', function (event) {
    event.preventDefault();

    if (window.lenis && typeof window.lenis.scrollTo === 'function') {
      window.lenis.scrollTo(0, { duration: 1.2 });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
