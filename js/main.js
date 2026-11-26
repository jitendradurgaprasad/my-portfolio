/**
 * Portfolio Client Logic & Micro-Animations
 * Candidate: Medisetti Jitendra Durga Prasad
 */

document.addEventListener('DOMContentLoaded', () => {
  initAmbientCanvas();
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

  const particleCount = Math.min(Math.floor((width * height) / 22000), 55);
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.5 + 1
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Update and draw particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(59, 130, 246, 0.22)';
      ctx.fill();

      // Connect near particles
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(148, 163, 184, ${0.18 * (1 - dist / 130)})`;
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
   2. Navbar Scroll Styling & Active Link Tracking
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('shadow-md', 'py-3');
      navbar.classList.remove('py-4');
    } else {
      navbar.classList.remove('shadow-md', 'py-3');
      navbar.classList.add('py-4');
    }
  });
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
    { threshold: 0.3 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ==========================================================================
   3. Mobile Menu Toggle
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
   4. Project Filtering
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
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   5. Certification Filtering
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
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   6. Hero 3D Card Tilt Effect
   ========================================================================== */
function initHeroTilt() {
  const card = document.querySelector('.hero-photo-card');
  if (!card) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotX = -(y / rect.height) * 12;
    const rotY = (x / rect.width) * 12;

    card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
}

/* ==========================================================================
   7. Certificate Lightbox Modal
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

// Close modal on escape or background click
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
   8. Clipboard Copy & Toast Feedback
   ========================================================================== */
function copyToClipboard(text, message) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(message || 'Copied to clipboard!');
    });
  } else {
    // Fallback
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
   9. Direct Mail Client Form Handler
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
