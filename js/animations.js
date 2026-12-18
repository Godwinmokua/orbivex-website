/* ==========================================================================
   Orbivex Technologies – Loading, Scroll Progress, Reveal, Counters, FAQ,
   Back-to-Top
   ========================================================================== */

(function () {
  'use strict';

  const root = document.documentElement;
  root.classList.add('is-loading');

  /* ------------------------------------------------------------------------
     1. Preloader Control
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  const MIN_LOADING = 650;
  const startTime = performance.now();
  let preloaderHidden = false;

  function hidePreloader() {
    if (preloaderHidden) return;
    preloaderHidden = true;

    const elapsed = performance.now() - startTime;
    const wait = Math.max(0, MIN_LOADING - elapsed);

    setTimeout(function () {
      if (preloader) {
        preloader.classList.add('hidden');
        setTimeout(function () {
          if (preloader && preloader.parentNode) preloader.remove();
        }, 700);
      }
      root.classList.remove('is-loading');
    }, wait);
  }

  if (document.readyState === 'complete') {
    hidePreloader();
  } else {
    window.addEventListener('load', hidePreloader);
    setTimeout(hidePreloader, 3500); // safety fallback
  }

  /* ------------------------------------------------------------------------
     2. Scroll Progress Bar
     ------------------------------------------------------------------------ */
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.appendChild(progressBar);

  function updateProgress() {
    const scrollTop = root.scrollTop || document.body.scrollTop;
    const scrollHeight = root.scrollHeight - root.clientHeight;
    const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  /* ------------------------------------------------------------------------
     3. Scroll Reveal (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('[data-reveal]');

  // Stagger children inside reveal groups
  document.querySelectorAll('[data-reveal-group]').forEach(function (group) {
    Array.from(group.children).forEach(function (child, index) {
      if (child.hasAttribute('data-reveal')) {
        child.style.transitionDelay = index * 70 + 'ms';
      }
    });
  });

  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('revealed');
    });
  }

  /* ------------------------------------------------------------------------
     4. Animated Counters
     ------------------------------------------------------------------------ */
  const counters = document.querySelectorAll('[data-counter]');

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-counter'));
    if (isNaN(target)) return;

    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = parseInt(el.getAttribute('data-duration') || '1400', 10);
    const decimals = target % 1 !== 0 ? 1 : 0;
    const t0 = performance.now();

    function tick(now) {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const value = target * eased;
      el.textContent = prefix + value.toFixed(decimals) + suffix;

      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = prefix + target.toFixed(decimals) + suffix;
      }
    }

    requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window && counters.length) {
    const counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     5. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    const button = item.querySelector('.faq-question');
    if (!button) return;

    button.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');
      const list = item.parentElement;

      if (list) {
        list.querySelectorAll('.faq-item.open').forEach(function (openItem) {
          if (openItem !== item) {
            openItem.classList.remove('open');
            const openBtn = openItem.querySelector('.faq-question');
            if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
          }
        });
      }

      item.classList.toggle('open', !isOpen);
      button.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ------------------------------------------------------------------------
     6. Back-to-Top Button
     ------------------------------------------------------------------------ */
  const backTop = document.createElement('button');
  backTop.type = 'button';
  backTop.className = 'back-to-top';
  backTop.setAttribute('aria-label', 'Back to top');
  backTop.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';

  document.body.appendChild(backTop);

  backTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function toggleBackTop() {
    const scrollY = window.scrollY || root.scrollTop;
    if (scrollY > 420) {
      backTop.classList.add('show');
    } else {
      backTop.classList.remove('show');
    }
  }

  window.addEventListener('scroll', toggleBackTop, { passive: true });
  toggleBackTop();
})();