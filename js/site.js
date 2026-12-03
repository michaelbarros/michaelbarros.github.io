(function () {
  var mainNav = document.getElementById('mainNav');
  if (!mainNav) return;

  var navbarCollapse = document.getElementById('navbarResponsive');
  var navLinks = navbarCollapse ? navbarCollapse.querySelectorAll('.nav-link') : [];

  function updateNavState() {
    if (window.scrollY > 24) {
      mainNav.classList.add('navbar-scrolled');
    } else {
      mainNav.classList.remove('navbar-scrolled');
    }
  }

  updateNavState();
  window.addEventListener('scroll', updateNavState);

  Array.prototype.forEach.call(navLinks, function (link) {
    link.addEventListener('click', function () {
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        $(navbarCollapse).collapse('hide');
      }
    });
  });

})();

// Scroll entrance animations
(function () {
  if (!('IntersectionObserver' in window)) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.scroll-reveal').forEach(function (el) {
    observer.observe(el);
  });
})();
