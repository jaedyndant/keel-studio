/* ═══════════════════════════════════════════
   KEEL STUDIO — Main JavaScript
   Scroll animations, parallax, nav, cursors
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Page Loader ──────────────────────────
  const loader = document.querySelector('.loader');
  if (loader) {
    setTimeout(() => loader.classList.add('done'), 1400);
  }

  // ── Nav scroll behavior ──────────────────
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav__toggle');
  const links = document.querySelector('.nav__links');

  if (nav) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      nav.classList.toggle('scrolled', y > 60);
      lastScroll = y;
    }, { passive: true });
  }

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
      document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
    });

    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        toggle.classList.remove('open');
        links.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ── Active nav link ──────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ── Skip animations if reduced motion ───
  if (prefersReducedMotion) {
    document.querySelectorAll('.reveal-up, .stagger > *, .img-reveal, .reveal-line').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.classList.add('in', 'revealed');
      if (el.querySelector('span')) {
        el.querySelector('span').style.transform = 'none';
      }
    });
    return;
  }

  // ── Intersection Observer — reveal ───────
  const observerOptions = {
    threshold: 0.05,
    rootMargin: '0px 0px -20px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      entry.target.classList.toggle('in', entry.isIntersecting);
    });
  }, observerOptions);

  document.querySelectorAll('.reveal-up, .stagger').forEach(el => {
    revealObserver.observe(el);
  });

  // ── Image reveal observer ────────────────
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      entry.target.classList.toggle('revealed', entry.isIntersecting);
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

  document.querySelectorAll('.img-reveal').forEach(el => {
    imgObserver.observe(el);
  });

  // ── Line reveal observer ─────────────────
  const lineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      entry.target.classList.toggle('in', entry.isIntersecting);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.reveal-line').forEach(el => {
    lineObserver.observe(el);
  });

  // ── Parallax on images ───────────────────
  const parallaxElements = document.querySelectorAll('.parallax-img img');
  if (parallaxElements.length > 0) {
    const handleParallax = () => {
      parallaxElements.forEach(img => {
        const container = img.parentElement;
        const rect = container.getBoundingClientRect();
        const windowH = window.innerHeight;

        if (rect.top < windowH && rect.bottom > 0) {
          const progress = (windowH - rect.top) / (windowH + rect.height);
          const translate = (progress - 0.5) * -60;
          img.style.transform = `translateY(${translate}px)`;
        }
      });
    };

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleParallax();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    handleParallax();
  }

  // ── Animated counters ────────────────────
  const counters = document.querySelectorAll('.counter[data-target]');
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
          entry.target.dataset.counted = 'true';
          animateCounter(entry.target);
        }
        // Keep counted value when scrolling away
      });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // ── Custom cursor ────────────────────────
  const cursor = document.querySelector('.cursor');
  if (cursor && window.innerWidth > 768) {
    let cursorX = 0, cursorY = 0;
    let currentX = 0, currentY = 0;

    document.addEventListener('mousemove', (e) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
    });

    function updateCursor() {
      currentX += (cursorX - currentX) * 0.12;
      currentY += (cursorY - currentY) * 0.12;
      cursor.style.left = currentX + 'px';
      cursor.style.top = currentY + 'px';
      requestAnimationFrame(updateCursor);
    }
    updateCursor();

    // Expand on interactive elements
    document.querySelectorAll('a, button, .product-card, .journal-card').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('expanded'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('expanded'));
    });
  }

  // ── Page transitions ─────────────────────
  const transition = document.querySelector('.page-transition');
  if (transition) {
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (href && !href.startsWith('#') && !href.startsWith('http') && !href.startsWith('mailto')) {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          transition.style.transformOrigin = 'bottom';
          transition.style.transform = 'scaleY(1)';
          transition.style.transition = 'transform 0.5s cubic-bezier(0.65, 0, 0.35, 1)';
          setTimeout(() => {
            window.location.href = href;
          }, 500);
        });
      }
    });

    // Entry animation
    window.addEventListener('pageshow', () => {
      transition.style.transformOrigin = 'top';
      transition.style.transform = 'scaleY(0)';
      transition.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.1s';
    });
  }

  // ── Smooth scroll for anchor links ───────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ── Collection filter ────────────────────
  const filterBtns = document.querySelectorAll('.collection-filters button');
  const productCards = document.querySelectorAll('.product-card[data-category]');

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        productCards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = '';
            requestAnimationFrame(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => { card.style.display = 'none'; }, 400);
          }
        });
      });
    });
  }

  // ── Contact form validation ──────────────
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.btn--filled');
      if (btn) {
        btn.textContent = 'Message sent';
        btn.style.background = 'var(--sage)';
        setTimeout(() => {
          btn.textContent = 'Send message';
          btn.style.background = '';
          form.reset();
        }, 3000);
      }
    });
  }

  // ── Magnetic hover on buttons ────────────
  document.querySelectorAll('.btn--filled').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
      btn.style.transition = 'transform 0.4s var(--ease-out)';
    });

    btn.addEventListener('mouseenter', () => {
      btn.style.transition = 'none';
    });
  });
});
