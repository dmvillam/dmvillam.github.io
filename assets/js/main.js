(function () {
  var revealItems = document.querySelectorAll('[data-reveal]');
  if (!revealItems.length) return;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var delay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10);
      el.style.setProperty('--reveal-delay', delay + 'ms');
      el.classList.add('is-visible');
      observer.unobserve(el);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
  revealItems.forEach(function (el) { observer.observe(el); });
})();

document.getElementById('contact-form-desktop')?.addEventListener('submit', function (e) {
  e.preventDefault();
  var status = document.getElementById('contact-status-desktop');
  if (status) {
    status.classList.remove('hidden');
  }
});
