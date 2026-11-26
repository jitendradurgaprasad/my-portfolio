/**
 * Portfolio Client Logic & Peak Micro-Animations
 * Candidate: Medisetti Jitendra Durga Prasad
 */

document.addEventListener('DOMContentLoaded', () => {
  initAmbientCanvas();
  initScrollProgress();
  initScrollReveal();
  initCounters();
  initRoleRotator();
  initSpotlightCards();
  initNavbarScroll();
  initSectionObserver();
  initMobileMenu();
  initProjectFiltering();
  initCertFiltering();
  initHeroTilt();
});

/* ==========================================================================
   1. Ambient Light Canvas Animation (Subtle Particle Mesh)
   ========================================================================== */
function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particleCount = Math.min(Math.floor((width * height) / 24000), 48);
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.5 + 1
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(37, 99, 235, 0.2)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 135) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(148, 163, 184, ${0.18 * (1 - dist / 135)})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  }

  render();
}

/* ==========================================================================
   2. Top Reading Progress Bar
   ========================================================================== */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(progress, 100)}%`;
  }, { passive: true });
}

/* ==========================================================================
   3. Scroll-Triggered Reveal Animations
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const revealVisible = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 60) {
        el.classList.add('revealed');
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
  );

  reveals.forEach((el) => observer.observe(el));
  window.addEventListener('hashchange', () => setTimeout(revealVisible, 50));
  window.addEventListener('scroll', revealVisible, { passive: true });
  revealVisible();
}

/* ==========================================================================
   4. Animated KPI Counters
   ========================================================================== */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-target') || '0');
        const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1100;
        const start = performance.now();

        function tick(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const val = (target * eased).toFixed(decimals);
          el.textContent = `${val}${suffix}`;
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            el.textContent = `${target.toFixed(decimals)}${suffix}`;
          }
        }

        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => observer.observe(c));
}

/* ==========================================================================
   5. Smooth Role Subtitle Rotator
   ========================================================================== */
function initRoleRotator() {
  const el = document.getElementById('role-rotator');
  if (!el) return;

  const roles = [
    'Computer Vision & YOLOv8',
    'FastAPI & Next.js Systems',
    'Geo-Spatial Intelligence',
    'Data Analytics & ML'
  ];
  let idx = 0;

  setInterval(() => {
    el.style.opacity = '0';
    setTimeout(() => {
      idx = (idx + 1) % roles.length;
      el.textContent = roles[idx];
      el.style.opacity = '1';
    }, 300);
  }, 3200);
}

/* ==========================================================================
   6. Spotlight Radial Cursor Glow on Cards
   ========================================================================== */
function initSpotlightCards() {
  const cards = document.querySelectorAll('.spotlight-card');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* ==========================================================================
   7. Navbar Scroll Styling & Active Link Tracking
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('shadow-md', 'py-2.5');
      navbar.classList.remove('py-3.5');
    } else {
      navbar.classList.remove('shadow-md', 'py-2.5');
      navbar.classList.add('py-3.5');
    }
  }, { passive: true });
}

function initSectionObserver() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active', 'text-blue-600');
            } else {
              link.classList.remove('active', 'text-blue-600');
            }
          });
        }
      });
    },
    { threshold: 0.25 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ==========================================================================
   8. Mobile Menu Toggle
   ========================================================================== */
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  links.forEach((l) => {
    l.addEventListener('click', () => {
      menu.classList.add('hidden');
    });
  });
}

/* ==========================================================================
   9. Project Filtering
   ========================================================================== */
function initProjectFiltering() {
  const filterBtns = document.querySelectorAll('#project-filters .filter-btn');
  const cards = document.querySelectorAll('#projects-grid .project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active', 'text-blue-600'));
      btn.classList.add('active', 'text-blue-600');

      const filter = btn.getAttribute('data-filter');

      cards.forEach((card) => {
        const cat = card.getAttribute('data-category') || '';
        if (filter === 'all' || cat.includes(filter)) {
          card.style.display = 'flex';
          card.classList.add('revealed');
          card.style.opacity = '0';
          requestAnimationFrame(() => {
            card.style.opacity = '1';
          });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   10. Certification Filtering
   ========================================================================== */
function initCertFiltering() {
  const certBtns = document.querySelectorAll('#cert-filters .cert-filter-btn');
  const certCards = document.querySelectorAll('#certs-grid .cert-card');

  certBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      certBtns.forEach((b) => b.classList.remove('active', 'text-blue-600'));
      btn.classList.add('active', 'text-blue-600');

      const filter = btn.getAttribute('data-cert');

      certCards.forEach((card) => {
        const cat = card.getAttribute('data-category') || '';
        if (filter === 'all' || cat.includes(filter)) {
          card.style.display = 'flex';
          card.classList.add('revealed');
          card.style.opacity = '0';
          requestAnimationFrame(() => {
            card.style.opacity = '1';
          });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   11. Hero 3D Card Tilt Effect
   ========================================================================== */
function initHeroTilt() {
  const card = document.querySelector('.hero-photo-card');
  if (!card) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotX = -(y / rect.height) * 10;
    const rotY = (x / rect.width) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
}

/* ==========================================================================
   12. Certificate Lightbox Modal
   ========================================================================== */
function openCertModal(title, fileUrl, type) {
  const modal = document.getElementById('cert-modal');
  const titleEl = document.getElementById('modal-cert-title');
  const imgEl = document.getElementById('modal-cert-image');
  const frameEl = document.getElementById('modal-cert-frame');
  const dlLink = document.getElementById('modal-download-link');

  if (!modal) return;

  titleEl.textContent = title;
  dlLink.href = fileUrl;

  if (type === 'image') {
    imgEl.src = fileUrl;
    imgEl.classList.remove('hidden');
    frameEl.classList.add('hidden');
    frameEl.src = '';
  } else {
    frameEl.src = fileUrl;
    frameEl.classList.remove('hidden');
    imgEl.classList.add('hidden');
    imgEl.src = '';
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeCertModal() {
  const modal = document.getElementById('cert-modal');
  const imgEl = document.getElementById('modal-cert-image');
  const frameEl = document.getElementById('modal-cert-frame');

  if (!modal) return;

  modal.classList.add('hidden');
  modal.classList.remove('flex');
  imgEl.src = '';
  frameEl.src = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCertModal();
});

const certModalEl = document.getElementById('cert-modal');
if (certModalEl) {
  certModalEl.addEventListener('click', (e) => {
    if (e.target === certModalEl) closeCertModal();
  });
}

/* ==========================================================================
   13. Clipboard Copy & Toast Feedback
   ========================================================================== */
function copyToClipboard(text, message) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(message || 'Copied to clipboard!');
    });
  } else {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast(message || 'Copied to clipboard!');
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-message');
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.remove('translate-y-20', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');

  setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-20', 'opacity-0');
  }, 3200);
}

/* ==========================================================================
   14. Direct Mail Client Form Handler
   ========================================================================== */
function handleFormSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('sender-name').value.trim();
  const email = document.getElementById('sender-email').value.trim();
  const subject = document.getElementById('sender-subject').value.trim();
  const message = document.getElementById('sender-message').value.trim();

  const fullBody = `Hi Jitendra,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\nBest regards,\n${name}`;
  const mailtoUrl = `mailto:medisettijitendradurgaprasad@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;

  window.location.href = mailtoUrl;
  showToast('Opening your email client to send message...');
}
