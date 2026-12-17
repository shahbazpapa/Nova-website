(function () {
  var header = document.querySelector('.site-header');
  var hero = document.querySelector('.pd-hero');
  if (!header || !hero) return;

  var lastScrollY = window.scrollY;
  function updateHeader() {
    var currentScrollY = window.scrollY;
    var heroRect = hero.getBoundingClientRect();
    var inHero = heroRect.top <= 140 && heroRect.bottom >= 40;

    header.classList.toggle('header-full', inHero);
    header.classList.toggle('header-compact', !inHero);
    header.classList.toggle('header-scroll-down', currentScrollY > lastScrollY);
    header.classList.toggle('header-scroll-up', currentScrollY < lastScrollY);
    header.classList.toggle('header-visible', true);
    lastScrollY = currentScrollY;
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
})();

(function () {
  var lightbox = document.getElementById('photo-lightbox');
  if (!lightbox) return;

  var image = lightbox.querySelector('.lightbox-image');
  var resetButton = lightbox.querySelector('[data-zoom="reset"]');
  var zoom = 1;

  function setZoom(nextZoom) {
    zoom = Math.min(4, Math.max(1, nextZoom));
    image.style.transform = 'scale(' + zoom + ')';
    resetButton.textContent = Math.round(zoom * 100) + '%';
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    setZoom(1);
  }

  document.querySelectorAll('.product-photo').forEach(function (photo) {
    photo.style.cursor = 'zoom-in';
    photo.addEventListener('click', function () {
      image.src = photo.currentSrc || photo.src;
      image.alt = photo.alt || 'Photo preview';
      setZoom(1);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lightbox-open');
      lightbox.querySelector('.lightbox-close').focus();
    });
  });

  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) closeLightbox();
  });
  lightbox.querySelectorAll('[data-zoom]').forEach(function (button) {
    button.addEventListener('click', function () {
      if (button.dataset.zoom === 'in') setZoom(zoom + 0.25);
      if (button.dataset.zoom === 'out') setZoom(zoom - 0.25);
      if (button.dataset.zoom === 'reset') setZoom(1);
    });
  });

  lightbox.addEventListener('wheel', function (event) {
    event.preventDefault();
    setZoom(zoom + (event.deltaY < 0 ? 0.25 : -0.25));
  }, { passive: false });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });
})();

(function () {
  var revealTargets = document.querySelectorAll(
    '.pd-h1, .pd-tag, .pd-intro, .pd-chips, .tex-media, .pd-head, .pd-about, ' +
    '.gallery .photo-placeholder, .pd-card, .tl-step, .pd-split, .pd-cta, ' +
    '.pd-faq, .contact-heading, .contact-form'
  );

  revealTargets.forEach(function (element, index) {
    element.classList.add('reveal');
    if (element.matches('.pd-card, .gallery .photo-placeholder')) {
      element.style.setProperty('--reveal-delay', (index % 5) * 70 + 'ms');
    }
  });

  if (!('IntersectionObserver' in window)) {
    revealTargets.forEach(function (element) {
      element.classList.add('is-visible');
    });
    return;
  }

  var revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(function (element) {
    revealObserver.observe(element);
  });
})();

(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var thanksModal = document.getElementById('thanks-modal');
  var closeThanks = thanksModal ? thanksModal.querySelector('.thanks-modal-close') : null;

  function openThanksModal() {
    if (!thanksModal) return;
    thanksModal.classList.add('is-open');
    thanksModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
  }

  function closeThanksModal() {
    if (!thanksModal) return;
    thanksModal.classList.remove('is-open');
    thanksModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
  }

  if (closeThanks) closeThanks.addEventListener('click', closeThanksModal);
  if (thanksModal) {
    thanksModal.addEventListener('click', function (event) {
      if (event.target === thanksModal) closeThanksModal();
    });
  }
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && thanksModal && thanksModal.classList.contains('is-open')) {
      closeThanksModal();
    }
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var message = [
      'Hello, I am interested in your Nova Texture service.',
      'Name: ' + data.get('name'),
      'Number: ' + data.get('phone'),
      'City: ' + data.get('city'),
      'Message: ' + data.get('message')
    ].join('\n');

    var whatsappUrl = 'https://wa.me/923317453319?text=' + encodeURIComponent(message);
    openThanksModal();
    form.reset();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
})();
