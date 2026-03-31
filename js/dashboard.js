/* =========================================
   EMPATHY WATER PURIFIER - Dashboard JS
   Handles: auth guard, user info population,
   sidebar toggle, quick actions, logout, stats
   =========================================
   NOTE: Section switching is handled inline
   in dashboard.html via switchSection().
   ========================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* =====================
     1. AUTH GUARD
     ===================== */
  const currentUser = JSON.parse(localStorage.getItem('ewp_current_user') || 'null');

  if (!currentUser) {
    // Not logged in — redirect to login
    window.location.replace('./login.html');
    return;
  }

  /* =====================
     2. POPULATE USER INFO
     ===================== */
  // Generate 1–2 letter initials from name
  const initials = currentUser.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  // Fill every element tagged with data attributes
  document.querySelectorAll('[data-user-name]').forEach(el => {
    // Avoid overwriting if it's an input
    if (el.tagName === 'INPUT') el.value = currentUser.name;
    else el.textContent = currentUser.name;
  });

  document.querySelectorAll('[data-user-email]').forEach(el => {
    if (el.tagName === 'INPUT') el.value = currentUser.email;
    else el.textContent = currentUser.email;
  });

  document.querySelectorAll('[data-user-phone]').forEach(el => {
    const val = currentUser.phone || 'Not provided';
    if (el.tagName === 'INPUT') el.value = val;
    else el.textContent = val;
  });

  document.querySelectorAll('[data-user-initials]').forEach(el => {
    el.textContent = initials;
  });

  // Member since date — formatted nicely
  const joinedEl = document.querySelectorAll('[data-user-joined]');
  if (joinedEl.length && currentUser.joinedAt) {
    const d = new Date(currentUser.joinedAt);
    const formatted = d.toLocaleDateString('en-IN', {
      year: 'numeric', month: 'long', day: 'numeric',
    });
    joinedEl.forEach(el => {
      if (el.tagName === 'INPUT') el.value = formatted;
      else el.textContent = formatted;
    });
  }

  /* =====================
     3. GREETING BY TIME
     ===================== */
  const greetingEl = document.getElementById('dashGreeting');
  if (greetingEl) {
    const hour = new Date().getHours();
    let greeting = 'Good Morning';
    if (hour >= 12 && hour < 17) greeting = 'Good Afternoon';
    else if (hour >= 17)          greeting = 'Good Evening';
    greetingEl.textContent = greeting + ', ';
  }

  /* =====================
     4. STATS — BOOKING COUNTER
     ===================== */
  function updateBookingCount() {
    const bookings = JSON.parse(localStorage.getItem('ewp_bookings') || '[]');
    const countEl = document.getElementById('totalBookings');
    if (countEl) countEl.textContent = bookings.length;
  }
  updateBookingCount();

  /* =====================
     5. SIDEBAR MOBILE TOGGLE
     ===================== */
  const sidebar        = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const menuToggle     = document.getElementById('menuToggle');

  function openSidebar() {
    if (sidebar) sidebar.classList.add('open');
    if (sidebarOverlay) sidebarOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    if (sidebar) sidebar.classList.remove('open');
    if (sidebarOverlay) sidebarOverlay.classList.remove('show');
    document.body.style.overflow = '';
  }

  if (menuToggle) menuToggle.addEventListener('click', openSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

  /* =====================
     6. LOGOUT
     ===================== */
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      if (confirm('Are you sure you want to sign out?')) {
        localStorage.removeItem('ewp_current_user');
        window.location.href = './index.html';
      }
    });
  }

  /* =====================
     7. QUICK ACTIONS
     ===================== */

  // Call Support
  const quickCallBtn = document.getElementById('quickCallBtn');
  if (quickCallBtn) {
    quickCallBtn.addEventListener('click', function () {
      const confirmed = confirm('Call our support line?\n📞 +91 98765 43210');
      if (confirmed) window.location.href = 'tel:+919876543210';
    });
  }

  // User Guide
  const quickGuideBtn = document.getElementById('quickGuideBtn');
  if (quickGuideBtn) {
    quickGuideBtn.addEventListener('click', function () {
      showToast('📖 User guide will be emailed to ' + currentUser.email);
    });
  }

  // Refer & Earn
  const quickReferBtn = document.getElementById('quickReferBtn');
  if (quickReferBtn) {
    quickReferBtn.addEventListener('click', function () {
      const code = 'EWP-' + currentUser.name.replace(/\s/g, '').toUpperCase().slice(0, 4) + '2025';
      showToast('🎁 Your referral code: ' + code + ' — Share & earn ₹200!');
    });
  }

  /* =====================
     8. TOAST HELPER
     ===================== */
  function showToast(message, type = 'success') {
    const toast = document.getElementById('dashToast');
    if (!toast) return;
    toast.textContent = message;
    toast.style.background = type === 'error' ? '#c0392b' : '#1a7a4a';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
  }

});
