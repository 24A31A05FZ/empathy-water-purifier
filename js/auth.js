/* =========================================
   EMPATHY WATER PURIFIER - Auth JavaScript
   Handles Register & Login logic
   ========================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* =============================================
     SHARED UTILITIES
     ============================================= */

  /**
   * Validate email format
   * @param {string} email
   * @returns {boolean}
   */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /**
   * Validate phone number (10 digits)
   * @param {string} phone
   * @returns {boolean}
   */
  function isValidPhone(phone) {
    return /^[6-9]\d{9}$/.test(phone.replace(/\s|-/g, ''));
  }

  /**
   * Show an input error state
   * @param {HTMLElement} input
   * @param {string} message
   */
  function showFieldError(input, message) {
    input.classList.add('error');
    const errEl = input.parentElement.nextElementSibling;
    if (errEl && errEl.classList.contains('form-error-msg')) {
      errEl.textContent = message;
      errEl.classList.add('show');
    }
  }

  /**
   * Clear input error state
   * @param {HTMLElement} input
   */
  function clearFieldError(input) {
    input.classList.remove('error');
    const errEl = input.parentElement.nextElementSibling;
    if (errEl && errEl.classList.contains('form-error-msg')) {
      errEl.classList.remove('show');
    }
  }

  /**
   * Show an alert banner above the form
   * @param {string} id - Element ID
   * @param {string} message
   * @param {'error'|'success'} type
   */
  function showAlert(id, message, type = 'error') {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = '';
    el.className = `auth-alert ${type} show`;
    const icon = type === 'error' ? '❌' : '✅';
    el.innerHTML = `<span>${icon}</span> ${message}`;
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function hideAlert(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('show');
  }

  /**
   * Get all registered users from localStorage
   * @returns {Array}
   */
  function getUsers() {
    return JSON.parse(localStorage.getItem('ewp_users') || '[]');
  }

  /**
   * Save users array to localStorage
   * @param {Array} users
   */
  function saveUsers(users) {
    localStorage.setItem('ewp_users', JSON.stringify(users));
  }

  /**
   * Set the currently logged-in user
   * @param {Object} user
   */
  function setCurrentUser(user) {
    localStorage.setItem('ewp_current_user', JSON.stringify(user));
  }

  /**
   * Get the currently logged-in user
   * @returns {Object|null}
   */
  function getCurrentUser() {
    return JSON.parse(localStorage.getItem('ewp_current_user') || 'null');
  }

  /* =============================================
     PASSWORD VISIBILITY TOGGLE
     ============================================= */
  document.querySelectorAll('.pass-toggle').forEach(btn => {
    btn.addEventListener('click', function () {
      const input = this.previousElementSibling;
      if (!input) return;
      if (input.type === 'password') {
        input.type = 'text';
        this.textContent = '🙈';
      } else {
        input.type = 'password';
        this.textContent = '👁️';
      }
    });
  });

  /* ==============================================
     REAL-TIME INPUT VALIDATION (clear errors)
     ============================================== */
  document.querySelectorAll('.auth-form input').forEach(input => {
    input.addEventListener('input', () => clearFieldError(input));
  });

  /* ==============================================
     REGISTER FORM
     ============================================== */
  const registerForm = document.getElementById('registerForm');

  if (registerForm) {

    registerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      hideAlert('registerAlert');

      const nameInput     = document.getElementById('regName');
      const emailInput    = document.getElementById('regEmail');
      const phoneInput    = document.getElementById('regPhone');
      const passwordInput = document.getElementById('regPassword');
      const confirmInput  = document.getElementById('regConfirm');
      const termsCheck    = document.getElementById('termsCheck');
      const submitBtn     = document.getElementById('registerBtn');

      const name     = nameInput.value.trim();
      const email    = emailInput.value.trim().toLowerCase();
      const phone    = phoneInput.value.trim();
      const password = passwordInput.value;
      const confirm  = confirmInput.value;

      let hasError = false;

      // Name validation
      if (!name || name.length < 2) {
        showFieldError(nameInput, 'Please enter your full name (min 2 characters).');
        hasError = true;
      }

      // Email validation
      if (!email || !isValidEmail(email)) {
        showFieldError(emailInput, 'Please enter a valid email address.');
        hasError = true;
      }

      // Phone validation
      if (!phone || !isValidPhone(phone)) {
        showFieldError(phoneInput, 'Please enter a valid 10-digit mobile number.');
        hasError = true;
      }

      // Password validation
      if (!password || password.length < 6) {
        showFieldError(passwordInput, 'Password must be at least 6 characters.');
        hasError = true;
      }

      // Confirm password
      if (!confirm || confirm !== password) {
        showFieldError(confirmInput, 'Passwords do not match.');
        hasError = true;
      }

      // Terms check
      if (!termsCheck || !termsCheck.checked) {
        showAlert('registerAlert', 'Please agree to the Terms & Conditions to continue.', 'error');
        hasError = true;
      }

      if (hasError) return;

      // Check if email already exists
      const users = getUsers();
      const existing = users.find(u => u.email === email);
      if (existing) {
        showFieldError(emailInput, 'An account with this email already exists.');
        showAlert('registerAlert', 'This email is already registered. Please log in instead.', 'error');
        return;
      }

      // Simulate loading
      submitBtn.disabled = true;
      submitBtn.textContent = 'Creating Account...';

      setTimeout(() => {
        // Save new user (never store plain text passwords in production!)
        const newUser = {
          id:        Date.now(),
          name,
          email,
          phone,
          password, // NOTE: In real apps use hashed passwords
          joinedAt:  new Date().toISOString(),
          services:  [],
        };

        users.push(newUser);
        saveUsers(users);
        setCurrentUser({ id: newUser.id, name: newUser.name, email: newUser.email, phone: newUser.phone, joinedAt: newUser.joinedAt });

        submitBtn.disabled = false;
        submitBtn.textContent = 'Create Account →';

        showAlert('registerAlert', `Welcome to Empathy Water Purifier, ${name}! Redirecting…`, 'success');

        // Redirect to dashboard
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 1400);
      }, 1000);
    });
  }

  /* ==============================================
     LOGIN FORM
     ============================================== */
  const loginForm = document.getElementById('loginForm');

  if (loginForm) {

    // Check if already logged in
    if (getCurrentUser()) {
      window.location.href = 'dashboard.html';
      return;
    }

    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      hideAlert('loginAlert');

      const emailInput    = document.getElementById('loginEmail');
      const passwordInput = document.getElementById('loginPassword');
      const submitBtn     = document.getElementById('loginBtn');

      const email    = emailInput.value.trim().toLowerCase();
      const password = passwordInput.value;

      let hasError = false;

      // Email validation
      if (!email || !isValidEmail(email)) {
        showFieldError(emailInput, 'Please enter a valid email address.');
        hasError = true;
      }

      // Password validation
      if (!password) {
        showFieldError(passwordInput, 'Please enter your password.');
        hasError = true;
      }

      if (hasError) return;

      // Simulate loading
      submitBtn.disabled = true;
      submitBtn.textContent = 'Signing In...';

      setTimeout(() => {
        const users = getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Sign In →';
          showAlert('loginAlert', 'Invalid email or password. Please try again.', 'error');
          showFieldError(emailInput, '');
          showFieldError(passwordInput, '');
          return;
        }

        // Login success
        setCurrentUser({ id: user.id, name: user.name, email: user.email, phone: user.phone, joinedAt: user.joinedAt });

        showAlert('loginAlert', `Welcome back, ${user.name}! Redirecting to dashboard…`, 'success');

        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 1200);
      }, 900);
    });
  }

  /* ==============================================
     REGISTER PAGE: If already logged in, redirect
     ============================================== */
  if (registerForm && getCurrentUser()) {
    window.location.href = 'dashboard.html';
  }

});
