/* =============================================
   SUMIT KUMAR JANGIR — PORTFOLIO SCRIPT
   ============================================= */

'use strict';

/* ============================================================
   1. PARTICLES BACKGROUND
   ============================================================ */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [], mouse = { x: null, y: null };
  const PARTICLE_COUNT = 90;
  const COLORS = ['#00d4ff', '#7b2ff7', '#e94560', '#00ffb3'];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function createParticle() {
    return {
      x:      rand(0, W),
      y:      rand(0, H),
      r:      rand(1.2, 3.2),
      dx:     rand(-0.4, 0.4),
      dy:     rand(-0.4, 0.4),
      color:  COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha:  rand(0.3, 0.8),
      pulse:  rand(0, Math.PI * 2),
    };
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(createParticle());

  function drawParticle(p) {
    p.pulse += 0.02;
    const r = p.r + Math.sin(p.pulse) * 0.5;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = '#00d4ff';
          ctx.globalAlpha = (1 - dist / 120) * 0.12;
          ctx.lineWidth = 0.8;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
      /* mouse attract */
      if (mouse.x !== null) {
        const p = particles[i];
        const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dist < 160) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = '#7b2ff7';
          ctx.globalAlpha = (1 - dist / 160) * 0.25;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawLines();
    particles.forEach(p => {
      drawParticle(p);
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10;
      if (p.y > H + 10) p.y = -10;
    });
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ============================================================
   2. NAVBAR — scroll shrink + active link highlight
   ============================================================ */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  const links     = document.querySelectorAll('.nav-link');

  /* Scroll: shrink navbar */
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    highlightActiveLink();
  });

  /* Hamburger toggle */
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  /* Close menu when a link is clicked */
  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* Highlight nav link based on scroll position */
  function highlightActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }
})();

/* ============================================================
   3. TYPED TEXT ANIMATION
   ============================================================ */
(function initTyped() {
  const el = document.getElementById('typed');
  if (!el) return;

  const words = [
    'BCA Student',
    'Cloud Enthusiast',
    'AWS Practitioner',
    'DevOps Learner',
    'Linux User',
    'Problem Solver',
  ];
  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word = words[wi];
    if (!deleting) {
      el.textContent = word.slice(0, ++ci);
      if (ci === word.length) {
        deleting = true;
        setTimeout(type, 1600);
        return;
      }
    } else {
      el.textContent = word.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
      }
    }
    setTimeout(type, deleting ? 60 : 100);
  }
  type();
})();

/* ============================================================
   4. SCROLL REVEAL ANIMATION
   ============================================================ */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        /* stagger children inside the same parent */
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  els.forEach(el => observer.observe(el));
})();

/* ============================================================
   5. SMOOTH SCROLL for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  });
});

/* ============================================================
   6. CONTACT FORM — feedback message
   ============================================================ */
(function initContactForm() {
  const form = document.getElementById('contact-form');
  const msg  = document.getElementById('form-msg');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

    /* Simulate send (replace with real EmailJS / formspree logic) */
    setTimeout(() => {
      msg.textContent = '✅ Message sent! I\'ll get back to you soon.';
      msg.style.color = '#00d4ff';
      form.reset();
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      setTimeout(() => { msg.textContent = ''; }, 5000);
    }, 1800);
  });
})();

/* ============================================================
   7. SKILL TAG hover glow ripple
   ============================================================ */
document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('mouseenter', function (e) {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute;width:80px;height:80px;border-radius:50%;
      background:rgba(0,212,255,0.15);pointer-events:none;
      transform:scale(0);animation:ripple-anim 0.5s ease-out forwards;
      left:${e.offsetX - 40}px;top:${e.offsetY - 40}px;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });
});

/* add ripple keyframe dynamically if not in CSS */
(function addRippleKeyframe() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple-anim {
      to { transform: scale(2.5); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
})();

/* ============================================================
   8. CURSOR GLOW TRAIL (desktop only)
   ============================================================ */
(function initCursorTrail() {
  if (window.matchMedia('(pointer: coarse)').matches) return; /* skip touch */

  const trail = document.createElement('div');
  trail.id = 'cursor-trail';
  trail.style.cssText = `
    position:fixed;width:22px;height:22px;border-radius:50%;
    border:2px solid rgba(0,212,255,0.6);pointer-events:none;
    z-index:9999;transform:translate(-50%,-50%);
    transition:transform 0.08s ease,opacity 0.3s ease;
    opacity:0;
  `;
  document.body.appendChild(trail);

  let tx = 0, ty = 0;
  window.addEventListener('mousemove', e => {
    tx = e.clientX; ty = e.clientY;
    trail.style.opacity = '1';
    trail.style.left = tx + 'px';
    trail.style.top  = ty + 'px';
  });
  window.addEventListener('mouseleave', () => { trail.style.opacity = '0'; });

  /* Expand on clickable elements */
  document.querySelectorAll('a,button,.skill-tag,.cert-card,.contact-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      trail.style.transform = 'translate(-50%,-50%) scale(2.2)';
      trail.style.borderColor = 'rgba(123,47,247,0.8)';
    });
    el.addEventListener('mouseleave', () => {
      trail.style.transform = 'translate(-50%,-50%) scale(1)';
      trail.style.borderColor = 'rgba(0,212,255,0.6)';
    });
  });
})();

/* ============================================================
   9. SECTION ENTRANCE — subtle background gradient shift
   ============================================================ */
(function initSectionGlow() {
  const sections = document.querySelectorAll('.section');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.transition = 'background 0.8s ease';
      }
    });
  }, { threshold: 0.1 });
  sections.forEach(s => observer.observe(s));
})();

/* ============================================================
   10. BACK-TO-TOP button (auto-inject)
   ============================================================ */
(function initBackToTop() {
  const btn = document.createElement('button');
  btn.id = 'back-top';
  btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  btn.title = 'Back to top';
  btn.style.cssText = `
    position:fixed;bottom:2rem;right:2rem;z-index:999;
    width:44px;height:44px;border-radius:50%;border:none;
    background:linear-gradient(135deg,#00d4ff,#7b2ff7);
    color:#fff;font-size:1rem;cursor:pointer;
    box-shadow:0 4px 20px rgba(0,212,255,0.4);
    opacity:0;transform:translateY(20px);
    transition:opacity 0.3s ease,transform 0.3s ease;
    display:flex;align-items:center;justify-content:center;
  `;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    const show = window.scrollY > 400;
    btn.style.opacity = show ? '1' : '0';
    btn.style.transform = show ? 'translateY(0)' : 'translateY(20px)';
    btn.style.pointerEvents = show ? 'auto' : 'none';
  });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();
