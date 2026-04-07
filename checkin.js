(() => {
  const form      = document.getElementById('checkin-form');
  const submitBtn = document.getElementById('submit-btn');
  const successEl = document.getElementById('success-msg');
  const successTime = document.getElementById('success-time');
  const errorEl   = document.getElementById('error-msg');
  const errorDetail = document.getElementById('error-detail');

  // Validate config on load
  if (!CONFIG || !CONFIG.APPS_SCRIPT_URL || CONFIG.APPS_SCRIPT_URL.includes('PASTE')) {
    showError('Configuration error: Please update config.js with your Apps Script URL.');
    submitBtn.disabled = true;
  }

  // Restore last-used name from localStorage for convenience
  const savedName = localStorage.getItem('checkin_name');
  if (savedName) document.getElementById('name').value = savedName;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideAlerts();

    const name     = document.getElementById('name').value.trim();
    const location = document.getElementById('location').value.trim();
    const notes    = document.getElementById('notes').value.trim();

    if (!name || !location) {
      showError('Please fill in your name and work location.');
      return;
    }

    setLoading(true);

    // Save name for next visit
    localStorage.setItem('checkin_name', name);

    try {
      // Apps Script POST via no-cors (form-encoded body avoids CORS preflight)
      const body = new URLSearchParams({ name, location, notes });
      await fetch(CONFIG.APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body
      });

      // Because no-cors gives us an opaque response, we can't read the body.
      // We show an optimistic success message — the data is saved in the sheet.
      const now = new Date();
      showSuccess(now);
      form.reset();

      // Restore name after reset
      document.getElementById('name').value = name;

      // Auto-hide success message after 3 seconds
      setTimeout(() => successEl.classList.remove('visible'), 3000);

    } catch (err) {
      showError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  });

  function setLoading(on) {
    submitBtn.disabled = on;
    submitBtn.innerHTML = on
      ? '<span class="spinner"></span> Submitting…'
      : 'Check In';
  }

  function showSuccess(date) {
    successEl.classList.add('visible');
    successTime.textContent = 'Recorded at ' + date.toLocaleString();
  }

  function showError(msg) {
    errorEl.classList.add('visible');
    errorDetail.textContent = msg;
  }

  function hideAlerts() {
    successEl.classList.remove('visible');
    errorEl.classList.remove('visible');
  }
})();
