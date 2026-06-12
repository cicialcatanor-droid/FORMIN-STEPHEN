// ============================================================
//  VISION IMMERGENCE — script.js
//  Particles dorées/cyan sur toute la page + effets pro
// ============================================================

const canvas = document.getElementById('particles');
if (!canvas) { console.warn('Canvas #particles introuvable'); }
else {
  const ctx = canvas.getContext('2d');
  let particles = [];

  // ── RESIZE : couvre toute la hauteur scrollable ──────────
  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
      window.innerHeight
    );
  }

  // ── PARTICLE ─────────────────────────────────────────────
  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x      = Math.random() * canvas.width;
      this.y      = Math.random() * canvas.height;
      this.size   = Math.random() * 2 + 0.6;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      // couleur or ou cyan, cohérent avec la palette Witcher
      this.isGold = Math.random() > 0.5;
      this.alpha  = Math.random() * 0.45 + 0.15;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width)  this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle   = this.isGold ? '#c9a84c' : '#7ecfcf';
      ctx.shadowBlur  = 7;
      ctx.shadowColor = this.isGold ? '#c9a84c' : '#7ecfcf';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function initParticles() {
    particles = [];
    const count = Math.min(
      Math.floor((canvas.width * canvas.height) / 9000), 180
    );
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function drawConnections() {
    const maxD = 110;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[j].x - particles[i].x;
        const dy   = particles[j].y - particles[i].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < maxD) {
          ctx.save();
          ctx.globalAlpha = (1 - dist / maxD) * 0.22;
          // ligne de couleur mixte or↔cyan
          const sameColor = particles[i].isGold === particles[j].isGold;
          ctx.strokeStyle = sameColor
            ? (particles[i].isGold ? '#c9a84c' : '#7ecfcf')
            : '#a8d8a0';
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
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

  // Recalcul après resize ou changement de hauteur de page
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resizeCanvas(); initParticles(); }, 150);
  });

  // Observe si le body grandit (sections qui s'affichent)
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => { resizeCanvas(); }).observe(document.body);
  }

  resizeCanvas();
  initParticles();
  animate();
}

// ── HEADER SCROLL ────────────────────────────────────────────
const header = document.querySelector('header');
if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.style.boxShadow = '0 2px 24px rgba(201,168,76,0.12)';
    } else {
      header.style.boxShadow = 'none';
    }
  }, { passive: true });
}

// ── SMOOTH SCROLL ────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── FADE-IN AU SCROLL ────────────────────────────────────────
const fadeTargets = document.querySelectorAll(
  '.card, .edu-item, .exp-item, .skill-group, .interest-tag, ' +
  'section > h2, section > h3, section > p, .contact-container, .grid-2'
);

if ('IntersectionObserver' in window && fadeTargets.length) {
  fadeTargets.forEach(el => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10 });
  fadeTargets.forEach(el => io.observe(el));
}

// ── FORMULAIRE CONTACT ───────────────────────────────────────
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn  = form.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = '✔ Message envoyé !';
    btn.style.background = 'linear-gradient(135deg, #c9a84c, #f0d080)';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent      = orig;
      btn.style.background = '';
      btn.disabled         = false;
      form.reset();
    }, 3000);
  });
}

// Contact form
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message envoyé ! (Simulation)');
});