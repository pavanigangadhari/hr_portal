const DEFAULT_STREAM_VIDEO = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';

const PORTAL_URLS = {
  hrRound: 'https://hrround-git-main-pavani-a025.vercel.app/',
  assessment: 'https://technicalassessment-two.vercel.app/',
  techRound: 'https://technicalround.vercel.app/',
  careers: 'https://careerspage-six.vercel.app/'
};

const EMAILJS_CONFIG = {
  publicKey: 'LzrzUXThhX_P0vxgw',
  templateId: 'template_g5xbd7j',
  serviceId: 'service_14hqdwm'
};

function sendInterviewEmailJS(payload) {
  if (!window.emailjs) return Promise.resolve(false);
  emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
  return emailjs.send(
    EMAILJS_CONFIG.serviceId,
    EMAILJS_CONFIG.templateId,
    {
      to_email: payload.candidate_email,
      candidate_name: payload.candidate_name,
      position: payload.position,
      round_type: payload.round_type,
      scheduled_datetime: payload.scheduled_datetime,
      google_meet_link: payload.google_meet_link,
      interview_link: payload.unique_interview_url,
      careers_url: PORTAL_URLS.careers
    }
  );
}

function getPortalUrl(roundKey, cid, name) {
  const baseMap = {
    'HR Round': PORTAL_URLS.hrRound,
    'Assessment': PORTAL_URLS.assessment,
    'Tech Round': PORTAL_URLS.techRound,
    'Careers': PORTAL_URLS.careers
  };
  const baseUrl = baseMap[roundKey] || PORTAL_URLS.techRound;
  if (baseUrl === PORTAL_URLS.careers) return baseUrl;
  const sep = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${sep}cid=${cid}&name=${encodeURIComponent(name)}`;
}

const seedJobs = [
  { id: 1, title: 'Senior Full Stack AI Engineer', dept: 'IT', type: 'Full-time', location: 'Hyderabad / Hybrid', experience: '4+ Years', salary: '$145,000 / year', skills: 'JavaScript, React, Node.js, Python, AI', desc: 'Architect AI-powered recruitment workflows, React frontends, and Python backend services.', active: true },
  { id: 2, title: 'Cloud Security & GCC Lead', dept: 'IT', type: 'Full-time', location: 'Hyderabad', experience: '6+ Years', salary: '$155,000 / year', skills: 'AWS, Azure, Security, Leadership, Governance', desc: 'Lead enterprise cloud security posture, IAM governance, and multi-region compliance.', active: true },
  { id: 3, title: 'DevOps & Kubernetes Platform Engineer', dept: 'IT', type: 'Full-time', location: 'Remote / Hyderabad', experience: '4+ Years', salary: '$130,000 / year', skills: 'Kubernetes, Docker, CI/CD, AWS, Terraform', desc: 'Manage automated CI/CD pipelines, Terraform infrastructure, and production Kubernetes clusters.', active: true },
  { id: 5, title: 'Talent Acquisition Specialist', dept: 'Non-IT', type: 'Full-time', location: 'Hyderabad', experience: '2+ Years', salary: '$75,000 / year', skills: 'Recruitment, Stakeholder Management, Hiring', desc: 'Partner with department leads to source, screen, and coordinate end-to-end hiring.', active: true }
];

const seedCandidates = [
  {
    id: 1, name: 'Alexandra Chen', email: 'alexandra.chen@example.com', phone: '+91 98765 43210',
    education: 'M.Tech Computer Science, IIT Madras', experience: '5 Years', jobId: 1,
    skills: 'JavaScript, React, Node.js, Python, AI, TypeScript', resume: 'Resume.pdf', match: 95,
    stage: 'Tech Round', status: 'Active', regDate: '2026-11-10',
    assign: { total: 20, attempted: 20, right: 18, wrong: 2, score: 90, status: 'Completed' },
    tech: {
      evaluator: 'David Miller (Tech Lead)', rating: 94, problemSolving: 90, score: 92, status: 'Recorded & Analyzed',
      videoUrl: DEFAULT_STREAM_VIDEO,
      transcripts: [
        { q: 'Tech Q1: How do you prevent race conditions in React concurrent state updates?', ans: '"I use functional state updates with prevState or useReducer to serialize transactions."', ai: '"Demonstrates deep understanding of React fiber reconciliation and state batching."', score: 95 },
        { q: 'Tech Q2: How do you scale WebSocket connections across multiple Node.js instances?', ans: '"Use Redis Pub/Sub adapter with sticky sessions on the load balancer."', ai: '"Accurate distributed architecture with clean pub/sub decoupling."', score: 89 }
      ]
    },
    hr: { evaluator: 'Samantha Ray (Head of HR)', comm: 'Pending', culture: 'Pending', score: 0, status: 'Scheduled', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    schedules: {}
  },
  {
    id: 2, name: 'Rahul Verma', email: 'rahul.verma@example.com', phone: '+91 98450 11223',
    education: 'B.E. Information Security, NIT Surathkal', experience: '7 Years', jobId: 2,
    skills: 'AWS, Azure, Security, Leadership, Governance', resume: 'Resume.pdf', match: 88,
    stage: 'Final Review', status: 'Active', regDate: '2026-11-09',
    assign: { total: 25, attempted: 24, right: 21, wrong: 3, score: 84, status: 'Completed' },
    tech: { evaluator: 'David Miller (Tech Lead)', rating: 91, problemSolving: 91, score: 91, status: 'Recorded & Analyzed', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    hr: { evaluator: 'Samantha Ray (Head of HR)', comm: '92/100', culture: '86/100', score: 84, status: 'Completed', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    schedules: {}
  },
  {
    id: 6, name: 'Rohan Kapoor', email: 'rohan.kapoor@example.com', phone: '+91 98111 44556',
    education: 'B.Tech Electronics, VIT Vellore', experience: '2 Years', jobId: 3,
    skills: 'Linux, Basic Docker', resume: 'Rohan_Resume.pdf', match: 58,
    stage: 'Rejected', status: 'Rejected',
    rejectStage: 'AI Resume Screening',
    rejectReason: 'AI Resume Suitability score (58%) below required 75% Kubernetes/AWS threshold.',
    regDate: '2026-11-08',
    assign: { total: 20, attempted: 0, right: 0, wrong: 0, score: 0, status: 'Excluded' },
    tech: { evaluator: 'N/A', rating: 0, problemSolving: 0, score: 0, status: 'Excluded', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    hr: { evaluator: 'N/A', comm: 'N/A', culture: 'N/A', score: 0, status: 'Excluded', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    schedules: {}
  }
];

function normalizeJob(j) {
  return {
    id: Number(j.id || Date.now() + Math.floor(Math.random() * 1000)),
    title: String(j.title || 'Untitled Role').trim(),
    dept: String(j.dept || 'IT').trim(),
    type: String(j.job_type || j.type || 'Full-time').trim(),
    location: String(j.location || 'Hyderabad / Hybrid').trim(),
    experience: String(j.experience || '3+ Years').trim(),
    salary: String(j.salary || '$120,000 / year').trim(),
    skills: String(j.skills || '').trim(),
    desc: String(j.description || j.desc || '').trim(),
    active: j.active === undefined ? true : Boolean(Number(j.active) === 1 || j.active === true)
  };
}

let state = loadState();
let filterAbove75Only = false;
let focusedCandidateId = null;
let activityLogs = ['✔ System initialized enterprise session.'];

function loadState() {
  try {
    const saved = localStorage.getItem('pavani_ai_v4_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.jobs) && Array.isArray(parsed.candidates)) {
        return { jobs: parsed.jobs.map(normalizeJob), candidates: parsed.candidates };
      }
    }
  } catch (e) {}
  return { jobs: seedJobs.map(normalizeJob), candidates: seedCandidates };
}

function saveState() {
  try { localStorage.setItem('pavani_ai_v4_state', JSON.stringify(state)); } catch (e) {}
}

function addLog(text) {
  activityLogs.unshift(`✔ ${text}`);
  const el = document.getElementById('systemLog');
  if (el) el.innerHTML = activityLogs.slice(0, 6).join('<br>');
}

function toast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.style.display = 'block';
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => (t.style.display = 'none'), 3200);
}

function toggleMenu() { document.body.classList.toggle('sidebar-open'); }
function closeMenu() { document.body.classList.remove('sidebar-open'); }

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');
  document.querySelectorAll('.nav').forEach(n => n.classList.toggle('active', n.dataset.page === pageId));
  closeMenu();
  renderAll();
}

function getJob(id) {
  return state.jobs.find(j => Number(j.id) === Number(id)) || { title: 'Unassigned Position', dept: 'IT', skills: '' };
}

function getApplicantsForJob(jobId) {
  return state.candidates.filter(c => Number(c.jobId) === Number(jobId));
}

function getOverallScore(c) {
  return Math.round(((c.assign?.score || 0) + (c.tech?.score || 0) + (c.hr?.score || 0)) / 3);
}

function focusCandidateRound(cid, page) { focusedCandidateId = cid; showPage(page); }
function clearFocus() { focusedCandidateId = null; renderAll(); }

function renderAll() {
  renderDashboard();
  renderJobs();
  renderCandidates();
  renderApplications();
  renderScreening();
  renderInitialInterviews();
  renderAssignments();
  renderTechnical();
  renderHR();
  renderFinalReview();
  renderSelected();
  renderRejected();
}

function renderDashboard() {
  const activeJobs = state.jobs.filter(j => j.active);
  const above75 = state.candidates.filter(c => c.match >= 75);
  const evaluated = state.candidates.filter(c => (c.assign?.score || 0) > 0 || (c.tech?.score || 0) > 0);
  const selected = state.candidates.filter(c => c.status === 'Selected');

  document.getElementById('dashstats').innerHTML = `
    <div class="card kpi-card" onclick="showPage('jobs')"><div class="stat"><div><div class="sub">ACTIVE JOB VACANCIES</div><strong>${activeJobs.length}</strong></div><span class="tag">Live ↗</span></div></div>
    <div class="card kpi-card" onclick="showPage('candidates')"><div class="stat"><div><div class="sub">TOTAL REGISTERED</div><strong>${state.candidates.length}</strong></div><span class="tag blue">Pipeline ↗</span></div></div>
    <div class="card kpi-card" onclick="showPage('screening')"><div class="stat"><div><div class="sub">ABOVE 75% AI SCAN</div><strong>${above75.length}</strong></div><span class="tag">≥ 75% ↗</span></div></div>
    <div class="card kpi-card" onclick="showPage('assignments')"><div class="stat"><div><div class="sub">ASSESSMENTS</div><strong>${evaluated.length}</strong></div><span class="tag blue">Evaluated ↗</span></div></div>
    <div class="card kpi-card" onclick="showPage('selected')"><div class="stat"><div><div class="sub">SELECTED</div><strong>${selected.length}</strong></div><span class="tag">Hired ↗</span></div></div>
  `;

  const portals = [
    { label: 'HR Round', url: PORTAL_URLS.hrRound, desc: 'Behavioral & culture portal' },
    { label: 'Assessment', url: PORTAL_URLS.assessment, desc: 'Technical test & coding portal' },
    { label: 'Tech Round', url: PORTAL_URLS.techRound, desc: 'Live technical interview portal' },
    { label: 'Career Page', url: PORTAL_URLS.careers, desc: 'Public job applications' }
  ];
  document.getElementById('roundPortalsBar').innerHTML = `
    <h3>🔗 Connected Round & Career Portals</h3>
    <div class="portal-strip-grid">
      ${portals.map(p => `<div class="portal-tile"><strong>${p.label}</strong><div class="sub">${p.desc}</div><a class="ext-link portal" href="${p.url}" target="_blank" rel="noopener noreferrer">Open ${p.label} ↗</a></div>`).join('')}
    </div>
  `;

  const stages = ['Registered', 'Assessment', 'Tech Round', 'HR Round', 'Selected'];
  document.getElementById('funnelList').innerHTML = stages.map(s => `<div class="funnel-item"><span>${s}</span><span class="funnel-badge">${state.candidates.filter(c => c.stage === s || (s === 'Selected' && c.status === 'Selected')).length}</span></div>`).join('');

  document.getElementById('jobcards').innerHTML = activeJobs.length ? activeJobs.map(j => {
    const apps = getApplicantsForJob(j.id);
    return `
      <div class="card" style="margin:0">
        <div style="display:flex;justify-content:space-between;align-items:start;gap:8px"><h3>${j.title}</h3><span class="tag">${j.dept}</span></div>
        <div class="sub" style="margin-bottom:8px">${j.location} • ${j.experience} • ${j.salary}</div>
        <div class="applicant-chips">${apps.map(a => `<span class="applicant-chip" onclick="openCandidateDetailsModal(${a.id})">👤 ${a.name}</span>`).join('') || '<span class="sub">No applicants yet</span>'}</div>
        <button class="soft" onclick="openJob(${j.id})">Edit Vacancy</button>
      </div>
    `;
  }).join('') : `<div class="card" style="grid-column:1/-1"><div class="empty">No active jobs yet.</div></div>`;

  document.getElementById('recentrows').innerHTML = state.candidates.map(c => {
    const job = getJob(c.jobId);
    return `
      <tr>
        <td><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">${c.name} ↗</a><div class="sub">${c.email}</div></td>
        <td>${job.title}</td>
        <td><span class="tag ${c.match >= 75 ? '' : 'red'}">${c.match}%</span></td>
        <td>
          <div class="actions">
            <span class="round-chip ${c.hr?.score>0?'done':''}" onclick="focusCandidateRound(${c.id},'hr')">HR: ${c.hr?.score || 0}%</span>
            <span class="round-chip ${c.assign?.score>0?'done':''}" onclick="focusCandidateRound(${c.id},'assignments')">Test: ${c.assign?.score || 0}%</span>
            <span class="round-chip ${c.tech?.score>0?'done':''}" onclick="focusCandidateRound(${c.id},'technical')">Tech: ${c.tech?.score || 0}%</span>
          </div>
        </td>
        <td><button class="primary" onclick="openScheduleModal(${c.id})">Schedule</button></td>
      </tr>
    `;
  }).join('');
}

function renderJobs() {
  document.getElementById('jobrows').innerHTML = state.jobs.length ? state.jobs.map(j => {
    const apps = getApplicantsForJob(j.id);
    return `
      <tr>
        <td><strong>${j.title}</strong><div class="sub">${j.location} • ${j.skills}</div></td>
        <td>${j.dept}</td>
        <td>${j.type} • ${j.salary}</td>
        <td><span class="pill">👥 ${apps.length} Candidates</span></td>
        <td><span class="tag ${j.active ? '' : 'red'}">${j.active ? 'Active' : 'Inactive'}</span></td>
        <td>
          <div class="actions">
            <button class="soft" onclick="openJob(${j.id})">Edit</button>
            <button class="outline" onclick="toggleJobStatus(${j.id})">${j.active ? 'Deactivate' : 'Activate'}</button>
            <button class="danger" onclick="deleteJob(${j.id})">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }).join('') : `<tr><td colspan="6"><div class="empty">No jobs yet.</div></td></tr>`;
}

function renderCandidates() {
  const q = (document.getElementById('candsearch')?.value || '').toLowerCase();
  const dept = document.getElementById('deptfilter')?.value || '';
  const jobFilter = document.getElementById('jobfilter')?.value || '';
  const statusFilter = document.getElementById('statusfilter')?.value || '';

  const jf = document.getElementById('jobfilter');
  if (jf) {
    const prev = jf.value;
    jf.innerHTML = `<option value="">All Job Positions (${state.jobs.length})</option>` +
      state.jobs.map(j => `<option value="${j.id}">${j.title}</option>`).join('');
    jf.value = prev;
  }

  const list = state.candidates.filter(c => {
    const job = getJob(c.jobId);
    if (q && !c.name.toLowerCase().includes(q) && !c.email.toLowerCase().includes(q) && !job.title.toLowerCase().includes(q)) return false;
    if (dept && job.dept !== dept) return false;
    if (jobFilter && String(c.jobId) !== jobFilter) return false;
    if (statusFilter && c.stage !== statusFilter && c.status !== statusFilter) return false;
    return true;
  });

  document.getElementById('candrows').innerHTML = list.map(c => {
    const job = getJob(c.jobId);
    const badge = c.status === 'Rejected' ? '<span class="tag red">Rejected</span>' : `<span class="tag blue">${c.stage}</span>`;
    return `
      <tr>
        <td><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">👤 ${c.name}</a> ${badge}<div class="sub">${c.email}</div></td>
        <td>${job.title}</td>
        <td><button class="soft" onclick="openResumeModal(${c.id})">👁 View (${c.resume || 'Resume.pdf'})</button></td>
        <td><strong>${c.match}%</strong></td>
        <td><button class="danger" onclick="removeCandidate(${c.id})">🗑 Remove</button></td>
      </tr>
    `;
  }).join('');
}

function renderApplications() {
  const tbody = document.getElementById('approws');
  if (!tbody) return;

  const q = (document.getElementById('appsearch')?.value || '').toLowerCase();
  const jobFilter = document.getElementById('appjobfilter')?.value || '';
  const statusFilter = document.getElementById('appstatusfilter')?.value || '';

  const jf = document.getElementById('appjobfilter');
  if (jf) {
    const prev = jf.value;
    jf.innerHTML = `<option value="">All Job Positions (${state.jobs.length})</option>` +
      state.jobs.map(j => `<option value="${j.id}">${j.title}</option>`).join('');
    jf.value = prev;
  }

  const rows = state.candidates.filter(c => {
    const job = getJob(c.jobId);
    if (q && !c.name.toLowerCase().includes(q) && !c.email.toLowerCase().includes(q) && !job.title.toLowerCase().includes(q)) return false;
    if (jobFilter && String(c.jobId) !== jobFilter) return false;
    const appStatus = c.status === 'Rejected' ? 'Rejected' : (c.stage === 'New' ? 'New' : 'In Queue');
    if (statusFilter && appStatus !== statusFilter) return false;
    return true;
  });

  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="6"><div class="empty">No job applications match your filter. Click <strong>＋ Add Candidate</strong> or <strong>Import Portal JSON</strong>.</div></td></tr>`;
    return;
  }

  tbody.innerHTML = rows.map(c => {
    const job = getJob(c.jobId);
    const appStatus = c.status === 'Rejected' ? 'Rejected' : (c.stage === 'New' ? 'New' : 'In Queue');
    const badgeClass = appStatus === 'Rejected' ? 'red' : (appStatus === 'New' ? 'blue' : '');
    return `
      <tr>
        <td><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">👤 ${c.name}</a><div class="sub">${c.email}</div></td>
        <td>${job.title}</td>
        <td><button class="soft" onclick="openResumeModal(${c.id})">👁 View (${c.resume || 'Resume.pdf'})</button></td>
        <td><strong style="color:${c.match >= 75 ? '#0f172a' : '#dc2626'}">${c.match}%</strong></td>
        <td><span class="tag ${badgeClass}">${appStatus}</span></td>
        <td>
          <div class="actions">
            ${c.stage === 'New' && c.status !== 'Rejected' ? `<button class="success" onclick="moveApplicationToQueue(${c.id})">Move to Queue</button>` : ''}
            ${c.status !== 'Rejected' ? `<button class="primary" onclick="openScheduleModal(${c.id})">Schedule</button>` : ''}
            ${c.status !== 'Rejected' ? `<button class="danger" onclick="openRejectModal(${c.id}, 'Job Applications')">✖ Reject</button>` : `<button class="outline" onclick="restoreCandidate(${c.id})">↩ Restore</button>`}
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function moveApplicationToQueue(id) {
  const c = state.candidates.find(x => Number(x.id) === Number(id));
  if (!c) return;
  c.stage = 'Registered';
  c.status = 'Active';
  saveState();
  renderAll();
  toast(`${c.name} moved to Candidate Queue.`);
}

function renderScreening() {
  const list = filterAbove75Only ? state.candidates.filter(c => c.match >= 75) : state.candidates;
  document.getElementById('screeninglist').innerHTML = list.map(c => {
    const job = getJob(c.jobId);
    const pass = c.match >= 75;
    return `
      <div class="card ${pass ? '' : 'below-threshold'}">
        <div class="candidate">
          <div><h3>${c.name} - <strong>${job.title}</strong></h3><div class="sub">AI Match: <strong>${c.match}%</strong></div></div>
          <div class="actions">
            <span class="tag ${pass ? '' : 'red'}">${pass ? 'Suitable (≥ 75%)' : 'Below Threshold'}</span>
            ${pass ? `<button class="soft" onclick="openScheduleModal(${c.id})">Schedule →</button>` : `<button class="danger" onclick="openRejectModal(${c.id}, 'AI Resume Screening')">✖ Reject</button>`}
          </div>
        </div>
        <div class="progress ${pass ? '' : 'red-bar'}"><span style="width:${c.match}%"></span></div>
      </div>
    `;
  }).join('');
}

function renderInitialInterviews() {
  const list = state.candidates.filter(c => c.match >= 75 && c.status !== 'Rejected');
  document.getElementById('initiallist').innerHTML = list.map(c => {
    const job = getJob(c.jobId);
    return `
      <div class="card">
        <div class="candidate">
          <div><h3>${c.name} <span class="sub">(${job.title})</span></h3><div class="sub">${c.email}</div></div>
          <button class="primary" onclick="openScheduleModal(${c.id})">📅 Schedule & Send Email</button>
        </div>
      </div>
    `;
  }).join('');
}

function renderAssignments() {
  const list = state.candidates.filter(c => c.match >= 75 && c.status !== 'Rejected' && (!focusedCandidateId || c.id === focusedCandidateId));
  document.getElementById('assignmentlist').innerHTML = list.map(c => {
    const job = getJob(c.jobId);
    const a = c.assign || { total: 20, attempted: 0, right: 0, wrong: 0, score: 0 };
    return `
      <div class="card">
        <div class="candidate">
          <div>
            <h3><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">${c.name}</a> <span class="sub">(${job.title})</span></h3>
            <div class="sub">Assessment Result • Portal: <a href="${getPortalUrl('Assessment', c.id, c.name)}" target="_blank" rel="noopener noreferrer">Open Assessment ↗</a></div>
          </div>
          <div class="actions">
            <button class="outline" onclick="openCandidateDetailsModal(${c.id})">← Candidate Details</button>
            <button class="danger" onclick="openRejectModal(${c.id}, 'Assessment')">✖ Reject</button>
            <button class="success" onclick="showPage('technical')">Pass to Tech Round →</button>
          </div>
        </div>
        <div class="scorebox scorebox-5">
          <div class="score"><span class="sub">TOTAL QUESTIONS</span><b>${a.total}</b></div>
          <div class="score"><span class="sub">ATTEMPTED</span><b>${a.attempted}</b></div>
          <div class="score score-green"><span class="sub">RIGHT (CORRECT)</span><b>${a.right}</b></div>
          <div class="score score-red"><span class="sub">WRONG</span><b>${a.wrong}</b></div>
          <div class="score score-blue"><span class="sub">RESULT SCORE</span><b>${a.score}%</b></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderTechnical() {
  const list = state.candidates.filter(c => c.match >= 75 && c.status !== 'Rejected' && (!focusedCandidateId || c.id === focusedCandidateId));
  document.getElementById('technicallist').innerHTML = list.map(c => {
    const job = getJob(c.jobId);
    const t = c.tech || { evaluator: 'Tech Lead', rating: 0, problemSolving: 0, score: 0, status: 'Pending', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] };
    return `
      <div class="card">
        <div class="candidate">
          <div>
            <h3><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">${c.name}</a> <span class="sub">(${job.title})</span></h3>
            <div class="sub">Technical Evaluator: ${t.evaluator} • Portal: <a href="${getPortalUrl('Tech Round', c.id, c.name)}" target="_blank" rel="noopener noreferrer">Open Tech Round ↗</a></div>
          </div>
          <div class="actions">
            <button class="primary" onclick="playVideoModal('${c.name} - Tech Round', '${t.videoUrl}')">▶ Play Interview</button>
            <button class="vlc-btn" onclick="openVLC('${t.videoUrl}')">🎬 Open VLC Player</button>
            <button class="danger" onclick="openRejectModal(${c.id}, 'Tech Round')">✖ Reject</button>
            <button class="success" onclick="showPage('hr')">Pass to HR Round</button>
          </div>
        </div>
        <div class="scorebox">
          <div class="score"><span class="sub">TECHNICAL RATING</span><b>${t.rating ? t.rating + '/100' : 'Pending'}</b></div>
          <div class="score"><span class="sub">PROBLEM SOLVING & DESIGN</span><b>${t.problemSolving ? t.problemSolving + '/100' : 'Pending'}</b></div>
          <div class="score score-green"><span class="sub">TECH SESSION STATUS</span><b>${t.status}</b></div>
          <div class="score score-blue"><span class="sub">RESULT SCORE</span><b>${t.score}%</b></div>
        </div>
        <div class="attempt-strip">
          <strong>Question Summary:</strong>
          <span>Total: <b>${t.transcripts.length}</b></span>
          <span>Attempted: <b>${t.transcripts.length}</b></span>
          <span style="color:#059669">Right: <b>${t.transcripts.filter(x => x.score >= 70).length}</b></span>
          <span style="color:#dc2626">Wrong: <b>${t.transcripts.filter(x => x.score < 70).length}</b></span>
          <a style="margin-left:auto" class="cand-link" onclick="openCandidateDetailsModal(${c.id})">← Candidate Details & Rounds</a>
        </div>
        <div class="transcript-label">AI SPEECH TRANSCRIPTS & TECHNICAL SCORECARD</div>
        ${(t.transcripts || []).map(tr => `
          <div class="q-card">
            <div class="q-header"><span class="q-title">${tr.q}</span><span class="q-score">Score: ${tr.score}/100</span></div>
            <div class="q-grid">
              <div class="q-box"><div class="q-box-label">CANDIDATE AUDIO RESPONSE</div>${tr.ans}</div>
              <div class="q-box"><div class="q-box-label">AI TECHNICAL & ARCHITECTURE ALIGNMENT</div>${tr.ai}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }).join('');
}

function renderHR() {
  const list = state.candidates.filter(c => c.match >= 75 && c.status !== 'Rejected' && (!focusedCandidateId || c.id === focusedCandidateId));
  document.getElementById('hrlist').innerHTML = list.map(c => {
    const job = getJob(c.jobId);
    const h = c.hr || { evaluator: 'Head of HR', comm: 'Pending', culture: 'Pending', score: 0, status: 'Pending', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] };
    return `
      <div class="card">
        <div class="candidate">
          <div><h3>${c.name} <span class="sub">(${job.title})</span></h3><div class="sub">HR Evaluator: ${h.evaluator}</div></div>
          <div class="actions">
            <button class="primary" onclick="playVideoModal('${c.name} - HR Round', '${h.videoUrl}')">▶ Play Interview</button>
            <button class="vlc-btn" onclick="openVLC('${h.videoUrl}')">🎬 Open VLC Player</button>
            <button class="success" onclick="showPage('final')">Pass to Final AI Review</button>
          </div>
        </div>
        <div class="scorebox">
          <div class="score"><span class="sub">COMMUNICATION</span><b>${h.comm}</b></div>
          <div class="score"><span class="sub">CULTURE FIT</span><b>${h.culture}</b></div>
          <div class="score"><span class="sub">STATUS</span><b>${h.status}</b></div>
          <div class="score score-blue"><span class="sub">RESULT SCORE</span><b>${h.score}%</b></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderFinalReview() {
  const list = state.candidates.filter(c => c.match >= 75 && c.status !== 'Rejected');
  document.getElementById('finallist').innerHTML = list.map(c => {
    const job = getJob(c.jobId);
    const overall = getOverallScore(c);
    const rec = overall >= 80 ? 'Strong Hire Recommendation (Selected)' : 'Pending Remaining Rounds';
    return `
      <div class="card">
        <div class="candidate">
          <div><h3><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">${c.name}</a> - ${job.title}</h3><div class="sub">${rec}</div></div>
          <div class="actions">
            <button class="success" onclick="selectCandidate(${c.id})">✔ Approve & Select</button>
            <button class="danger" onclick="openRejectModal(${c.id}, 'Final AI Review')">✖ Reject</button>
          </div>
        </div>
        <div class="scorebox">
          <div class="score score-blue"><span class="sub">OVERALL SCORE</span><b>${overall}%</b></div>
          <div class="score"><span class="sub">HR ROUND</span><b>${c.hr?.score || 0}%</b></div>
          <div class="score"><span class="sub">ASSESSMENT</span><b>${c.assign?.score || 0}%</b></div>
          <div class="score"><span class="sub">TECH ROUND</span><b>${c.tech?.score || 0}%</b></div>
        </div>
        <div class="synth-box">
          <div class="synth-title">🤖 AI Executive Synthesis</div>
          <div style="font-size:12px;color:#334155">Candidate ${c.name} scored ${c.hr?.score || 0}% in HR Round, ${c.assign?.score || 0}% in Assessment, and ${c.tech?.score || 0}% in Tech Round. Final AI Recommendation: <strong>${overall >= 80 ? 'Selected' : 'Pending'}</strong>.</div>
        </div>
      </div>
    `;
  }).join('');
}

function renderSelected() {
  const list = state.candidates.filter(c => c.status === 'Selected');
  document.getElementById('selectedlist').innerHTML = list.length ? list.map(c => `<div class="card-selected"><h3>${c.name}</h3><div class="sub">${c.email}</div></div>`).join('') : '<div class="empty">No selected candidates yet.</div>';
}

function renderRejected() {
  const list = state.candidates.filter(c => c.status === 'Rejected' || c.stage === 'Rejected');
  document.getElementById('rejectedlist').innerHTML = list.length ? list.map(c => {
    const job = getJob(c.jobId);
    return `
      <div class="card-rejected">
        <div class="candidate">
          <div>
            <h3><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">${c.name}</a> <span class="sub">(${job.title} • ${c.email})</span></h3>
            <div class="sub">Rejected at: <strong>${c.rejectStage || 'AI Resume Screening'}</strong> • AI Match: <strong>${c.match}%</strong></div>
            <div style="margin-top:6px;font-size:12px;color:#991b1b"><strong>Audit Reason:</strong> ${c.rejectReason || 'Below threshold'}</div>
          </div>
          <div class="actions">
            <span class="tag red">Archived</span>
            <button class="outline" onclick="restoreCandidate(${c.id})">↩ Restore Candidate</button>
            <button class="danger" onclick="removeCandidate(${c.id})">🗑 Delete Permanently</button>
          </div>
        </div>
      </div>
    `;
  }).join('') : '<div class="empty">No rejected candidates in archive.</div>';
}

function openModal(title, html) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('modal').classList.add('show');
}
function closeModal() { document.getElementById('modal').classList.remove('show'); }

function openJob(id = null) {
  const existing = id ? state.jobs.find(j => Number(j.id) === Number(id)) : null;
  openModal(existing ? 'Edit Job Vacancy' : 'Post New Job Vacancy', `
    <div class="field"><label>Job Title</label><input id="jTitle" value="${existing ? existing.title : ''}"></div>
    <div class="formgrid">
      <div class="field"><label>Department</label><select id="jDept"><option ${existing?.dept==='IT'?'selected':''}>IT</option><option ${existing?.dept==='Non-IT'?'selected':''}>Non-IT</option><option ${existing?.dept==='Medical'?'selected':''}>Medical</option></select></div>
      <div class="field"><label>Location</label><input id="jLoc" value="${existing ? existing.location : 'Hyderabad'}"></div>
      <div class="field"><label>Experience</label><input id="jExp" value="${existing ? existing.experience : '3+ Years'}"></div>
      <div class="field"><label>Salary</label><input id="jSal" value="${existing ? existing.salary : '$120,000 / year'}"></div>
    </div>
    <div class="field"><label>Required Skills</label><input id="jSkills" value="${existing ? existing.skills : ''}"></div>
    <div class="field"><label>Description</label><textarea id="jDesc">${existing ? existing.desc : ''}</textarea></div>
    <div class="field"><label>Status</label><select id="jActive"><option value="true" ${existing?.active !== false ? 'selected' : ''}>Active</option><option value="false" ${existing?.active === false ? 'selected' : ''}>Inactive</option></select></div>
    <button class="primary" onclick="saveJob(${id || 'null'})">Save Job Vacancy</button>
  `);
}

async function saveJob(id) {
  const title = document.getElementById('jTitle').value.trim();
  if (!title) return toast('Job title is required.');
  const payload = normalizeJob({
    id: id || Date.now(), title, dept: document.getElementById('jDept').value, type: 'Full-time',
    location: document.getElementById('jLoc').value, experience: document.getElementById('jExp').value,
    salary: document.getElementById('jSal').value, skills: document.getElementById('jSkills').value,
    desc: document.getElementById('jDesc').value, active: document.getElementById('jActive').value === 'true'
  });
  try {
    const res = await fetch('/api/jobs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (res.ok) { const d = await res.json(); if (d.id) payload.id = Number(d.id); }
  } catch (e) {}
  if (id) { const i = state.jobs.findIndex(x => Number(x.id) === Number(id)); if (i > -1) state.jobs[i] = payload; }
  else state.jobs.unshift(payload);
  saveState(); closeModal(); renderAll(); toast('Job vacancy saved!');
}

function openCandidate(prefillJobId = null) {
  const jobsList = state.jobs.length ? state.jobs : seedJobs;
  const activeJobId = prefillJobId || (jobsList.find(j => j.active)?.id ?? jobsList[0]?.id ?? 1);

  openModal('Add Candidate / Job Application', `
    <div class="formgrid">
      <div class="field"><label>Full Name</label><input id="cName" placeholder="e.g. Priya Sharma"></div>
      <div class="field"><label>Email</label><input id="cEmail" type="email" placeholder="priya.sharma@example.com"></div>
      <div class="field"><label>Phone</label><input id="cPhone" placeholder="+91 98765 43210"></div>
      <div class="field"><label>Experience</label><input id="cExp" placeholder="e.g. 4 Years"></div>
    </div>
    <div class="formgrid">
      <div class="field">
        <label>Applied Job Position</label>
        <select id="cJob">
          ${jobsList.map(j => `<option value="${j.id}" ${Number(j.id) === Number(activeJobId) ? 'selected' : ''}>${j.title} (${j.dept})</option>`).join('')}
        </select>
      </div>
      <div class="field"><label>Resume File Name</label><input id="cResume" value="Resume.pdf"></div>
    </div>
    <div class="field"><label>Education</label><input id="cEdu" placeholder="e.g. B.Tech Computer Science"></div>
    <div class="field"><label>Skills (comma-separated)</label><input id="cSkills" placeholder="Python, React, Node.js, AWS"></div>
    <div class="formgrid">
      <div class="field"><label>AI Match %</label><input id="cMatch" type="number" min="0" max="100" value="85"></div>
      <div class="field">
        <label>Initial Stage</label>
        <select id="cStage">
          <option value="Registered">Registered (Candidate Queue)</option>
          <option value="New">New Application</option>
        </select>
      </div>
    </div>
    <div class="actions">
      <button class="primary" onclick="saveCandidate()">Save Candidate</button>
      <button class="outline" onclick="closeModal()">Cancel</button>
    </div>
  `);
}

async function saveCandidate() {
  const name = (document.getElementById('cName')?.value || '').trim();
  const email = (document.getElementById('cEmail')?.value || '').trim();
  const phone = (document.getElementById('cPhone')?.value || '').trim();
  const experience = (document.getElementById('cExp')?.value || 'N/A').trim();
  const jobId = Number(document.getElementById('cJob')?.value || 1);
  const resume = (document.getElementById('cResume')?.value || 'Resume.pdf').trim();
  const education = (document.getElementById('cEdu')?.value || 'N/A').trim();
  const skills = (document.getElementById('cSkills')?.value || '').trim();
  const match = Math.max(0, Math.min(100, Number(document.getElementById('cMatch')?.value ?? 85)));
  const stage = document.getElementById('cStage')?.value || 'Registered';

  if (!name || !email) return toast('Full name and email are required.');

  const candidate = {
    id: Date.now(), name, email, phone, education, experience, jobId, skills, resume, match,
    stage, status: 'Active', regDate: new Date().toISOString().split('T')[0],
    assign: { total: 20, attempted: 0, right: 0, wrong: 0, score: 0, status: 'Pending' },
    tech: { evaluator: 'AI & Tech Lead', rating: 0, problemSolving: 0, score: 0, status: 'Pending', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    hr: { evaluator: 'AI & HR Head', comm: 'Pending', culture: 'Pending', score: 0, status: 'Pending', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    schedules: {}
  };

  try {
    const res = await fetch('/api/candidates', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(candidate) });
    if (res.ok) { const d = await res.json(); if (d.id) candidate.id = Number(d.id); }
  } catch (e) {}

  state.candidates.unshift(candidate);
  saveState(); closeModal(); addLog(`Added candidate: ${name}`); renderAll(); toast(`${name} added!`);
}

function mergeImportedApplicants(items) {
  if (!Array.isArray(items) || !items.length) return 0;
  let count = 0;
  items.forEach(item => {
    const name = String(item.name || '').trim();
    const email = String(item.email || '').trim().toLowerCase();
    if (!name || !email) return;
    const job = state.jobs.find(j => Number(j.id) === Number(item.jobId || item.job_id)) ||
      state.jobs.find(j => j.title.toLowerCase() === String(item.position || item.job_title || '').toLowerCase()) ||
      state.jobs[0];
    const jobId = job ? job.id : 1;
    if (state.candidates.some(c => c.email.toLowerCase() === email && Number(c.jobId) === Number(jobId))) return;
    state.candidates.unshift({
      id: Number(item.id || Date.now() + Math.floor(Math.random() * 10000)),
      name, email, phone: item.phone || 'N/A', education: item.education || 'N/A', experience: item.experience || 'N/A',
      jobId, skills: item.skills || job?.skills || '', resume: item.resume || 'Resume.pdf',
      match: Number(item.match || item.match_score || 80), stage: item.stage || 'New', status: 'Active',
      assign: { total: 20, attempted: 0, right: 0, wrong: 0, score: 0, status: 'Pending' },
      tech: { evaluator: 'AI & Tech Lead', rating: 0, problemSolving: 0, score: 0, status: 'Pending', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
      hr: { evaluator: 'AI & HR Head', comm: 'Pending', culture: 'Pending', score: 0, status: 'Pending', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
      schedules: {}
    });
    count += 1;
  });
  return count;
}

function openImportCareersModal() {
  openModal('Import Applicants from Career Page (JSON)', `
    <div class="sub" style="margin-bottom:10px">Paste a JSON array of candidates from <code>careerspage-six.vercel.app</code>.</div>
    <div class="field"><textarea id="portalImportJson" placeholder='[{"name":"Ananya Rao","email":"ananya@example.com","position":"Senior Full Stack AI Engineer","match":88}]'></textarea></div>
    <button class="primary" onclick="applyPortalImportJson()">Import Applications</button>
  `);
}

function applyPortalImportJson() {
  try {
    const raw = document.getElementById('portalImportJson').value.trim();
    const parsed = JSON.parse(raw);
    const list = Array.isArray(parsed) ? parsed : (parsed.applications || parsed.candidates || []);
    const count = mergeImportedApplicants(list);
    saveState(); closeModal(); renderAll(); toast(`Imported ${count} application(s)!`);
  } catch (e) { toast('Invalid JSON format.'); }
}

async function syncJobsFromCareersPortal() {
  let imported = 0;
  try {
    const res = await fetch('/api/careers/sync');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.jobs)) {
        data.jobs.forEach(rawJob => {
          const extJob = normalizeJob(rawJob);
          const idx = state.jobs.findIndex(j => Number(j.id) === Number(extJob.id) || j.title.toLowerCase() === extJob.title.toLowerCase());
          if (idx === -1) state.jobs.unshift(extJob);
          else state.jobs[idx] = { ...state.jobs[idx], ...extJob };
        });
      }
    }
  } catch (e) {}
  try {
    const appRes = await fetch('/api/careers/applications');
    if (appRes.ok) {
      const appData = await appRes.json();
      imported = mergeImportedApplicants(appData.applications || []);
    }
  } catch (e) {}
  saveState(); renderAll(); toast(imported ? `Synced & imported ${imported} application(s)!` : 'Synced portal jobs.');
}

function toggleJobStatus(id) { const j = state.jobs.find(x => Number(x.id) === Number(id)); if (!j) return; j.active = !j.active; saveState(); renderAll(); }
function deleteJob(id) { state.jobs = state.jobs.filter(j => Number(j.id) !== Number(id)); saveState(); renderAll(); }
function removeCandidate(id) { state.candidates = state.candidates.filter(c => Number(c.id) !== Number(id)); saveState(); renderAll(); }
function selectCandidate(id) { const c = state.candidates.find(x => Number(x.id) === Number(id)); if (!c) return; c.status = 'Selected'; c.stage = 'Selected'; saveState(); renderAll(); }
function restoreCandidate(id) { const c = state.candidates.find(x => Number(x.id) === Number(id)); if (!c) return; c.status = 'Active'; c.stage = 'Registered'; delete c.rejectStage; delete c.rejectReason; saveState(); renderAll(); }
function openRejectModal(id, stage) { const c = state.candidates.find(x => Number(x.id) === Number(id)); if (!c) return; c.status = 'Rejected'; c.stage = 'Rejected'; c.rejectStage = stage; c.rejectReason = 'Rejected by HR Admin'; saveState(); renderAll(); toast(`${c.name} moved to Rejected Archive.`); }

function openScheduleModal(cid, roundName = 'HR Round') {
  const c = state.candidates.find(x => Number(x.id) === Number(cid));
  if (!c) return;
  const autoMeet = `https://meet.google.com/${Math.random().toString(36).substring(2,5)}-${Math.random().toString(36).substring(2,6)}-${Math.random().toString(36).substring(2,5)}`;
  openModal(`Schedule Interview — ${c.name}`, `
    <div class="field"><label>Round</label><select id="schRound"><option ${roundName==='HR Round'?'selected':''}>HR Round</option><option ${roundName==='Assessment'?'selected':''}>Assessment</option><option ${roundName==='Tech Round'?'selected':''}>Tech Round</option></select></div>
    <div class="field"><label>Date & Time</label><input type="datetime-local" id="schDate" value="2026-12-22T10:30"></div>
    <div class="field"><label>Google Meet</label><input id="schMeet" value="${autoMeet}"></div>
    <button class="primary" onclick="confirmSchedule(${cid})">📅 Schedule & Send Email</button>
  `);
}

async function confirmSchedule(cid) {
  const c = state.candidates.find(x => Number(x.id) === Number(cid));
  const job = getJob(c.jobId);
  const round = document.getElementById('schRound').value;
  const dt = document.getElementById('schDate').value.replace('T', ' ');
  const meet = document.getElementById('schMeet').value;
  let portalUrl = getPortalUrl(round, cid, c.name);
  try {
    const res = await fetch('/api/interviews/schedule', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ candidate_id: cid, candidate_name: c.name, candidate_email: c.email, position: job.title, round_type: round, scheduled_datetime: dt, google_meet_link: meet }) });
    const d = await res.json();
    if (d.unique_interview_url) portalUrl = d.unique_interview_url;
  } catch (e) {}
  try { await sendInterviewEmailJS({ candidate_email: c.email, candidate_name: c.name, position: job.title, round_type: round, scheduled_datetime: dt, google_meet_link: meet, unique_interview_url: portalUrl }); } catch (e) {}
  c.stage = round; saveState(); closeModal(); renderAll(); toast(`Scheduled & emailed ${c.email}!`);
}

function openCandidateDetailsModal(cid) { const c = state.candidates.find(x => Number(x.id) === Number(cid)); if (!c) return; openModal(c.name, `<div class="offer-box"><div><strong>Email:</strong> ${c.email}</div><div><strong>Role:</strong> ${getJob(c.jobId).title}</div><div><strong>Skills:</strong> ${c.skills || 'N/A'}</div><div><strong>AI Match:</strong> ${c.match}%</div></div>`); }
function openResumeModal(cid) { openCandidateDetailsModal(cid); }
function openAssignment() { toast('Assignments synced.'); }
function playVideoModal(title, url) { openModal(title, `<video src="${url}" controls autoplay style="width:100%;border-radius:10px"></video>`); }
function openVLC(url) { window.open(`vlc://${url}`, '_blank'); }
function syncExternalRoundResults() { toast('All interview round scorecards are synced.'); }
function runAllResumeAIScans() { renderAll(); toast('AI Resume Scan complete.'); }
function toggleScreeningFilter() { filterAbove75Only = !filterAbove75Only; renderScreening(); }

document.addEventListener('DOMContentLoaded', () => { renderAll(); });
