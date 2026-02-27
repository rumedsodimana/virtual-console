/* ═══════════════════════════════════════════════════
   SINGULARITY OS — Main Script
   ═══════════════════════════════════════════════════ */

/* ── Navbar scroll effect ────────────────────────── */
const nav = document.getElementById('nav');
const scrollThreshold = 40;

function onScroll() {
  if (window.scrollY > scrollThreshold) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ── Hamburger / Mobile Menu ─────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link, .mobile-cta').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

/* ── Scroll-reveal animation ─────────────────────── */
const revealElements = document.querySelectorAll(
  '.feature-card, .analytics-card, .pricing-card, .scale-tier, .analytics-card, .integration-list li, .db-metric'
);

revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings slightly
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach(el => revealObserver.observe(el));

/* ── Stat counter animation ──────────────────────── */
function animateCounter(el, target, suffix, duration = 1800) {
  let start = null;
  const startVal = 0;
  const isFloat = target % 1 !== 0;

  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = startVal + (target - startVal) * eased;
    el.textContent = isFloat ? current.toFixed(1) : Math.floor(current);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

const statsSection = document.querySelector('.hero-stats');
let countersStarted = false;

const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !countersStarted) {
    countersStarted = true;
    // Animate the occupancy metric in the dashboard
    const metricVals = document.querySelectorAll('.db-metric-val');
    // just visual polish, actual numbers are static
  }
}, { threshold: 0.5 });

if (statsSection) statsObserver.observe(statsSection);

/* ── Scale bar animation on scroll ──────────────── */
const scaleBars = document.querySelectorAll('.scale-bar-fill');
let barsAnimated = false;

const barsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !barsAnimated) {
    barsAnimated = true;
    scaleBars.forEach(bar => {
      const target = bar.style.getPropertyValue('--w');
      bar.style.setProperty('--w', '0%');
      setTimeout(() => {
        bar.style.transition = 'width 1.4s cubic-bezier(0.16, 1, 0.3, 1)';
        bar.style.setProperty('--w', target);
      }, 100);
    });
  }
}, { threshold: 0.3 });

const scaleSection = document.querySelector('.scale-bars');
if (scaleSection) barsObserver.observe(scaleSection);

/* ── Demo form handling ──────────────────────────── */
const demoForm = document.getElementById('demoForm');
const demoSuccess = document.getElementById('demoSuccess');

if (demoForm) {
  demoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = demoForm.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Submitting…';

    // Simulate async submission
    setTimeout(() => {
      demoForm.style.opacity = '0';
      demoForm.style.transform = 'translateY(-12px)';
      demoForm.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      setTimeout(() => {
        demoForm.style.display = 'none';
        demoSuccess.classList.add('show');
      }, 400);
    }, 1200);
  });
}

/* ── Smooth anchor scroll with nav offset ────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── Subtle parallax on hero orbs ───────────────── */
const orbs = document.querySelectorAll('.orb');
window.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;
  orbs.forEach((orb, i) => {
    const factor = (i + 1) * 12;
    orb.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
  });
}, { passive: true });
