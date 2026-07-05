/* ═══════════════════════════════════════════════════════════
   SHREYASH DATTATRAY DESAI — PORTFOLIO SCRIPTS
   Premium Animations & Interactions
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ────────────────────────────────────────────
   1. LOADING SCREEN
   ──────────────────────────────────────────── */
(function initLoader() {
  const loader = document.getElementById('loader');
  const bar    = document.getElementById('loaderBar');
  if (!loader || !bar) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 18 + 4;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
        initAll(); // kick off all other modules after load
      }, 400);
    }
    bar.style.width = Math.min(progress, 100) + '%';
  }, 80);

  document.body.style.overflow = 'hidden';
})();

/* ────────────────────────────────────────────
   2. MASTER INIT (called after loader)
   ──────────────────────────────────────────── */
function initAll() {
  initCursor();
  initMouseBlob();
  initParticles();
  initTypingEffect();
  initScrollReveal();
  initActiveNav();
  initSkillBars();
  initCounters();
  initMagneticButtons();
  initMobileMenu();
  initContactForm();
  initSmoothScroll();
}

/* ────────────────────────────────────────────
   3. CUSTOM CURSOR
   ──────────────────────────────────────────── */
function initCursor() {
  const cursor      = document.getElementById('cursor');
  const cursorTrail = document.getElementById('cursorTrail');
  if (!cursor || !cursorTrail) return;

  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth trailing cursor
  function animateTrail() {
    trailX += (mouseX - trailX) * 0.12;
    trailY += (mouseY - trailY) * 0.12;
    cursorTrail.style.left = trailX + 'px';
    cursorTrail.style.top  = trailY + 'px';
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  // Hover states
  const hoverEls = document.querySelectorAll('a, button, .glass-card, .nav-item, .magnetic-btn, input, textarea, .skill-bar-item, .project-card, .stat-card');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hovering');
      cursorTrail.classList.add('hovering');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovering');
      cursorTrail.classList.remove('hovering');
    });
  });
}

/* ────────────────────────────────────────────
   4. MOUSE BLOB
   ──────────────────────────────────────────── */
function initMouseBlob() {
  const blob = document.getElementById('mouseBlob');
  if (!blob) return;

  let bx = window.innerWidth / 2;
  let by = window.innerHeight / 2;
  let tx = bx, ty = by;

  document.addEventListener('mousemove', (e) => {
    tx = e.clientX;
    ty = e.clientY;
  });

  function animateBlob() {
    bx += (tx - bx) * 0.06;
    by += (ty - by) * 0.06;
    blob.style.left = bx + 'px';
    blob.style.top  = by + 'px';
    requestAnimationFrame(animateBlob);
  }
  animateBlob();
}

/* ────────────────────────────────────────────
   5. PARTICLE CANVAS
   ──────────────────────────────────────────── */
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const resize = () => {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const PARTICLE_COUNT = 80;
  const particles = [];
  const colors = ['rgba(139,92,246,', 'rgba(6,182,212,', 'rgba(236,72,153,'];

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x     = Math.random() * canvas.width;
      this.y     = Math.random() * canvas.height;
      this.size  = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.opacity = Math.random() * 0.5 + 0.1;
      this.opacityDir = (Math.random() - 0.5) * 0.006;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.opacity += this.opacityDir;
      if (this.opacity <= 0.05 || this.opacity >= 0.65) this.opacityDir *= -1;
      if (this.x < -10) this.x = canvas.width + 10;
      if (this.x > canvas.width + 10) this.x = -10;
      if (this.y < -10) this.y = canvas.height + 10;
      if (this.y > canvas.height + 10) this.y = -10;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.opacity + ')';
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  // Connection lines
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const alpha = (1 - dist / 130) * 0.12;
          ctx.strokeStyle = `rgba(139,92,246,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }
  animate();
}

/* ────────────────────────────────────────────
   6. TYPING EFFECT
   ──────────────────────────────────────────── */
function initTypingEffect() {
  const el = document.getElementById('typedText');
  if (!el) return;

  const phrases = [
    'Future Software Engineer',
    'Community Leader',
    'Tech Explorer',
    'AI & IoT Enthusiast',
    'AWS Cloud Captain',
    'WordCamp Organizer',
  ];

  let phraseIndex = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  let typingSpeed = 80;

  function type() {
    const current = phrases[phraseIndex];

    if (!isDeleting) {
      el.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isDeleting  = true;
        typingSpeed = 2200; // pause at end
      } else {
        typingSpeed = Math.random() * 40 + 60;
      }
    } else {
      el.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
      if (charIndex === 0) {
        isDeleting  = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 400;
      }
    }
    setTimeout(type, typingSpeed);
  }
  type();
}

/* ────────────────────────────────────────────
   7. SCROLL REVEAL
   ──────────────────────────────────────────── */
function initScrollReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* ────────────────────────────────────────────
   8. ACTIVE NAV (sidebar highlight)
   ──────────────────────────────────────────── */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-item[data-section]');
  if (!sections.length || !navItems.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(item => item.classList.remove('active'));
        const active = document.querySelector(`.nav-item[data-section="${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.45 });

  sections.forEach(s => observer.observe(s));
}

/* ────────────────────────────────────────────
   9. SKILL BARS
   ──────────────────────────────────────────── */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar   = entry.target;
        const width = bar.getAttribute('data-width');
        setTimeout(() => { bar.style.width = width + '%'; }, 200);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}

/* ────────────────────────────────────────────
   10. ANIMATED COUNTERS
   ──────────────────────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        animateCounter(el, 0, target, suffix, 1800);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el, start, end, suffix, duration) {
  const startTime = performance.now();
  function update(currentTime) {
    const elapsed  = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = Math.floor(start + (end - start) * eased);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = end + suffix;
  }
  requestAnimationFrame(update);
}

/* ────────────────────────────────────────────
   11. MAGNETIC BUTTONS
   ──────────────────────────────────────────── */
function initMagneticButtons() {
  const buttons = document.querySelectorAll('.magnetic-btn');

  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect    = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top  + rect.height / 2;
      const deltaX  = (e.clientX - centerX) * 0.28;
      const deltaY  = (e.clientY - centerY) * 0.28;
      btn.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
      btn.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
      setTimeout(() => { btn.style.transition = ''; }, 400);
    });
  });
}

/* ────────────────────────────────────────────
   12. MOBILE MENU
   ──────────────────────────────────────────── */
function initMobileMenu() {
  const openBtn  = document.getElementById('mobileMenuBtn');
  const closeBtn = document.getElementById('menuClose');
  const menu     = document.getElementById('mobileFullMenu');
  if (!openBtn || !closeBtn || !menu) return;

  const open = () => {
    menu.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    menu.classList.remove('open');
    document.body.style.overflow = '';
  };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);

  menu.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', close);
  });
}

/* ────────────────────────────────────────────
   13. CONTACT FORM
   ──────────────────────────────────────────── */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const btn     = document.getElementById('sendMsgBtn');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    btn.disabled    = true;
    btn.innerHTML   = '<span>Sending...</span>';

    // Simulated send (replace with real endpoint)
    setTimeout(() => {
      form.reset();
      btn.disabled  = false;
      btn.innerHTML = '<span>Send Message</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/></svg>';
      if (success) {
        success.style.display = 'block';
        setTimeout(() => { success.style.display = 'none'; }, 5000);
      }
    }, 1800);
  });
}

/* ────────────────────────────────────────────
   14. SMOOTH SCROLL
   ──────────────────────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = 0;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ────────────────────────────────────────────
   15. FLOATING CARDS MOUSE PARALLAX (Hero)
   ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero-section');
  if (!hero) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x    = (e.clientX - rect.left) / rect.width  - 0.5;
    const y    = (e.clientY - rect.top ) / rect.height - 0.5;

    document.querySelectorAll('.floating-card').forEach((card, i) => {
      const depth = (i + 1) * 8;
      card.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
    });

    document.querySelectorAll('.floating-icon').forEach((icon, i) => {
      const d = (i + 1) * 5;
      icon.style.transform = `translate(${x * d}px, ${y * d}px)`;
    });
  });
});

/* ────────────────────────────────────────────
   16. TILT EFFECT ON CARDS
   ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.project-card, .stat-card, .leader-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const x      = ((e.clientX - rect.left) / rect.width  - 0.5) * 12;
      const y      = ((e.clientY - rect.top ) / rect.height - 0.5) * -12;
      card.style.transform = `perspective(600px) rotateX(${y}deg) rotateY(${x}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
});

/* ────────────────────────────────────────────
   17. GLITCH EFFECT ON HERO NAME (subtle)
   ──────────────────────────────────────────── */
(function heroGlitch() {
  const name = document.querySelector('.hero-name');
  if (!name) return;
  setInterval(() => {
    if (Math.random() > 0.92) {
      name.style.textShadow = `2px 0 var(--primary), -2px 0 var(--secondary)`;
      setTimeout(() => { name.style.textShadow = ''; }, 80);
    }
  }, 3000);
})();

/* ────────────────────────────────────────────
   18. PROGRESS RING ANIMATION (optional extra)
   ──────────────────────────────────────────── */
// Noop – using bar charts instead

/* ────────────────────────────────────────────
   19. SECTION COLOUR SHIFT ON SCROLL
   ──────────────────────────────────────────── */
(function sectionGlow() {
  const sectionColors = {
    hero:          'rgba(139,92,246,0.12)',
    about:         'rgba(139,92,246,0.08)',
    education:     'rgba(6,182,212,0.08)',
    skills:        'rgba(236,72,153,0.08)',
    leadership:    'rgba(139,92,246,0.08)',
    projects:      'rgba(6,182,212,0.08)',
    experience:    'rgba(16,185,129,0.08)',
    achievements:  'rgba(139,92,246,0.10)',
    contact:       'rgba(236,72,153,0.08)',
  };

  const blob = document.getElementById('mouseBlob');
  if (!blob) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id    = entry.target.id;
        const color = sectionColors[id];
        if (color) {
          blob.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
        }
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('section[id]').forEach(s => observer.observe(s));
})();

/* ────────────────────────────────────────────
   20. TECH MARQUEE PAUSE ON HOVER
   ──────────────────────────────────────────── */
(function marquee() {
  const track = document.querySelector('.marquee-track');
  if (!track) return;
  track.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
  track.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
})();
