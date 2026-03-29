/**
 * PORTFOLIO — SCRIPT.JS
 * Full Stack Developer & Digital Marketing Expert
 * GSAP-Powered Cyberpunk Interactions
 */

/* ============================================
   GSAP PLUGIN REGISTRATION
   ============================================ */
gsap.registerPlugin(ScrollTrigger, TextPlugin);

/* ============================================
   GLOBAL STATE
   ============================================ */
const state = {
  preloaderDone: false,
  menuOpen: false,
};

/* ============================================
   CUSTOM CURSOR
   ============================================ */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const trail  = document.getElementById('cursor-trail');
  if (!cursor || !trail) return;

  let trailX = 0, trailY = 0;
  let mouseX = 0, mouseY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth trail
  function animateTrail() {
    trailX += (mouseX - trailX) * 0.18;
    trailY += (mouseY - trailY) * 0.18;
    trail.style.left = trailX + 'px';
    trail.style.top  = trailY + 'px';
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  // Hover states
  const interactives = 'a, button, .skill-tab, .social-icon, input, textarea, [data-tilt]';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactives)) {
      cursor.classList.add('hover');
      trail.classList.add('hover');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactives)) {
      cursor.classList.remove('hover');
      trail.classList.remove('hover');
    }
  });
})();

/* ============================================
   SCROLL PROGRESS
   ============================================ */
(function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled   = window.scrollY;
    const pct = scrollable > 0 ? (scrolled / scrollable) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
})();

/* ============================================
   PRELOADER
   ============================================ */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const preloaderBar  = document.getElementById('preloader-bar');
  const preloaderText = document.getElementById('preloader-text');
  if (!preloader) return;

  const messages = ['BOOT', 'LOAD', 'INIT', 'RDY'];
  let index = 0;
  let progress = 0;

  function cycleMsg() {
    if (index < messages.length) {
      if (preloaderText) preloaderText.textContent = messages[index];
      index++;
    }
  }

  cycleMsg();
  const msgInterval = setInterval(cycleMsg, 500);

  function step() {
    progress += Math.random() * 3.5 + 1;
    if (progress >= 100) {
      progress = 100;
      if (preloaderBar) preloaderBar.style.width = '100%';
      clearInterval(msgInterval);
      if (preloaderText) preloaderText.textContent = 'READY';
      setTimeout(() => {
        if (preloader) preloader.classList.add('done');
        setTimeout(() => {
          if (preloader) preloader.style.display = 'none';
          state.preloaderDone = true;
          initHeroAnimation();
        }, 700);
      }, 500);
      return;
    }
    if (preloaderBar) preloaderBar.style.width = progress + '%';
    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

/* ============================================
   HERO ANIMATION (CINEMATIC ENTRY)
   ============================================ */
function initHeroAnimation() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl
    .fromTo('#hero-badge', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 })
    .fromTo('#hero-title', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.9 }, '-=0.3')
    .fromTo('#hero-subtitle', { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.7 }, '-=0.5')
    .fromTo('#hero-trust', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.4')
    .fromTo('#hero-cta', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
    .fromTo('#hero-stats', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
    .fromTo('#hero-model', { opacity: 0, scale: 0.85, rotationY: -20 }, { opacity: 1, scale: 1, rotationY: 0, duration: 1.2 }, '-=1.1');

  // Start typing animation after hero loads
  tl.call(initTypingAnimation);

  // Animate stat counters
  tl.call(animateCounters);
}

/* ============================================
   TYPING ANIMATION
   ============================================ */
function initTypingAnimation() {
  const el = document.getElementById('typing-text');
  if (!el) return;

  const phrases = [
    'Building scalable web applications...',
    'Engineering high-ROI ad campaigns...',
    'Delivering measurable digital growth...',
    'Securing your digital assets...',
    'Turning ideas into revenue engines...',
  ];

  let phraseIndex = 0;
  let charIndex   = 0;
  let deleting    = false;
  let paused      = false;

  function type() {
    const current = phrases[phraseIndex];

    if (!deleting && charIndex <= current.length) {
      el.textContent = current.slice(0, charIndex++);
    } else if (deleting && charIndex >= 0) {
      el.textContent = current.slice(0, charIndex--);
    }

    if (!deleting && charIndex > current.length) {
      if (!paused) { paused = true; setTimeout(() => { deleting = true; paused = false; }, 2000); }
    } else if (deleting && charIndex < 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      charIndex = 0;
    }

    const speed = deleting ? 40 : 65;
    setTimeout(type, speed);
  }

  type();
}

/* ============================================
   STAT COUNTERS
   ============================================ */
function animateCounters() {
  document.querySelectorAll('.stat-number[data-count]').forEach((el) => {
    const target = parseInt(el.dataset.count, 10);
    gsap.to(el, {
      innerText: target,
      duration: 2,
      ease: 'power2.out',
      snap: { innerText: 1 },
      onUpdate() { el.innerText = Math.round(parseFloat(el.innerText)); },
    });
  });
}

/* ============================================
   NAVBAR
   ============================================ */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  // Scroll behaviour
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // Floating hire & back-to-top
    const floatHire  = document.getElementById('floating-hire');
    const backToTop  = document.getElementById('back-to-top');
    const threshold  = 400;
    if (window.scrollY > threshold) {
      floatHire?.classList.add('visible');
      backToTop?.classList.add('visible');
    } else {
      floatHire?.classList.remove('visible');
      backToTop?.classList.remove('visible');
    }
  }, { passive: true });

  // Hamburger toggle
  hamburger?.addEventListener('click', () => {
    state.menuOpen = !state.menuOpen;
    hamburger.classList.toggle('active', state.menuOpen);
    navLinks?.classList.toggle('open', state.menuOpen);
    document.body.classList.toggle('menu-open', state.menuOpen);
  });

  // Close nav on link click
  navLinks?.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      state.menuOpen = false;
      hamburger?.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  });
})();

/* ============================================
   BACK TO TOP
   ============================================ */
document.getElementById('back-to-top')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================
   SCROLL TRIGGER ANIMATIONS
   ============================================ */
function initScrollAnimations() {
  // ---- ABOUT CARDS ----
  gsap.utils.toArray('.about-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0,
        duration: 0.7,
        delay: i * 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' },
      }
    );
  });

  // ---- ABOUT BIO ----
  gsap.fromTo('.about-bio',
    { opacity: 0, y: 40 },
    {
      opacity: 1, y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.about-bio', start: 'top 85%', toggleActions: 'play none none none' },
    }
  );

  // ---- PROJECTS CARDS ----
  gsap.utils.toArray('.project-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 60 },
      {
        opacity: 1, y: 0,
        duration: 0.7,
        delay: (i % 3) * 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' },
      }
    );
  });

  // ---- SERVICES CARDS ----
  gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0,
        duration: 0.7,
        delay: (i % 3) * 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' },
      }
    );
  });

  // ---- SECTION HEADERS ----
  gsap.utils.toArray('.section-header').forEach((header) => {
    gsap.fromTo(header,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: header, start: 'top 90%', toggleActions: 'play none none none' },
      }
    );
  });

  // ---- CONTACT ITEMS ----
  gsap.utils.toArray('.contact-item').forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, x: -40 },
      {
        opacity: 1, x: 0,
        duration: 0.6,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: item, start: 'top 88%', toggleActions: 'play none none none' },
      }
    );
  });

  gsap.fromTo('.social-links',
    { opacity: 0, x: -30 },
    {
      opacity: 1, x: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.social-links', start: 'top 88%', toggleActions: 'play none none none' },
    }
  );

  // ---- CONTACT FORM ----
  gsap.fromTo('.contact-form',
    { opacity: 0, y: 40 },
    {
      opacity: 1, y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.contact-form', start: 'top 88%', toggleActions: 'play none none none' },
    }
  );

  // ---- CTA BANNER ----
  gsap.fromTo('.cta-banner-content',
    { opacity: 0, scale: 0.95 },
    {
      opacity: 1, scale: 1,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.cta-banner-content', start: 'top 85%', toggleActions: 'play none none none' },
    }
  );
}

/* ============================================
   SKILLS TABS + ANIMATED BARS
   ============================================ */
(function initSkills() {
  const tabs   = document.querySelectorAll('.skill-tab');
  const panels = document.querySelectorAll('.skills-panel');

  function showPanel(tabId) {
    panels.forEach((p) => p.classList.remove('active'));
    tabs.forEach((t) => t.classList.remove('active'));

    const panel = document.getElementById('panel-' + tabId);
    if (!panel) return;
    panel.classList.add('active');
    document.querySelector(`[data-tab="${tabId}"]`)?.classList.add('active');

    // Animate bars in this panel
    gsap.fromTo(panel.querySelectorAll('.skill-item'),
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out' }
    );

    panel.querySelectorAll('.skill-fill').forEach((fill) => {
      const width = fill.dataset.width + '%';
      gsap.to(fill, { width, duration: 1.3, ease: 'power3.out', delay: 0.15 });
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => showPanel(tab.dataset.tab));
  });

  // Trigger skill bars on scroll into view (initial panel)
  ScrollTrigger.create({
    trigger: '.skills',
    start: 'top 70%',
    once: true,
    onEnter() { showPanel('dev'); },
  });
})();

/* ============================================
   MAGNETIC BUTTONS
   ============================================ */
function initMagneticButtons() {
  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width  / 2;
      const y = e.clientY - rect.top  - rect.height / 2;
      gsap.to(btn, { x: x * 0.35, y: y * 0.35, duration: 0.45, ease: 'power3.out' });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    });
  });
}

/* ============================================
   CARD TILT EFFECT
   ============================================ */
function initCardTilt() {
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 2; // -1 to 1
      const y = ((e.clientY - rect.top ) / rect.height - 0.5) * 2; // -1 to 1
      gsap.to(card, {
        rotationY: x * 8,
        rotationX: -y * 8,
        transformPerspective: 800,
        duration: 0.4,
        ease: 'power2.out',
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    });
  });
}

/* ============================================
   PARTICLES.JS INIT
   ============================================ */
function initParticles() {
  if (typeof particlesJS === 'undefined') return;

  particlesJS('particles-js', {
    particles: {
      number: { value: 60, density: { enable: true, value_area: 900 } },
      color: { value: ['#b026ff', '#00d4ff', '#ff00c8', '#00fff7'] },
      shape: { type: 'circle' },
      opacity: { value: 0.5, random: true, anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false } },
      size: { value: 2.5, random: true, anim: { enable: false } },
      line_linked: { enable: true, distance: 140, color: '#00d4ff', opacity: 0.12, width: 1 },
      move: {
        enable: true, speed: 0.9, direction: 'none', random: true,
        straight: false, out_mode: 'out', bounce: false,
      },
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: true, mode: 'repulse' },
        onclick: { enable: true, mode: 'push' },
        resize: true,
      },
      modes: {
        repulse: { distance: 80, duration: 0.4 },
        push: { particles_nb: 3 },
      },
    },
    retina_detect: true,
  });
}

/* ============================================
   CONTACT FORM VALIDATION
   ============================================ */
(function initContactForm() {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  const submitBtn = document.getElementById('submit-btn');
  if (!form) return;

  function showError(inputId, msg) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(inputId + '-error');
    if (input)  input.classList.add('error');
    if (error)  error.textContent = msg;
    // Shake animation
    gsap.fromTo(input, { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)', clearProps: 'x' });
  }

  function clearError(inputId) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(inputId + '-error');
    if (input)  input.classList.remove('error');
    if (error)  error.textContent = '';
  }

  // Live clearing on input
  ['name', 'email', 'subject', 'message'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', () => clearError(id));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name    = document.getElementById('name');
    const email   = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');

    ['name', 'email', 'subject', 'message'].forEach((id) => clearError(id));

    if (!name?.value.trim() || name.value.trim().length < 2) {
      showError('name', 'Please enter your full name (min 2 chars).');
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email?.value.trim() || !emailRegex.test(email.value.trim())) {
      showError('email', 'Please enter a valid email address.');
      valid = false;
    }

    if (!subject?.value.trim() || subject.value.trim().length < 3) {
      showError('subject', 'Please enter a subject (min 3 chars).');
      valid = false;
    }

    if (!message?.value.trim() || message.value.trim().length < 20) {
      showError('message', 'Please write a message with at least 20 characters.');
      valid = false;
    }

    if (!valid) return;

    // Simulate send
    if (submitBtn) {
      submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> <span>Sending...</span>';
      submitBtn.disabled = true;
    }

    setTimeout(() => {
      if (submitBtn) {
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> <span>Send Message</span>';
        submitBtn.disabled = false;
      }
      form.reset();
      if (success) {
        success.classList.add('show');
        gsap.fromTo(success, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' });
        setTimeout(() => {
          gsap.to(success, { opacity: 0, y: -10, duration: 0.4, onComplete() { success.classList.remove('show'); } });
        }, 5000);
      }
    }, 1800);
  });
})();

/* ============================================
   SMOOTH SCROLL FOR ANCHORS
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ============================================
   ACTIVE NAV LINK HIGHLIGHTING
   ============================================ */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function setActive() {
    let current = '';
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 200) {
        current = sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active-link');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active-link');
      }
    });
  }

  window.addEventListener('scroll', setActive, { passive: true });
})();

/* ============================================
   PARALLAX ON HERO
   ============================================ */
(function initParallax() {
  const heroContent = document.querySelector('.hero-content');
  const heroModel   = document.querySelector('.hero-model-wrap');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      if (heroContent) {
        gsap.to(heroContent, { y: scrollY * 0.12, ease: 'none', duration: 0.05, overwrite: 'auto' });
      }
      if (heroModel) {
        gsap.to(heroModel, { y: scrollY * 0.08, ease: 'none', duration: 0.05, overwrite: 'auto' });
      }
    }
  }, { passive: true });
})();

/* ============================================
   ACTIVE NAV LINK STYLE EXTENSION
   ============================================ */
const navStyle = document.createElement('style');
navStyle.textContent = `.nav-link.active-link { color: var(--neon-cyan); }
.nav-link.active-link::after { width: 100%; }`;
document.head.appendChild(navStyle);

/* ============================================
   INIT ON DOM READY
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initScrollAnimations();
  initMagneticButtons();
  initCardTilt();
  initParticles();
});
