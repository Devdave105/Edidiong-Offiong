/* ============================================================
   EDIDIONG OFFIONG — THE LAW AND YOU
   Main JavaScript
============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- SPINNER (4 seconds) ---- */
  const spinner = document.getElementById('spinner-overlay');
  if (spinner) {
    const hide = () => spinner.classList.add('hidden');
    if (document.readyState === 'complete') {
      setTimeout(hide, 4000);
    } else {
      window.addEventListener('load', () => setTimeout(hide, 4000));
    }
  }

  /* ---- NAVBAR SCROLL ---- */
  const navbar  = document.getElementById('navbar');
  const backTop = document.getElementById('back-top');

  const onScroll = () => {
    const y = window.scrollY;
    navbar?.classList.toggle('scrolled', y > 60);
    backTop?.classList.toggle('show', y > 300);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- HAMBURGER + MOBILE MENU ---- */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeBtn   = document.getElementById('mobileClose');

  const openMenu = () => {
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburger?.addEventListener('click', () => {
    hamburger.classList.contains('open') ? closeMenu() : openMenu();
  });

  /* X close button inside menu */
  closeBtn?.addEventListener('click', closeMenu);

  /* Close on any mobile link */
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  /* Close on Escape key */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu?.classList.contains('open')) closeMenu();
  });

  /* ---- SCROLL REVEAL ---- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObs.observe(el));

  /* ---- SMOOTH ANCHOR SCROLL ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---- BACK TO TOP ---- */
  backTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---- YOUTUBE CLICK-TO-PLAY ---- */
  document.querySelectorAll('.yt-wrap').forEach(wrap => {
    const thumb  = wrap.querySelector('.yt-thumb');
    const iframe = wrap.querySelector('iframe');
    if (!thumb || !iframe) return;

    thumb.addEventListener('click', () => {
      const src = iframe.getAttribute('data-src');
      if (src && !iframe.src) {
        iframe.src = src + '?autoplay=1&rel=0&modestbranding=1';
      }
      wrap.classList.add('playing');
    });
  });

  /* ---- CONTACT FORM ---- */
  const contactForm = document.getElementById('contactForm');
  const submitBtn   = document.getElementById('submitBtn');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!submitBtn) return;

    submitBtn.textContent = 'Message Sent';
    submitBtn.style.background = '#1a5c3a';
    submitBtn.style.color = '#fff';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.textContent = 'Send Message';
      submitBtn.style.background = '';
      submitBtn.style.color = '';
      submitBtn.disabled = false;
      contactForm.reset();
    }, 4500);
  });

  /* ---- STAT COUNTER ANIMATION ---- */
  const statNums = document.querySelectorAll('.stat-num[data-target]');
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseFloat(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      const dur    = 1800;
      const start  = performance.now();

      const tick = (now) => {
        const prog = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - prog, 3);
        const val  = target * ease;
        el.textContent = (Number.isInteger(target) ? Math.floor(val) : val.toFixed(0)) + suffix;
        if (prog < 1) requestAnimationFrame(tick);
        else el.textContent = target + suffix;
      };

      requestAnimationFrame(tick);
      counterObs.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => counterObs.observe(el));

});