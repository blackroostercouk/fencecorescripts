document.addEventListener('DOMContentLoaded', function () {
  var scrollElement = document.querySelector('.compare_scroll');
  var shadow = document.querySelector('.compare_scroll_shadow');
  if (!scrollElement || !shadow) return;

  function updateShadow() {
    var atEnd = scrollElement.scrollLeft + scrollElement.clientWidth >= scrollElement.scrollWidth - 2;
    var isEmpty = scrollElement.scrollWidth <= scrollElement.clientWidth;
    shadow.style.opacity = atEnd || isEmpty ? '0' : '1';
  }

  scrollElement.addEventListener('scroll', updateShadow);
  window.addEventListener('resize', updateShadow);
  updateShadow();
});
