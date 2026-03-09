/* =====================================================
   BARBER SHOP ROMA — script.js
   Funcionalidades: Loader, Custom Cursor, Nav Scroll,
   Mobile Menu, Scroll Reveal, Parallax Hero,
   Counter Animation, Burger Menu
===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------
     1. LOADER
  -------------------------------------------------- */
  const loader = document.getElementById('loader');
  
  // Ocultar loader después de la animación
  setTimeout(() => {
    loader.classList.add('done');
    // Activar Hero después del loader
    document.getElementById('hero').classList.add('ready');
  }, 2000);


  /* --------------------------------------------------
     2. CUSTOM CURSOR (solo en desktop)
  -------------------------------------------------- */
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  if (window.innerWidth > 768) {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top  = mouseY + 'px';
    });

    // Seguimiento suave del follower con requestAnimationFrame
    function animateCursor() {
      followerX += (mouseX - followerX) * 0.14;
      followerY += (mouseY - followerY) * 0.14;
      follower.style.left = followerX + 'px';
      follower.style.top  = followerY + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover en links y botones → agrandar follower
    const hoverEls = document.querySelectorAll('a, button, .service-card, .gal-item');
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', () => follower.classList.add('hover'));
      el.addEventListener('mouseleave', () => follower.classList.remove('hover'));
    });

    // Ocultar cursor fuera de la ventana
    document.addEventListener('mouseleave', () => {
      cursor.classList.add('hidden');
      follower.classList.add('hidden');
    });
    document.addEventListener('mouseenter', () => {
      cursor.classList.remove('hidden');
      follower.classList.remove('hidden');
    });
  }


  /* --------------------------------------------------
     3. NAVBAR — scroll effect
  -------------------------------------------------- */
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
  }, { passive: true });


  /* --------------------------------------------------
     4. MOBILE MENU
  -------------------------------------------------- */
  const burgerBtn     = document.getElementById('burgerBtn');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const mobileClose   = document.getElementById('mobileClose');
  const mobLinks      = document.querySelectorAll('.mob-link, .mob-cta');

  function openMenu() {
    mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  burgerBtn.addEventListener('click', openMenu);
  mobileClose.addEventListener('click', closeMenu);
  mobLinks.forEach(link => link.addEventListener('click', closeMenu));

  // Cerrar con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });


  /* --------------------------------------------------
     5. SCROLL REVEAL — Intersection Observer
  -------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // solo una vez
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealEls.forEach(el => revealObserver.observe(el));


  /* --------------------------------------------------
     6. PARALLAX HERO
  -------------------------------------------------- */
  const heroBg = document.querySelector('.hero-bg');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight && heroBg) {
      heroBg.style.transform = `translateY(${scrollY * 0.3}px)`;
    }
  }, { passive: true });


  /* --------------------------------------------------
     7. COUNTER ANIMATION — Estadísticas hero
  -------------------------------------------------- */
  function animateCounter(el, target, duration = 1800, suffix = '') {
    let start = null;
    const isDecimal = String(target).includes('.');

    function step(timestamp) {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      el.textContent = isDecimal
        ? current.toFixed(1) + suffix
        : Math.floor(current) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // Observar el badge de calificación del hero
  const heroBadge = document.getElementById('heroBadge');
  let badgeCounted = false;

  if (heroBadge) {
    const badgeObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !badgeCounted) {
        badgeCounted = true;
        // Animar el score en el rating hero
        const ratingBig = document.querySelector('.rating-big');
        if (ratingBig) animateCounter(ratingBig, 4.8, 1600);
      }
    }, { threshold: 0.5 });
    badgeObserver.observe(heroBadge);
  }


  /* --------------------------------------------------
     8. RATING BARS ANIMATION
  -------------------------------------------------- */
  const rbarFills = document.querySelectorAll('.rbar-fill');

  const rbarObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      // Las barras ya tienen sus widths en el HTML; 
      // reseteamos y re-animamos con CSS transition
      rbarFills.forEach(bar => {
        const targetWidth = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => { bar.style.width = targetWidth; }, 100);
      });
      rbarObserver.disconnect();
    }
  }, { threshold: 0.4 });

  if (rbarFills.length > 0) {
    rbarObserver.observe(rbarFills[0].closest('.rating-hero') || document.body);
  }


  /* --------------------------------------------------
     9. SMOOTH SCROLL para links internos
  -------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });


  /* --------------------------------------------------
     10. TICKER — duplicar para loop continuo
  -------------------------------------------------- */
  const tickerTrack = document.querySelector('.ticker-track');
  if (tickerTrack) {
    // Ya está duplicado en HTML, solo asegurar que funcione
    // Pausar al hover
    tickerTrack.parentElement.addEventListener('mouseenter', () => {
      tickerTrack.style.animationPlayState = 'paused';
    });
    tickerTrack.parentElement.addEventListener('mouseleave', () => {
      tickerTrack.style.animationPlayState = 'running';
    });
  }


  /* --------------------------------------------------
     11. GALERÍA — efecto de entrada escalonado
  -------------------------------------------------- */
  const galItems = document.querySelectorAll('.gal-item');
  const galObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        galObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  galItems.forEach(item => galObserver.observe(item));


  /* --------------------------------------------------
     12. ACTIVE NAV LINK en scroll
  -------------------------------------------------- */
  const sections    = document.querySelectorAll('section[id]');
  const navAnchors  = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchors.forEach(a => {
          a.style.opacity = a.getAttribute('href') === `#${id}` ? '1' : '0.65';
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => sectionObserver.observe(s));


  /* --------------------------------------------------
     13. HERO TITLE — magnetic parallax on mousemove
  -------------------------------------------------- */
  const heroTitle = document.getElementById('heroTitle');
  const heroSection = document.getElementById('hero');

  if (heroTitle && heroSection && window.innerWidth > 768) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect  = heroSection.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const dx = (e.clientX - rect.left - centerX) / centerX;
      const dy = (e.clientY - rect.top  - centerY) / centerY;
      heroTitle.style.transform = `translate(${dx * 8}px, ${dy * 4}px)`;
    });
    heroSection.addEventListener('mouseleave', () => {
      heroTitle.style.transform = 'translate(0, 0)';
      heroTitle.style.transition = 'transform 0.6s ease';
    });
  }


  /* --------------------------------------------------
     14. SERVICE CARDS — tilt 3D suave
  -------------------------------------------------- */
  const serviceCards = document.querySelectorAll('.service-card');

  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
    });
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease';
    });
  });


  /* --------------------------------------------------
     15. BOTÓN FLOTANTE — hide on footer overlap
  -------------------------------------------------- */
  const floatBtns = document.querySelector('.float-btns');
  const footerEl  = document.getElementById('footer');

  if (floatBtns && footerEl) {
    window.addEventListener('scroll', () => {
      const footerTop = footerEl.getBoundingClientRect().top;
      floatBtns.style.opacity = footerTop < window.innerHeight ? '0' : '1';
      floatBtns.style.pointerEvents = footerTop < window.innerHeight ? 'none' : 'all';
    }, { passive: true });
  }


  /* --------------------------------------------------
     16. LOG — confirmación de carga
  -------------------------------------------------- */
  console.log('%c✂ Barber Shop Roma — Sitio cargado correctamente', 
    'color: #C9A84C; font-size: 14px; font-weight: bold; padding: 8px;');

}); // end DOMContentLoaded