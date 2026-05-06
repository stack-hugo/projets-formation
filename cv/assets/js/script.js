(() => {
  'use strict';

  /* ===== Année dynamique footer ===== */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ===== Header au scroll ===== */
  const header = document.querySelector('header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ===== Menu burger mobile ===== */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('nav-menu');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    });

    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ===== Lien actif au scroll ===== */
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  const setActive = () => {
    const pos = window.scrollY + 120;
    let current = '';
    sections.forEach(sec => {
      if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
        current = sec.id;
      }
    });
    navItems.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  /* ===== Reveal au scroll (IntersectionObserver) ===== */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  /* ===== Animation des barres de compétences ===== */
  const bars = document.querySelectorAll('.bar-fill');
  if ('IntersectionObserver' in window && bars.length) {
    const barIO = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const fill = e.target.dataset.fill || 0;
          e.target.style.width = `${fill}%`;
          barIO.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    bars.forEach(b => barIO.observe(b));
  } else {
    bars.forEach(b => { b.style.width = `${b.dataset.fill || 0}%`; });
  }

  /* ===== Validation + envoi du formulaire (mailto fallback) ===== */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  if (form && status && submitBtn) {
    const fields = form.querySelectorAll('input, textarea');

    fields.forEach(f => {
      f.addEventListener('input', () => f.classList.remove('invalid'));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.classList.remove('error');
      status.textContent = '';

      let valid = true;
      fields.forEach(f => {
        if (!f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value))) {
          f.classList.add('invalid');
          valid = false;
        }
      });

      if (!valid) {
        status.classList.add('error');
        status.textContent = 'Merci de remplir correctement tous les champs.';
        return;
      }

      const data = new FormData(form);
      const subject = encodeURIComponent(data.get('subject') || 'Contact via portfolio');
      const body = encodeURIComponent(
        `Bonjour Hugo,\n\n${data.get('message')}\n\n— ${data.get('firstname')} ${data.get('lastname')}\n${data.get('email')}`
      );

      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';
      submitBtn.textContent = '✓ Message prêt à envoyer';
      status.textContent = 'Ouverture de votre client mail...';

      window.location.href = `mailto:hugodegueldre03@gmail.com?subject=${subject}&body=${body}`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.textContent = originalText;
        status.textContent = '';
        form.reset();
      }, 3500);
    });
  }
})();
