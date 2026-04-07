(() => {
  // ── DOM refs ────────────────────────────────────────────────
  const gate       = document.getElementById('password-gate');
  const dashboard  = document.getElementById('dashboard');
  const pwdForm    = document.getElementById('password-form');
  const pwdInput   = document.getElementById('password-input');
  const authError  = document.getElementById('auth-error');
  const tbody      = document.getElementById('records-body');
  const statsBar   = document.getElementById('stats-bar');
  const statTotal  = document.getElementById('stat-total');
  const statToday  = document.getElementById('stat-today');
  const statFiltered = document.getElementById('stat-filtered');
  const filterFrom = document.getElementById('filter-from');
  const filterTo   = document.getElementById('filter-to');
  const filterName = document.getElementById('filter-name');

  let allRecords = [];
  let authenticated = false;

  // ── Auth ─────────────────────────────────────────────────────
  // Check if already authenticated this session
  if (sessionStorage.getItem('admin_auth') === 'true') {
    unlock();
  }

  pwdForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const entered = pwdInput.value;
    if (entered === CONFIG.ADMIN_PASSWORD) {
      sessionStorage.setItem('admin_auth', 'true');
      authError.style.display = 'none';
      unlock();
    } else {
      authError.style.display = 'block';
      pwdInput.value = '';
      pwdInput.focus();
    }
  });

  document.getElementById('logout-btn').addEventListener('click', () => {
    sessionStorage.removeItem('admin_auth');
    location.reload();
  });

  function unlock() {
    authenticated = true;
    gate.style.display = 'none';
    dashboard.style.display = 'block';
    loadRecords();
  }

  // ── Load records ─────────────────────────────────────────────
  async function loadRecords() {
    tbody.innerHTML = '<tr><td colspan="4" class="empty-state">Loading…</td></tr>';
    statsBar.style.display = 'none';

    try {
      const url = `${CONFIG.APPS_SCRIPT_URL}?password=${encodeURIComponent(CONFIG.ADMIN_PASSWORD)}`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.error) {
        tbody.innerHTML = `<tr><td colspan="4" class="empty-state" style="color:var(--red)">Error: ${data.error}</td></tr>`;
        return;
      }

      // Sort newest first
      allRecords = (data.records || []).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      renderTable(allRecords);
      updateStats(allRecords);
      statsBar.style.display = 'flex';

    } catch (err) {
      tbody.innerHTML = `<tr><td colspan="4" class="empty-state" style="color:var(--red)">Could not load records. Check your Apps Script URL in config.js.</td></tr>`;
    }
  }

  // ── Render ───────────────────────────────────────────────────
  function renderTable(records) {
    if (records.length === 0) {
      tbody.innerHTML = '<tr><td colspan="4" class="empty-state">No check-ins found.</td></tr>';
      return;
    }

    tbody.innerHTML = records.map(r => {
      const dt = new Date(r.timestamp);
      const dateStr = dt.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
      const timeStr = dt.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
      return `
        <tr>
          <td><strong>${dateStr}</strong><br><span style="color:var(--gray-400);font-size:.8rem">${timeStr}</span></td>
          <td>${escHtml(r.name)}</td>
          <td>${escHtml(r.location)}</td>
          <td class="${r.notes ? '' : 'muted'}">${r.notes ? escHtml(r.notes) : '—'}</td>
        </tr>`;
    }).join('');
  }

  function updateStats(filtered) {
    const today = new Date().toDateString();
    const todayCount = allRecords.filter(r => new Date(r.timestamp).toDateString() === today).length;
    statTotal.textContent    = `Total: ${allRecords.length}`;
    statToday.textContent    = `Today: ${todayCount}`;
    statFiltered.textContent = `Showing: ${filtered.length}`;
  }

  // ── Filters ──────────────────────────────────────────────────
  function applyFilters() {
    let result = [...allRecords];

    const fromVal = filterFrom.value; // "YYYY-MM-DD"
    const toVal   = filterTo.value;
    const nameVal = filterName.value.trim().toLowerCase();

    if (fromVal) {
      const fromDate = new Date(fromVal + 'T00:00:00Z');
      result = result.filter(r => new Date(r.timestamp) >= fromDate);
    }
    if (toVal) {
      const toDate = new Date(toVal + 'T23:59:59Z');
      result = result.filter(r => new Date(r.timestamp) <= toDate);
    }
    if (nameVal) {
      result = result.filter(r => r.name.toLowerCase().includes(nameVal));
    }

    renderTable(result);
    updateStats(result);
  }

  filterFrom.addEventListener('change', applyFilters);
  filterTo.addEventListener('change', applyFilters);
  filterName.addEventListener('input', applyFilters);

  document.getElementById('clear-filter-btn').addEventListener('click', () => {
    filterFrom.value = '';
    filterTo.value = '';
    filterName.value = '';
    renderTable(allRecords);
    updateStats(allRecords);
  });

  // ── Refresh ──────────────────────────────────────────────────
  document.getElementById('refresh-btn').addEventListener('click', loadRecords);

  // ── CSV Export ───────────────────────────────────────────────
  document.getElementById('export-btn').addEventListener('click', () => {
    if (!allRecords.length) return;

    const headers = ['ID', 'Timestamp', 'Name', 'Location', 'Notes'];
    const rows = allRecords.map(r => [
      r.id,
      r.timestamp,
      r.name,
      r.location,
      r.notes || ''
    ]);

    const csv = [headers, ...rows]
      .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\r\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    const date = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `checkins_${date}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  });

  // ── Utility ──────────────────────────────────────────────────
  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
})();
