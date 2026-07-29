<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>HR Dashboard — Internship Nomination System</title>
<link rel="stylesheet" href="style.css">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>

<div id="loginView" class="login-box">
  <h2>HR / Admin Login</h2>
  <p style="font-size:15px;color:var(--muted)">Log in with your Royal Media Services HR email to view nominations.</p>
  <div class="field"><label>Email</label><input type="email" id="loginEmail" autocomplete="username"></div>
  <div class="field"><label>Password</label><input type="password" id="loginPassword" autocomplete="current-password"></div>
  <button id="loginBtn" style="width:100%">Log in</button>
  <div id="loginMsg" class="msg err" style="display:none"></div>
  <div class="link-row"><a id="goForgot">Forgot password?</a></div>
</div>

<div id="forgotView" class="login-box" style="display:none">
  <h2>Reset your password</h2>
  <p style="font-size:15px;color:var(--muted)">Enter your email and we'll send you a link to reset your password.</p>
  <div class="field"><label>Email</label><input type="email" id="forgotEmail"></div>
  <button id="forgotBtn" style="width:100%">Send reset link</button>
  <div id="forgotMsg" class="msg" style="display:none"></div>
  <div class="link-row"><a id="backToLoginFromForgot">Back to login</a></div>
</div>

<div id="appView" style="display:none">
  <header>
    <h1>Internship Nomination System</h1>
    <p>Royal Media Services Limited — HR &amp; Administration Dashboard</p>
  </header>
  <div class="wrap">

    <div class="account-box">
      <div class="who">
        <div><b id="acctName"></b> <span id="acctRoleTag" class="tag"></span></div>
        <div id="acctEmail" style="color:var(--muted)"></div>
      </div>
      <button class="ghost small-btn" id="logoutBtn">Log out</button>
    </div>

    <div class="tabs" id="tabs">
      <button class="active" data-tab="dashboardTab">Dashboard</button>
      <button data-tab="adminTab" id="adminTabBtn" style="display:none">Admin — Manage Accounts</button>
    </div>

    <div id="dashboardTab">
      <div class="toolbar" style="margin-bottom:14px">
        <div style="display:flex;align-items:center;gap:10px">
          <label style="margin:0;font-size:14.5px">Cohort:</label>
          <select id="cohortSelect" style="width:auto"></select>
        </div>
        <span></span>
      </div>
      <div class="datebar" id="dateBar"></div>

      <div class="card">
        <h2>Overview</h2>
        <div class="kpi-grid" id="kpiGrid"></div>
      </div>

      <div class="card">
        <h2>Gender Split</h2>
        <div id="genderBars"></div>
      </div>

      <div class="card">
        <h2>Nominations by Department</h2>
        <div id="deptBars"></div>
      </div>

      <div class="card">
        <h2>Institutions</h2>
        <div class="toolbar">
          <input type="text" id="instSearchBox" placeholder="Filter by institution or officer...">
          <div style="display:flex;gap:8px">
            <button class="ghost" id="exportInstBtn">Export (CSV)</button>
            <button class="ghost" id="exportInstXlsxBtn">Export (Excel)</button>
          </div>
        </div>
        <div class="tablewrap">
          <table id="instTable">
            <thead><tr>
              <th>Institution</th><th>Officer</th><th>Contact</th><th>Dean / HOD</th><th>Students</th>
              <th>Vernacular</th><th>Max 10</th><th>Min 4 Vern.</th><th>CVs</th><th>Interview Status</th><th></th>
            </tr></thead>
            <tbody></tbody>
          </table>
        </div>
        <div class="empty" id="instEmpty">No institutions submitted yet.</div>
      </div>

      <div class="card">
        <h2>Master Nominations</h2>
        <div class="toolbar" style="flex-wrap:wrap;gap:10px">
          <input type="text" id="searchBox" placeholder="Filter by name, institution, department...">
          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
            <select id="filterDept" style="width:auto"><option value="">All departments</option></select>
            <select id="filterStatus" style="width:auto">
              <option value="">All statuses</option>
              <option>Applied</option><option>Shortlisted</option><option>Interviewed</option>
              <option>Offered</option><option>Accepted</option><option>Declined</option><option>Placed</option>
            </select>
            <select id="filterVernacular" style="width:auto">
              <option value="">Vernacular: any</option><option value="yes">Vernacular: Yes</option><option value="no">Vernacular: No</option>
            </select>
            <button class="ghost" id="exportMasterBtn">Export (CSV)</button>
            <button class="ghost" id="exportMasterXlsxBtn">Export (Excel)</button>
          </div>
        </div>
        <div id="bulkBar" class="account-box" style="display:none;margin-bottom:10px">
          <div><b id="bulkCount">0</b> selected</div>
          <div style="display:flex;gap:8px;align-items:center">
            <select id="bulkStatus" style="width:auto">
              <option value="">Set status to...</option>
              <option>Applied</option><option>Shortlisted</option><option>Interviewed</option>
              <option>Offered</option><option>Accepted</option><option>Declined</option><option>Placed</option>
            </select>
            <button id="bulkApplyBtn">Apply</button>
          </div>
        </div>
        <div class="tablewrap">
          <table id="masterTable">
            <thead><tr>
              <th><input type="checkbox" id="selectAllBox"></th>
              <th>#</th><th>Institution</th><th>Full Name</th><th>Gender</th><th>Course</th><th>Department</th>
              <th>Area of Interest</th><th>Vernacular</th><th>Vern. Language</th><th>CV</th><th>Status</th>
              <th>Interview</th><th>Offer Letter</th>
            </tr></thead>
            <tbody></tbody>
          </table>
        </div>
        <div class="empty" id="masterEmpty">No students nominated yet.</div>
      </div>
    </div>

    <div id="scheduleModal" class="modal-overlay" style="display:none">
      <div class="modal-box">
        <h3>Schedule Interview</h3>
        <div class="field"><label>Date &amp; Time</label><input type="datetime-local" id="schedDatetime"></div>
        <div class="field"><label>Venue</label><input type="text" id="schedVenue" placeholder="e.g. HQ Boardroom"></div>
        <div class="field"><label>Panel</label><input type="text" id="schedPanel" placeholder="e.g. Jane Doe, John Kamau"></div>
        <p style="font-size:13.5px;color:var(--muted)">Saving with a date/time set emails the student their interview invite automatically.</p>
        <div id="schedMsg" class="msg" style="display:none"></div>
        <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:14px">
          <button class="ghost" id="schedCancelBtn">Cancel</button>
          <button id="schedSaveBtn">Save</button>
        </div>
      </div>
    </div>

    <div id="adminTab" style="display:none">
      <div class="card">
        <h2>Cohorts</h2>
        <p style="font-size:14.5px;color:var(--muted)">Exactly one cohort is active at a time — that's the one facilitators submit into and the one the dashboard shows by default. Create the next intake here, then activate it once you're ready to open nominations for it.</p>
        <div class="inline-form">
          <div class="field"><label>Name</label><input type="text" id="newCohortName" placeholder="e.g. January–April 2027"></div>
          <div class="field" style="max-width:170px"><label>Nomination Deadline</label><input type="date" id="newCohortDeadline"></div>
          <div class="field" style="max-width:170px"><label>Interview Date</label><input type="date" id="newCohortInterview"></div>
          <button id="addCohortBtn">Create cohort</button>
          <button class="ghost" id="cancelCohortEditBtn" style="display:none">Cancel</button>
        </div>
        <div id="addCohortMsg" class="msg" style="display:none"></div>
        <div class="tablewrap" style="margin-top:14px">
          <table id="cohortsTable">
            <thead><tr><th>Name</th><th>Nomination Deadline</th><th>Interview Date</th><th>Status</th><th></th></tr></thead>
            <tbody></tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>Add HR or Admin Account</h2>
        <p style="font-size:14.5px;color:var(--muted)">Placement officers register themselves from the nomination page. Use this form only for HR and Admin colleagues. They'll receive an email with a link to set their own password.</p>
        <div class="inline-form">
          <div class="field"><label>Full Name</label><input type="text" id="newFullName"></div>
          <div class="field"><label>Email</label><input type="email" id="newEmail"></div>
          <div class="field" style="max-width:140px"><label>Role</label>
            <select id="newRole"><option value="hr">HR</option><option value="admin">Admin</option></select>
          </div>
          <button id="addUserBtn">Create account</button>
        </div>
        <div id="addUserMsg" class="msg" style="display:none"></div>
      </div>

      <div class="card">
        <h2>All Accounts</h2>
        <div class="tablewrap">
          <table id="usersTable">
            <thead><tr>
              <th>Name</th><th>Email</th><th>Role</th><th>Institution</th><th>Status</th><th>Verified</th><th>Last login</th><th></th>
            </tr></thead>
            <tbody></tbody>
          </table>
        </div>
      </div>
    </div>

  </div>
</div>

<script>
let AUTH = JSON.parse(sessionStorage.getItem('hrAuth') || 'null');
const DEPT_ORDER = ["Radio (Digital & Programming)","TV Production","Digital","Editorial",
  "Technical Site","Studio Technical Operations (STO)","ICT Services","Marketing","HR & Administration"];

async function api(path, opts = {}) {
  opts.headers = opts.headers || {};
  if (AUTH && AUTH.token) opts.headers['Authorization'] = 'Bearer ' + AUTH.token;
  const res = await fetch('/api' + path, opts);
  const isJson = (res.headers.get('content-type') || '').includes('application/json');
  const body = isJson ? await res.json() : await res.text();
  if (!res.ok) throw new Error((body && body.error) || 'Request failed');
  return body;
}

function fmtDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

async function renderDateBar(dash) {
  if (!dash.deadline || !dash.interviewDate) {
    document.getElementById('dateBar').innerHTML =
      `<div><b>${dash.cohortName || 'All cohorts'}</b> — viewing combined data across cohorts, so no single deadline applies.</div>`;
    return;
  }
  const now = new Date();
  const deadline = new Date(dash.deadline + 'T23:59:59');
  const daysLeft = Math.ceil((deadline - now) / 86400000);
  let cls = 'ok';
  if (daysLeft < 0) cls = 'late'; else if (daysLeft <= 5) cls = 'warn';
  const label = daysLeft < 0 ? `${Math.abs(daysLeft)} day(s) past deadline` : `${daysLeft} day(s) remaining`;
  document.getElementById('dateBar').innerHTML =
    `<div><b>Nomination deadline:</b> ${fmtDate(dash.deadline)}</div>
     <div class="days ${cls}"><b>${label}</b></div>
     <div><b>Interview date:</b> ${fmtDate(dash.interviewDate)}</div>`;
}

// '' = active cohort (default), 'all' = every cohort, or a specific cohort id
let selectedCohortId = '';

function cohortQuery() {
  return selectedCohortId ? `?cohortId=${encodeURIComponent(selectedCohortId)}` : '';
}

async function loadCohorts() {
  const cohorts = await api('/cohorts');
  const sel = document.getElementById('cohortSelect');
  const prev = sel.value;
  sel.innerHTML = '';
  const activeOpt = document.createElement('option');
  activeOpt.value = ''; activeOpt.textContent = 'Active cohort';
  sel.appendChild(activeOpt);
  cohorts.forEach(c => {
    const o = document.createElement('option');
    o.value = c.id; o.textContent = c.name + (c.is_active ? ' (active)' : '');
    sel.appendChild(o);
  });
  const allOpt = document.createElement('option');
  allOpt.value = 'all'; allOpt.textContent = 'All cohorts';
  sel.appendChild(allOpt);
  sel.value = prev || '';

  if (AUTH.role === 'admin') renderCohortsTable(cohorts);
  return cohorts;
}

function renderCohortsTable(cohorts) {
  const body = document.querySelector('#cohortsTable tbody');
  body.innerHTML = '';
  cohorts.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${c.name}</td>
      <td>${fmtDate(c.nomination_deadline)}</td>
      <td>${fmtDate(c.interview_date)}</td>
      <td>${c.is_active ? '<span class="badge yes">Active</span>' : ''}</td>
      <td style="display:flex;gap:6px">
        <button class="ghost small-btn" data-edit-id="${c.id}">Edit</button>
        ${c.is_active ? '' : `<button class="ghost small-btn" data-activate-id="${c.id}">Activate</button>`}
      </td>
    `;
    tr.querySelector('[data-edit-id]').addEventListener('click', () => startEditCohort(c));
    const actBtn = tr.querySelector('[data-activate-id]');
    if (actBtn) actBtn.addEventListener('click', async () => {
      if (!confirm(`Make "${c.name}" the active cohort? Facilitators will start submitting into it immediately.`)) return;
      await api(`/cohorts/${c.id}/activate`, { method: 'PATCH' });
      await loadCohorts();
      await loadAll();
    });
    body.appendChild(tr);
  });
}

document.getElementById('cohortSelect').addEventListener('change', (e) => {
  selectedCohortId = e.target.value;
  loadAll();
});

// The Cohorts form doubles as both "create new" and "edit existing" — set
// editingCohortId to switch it into edit mode.
let editingCohortId = null;

function startEditCohort(c) {
  editingCohortId = c.id;
  document.getElementById('newCohortName').value = c.name;
  document.getElementById('newCohortDeadline').value = c.nomination_deadline.slice(0, 10);
  document.getElementById('newCohortInterview').value = c.interview_date.slice(0, 10);
  document.getElementById('addCohortBtn').textContent = 'Save changes';
  document.getElementById('cancelCohortEditBtn').style.display = 'inline-block';
  document.getElementById('addCohortMsg').style.display = 'none';
}

function resetCohortForm() {
  editingCohortId = null;
  document.getElementById('newCohortName').value = '';
  document.getElementById('newCohortDeadline').value = '';
  document.getElementById('newCohortInterview').value = '';
  document.getElementById('addCohortBtn').textContent = 'Create cohort';
  document.getElementById('cancelCohortEditBtn').style.display = 'none';
}

document.getElementById('cancelCohortEditBtn').addEventListener('click', resetCohortForm);

document.getElementById('addCohortBtn').addEventListener('click', async () => {
  const msg = document.getElementById('addCohortMsg');
  msg.style.display = 'none';
  const name = document.getElementById('newCohortName').value.trim();
  const nominationDeadline = document.getElementById('newCohortDeadline').value;
  const interviewDate = document.getElementById('newCohortInterview').value;
  try {
    if (editingCohortId) {
      await api(`/cohorts/${editingCohortId}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, nominationDeadline, interviewDate }),
      });
    } else {
      await api('/cohorts', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, nominationDeadline, interviewDate }),
      });
    }
    resetCohortForm();
    await loadCohorts();
    await loadAll();
  } catch (e) {
    msg.textContent = e.message;
    msg.className = 'msg err';
    msg.style.display = 'block';
  }
});

async function loadAll() {
  const q = cohortQuery();
  const [meta, dash, insts, students] = await Promise.all([
    api('/meta'), api(`/dashboard${q}`), api(`/institutions${q}`), api(`/students${q}`),
  ]);
  if (meta.environment === 'staging' && !document.querySelector('.staging-badge')) {
    const b = document.createElement('div');
    b.className = 'staging-badge';
    b.textContent = 'STAGING';
    document.body.appendChild(b);
  }
  renderDateBar(dash);
  renderKpis(dash);
  renderGender(dash);
  renderDept(dash);
  window._insts = insts;
  renderInstitutions(insts);
  window._students = students;
  populateDeptFilter();
  renderMaster(students);
  if (AUTH.role === 'admin') await loadUsers();
}

function populateDeptFilter() {
  const sel = document.getElementById('filterDept');
  if (sel.options.length > 1) return; // already populated once
  DEPT_ORDER.forEach(d => {
    const o = document.createElement('option'); o.value = d; o.textContent = d;
    sel.appendChild(o);
  });
}

function renderKpis(d) {
  document.getElementById('kpiGrid').innerHTML = `
    <div class="kpi"><div class="num">${d.institutionsCount}</div><div class="lbl">Institutions submitted</div></div>
    <div class="kpi"><div class="num">${d.studentsCount}</div><div class="lbl">Students nominated</div></div>
    <div class="kpi"><div class="num">${d.vernacularCount}</div><div class="lbl">Vernacular placements</div></div>
    <div class="kpi"><div class="num">${d.studentsCount ? Math.round(d.vernacularCount/d.studentsCount*100) : 0}%</div><div class="lbl">% vernacular</div></div>
    <div class="kpi ${d.overLimitInstitutions?'flag-bad':''}"><div class="num">${d.overLimitInstitutions}</div><div class="lbl">Over 10-student limit</div></div>
    <div class="kpi ${d.underVernacularInstitutions?'flag-bad':''}"><div class="num">${d.underVernacularInstitutions}</div><div class="lbl">Below 4-vernacular minimum</div></div>
  `;
}

function renderGender(d) {
  const { male, female } = d.genderSplit;
  const max = Math.max(male, female, 1);
  document.getElementById('genderBars').innerHTML = (male + female) ? `
    <div class="bar-row"><div class="lbl">Male</div><div class="bar-track"><div class="bar-fill" style="width:${male/max*100}%"></div></div><div class="val">${male}</div></div>
    <div class="bar-row"><div class="lbl">Female</div><div class="bar-track"><div class="bar-fill" style="width:${female/max*100}%"></div></div><div class="val">${female}</div></div>
  ` : '<div class="empty">No data yet.</div>';
}

function renderDept(d) {
  const counts = d.departmentCounts;
  const max = Math.max(...counts.map(c => c.count), d.otherDepartmentCount || 0, 1);
  let html = counts.map(c => `
    <div class="bar-row"><div class="lbl">${c.name}</div><div class="bar-track"><div class="bar-fill" style="width:${c.count/max*100}%"></div></div><div class="val">${c.count}</div></div>
  `).join('');
  if (d.otherDepartmentCount > 0) {
    html += `<div class="bar-row"><div class="lbl">Unrecognised / Other</div><div class="bar-track"><div class="bar-fill" style="width:${d.otherDepartmentCount/max*100}%;background:var(--red)"></div></div><div class="val">${d.otherDepartmentCount}</div></div>`;
  }
  document.getElementById('deptBars').innerHTML = d.studentsCount ? html : '<div class="empty">No data yet.</div>';
}

function renderInstitutions(insts, filter) {
  const term = (filter !== undefined ? filter : (document.getElementById('instSearchBox').value || '')).toLowerCase();
  const filteredInsts = insts.filter(r => !term || [r.name, r.officer_name].join(' ').toLowerCase().includes(term));
  const body = document.querySelector('#instTable tbody');
  body.innerHTML = '';
  document.getElementById('instEmpty').style.display = filteredInsts.length ? 'none' : 'block';
  document.getElementById('instTable').style.display = filteredInsts.length ? 'table' : 'none';
  filteredInsts.forEach(r => {
    const maxOk = r.students_count <= 10;
    const vernOk = r.vernacular_count >= 4;
    const hodLine1 = [r.hod_name, r.hod_title].filter(Boolean).join(' — ');
    const hodLine2 = [r.hod_phone, r.hod_email].filter(Boolean).join(' / ');
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${r.name}</td>
      <td>${r.officer_name || ''}</td>
      <td>${r.officer_email || ''}${r.officer_phone ? '<br>'+r.officer_phone : ''}</td>
      <td>${hodLine1}${hodLine1 && hodLine2 ? '<br>' : ''}${hodLine2}</td>
      <td>${r.students_count} / 10</td>
      <td>${r.vernacular_count} / 4</td>
      <td><span class="badge ${maxOk?'yes':'no'}">${maxOk?'Yes':'No'}</span></td>
      <td><span class="badge ${vernOk?'yes':'no'}">${vernOk?'Yes':'No'}</span></td>
      <td>${r.cv_count} / ${r.students_count}</td>
      <td></td>
      <td><button class="danger" data-id="${r.id}">Remove</button></td>
    `;
    const sel = document.createElement('select');
    ['Not Started','Invited','Interviewed','Selected','Not Selected'].forEach(opt => {
      const o = document.createElement('option'); o.value = opt; o.textContent = opt;
      if (r.interview_status === opt) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', async () => {
      await api(`/institutions/${r.id}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ interviewStatus: sel.value }),
      });
    });
    tr.children[9].appendChild(sel);
    tr.querySelector('button.danger').addEventListener('click', async () => {
      if (confirm(`Remove all nominations for "${r.name}"? This cannot be undone.`)) {
        await api(`/institutions/${r.id}`, { method: 'DELETE' });
        loadAll();
      }
    });
    body.appendChild(tr);
  });
}

// Bulk-selection state for the Master Nominations table. Cleared whenever the
// visible (filtered) list changes, since a selected row that scrolls out of
// the current filter shouldn't silently stay selected.
let selectedStudentIds = new Set();

function updateBulkBar() {
  const bar = document.getElementById('bulkBar');
  const count = selectedStudentIds.size;
  document.getElementById('bulkCount').textContent = count;
  bar.style.display = count ? 'flex' : 'none';
}

function currentMasterFilters() {
  return {
    term: (document.getElementById('searchBox').value || '').toLowerCase(),
    dept: document.getElementById('filterDept').value,
    status: document.getElementById('filterStatus').value,
    vernacular: document.getElementById('filterVernacular').value,
  };
}

function renderMaster(students, filterOverride) {
  const f = filterOverride !== undefined ? filterOverride : currentMasterFilters();
  const filtered = students.filter(s => {
    if (f.term && ![s.institution_name, s.full_name, s.department, s.area_of_interest, s.gender, s.course].join(' ').toLowerCase().includes(f.term)) return false;
    if (f.dept && s.department !== f.dept) return false;
    if (f.status && s.interview_outcome !== f.status) return false;
    if (f.vernacular === 'yes' && !s.vernacular) return false;
    if (f.vernacular === 'no' && s.vernacular) return false;
    return true;
  });
  // Drop any selected IDs that are no longer visible under the current filter.
  const visibleIds = new Set(filtered.map(s => s.id));
  selectedStudentIds.forEach(id => { if (!visibleIds.has(id)) selectedStudentIds.delete(id); });
  const body = document.querySelector('#masterTable tbody');
  body.innerHTML = '';
  document.getElementById('masterEmpty').style.display = filtered.length ? 'none' : 'block';
  document.getElementById('masterTable').style.display = filtered.length ? 'table' : 'none';
  filtered.forEach((s, i) => {
    const tr = document.createElement('tr');
    const cv = s.has_cv ? `<a href="/api/students/${s.id}/cv?token=${encodeURIComponent(AUTH.token)}" target="_blank">Download</a>` : '<span style="color:var(--muted)">None</span>';
    const interviewSummary = s.interview_datetime
      ? `${fmtDate(s.interview_datetime)}${s.interview_venue ? ' — ' + s.interview_venue : ''}`
      : '<span style="color:var(--muted)">Not scheduled</span>';
    const offerLink = s.offer_sent_at
      ? `<a href="/api/students/${s.id}/offer-letter?token=${encodeURIComponent(AUTH.token)}" target="_blank">Download</a> <span style="color:var(--muted);font-size:12.5px">(sent ${fmtDate(s.offer_sent_at)})</span>`
      : `<a href="/api/students/${s.id}/offer-letter?token=${encodeURIComponent(AUTH.token)}" target="_blank">Generate</a>`;
    tr.innerHTML = `<td><input type="checkbox" data-select-id="${s.id}" ${selectedStudentIds.has(s.id) ? 'checked' : ''}></td>
      <td>${i+1}</td><td>${s.institution_name}</td><td>${s.full_name}</td><td>${s.gender||''}</td>
      <td>${s.course||''}</td><td>${s.department||''}</td><td>${s.area_of_interest||''}</td>
      <td><span class="badge ${String(s.vernacular)==='true'?'yes':'no'}">${s.vernacular?'Yes':'No'}</span></td>
      <td>${s.vernacular_language||''}</td>
      <td>${cv}</td><td></td>
      <td>${interviewSummary}<br><button class="ghost small-btn" data-schedule-id="${s.id}">Schedule</button></td>
      <td>${offerLink}</td>`;
    tr.querySelector('[data-select-id]').addEventListener('change', (e) => {
      if (e.target.checked) selectedStudentIds.add(s.id); else selectedStudentIds.delete(s.id);
      document.getElementById('selectAllBox').checked = filtered.length > 0 && filtered.every(x => selectedStudentIds.has(x.id));
      updateBulkBar();
    });
    const sel = document.createElement('select');
    ['Applied','Shortlisted','Interviewed','Offered','Accepted','Declined','Placed'].forEach(opt => {
      const o = document.createElement('option'); o.value = opt; o.textContent = opt;
      if (s.interview_outcome === opt) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', () => api(`/students/${s.id}`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ interviewOutcome: sel.value }),
    }));
    tr.children[11].appendChild(sel);
    tr.querySelector('[data-schedule-id]').addEventListener('click', () => openScheduleModal(s));
    body.appendChild(tr);
  });
  document.getElementById('selectAllBox').checked = filtered.length > 0 && filtered.every(s => selectedStudentIds.has(s.id));
  updateBulkBar();
}

// ---- Interview scheduling modal ----
let scheduleStudentId = null;

function openScheduleModal(s) {
  scheduleStudentId = s.id;
  document.getElementById('schedDatetime').value = s.interview_datetime
    ? new Date(s.interview_datetime).toISOString().slice(0, 16) : '';
  document.getElementById('schedVenue').value = s.interview_venue || '';
  document.getElementById('schedPanel').value = s.interview_panel || '';
  document.getElementById('schedMsg').style.display = 'none';
  document.getElementById('scheduleModal').style.display = 'flex';
}

function closeScheduleModal() {
  document.getElementById('scheduleModal').style.display = 'none';
  scheduleStudentId = null;
}

document.getElementById('schedCancelBtn').addEventListener('click', closeScheduleModal);

document.getElementById('schedSaveBtn').addEventListener('click', async () => {
  const msg = document.getElementById('schedMsg');
  msg.style.display = 'none';
  const dt = document.getElementById('schedDatetime').value;
  try {
    await api(`/students/${scheduleStudentId}/schedule-interview`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        interviewDatetime: dt ? new Date(dt).toISOString() : null,
        interviewVenue: document.getElementById('schedVenue').value,
        interviewPanel: document.getElementById('schedPanel').value,
      }),
    });
    closeScheduleModal();
    await loadAll();
  } catch (e) {
    msg.textContent = e.message;
    msg.className = 'msg err';
    msg.style.display = 'block';
  }
});

// ---- Admin: account management ----

async function loadUsers() {
  const users = await api('/admin/users');
  const body = document.querySelector('#usersTable tbody');
  body.innerHTML = '';
  users.forEach(u => {
    const tr = document.createElement('tr');
    const statusTag = u.is_active ? '<span class="tag hr">Active</span>' : '<span class="tag inactive">Inactive</span>';
    const verifiedTag = u.email_verified ? '<span class="badge yes">Yes</span>' : '<span class="badge no">No</span>';
    tr.innerHTML = `
      <td>${u.full_name}</td>
      <td>${u.email}</td>
      <td><span class="tag ${u.role}">${u.role}</span></td>
      <td>${u.institution_name || ''}</td>
      <td>${statusTag}</td>
      <td>${verifiedTag}</td>
      <td>${u.last_login_at ? fmtDate(u.last_login_at) : 'Never'}</td>
      <td></td>
    `;
    const actions = document.createElement('div');
    actions.style.display = 'flex';
    actions.style.gap = '6px';

    const toggleBtn = document.createElement('button');
    toggleBtn.className = u.is_active ? 'danger small-btn' : 'ghost small-btn';
    toggleBtn.textContent = u.is_active ? 'Deactivate' : 'Activate';
    toggleBtn.addEventListener('click', async () => {
      await api(`/admin/users/${u.id}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !u.is_active }),
      });
      loadUsers();
    });
    actions.appendChild(toggleBtn);

    if (!u.email_verified) {
      const resendBtn = document.createElement('button');
      resendBtn.className = 'ghost small-btn';
      resendBtn.textContent = 'Resend email';
      resendBtn.addEventListener('click', async () => {
        const r = await api(`/admin/users/${u.id}/resend`, { method: 'POST' });
        alert(r.message);
      });
      actions.appendChild(resendBtn);
    }

    tr.children[7].appendChild(actions);
    body.appendChild(tr);
  });
}

document.getElementById('addUserBtn').addEventListener('click', async () => {
  const msg = document.getElementById('addUserMsg');
  msg.style.display = 'none';
  const payload = {
    fullName: document.getElementById('newFullName').value.trim(),
    email: document.getElementById('newEmail').value.trim(),
    role: document.getElementById('newRole').value,
  };
  try {
    const r = await api('/admin/users', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    msg.textContent = r.message;
    msg.className = 'msg ok';
    msg.style.display = 'block';
    document.getElementById('newFullName').value = '';
    document.getElementById('newEmail').value = '';
    loadUsers();
  } catch (e) {
    msg.textContent = e.message;
    msg.className = 'msg err';
    msg.style.display = 'block';
  }
});

// ---- Tabs ----
document.querySelectorAll('#tabs button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#tabs button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('dashboardTab').style.display = btn.dataset.tab === 'dashboardTab' ? 'block' : 'none';
    document.getElementById('adminTab').style.display = btn.dataset.tab === 'adminTab' ? 'block' : 'none';
  });
});

document.getElementById('searchBox').addEventListener('input', () => renderMaster(window._students || []));
document.getElementById('filterDept').addEventListener('change', () => renderMaster(window._students || []));
document.getElementById('filterStatus').addEventListener('change', () => renderMaster(window._students || []));
document.getElementById('filterVernacular').addEventListener('change', () => renderMaster(window._students || []));
document.getElementById('instSearchBox').addEventListener('input', () => renderInstitutions(window._insts || []));

document.getElementById('selectAllBox').addEventListener('change', (e) => {
  const rows = document.querySelectorAll('#masterTable tbody [data-select-id]');
  rows.forEach(box => {
    const id = Number(box.dataset.selectId);
    box.checked = e.target.checked;
    if (e.target.checked) selectedStudentIds.add(id); else selectedStudentIds.delete(id);
  });
  updateBulkBar();
});

document.getElementById('bulkApplyBtn').addEventListener('click', async () => {
  const status = document.getElementById('bulkStatus').value;
  if (!status) return;
  if (!selectedStudentIds.size) return;
  if (!confirm(`Set status to "${status}" for ${selectedStudentIds.size} student(s)? This may send status emails.`)) return;
  const ids = Array.from(selectedStudentIds);
  for (const id of ids) {
    await api(`/students/${id}`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ interviewOutcome: status }),
    });
  }
  selectedStudentIds.clear();
  document.getElementById('bulkStatus').value = '';
  await loadAll();
});

document.getElementById('exportMasterBtn').addEventListener('click', () => {
  const cohortParam = selectedCohortId ? `&cohortId=${encodeURIComponent(selectedCohortId)}` : '';
  window.open(`/api/export/students.csv?token=${encodeURIComponent(AUTH.token)}${cohortParam}`, '_blank');
});
document.getElementById('exportMasterXlsxBtn').addEventListener('click', () => {
  const cohortParam = selectedCohortId ? `&cohortId=${encodeURIComponent(selectedCohortId)}` : '';
  window.open(`/api/export/students.xlsx?token=${encodeURIComponent(AUTH.token)}${cohortParam}`, '_blank');
});
document.getElementById('exportInstBtn').addEventListener('click', () => {
  const cohortParam = selectedCohortId ? `&cohortId=${encodeURIComponent(selectedCohortId)}` : '';
  window.open(`/api/export/institutions.csv?token=${encodeURIComponent(AUTH.token)}${cohortParam}`, '_blank');
});
document.getElementById('exportInstXlsxBtn').addEventListener('click', () => {
  const cohortParam = selectedCohortId ? `&cohortId=${encodeURIComponent(selectedCohortId)}` : '';
  window.open(`/api/export/institutions.xlsx?token=${encodeURIComponent(AUTH.token)}${cohortParam}`, '_blank');
});

// ---- Auth ----

function showView(name) {
  ['loginView', 'forgotView', 'appView'].forEach(v => {
    document.getElementById(v).style.display = v === name ? 'block' : 'none';
  });
}

document.getElementById('goForgot').addEventListener('click', () => showView('forgotView'));
document.getElementById('backToLoginFromForgot').addEventListener('click', () => showView('loginView'));

document.getElementById('loginBtn').addEventListener('click', doLogin);
[document.getElementById('loginEmail'), document.getElementById('loginPassword')].forEach(el =>
  el.addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); }));

async function doLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const msg = document.getElementById('loginMsg');
  msg.style.display = 'none';
  try {
    const result = await api('/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (result.role === 'facilitator') throw new Error('This login is for HR and Admin staff only. Placement officers should use the nomination page.');
    AUTH = result;
    sessionStorage.setItem('hrAuth', JSON.stringify(AUTH));
    await enterApp();
  } catch (e) {
    msg.textContent = e.message;
    msg.style.display = 'block';
  }
}

document.getElementById('forgotBtn').addEventListener('click', async () => {
  const msg = document.getElementById('forgotMsg');
  msg.style.display = 'none';
  try {
    const r = await api('/auth/forgot-password', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: document.getElementById('forgotEmail').value.trim() }),
    });
    msg.textContent = r.message;
    msg.className = 'msg ok';
    msg.style.display = 'block';
  } catch (e) {
    msg.textContent = e.message;
    msg.className = 'msg err';
    msg.style.display = 'block';
  }
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  sessionStorage.removeItem('hrAuth');
  AUTH = null;
  location.reload();
});

async function enterApp() {
  showView('appView');
  document.getElementById('acctName').textContent = AUTH.fullName;
  document.getElementById('acctEmail').textContent = AUTH.email;
  const roleTag = document.getElementById('acctRoleTag');
  roleTag.textContent = AUTH.role;
  roleTag.className = 'tag ' + AUTH.role;
  document.getElementById('adminTabBtn').style.display = AUTH.role === 'admin' ? 'inline-block' : 'none';
  await loadCohorts();
  await loadAll();
}

(async function init() {
  if (AUTH && AUTH.token) {
    try { await enterApp(); return; } catch (e) { sessionStorage.removeItem('hrAuth'); AUTH = null; }
  }
  showView('loginView');
})();
</script>
</body>
</html>
