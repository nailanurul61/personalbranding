// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== ACTIVE NAV ON SCROLL =====
function updateActiveNav() {
  const sections = document.querySelectorAll('.section');
  const links = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}

// ===== SLIDER =====
const sliderState = {};

function initSlider(trackId, dotsId) {
  const track = document.getElementById(trackId);
  const dotsContainer = document.getElementById(dotsId);
  if (!track || !dotsContainer) return;

  const slides = track.querySelectorAll('.slide');
  const total = slides.length;
  sliderState[trackId] = { current: 0, total };

  // Build dots
  dotsContainer.innerHTML = '';
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Slide ' + (i + 1));
    dot.addEventListener('click', () => goToSlide(trackId, dotsId, i));
    dotsContainer.appendChild(dot);
  });

  // Touch/swipe support
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) slideMove(trackId, dotsId, diff > 0 ? 1 : -1);
  });
}

function goToSlide(trackId, dotsId, index) {
  const track = document.getElementById(trackId);
  const dotsContainer = document.getElementById(dotsId);
  const state = sliderState[trackId];
  if (!track || !state) return;

  state.current = (index + state.total) % state.total;
  track.style.transform = `translateX(-${state.current * 100}%)`;

  dotsContainer.querySelectorAll('.slider-dot').forEach((d, i) => {
    d.classList.toggle('active', i === state.current);
  });
}

function slideMove(trackId, dotsId, dir) {
  const state = sliderState[trackId];
  if (!state) return;
  goToSlide(trackId, dotsId, state.current + dir);
}

// Auto-play slider
function autoPlay(trackId, dotsId, interval) {
  setInterval(() => {
    const state = sliderState[trackId];
    if (state) goToSlide(trackId, dotsId, state.current + 1);
  }, interval);
}

// Init on load
window.addEventListener('DOMContentLoaded', () => {
  initSlider('sliderTrack', 'sliderDots1');
  autoPlay('sliderTrack', 'sliderDots1', 3000);
});

// ===== SKILL BARS ANIMATION =====
function animateBars(entries, observer) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill, .cv-skill-fill').forEach(bar => {
        const w = bar.getAttribute('data-width');
        bar.style.width = w + '%';
      });
      observer.unobserve(entry.target);
    }
  });
}

const barObserver = new IntersectionObserver(animateBars, { threshold: 0.3 });
document.querySelectorAll('.skills-container, .cv-skills').forEach(el => barObserver.observe(el));

// ===== AOS (Animate On Scroll) =====
const aosObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.getAttribute('data-aos-delay') || 0;
      setTimeout(() => {
        entry.target.classList.add('aos-animate');
      }, parseInt(delay));
      aosObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('[data-aos]').forEach(el => aosObserver.observe(el));

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
