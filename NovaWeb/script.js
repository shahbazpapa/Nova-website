(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;

  function updateHeader() {
    header.classList.toggle('header-visible', window.scrollY > 80);
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
})();
