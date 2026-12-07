'use strict';
document.documentElement.classList.add('js');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
if (menuToggle && navigation) {
  menuToggle.hidden = false;
  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  };
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });
  window.matchMedia('(min-width: 801px)').addEventListener('change', closeMenu);
}
document.querySelector('#year').textContent = String(new Date().getFullYear());

// Quiet scroll reveals. CSS shows everything immediately for reduced-motion users.
const revealed = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  revealed.forEach(el => observer.observe(el));
} else {
  revealed.forEach(el => el.classList.add('is-visible'));
}

// Inquiry form (contact page). Works as a normal form post without JavaScript;
// with JavaScript it submits in place and shows the result.
const form = document.querySelector('[data-inquiry-form]');
if (form) {
  // Preselect the interest when arriving from a service link (?interest=Buying)
  const interest = new URLSearchParams(location.search).get('interest');
  const select = form.querySelector('select[name="interest"]');
  if (interest && select) {
    const key = interest.toLowerCase().slice(0, 5);
    const match = [...select.options].find(o => o.text.toLowerCase().startsWith(key));
    if (match) select.value = match.value;
  }

  const status = form.querySelector('.form-status');
  const showStatus = (message, kind) => {
    status.textContent = message;
    status.dataset.kind = kind;
    status.hidden = false;
  };

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (form.hasAttribute('data-disabled')) return;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      showStatus(status.dataset.success, 'success');
    } catch {
      showStatus(status.dataset.error, 'error');
    } finally {
      button.disabled = false;
    }
  });
}
