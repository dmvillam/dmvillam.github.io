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

(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('click', function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    var link = event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (!link || link.hasAttribute('download')) return;
    if (link.target && link.target !== '_self') return;

    var href = link.getAttribute('href') || '';
    if (href.charAt(0) !== '#' || href.length < 2) return;

    var id;
    try {
      id = decodeURIComponent(href.slice(1));
    } catch (error) {
      return;
    }

    var target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  });
})();

(function () {
  var form = document.getElementById('contact-form-desktop');
  var status = document.getElementById('contact-status-desktop');
  if (!form || !status) return;

  var submitButton = form.querySelector('button[type="submit"]');
  var submitLabel = submitButton ? submitButton.querySelector('span') : null;
  var defaultLabel = submitLabel ? submitLabel.textContent : '';
  var endpoint = form.getAttribute('action') || 'https://api.web3forms.com/submit';
  var messages = {
    sending: form.getAttribute('data-msg-sending') || 'Enviando mensaje…',
    success: form.getAttribute('data-msg-success') || '¡Mensaje enviado!',
    error: form.getAttribute('data-msg-error') || 'No se pudo enviar. Inténtalo de nuevo.'
  };

  function showStatus(message, isError) {
    status.textContent = message;
    status.classList.remove('hidden', 'text-dark-secondary', 'text-dark-primary');
    status.classList.add(isError ? 'text-dark-primary' : 'text-dark-secondary');
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (form.dataset.sending === 'true') return;

    form.dataset.sending = 'true';
    if (submitButton) submitButton.disabled = true;
    if (submitLabel) submitLabel.textContent = messages.sending;
    status.classList.add('hidden');

    try {
      var payload = Object.fromEntries(new FormData(form).entries());
      var response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });
      var result = await response.json().catch(function () { return {}; });

      if (response.ok && result.success) {
        form.reset();
        showStatus(messages.success, false);
      } else {
        showStatus(messages.error, true);
      }
    } catch (error) {
      showStatus(messages.error, true);
    } finally {
      form.dataset.sending = 'false';
      if (submitButton) submitButton.disabled = false;
      if (submitLabel) submitLabel.textContent = defaultLabel;
    }
  });
})();
