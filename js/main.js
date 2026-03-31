/* =========================================
   EMPATHY WATER PURIFIER - Main JavaScript
   Landing Page Logic
   ========================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* =====================
     1. NAVBAR SCROLL EFFECT
     ===================== */
  const navbar = document.getElementById('navbar');

  function handleNav() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNav);
  handleNav(); // run on load

  /* =====================
     2. MOBILE HAMBURGER MENU
     ===================== */
  const hamburger   = document.getElementById('hamburger');
  const mobileNav   = document.getElementById('mobileNav');

  hamburger.addEventListener('click', function () {
    this.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });

  // Close mobile nav when a link is clicked
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });

  /* =====================
     3. SMOOTH SCROLLING
     ===================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const targetY = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  });

  /* =====================
     4. ACTIVE NAV HIGHLIGHT
     ===================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  function setActiveNav() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  }
  window.addEventListener('scroll', setActiveNav);

  /* =====================
     5. SCROLL REVEAL ANIMATIONS
     ===================== */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  function revealOnScroll() {
    const vh = window.innerHeight;
    revealEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh - 80) el.classList.add('visible');
    });
  }
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // run initially

  /* =====================
     6. COUNTER ANIMATION (Hero Stats)
     ===================== */
  const counters = document.querySelectorAll('[data-count]');
  let countersStarted = false;

  function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'), 10);
      const suffix = counter.getAttribute('data-suffix') || '';
      let current = 0;
      const step = Math.ceil(target / 60);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        counter.textContent = current.toLocaleString() + suffix;
      }, 30);
    });
  }

  // Start counters once page loads after small delay
  setTimeout(animateCounters, 600);

  /* =====================
     7. CONTACT FORM
     ===================== */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name    = this.querySelector('#cName').value.trim();
      const email   = this.querySelector('#cEmail').value.trim();
      const phone   = this.querySelector('#cPhone').value.trim();
      const subject = this.querySelector('#cSubject').value;
      const message = this.querySelector('#cMessage').value.trim();

      // Simple validation
      if (!name || !email || !message) {
        flashToast('Please fill in all required fields.', 'error');
        return;
      }
      if (!isValidEmail(email)) {
        flashToast('Please enter a valid email address.', 'error');
        return;
      }

      // Simulate submission
      const submitBtn = contactForm.querySelector('.btn-submit');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      setTimeout(() => {
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        if (formSuccess) {
          formSuccess.classList.add('show');
          setTimeout(() => formSuccess.classList.remove('show'), 4000);
        }
        flashToast('Message sent! We will contact you soon. 🎉', 'success');
      }, 1500);
    });
  }

  /* =====================
     8. MINI TOAST
     ===================== */
  function flashToast(message, type = 'success') {
    let toast = document.getElementById('globalToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'globalToast';
      toast.style.cssText = `
        position: fixed; bottom: 30px; right: 30px; z-index: 9999;
        padding: 14px 24px; border-radius: 12px; font-family: 'Outfit', sans-serif;
        font-weight: 600; font-size: 0.9rem; display: flex; align-items: center;
        gap: 10px; box-shadow: 0 8px 32px rgba(0,0,0,0.15);
        transform: translateY(100px); opacity: 0;
        transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      `;
      document.body.appendChild(toast);
    }

    const colors = {
      success: { bg: '#e6f9f0', color: '#1a7a4a', icon: '✅' },
      error:   { bg: '#fff0f0', color: '#c0392b', icon: '❌' },
    };

    const c = colors[type] || colors.success;
    toast.style.background = c.bg;
    toast.style.color = c.color;
    toast.innerHTML = `<span>${c.icon}</span> ${message}`;

    requestAnimationFrame(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
      setTimeout(() => {
        toast.style.transform = 'translateY(100px)';
        toast.style.opacity = '0';
      }, 3500);
    });
  }

  /* =====================
     9. NAVBAR AUTH STATE
     ===================== */
  const currentUser = JSON.parse(localStorage.getItem('ewp_current_user') || 'null');
  const navAuthArea = document.getElementById('navAuthArea');

  if (navAuthArea && currentUser) {
    navAuthArea.innerHTML = `
      <a href="dashboard.html" class="btn btn-outline" style="padding: 10px 22px; font-size: 0.88rem;">
        👤 ${currentUser.name.split(' ')[0]}
      </a>
    `;
  }

  /* =====================
     10. EMAIL HELPER
     ===================== */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

});
