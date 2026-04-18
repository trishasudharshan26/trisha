// ===== CURSOR GLOW =====
const glow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});

// ===== NAVBAR SCROLL + ACTIVE =====
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  // shrink navbar
  navbar.classList.toggle('scrolled', window.scrollY > 60);

  // active link highlight
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 200) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
});
navLinksEl.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinksEl.classList.remove('open'));
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll(
  '.glass-card, .skill-group, .strength-card, .contact-card, .section-header'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// ===== SKILL PROGRESS BARS =====
const skillBars = document.querySelectorAll('.skill-progress');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      bar.style.width = bar.dataset.width;
      skillObserver.unobserve(bar);
    }
  });
}, { threshold: 0.3 });
skillBars.forEach(b => skillObserver.observe(b));

// ===== CGPA BAR ANIMATION =====
const cgpaFill = document.querySelector('.cgpa-fill');
const cgpaObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      cgpaFill.style.width = cgpaFill.style.width || '80%';
      cgpaObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
if (cgpaFill) cgpaObserver.observe(cgpaFill);

// ===== FLOATING PARTICLES =====
const canvas = document.getElementById('bgCanvas');
const numParticles = 50;
for (let i = 0; i < numParticles; i++) {
  const dot = document.createElement('div');
  const size = Math.random() * 3 + 1;
  const x = Math.random() * 100;
  const y = Math.random() * 100;
  const dur = Math.random() * 10 + 8;
  const delay = Math.random() * 6;
  const opacity = Math.random() * 0.4 + 0.05;
  dot.style.cssText = `
    position: absolute;
    width: ${size}px; height: ${size}px;
    border-radius: 50%;
    left: ${x}%; top: ${y}%;
    background: rgba(167,139,250,${opacity});
    animation: floatParticle ${dur}s ${delay}s ease-in-out infinite alternate;
  `;
  canvas.appendChild(dot);
}

// inject particle keyframe
const style = document.createElement('style');
style.textContent = `
  @keyframes floatParticle {
    from { transform: translate(0, 0) scale(1); opacity: 0.3; }
    to   { transform: translate(${Math.random()*30-15}px, ${Math.random()*30-15}px) scale(1.5); opacity: 0.8; }
  }
`;
document.head.appendChild(style);

// ===== COUNTER ANIMATION (stats) =====
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1500;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const val = parseFloat((progress * target).toFixed(1));
    el.textContent = val + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cgpaEl = entry.target.querySelector('.stat-value');
      // Only animate CGPA stat
      const statValues = entry.target.querySelectorAll('.stat-value');
      statValues.forEach(el => {
        if (el.textContent === '8.0') animateCounter(el, 8.0, '');
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ===== STRENGTH CARD COLOR VARIANTS =====
const strengthColors = [
  'rgba(167,139,250,0.12)',
  'rgba(96,165,250,0.12)',
  'rgba(244,114,182,0.12)',
  'rgba(52,211,153,0.12)',
];
document.querySelectorAll('.strength-icon-wrap').forEach((wrap, i) => {
  wrap.style.background = strengthColors[i % strengthColors.length];
});
document.querySelectorAll('.strength-glow').forEach((glow, i) => {
  const colors = ['167,139,250','96,165,250','244,114,182','52,211,153'];
  glow.style.background = `radial-gradient(circle, rgba(${colors[i%colors.length]},0.15) 0%, transparent 70%)`;
});

// ===== SMOOTH SCROLL for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
