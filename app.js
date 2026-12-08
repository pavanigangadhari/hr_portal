const DEFAULT_STREAM_VIDEO = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';

// Order-wise URLs: HR Round -> Assessment -> Tech Round -> Career Portal
const PORTAL_URLS = {
  hrRound: 'https://hrround-git-main-pavani-a025.vercel.app/',
  assessment: 'https://technicalassessment-two.vercel.app/',
  techRound: 'https://technicalround.vercel.app/',
  careers: 'https://careerspage-six.vercel.app/'
};

function getPortalUrl(roundKey, cid, name) {
  const baseMap = {
    'HR Round': PORTAL_URLS.hrRound,
    'HR Culture Round': PORTAL_URLS.hrRound,
    'Assessment': PORTAL_URLS.assessment,
    'Tech Assessment': PORTAL_URLS.assessment,
    'Tech Round': PORTAL_URLS.techRound,
    'Technical Round': PORTAL_URLS.techRound,
    'Careers': PORTAL_URLS.careers,
    'Career Portal': PORTAL_URLS.careers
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
    id: 1,
    name: 'Alexandra Chen',
    email: 'alexandra.chen@example.com',
    phone: '+91 98765 43210',
    education: 'M.Tech Computer Science, IIT Madras',
    experience: '5 Years',
    jobId: 1,
    skills: 'JavaScript, React, Node.js, Python, AI, TypeScript',
    resume: 'Resume.pdf',
    match: 95,
    stage: 'Tech Round',
    status: 'Active',
    regDate: '2026-11-10',
    assign: { total: 20, attempted: 20, right: 18, wrong: 2, score: 90, status: 'Completed' },
    tech: {
      evaluator: 'David Miller (Tech Lead)',
      rating: 94, problemSolving: 90, score: 92, status: 'Recorded & Analyzed',
      videoUrl: DEFAULT_STREAM_VIDEO,
      transcripts: [
        { q: 'Tech Q1: How do you prevent race conditions in React concurrent state updates?', expected: 'Use functional state updates with prevState or useReducer to serialize transactions.', ans: '"I use functional state updates with prevState or useReducer to serialize transactions."', ai: '"Demonstrates deep understanding of React fiber reconciliation and state batching."', score: 95 },
        { q: 'Tech Q2: How do you scale WebSocket connections across multiple Node.js instances?', expected: 'Use Redis Pub/Sub adapter behind an L4/L7 load balancer with sticky sessions.', ans: '"Use Redis Pub/Sub adapter with sticky sessions on the load balancer."', ai: '"Accurate distributed architecture with clean pub/sub decoupling."', score: 89 }
      ]
    },
    hr: { evaluator: 'Samantha Ray (Head of HR)', comm: 'Pending', culture: 'Pending', score: 0, status: 'Scheduled', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    schedules: {
      'HR Round': { date: '2026-11-17 07:32 AM', meet: 'https://meet.google.com/uvw-xyza-bcd', portal: getPortalUrl('HR Round', 1, 'Alexandra Chen'), status: 'Scheduled' },
      'Assessment': { date: '2026-11-12 10:00 AM', meet: 'https://meet.google.com/abc-defg-hij', portal: getPortalUrl('Assessment', 1, 'Alexandra Chen'), status: 'Completed' },
      'Tech Round': { date: '2026-11-14 02:30 PM', meet: 'https://meet.google.com/klm-nopq-rst', portal: getPortalUrl('Tech Round', 1, 'Alexandra Chen'), status: 'Completed' }
    }
  },
  {
    id: 2,
    name: 'Rahul Verma',
    email: 'rahul.verma@example.com',
    phone: '+91 98450 11223',
    education: 'B.E. Information Security, NIT Surathkal',
    experience: '7 Years',
    jobId: 2,
    skills: 'AWS, Azure, Security, Leadership, Governance',
    resume: 'Resume.pdf',
    match: 88,
    stage: 'Final Review',
    status: 'Active',
    regDate: '2026-11-09',
    assign: { total: 25, attempted: 24, right: 21, wrong: 3, score: 84, status: 'Completed' },
    tech: {
      evaluator: 'David Miller (Tech Lead)',
      rating: 91, problemSolving: 91, score: 91, status: 'Recorded & Analyzed',
      videoUrl: DEFAULT_STREAM_VIDEO,
      transcripts: [
        { q: 'Tech Q1: How do you enforce Zero Trust across multi-cloud GCC workloads?', expected: 'Federated IAM, micro-segmentation, and continuous posture validation.', ans: '"Federated IAM with short-lived OIDC tokens and micro-segmentation."', ai: '"Enterprise-grade zero-trust design aligned with cloud compliance frameworks."', score: 91 }
      ]
    },
    hr: {
      evaluator: 'Samantha Ray (Head of HR)', comm: '92/100', culture: '86/100', score: 84, status: 'Completed',
      videoUrl: DEFAULT_STREAM_VIDEO,
      transcripts: [
        { q: 'HR Q1: How do you align cross-functional engineering teams during critical security audits?', expected: 'Establish RACI ownership, daily risk triage, and clear executive reporting.', ans: '"Establish clear RACI ownership, daily risk triage, and transparent reporting."', ai: '"Strong executive presence and structured stakeholder communication."', score: 84 }
      ]
    },
    schedules: {
      'HR Round': { date: '2026-11-15 04:00 PM', meet: 'https://meet.google.com/sec-3333-ccc', portal: getPortalUrl('HR Round', 2, 'Rahul Verma'), status: 'Completed' },
      'Assessment': { date: '2026-11-10 11:00 AM', meet: 'https://meet.google.com/sec-1111-aaa', portal: getPortalUrl('Assessment', 2, 'Rahul Verma'), status: 'Completed' },
      'Tech Round': { date: '2026-11-12 03:00 PM', meet: 'https://meet.google.com/sec-2222-bbb', portal: getPortalUrl('Tech Round', 2, 'Rahul Verma'), status: 'Completed' }
    }
  },
  {
    id: 3,
    name: 'Michael Chang',
    email: 'michael.chang@example.com',
    phone: '+91 91234 56789',
    education: 'M.S. Distributed Systems, BITS Pilani',
    experience: '6 Years',
    jobId: 3,
    skills: 'Kubernetes, Docker, CI/CD, AWS, Terraform',
    resume: 'Resume.pdf',
    match: 94,
    stage: 'Assessment',
    status: 'Active',
    regDate: '2026-11-11',
    assign: { total: 20, attempted: 19, right: 17, wrong: 2, score: 85, status: 'Completed' },
    tech: { evaluator: 'David Miller (Tech Lead)', rating: 0, problemSolving: 0, score: 0, status: 'Scheduled', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    hr: { evaluator: 'Samantha Ray (Head of HR)', comm: 'Pending', culture: 'Pending', score: 0, status: 'Pending', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    schedules: {
      'HR Round': { date: 'Not Scheduled', meet: 'https://meet.google.com/k8s-3030-rst', portal: getPortalUrl('HR Round', 3, 'Michael Chang'), status: 'Pending' },
      'Assessment': { date: '2026-11-11 09:30 AM', meet: 'https://meet.google.com/k8s-1010-xyz', portal: getPortalUrl('Assessment', 3, 'Michael Chang'), status: 'Completed' },
      'Tech Round': { date: '2026-11-18 11:00 AM', meet: 'https://meet.google.com/k8s-2020-uvw', portal: getPortalUrl('Tech Round', 3, 'Michael Chang'), status: 'Scheduled' }
    }
  },
  {
    id: 4,
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 99887 76655',
    education: 'B.Tech Computer Science, IIIT Hyderabad',
    experience: '5 Years',
    jobId: 1,
    skills: 'JavaScript, React, Node.js, Python, AI',
    resume: 'Resume.pdf',
    match: 96,
    stage: 'Selected',
    status: 'Selected',
    regDate: '2026-11-02',
    compensation: '$145,000 / year',
    startDate: 'November 20, 2026',
    assign: { total: 20, attempted: 20, right: 19, wrong: 1, score: 95, status: 'Completed' },
    tech: { evaluator: 'David Miller (Tech Lead)', rating: 95, problemSolving: 93, score: 94, status: 'Recorded & Analyzed', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    hr: { evaluator: 'Samantha Ray (Head of HR)', comm: '94/100', culture: '92/100', score: 93, status: 'Completed', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    schedules: {
      'HR Round': { date: '2026-11-09 04:00 PM', meet: 'https://meet.google.com/pri-3333-ccc', portal: getPortalUrl('HR Round', 4, 'Priya Sharma'), status: 'Completed' },
      'Assessment': { date: '2026-11-05 10:00 AM', meet: 'https://meet.google.com/pri-1111-aaa', portal: getPortalUrl('Assessment', 4, 'Priya Sharma'), status: 'Completed' },
      'Tech Round': { date: '2026-11-07 02:00 PM', meet: 'https://meet.google.com/pri-2222-bbb', portal: getPortalUrl('Tech Round', 4, 'Priya Sharma'), status: 'Completed' }
    }
  },
  {
    id: 5,
    name: 'David Smith',
    email: 'david.smith@example.com',
    phone: '+91 90001 22334',
    education: 'BBA Human Resources',
    experience: '1 Year',
    jobId: 5,
    skills: 'Recruitment, Basic Excel',
    resume: 'Resume.pdf',
    match: 62,
    stage: 'Registered',
    status: 'Active',
    regDate: '2026-11-12',
    assign: { total: 20, attempted: 0, right: 0, wrong: 0, score: 0, status: 'Excluded' },
    tech: { evaluator: 'N/A', rating: 0, problemSolving: 0, score: 0, status: 'Excluded', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    hr: { evaluator: 'N/A', comm: 'N/A', culture: 'N/A', score: 0, status: 'Excluded', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    schedules: {}
  },
  {
    id: 6,
    name: 'Rohan Kapoor',
    email: 'rohan.kapoor@example.com',
    phone: '+91 98111 44556',
    education: 'B.Tech Electronics, VIT Vellore',
    experience: '2 Years',
    jobId: 3,
    skills: 'Linux, Basic Docker',
    resume: 'Rohan_Resume.pdf',
    match: 58,
    stage: 'Rejected',
    status: 'Rejected',
    rejectStage: 'AI Resume Screening',
    rejectReason: 'AI Resume Suitability score (58%) below required 75% Kubernetes/AWS threshold.',
    regDate: '2026-11-08',
    assign: { total: 20, attempted: 0, right: 0, wrong: 0, score: 0, status: 'Excluded' },
    tech: { evaluator: 'N/A', rating: 0, problemSolving: 0, score: 0, status: 'Excluded', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    hr: { evaluator: 'N/A', comm: 'N/A', culture: 'N/A', score: 0, status: 'Excluded', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
    schedules: {}
  }
];

let state = loadState();
let filterAbove75Only = false;
let focusedCandidateId = null;
let activityLogs = ['✔ System initialized enterprise session.'];

function loadState() {
  try {
    const saved = localStorage.getItem('pavani_ai_v4_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.jobs && parsed.jobs.length && parsed.candidates && parsed.candidates.length) return parsed;
    }
  } catch (e) {}
  return { jobs: seedJobs, candidates: seedCandidates };
}

function saveState() {
  try {
    localStorage.setItem('pavani_ai_v4_state', JSON.stringify(state));
  } catch (e) {}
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

function toggleMenu() {
  document.body.classList.toggle('sidebar-open');
}

function closeMenu() {
  document.body.classList.remove('sidebar-open');
}

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');
  document.querySelectorAll('.nav').forEach(n => n.classList.toggle('active', n.dataset.page === pageId));
  closeMenu();
  renderAll();
}

function togglePortalView() {
  const isCandidateView = document.getElementById('page-candidate-portal').classList.contains('active');
  if (isCandidateView) {
    document.getElementById('roleSwitchBtn').textContent = 'Candidate Homepage';
    document.getElementById('roleBadge').textContent = 'Role: HR Admin';
    showPage('dashboard');
  } else {
    document.getElementById('roleSwitchBtn').textContent = 'HR Admin Dashboard';
    document.getElementById('roleBadge').textContent = 'Role: Candidate View';
    showPage('candidate-portal');
  }
}

function openCareersPortal() {
  window.open(PORTAL_URLS.careers, '_blank', 'noopener,noreferrer');
}

function getJob(id) {
  return state.jobs.find(j => j.id === Number(id)) || { title: 'Unassigned Position', dept: 'IT', skills: '' };
}

function getOverallScore(c) {
  return Math.round(((c.assign?.score || 0) + (c.tech?.score || 0) + (c.hr?.score || 0)) / 3);
}

function syncExternalRoundResults() {
  const results = JSON.parse(localStorage.getItem('pavani_ai_external_results') || '[]');
  if (!results.length) {
    toast('All interview round scorecards are synced.');
    return;
  }
  results.forEach(r => {
    const c = state.candidates.find(x => x.id === Number(r.candidateId));
    if (!c) return;
    if (r.roundType === 'Assessment' || r.roundType === 'Tech Assessment') {
      c.assign.score = r.score;
      c.assign.status = 'Completed';
      if (c.schedules['Assessment']) c.schedules['Assessment'].status = 'Completed';
    } else if (r.roundType === 'Tech Round' || r.roundType === 'Technical Round') {
      c.tech.score = r.score;
      c.tech.rating = r.score;
      c.tech.problemSolving = r.score;
      c.tech.status = 'Recorded & Analyzed';
      c.tech.transcripts = r.transcripts || c.tech.transcripts;
      if (c.schedules['Tech Round']) c.schedules['Tech Round'].status = 'Completed';
    } else if (r.roundType === 'HR Round' || r.roundType === 'HR Culture Round') {
      c.hr.score = r.score;
      c.hr.comm = `${r.score}/100`;
      c.hr.culture = `${r.score}/100`;
      c.hr.status = 'Completed';
      c.hr.transcripts = r.transcripts || c.hr.transcripts;
      c.stage = 'Final Review';
      if (c.schedules['HR Round']) c.schedules['HR Round'].status = 'Completed';
    }
  });
  localStorage.removeItem('pavani_ai_external_results');
  saveState();
  addLog(`Synced ${results.length} completed external AI interview scorecard(s).`);
  renderAll();
  toast(`Synced ${results.length} completed interview result(s)!`);
}

function renderAll() {
  renderDashboard();
  renderJobs();
  renderCandidates();
  renderScreening();
  renderInitialInterviews();
  renderAssignments();
  renderTechnical();
  renderHR();
  renderFinalReview();
  renderSelected();
  renderRejected();
  renderCandidatePortal();
}

function renderDashboard() {
  const activeJobs = state.jobs.filter(j => j.active);
  const above75 = state.candidates.filter(c => c.match >= 75);
  const evaluated = state.candidates.filter(c => c.assign.score > 0 || c.tech.score > 0);
  const selected = state.candidates.filter(c => c.status === 'Selected');

  document.getElementById('dashstats').innerHTML = `
    <div class="card kpi-card" onclick="showPage('jobs')">
      <div class="stat"><div><div class="sub">ACTIVE JOB VACANCIES</div><strong>${activeJobs.length}</strong></div><span class="tag">Live ↗</span></div>
    </div>
    <div class="card kpi-card" onclick="showPage('candidates')">
      <div class="stat"><div><div class="sub">TOTAL CANDIDATES</div><strong>${state.candidates.length}</strong></div><span class="tag blue">Pipeline ↗</span></div>
    </div>
    <div class="card kpi-card" onclick="showPage('screening')">
      <div class="stat"><div><div class="sub">ABOVE 75% AI SCAN RESUME</div><strong>${above75.length}</strong></div><span class="tag">≥ 75% Match ↗</span></div>
    </div>
    <div class="card kpi-card" onclick="showPage('assignments')">
      <div class="stat"><div><div class="sub">COMPLETED ASSESSMENTS</div><strong>${evaluated.length}</strong></div><span class="tag blue">Evaluated ↗</span></div>
    </div>
    <div class="card kpi-card" onclick="showPage('selected')">
      <div class="stat"><div><div class="sub">SELECTED FOR OFFER</div><strong>${selected.length}</strong></div><span class="tag">Hired ↗</span></div>
    </div>
  `;

  const stages = [
    { label: 'Registered', count: state.candidates.filter(c => c.stage === 'Registered').length },
    { label: 'HR Round', count: state.candidates.filter(c => c.stage === 'HR Round' || c.stage === 'Final Review').length },
    { label: 'Assessment', count: state.candidates.filter(c => c.stage === 'Assessment' || c.stage === 'Technical Assignment').length },
    { label: 'Tech Round', count: state.candidates.filter(c => c.stage === 'Tech Round' || c.stage === 'Technical Round').length },
    { label: 'Selected', count: state.candidates.filter(c => c.status === 'Selected').length }
  ];
  document.getElementById('funnelList').innerHTML = stages.map(s => `
    <div class="funnel-item"><span>${s.label}</span><span class="funnel-badge">${s.count}</span></div>
  `).join('');

  document.getElementById('jobcards').innerHTML = activeJobs.map(j => {
    const appCount = state.candidates.filter(c => c.jobId === j.id).length;
    return `
      <div class="card" style="margin:0">
        <div style="display:flex;justify-content:space-between;align-items:start;gap:8px">
          <h3>${j.title}</h3>
          <span class="tag">${j.dept}</span>
        </div>
        <div class="sub" style="margin-bottom:8px">${j.location || 'Hyderabad'} • ${j.experience || '3+ Years'} • ${j.salary || '$120k/yr'}</div>
        <div style="font-size:12px;color:#475569;margin-bottom:12px">${j.desc}</div>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="pill">👥 ${appCount} Applicants</span>
          <button class="soft" onclick="openJob(${j.id})">Edit Vacancy</button>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('recentrows').innerHTML = state.candidates.map(c => {
    const job = getJob(c.jobId);
    return `
      <tr>
        <td><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">${c.name} ↗</a><div class="sub">${c.email}</div></td>
        <td>${job.title}</td>
        <td><span class="tag ${c.match >= 75 ? '' : 'red'}">${c.match}%</span></td>
        <td>
          <div class="actions">
            <span class="round-chip ${c.hr.score>0?'done':''}" onclick="focusCandidateRound(${c.id},'hr')">HR Round: ${c.hr.score}%</span>
            <span class="round-chip ${c.assign.score>0?'done':''}" onclick="focusCandidateRound(${c.id},'assignments')">Assessment: ${c.assign.score}%</span>
            <span class="round-chip ${c.tech.score>0?'done':''}" onclick="focusCandidateRound(${c.id},'technical')">Tech Round: ${c.tech.score}%</span>
          </div>
        </td>
        <td>
          <div class="actions">
            <button class="primary" onclick="openScheduleModal(${c.id})">Schedule</button>
            ${c.status !== 'Rejected' ? `<button class="danger" onclick="openRejectModal(${c.id}, '${c.stage}')">Reject</button>` : `<span class="tag red">Rejected</span>`}
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function renderJobs() {
  document.getElementById('jobrows').innerHTML = state.jobs.map(j => {
    const count = state.candidates.filter(c => c.jobId === j.id).length;
    return `
      <tr>
        <td><strong>${j.title}</strong><div class="sub">${j.location || 'Hyderabad'} • Skills: ${j.skills}</div></td>
        <td>${j.dept}</td>
        <td>${j.type} • ${j.salary || '$120,000 / year'}</td>
        <td>${count} Candidates</td>
        <td><span class="tag ${j.active ? '' : 'red'}">${j.active ? 'Active' : 'Inactive (Hidden on Homepage)'}</span></td>
        <td>
          <div class="actions">
            <button class="soft" onclick="openJob(${j.id})">Edit</button>
            <button class="outline" onclick="toggleJobStatus(${j.id})">${j.active ? 'Deactivate' : 'Activate'}</button>
            <button class="danger" onclick="deleteJob(${j.id})">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function toggleJobStatus(id) {
  const j = state.jobs.find(x => x.id === id);
  if (!j) return;
  j.active = !j.active;
  saveState();
  renderAll();
  toast(`Job "${j.title}" is now ${j.active ? 'Active' : 'Inactive'}.`);
}

function deleteJob(id) {
  state.jobs = state.jobs.filter(j => j.id !== id);
  saveState();
  renderAll();
  toast('Job vacancy deleted.');
}

function renderCandidates() {
  const q = (document.getElementById('candsearch')?.value || '').toLowerCase();
  const dept = document.getElementById('deptfilter')?.value || '';
  const jobId = document.getElementById('jobfilter')?.value || '';
  const st = document.getElementById('statusfilter')?.value || '';

  const jf = document.getElementById('jobfilter');
  if (jf) {
    const prev = jf.value;
    jf.innerHTML = `<option value="">All Job Positions (${state.jobs.length})</option>` +
      state.jobs.map(j => `<option value="${j.id}">${j.title}</option>`).join('');
    jf.value = prev;
  }

  const list = state.candidates.filter(c => {
    const job = getJob(c.jobId);
    if (q && !c.name.toLowerCase().includes(q) && !c.email.toLowerCase().includes(q)) return false;
    if (dept && job.dept !== dept) return false;
    if (jobId && String(c.jobId) !== jobId) return false;
    if (st && c.stage !== st && c.status !== st) return false;
    return true;
  });

  document.getElementById('candrows').innerHTML = list.map(c => {
    const job = getJob(c.jobId);
    return `
      <tr>
        <td><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">👤 ${c.name}</a><div class="sub">${c.email}</div></td>
        <td>${job.title}</td>
        <td>
          <div class="actions">
            <button class="soft" onclick="openResumeModal(${c.id})">👁 View (${c.resume || 'Resume.pdf'})</button>
            <button class="outline" onclick="downloadCandidateResume(${c.id})">⬇ Download</button>
          </div>
        </td>
        <td><strong style="color:${c.match >= 75 ? '#0f172a' : '#dc2626'}">${c.match}%</strong></td>
        <td>
          <div class="actions">
            ${c.status !== 'Rejected' ? `<button class="outline" style="color:#dc2626;border-color:#fca5a5" onclick="openRejectModal(${c.id}, '${c.stage}')">✖ Reject</button>` : `<span class="tag red">Rejected</span>`}
            <button class="danger" onclick="removeCandidate(${c.id})">🗑 Remove</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function openResumeModal(cid) {
  const c = state.candidates.find(x => x.id === cid);
  if (!c) return;
  const job = getJob(c.jobId);

  const previewHtml = c.resumeDataUrl
    ? `<iframe src="${c.resumeDataUrl}" style="width:100%;height:420px;border:1px solid #cbd5e1;border-radius:10px"></iframe>`
    : `<div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;padding:24px;line-height:1.6">
        <div style="display:flex;justify-content:space-between;align-items:start;border-bottom:2px solid #e2e8f0;padding-bottom:12px;margin-bottom:14px">
          <div>
            <h2 style="margin:0;color:#0f172a">${c.name}</h2>
            <div style="color:#475569;font-size:13px">${c.email} • ${c.phone || '+91 98765 43210'}</div>
          </div>
          <span class="tag">AI Match: ${c.match}%</span>
        </div>
        <div style="margin-bottom:10px"><strong>Target Position:</strong> ${job.title} (${job.dept})</div>
        <div style="margin-bottom:10px"><strong>Education:</strong> ${c.education || 'B.Tech / M.Tech Computer Science'}</div>
        <div style="margin-bottom:10px"><strong>Experience:</strong> ${c.experience || '4+ Years'}</div>
        <div style="margin-bottom:10px"><strong>Core Skills & Stack:</strong> ${c.skills}</div>
        <div style="margin-top:14px;padding:12px;background:#eff6ff;border-left:4px solid #2563eb;border-radius:6px;font-size:12px;color:#1e3a8a">
          <strong>AI Resume Extraction Summary:</strong> Verified candidate profile for ${job.title}. Key competencies matched against job requirements (${c.match}% suitability).
        </div>
      </div>`;

  openModal(`Resume Document — ${c.name} (${c.resume || 'Resume.pdf'})`, `
    ${previewHtml}
    <div class="actions" style="justify-content:flex-end;margin-top:14px">
      <button class="outline" onclick="openCandidateDetailsModal(${c.id})">← Back to Profile</button>
      <button class="primary" onclick="downloadCandidateResume(${c.id})">⬇ Download Resume</button>
    </div>
  `);
}

function downloadCandidateResume(cid) {
  const c = state.candidates.find(x => x.id === cid);
  if (!c) return;
  const job = getJob(c.jobId);

  if (c.resumeDataUrl) {
    const a = document.createElement('a');
    a.href = c.resumeDataUrl;
    a.download = c.resume || `${c.name.replace(/\s+/g, '_')}_Resume.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast(`Downloading ${c.resume}...`);
    return;
  }

  const content = [
    `PAVANI PVT LIMITED AI — CANDIDATE RESUME RECORD`,
    `================================================`,
    `Name:            ${c.name}`,
    `Email:           ${c.email}`,
    `Phone:           ${c.phone || 'N/A'}`,
    `Applied Role:    ${job.title} (${job.dept})`,
    `Education:       ${c.education || 'N/A'}`,
    `Experience:      ${c.experience || 'N/A'}`,
    `Skills:          ${c.skills}`,
    `AI Match Score:  ${c.match}%`,
    `Pipeline Stage:  ${c.stage} (${c.status})`,
    `Registration:    ${c.regDate || '2026-11-12'}`
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${c.name.replace(/\s+/g, '_')}_Resume.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast(`Downloaded resume for ${c.name}!`);
}

function removeCandidate(id) {
  state.candidates = state.candidates.filter(c => c.id !== id);
  saveState();
  renderAll();
  toast('Candidate removed.');
}

function renderScreening() {
  const list = filterAbove75Only ? state.candidates.filter(c => c.match >= 75) : state.candidates;
  document.getElementById('screeninglist').innerHTML = list.map(c => {
    const job = getJob(c.jobId);
    const pass = c.match >= 75;
    return `
      <div class="card ${pass ? '' : 'below-threshold'}">
        <div class="candidate">
          <div>
            <h3><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">${c.name}</a> - Applied for: <strong>${job.title}</strong></h3>
            <div class="sub">AI Resume Job Scan Score: <strong style="color:${pass ? '#059669' : '#dc2626'}">${c.match}%</strong> — ${pass ? `Suitable for ${job.title} (≥ 75% — Qualified for Initial Round Interviews)` : 'Below 75% Threshold — Excluded from Scheduling'}</div>
            <div class="sub" style="margin-top:4px">Job Required Skills: <strong>${job.skills}</strong> | Resume Skills: ${c.skills}</div>
          </div>
          <div class="actions">
            <span class="tag ${pass ? '' : 'red'}">${pass ? 'Suitable (≥ 75%)' : 'Below Threshold (< 75%)'}</span>
            <button class="soft" onclick="openResumeModal(${c.id})">👁 View Resume</button>
            ${pass ? `<button class="soft" onclick="openScheduleModal(${c.id})">Schedule Round →</button>` : `<button class="danger" onclick="openRejectModal(${c.id}, 'AI Resume Screening')">✖ Reject & Archive</button>`}
          </div>
        </div>
        <div class="progress ${pass ? '' : 'red-bar'}"><span style="width:${c.match}%"></span></div>
      </div>
    `;
  }).join('');
}

function runAllResumeAIScans() {
  state.candidates.forEach(c => {
    const job = getJob(c.jobId);
    const req = (job.skills || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    const has = (c.skills || '').toLowerCase();
    const hits = req.filter(r => has.includes(r)).length;
    c.match = req.length ? Math.min(98, Math.max(55, Math.round((hits / req.length) * 100))) : 85;
  });
  saveState();
  addLog('Completed AI Resume Suitability Scan across all candidates.');
  renderAll();
  toast('AI Job Suitability Scan completed!');
}

function toggleScreeningFilter() {
  filterAbove75Only = !filterAbove75Only;
  document.getElementById('toggleScreening75Btn').textContent = filterAbove75Only ? 'Show All Candidates' : 'Filter Above 75% Only';
  renderScreening();
}

function renderInitialInterviews() {
  const qualified = state.candidates.filter(c => c.match >= 75 && c.status !== 'Rejected');
  // Order-wise: HR Round -> Assessment -> Tech Round (Career Portal linked on each card)
  document.getElementById('initiallist').innerHTML = qualified.map(c => {
    const job = getJob(c.jobId);
    const rounds = [
      { key: 'HR Round', defaultPortal: getPortalUrl('HR Round', c.id, c.name), score: c.hr.score, targetPage: 'hr' },
      { key: 'Assessment', defaultPortal: getPortalUrl('Assessment', c.id, c.name), score: c.assign.score, targetPage: 'assignments' },
      { key: 'Tech Round', defaultPortal: getPortalUrl('Tech Round', c.id, c.name), score: c.tech.score, targetPage: 'technical' }
    ];

    return `
      <div class="card">
        <div class="candidate">
          <div>
            <h3><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">${c.name}</a> <span class="sub">(${job.title})</span></h3>
            <div class="sub">AI Job Match: <strong style="color:#059669">${c.match}%</strong> • Email: <strong>${c.email}</strong> • Stage: <strong>${c.stage}</strong></div>
          </div>
          <div class="actions">
            <a class="outline" href="${PORTAL_URLS.careers}" target="_blank" rel="noopener noreferrer">🌐 Career Portal ↗</a>
            <button class="primary" onclick="openScheduleModal(${c.id})">📅 Schedule & Send Email</button>
            <button class="danger" onclick="openRejectModal(${c.id}, '${c.stage}')">✖ Reject</button>
          </div>
        </div>

        <div class="round-grid">
          ${rounds.map(r => {
            const sch = c.schedules?.[r.key] || { date: 'Not Scheduled', meet: 'https://meet.google.com/new', portal: r.defaultPortal, status: 'Pending' };
            const portalHref = sch.portal && sch.portal.startsWith('http') ? sch.portal : r.defaultPortal;
            const isDone = sch.status === 'Completed' || r.score > 0;
            const isCancelled = sch.status === 'Cancelled';
            return `
              <div class="round-box ${isDone ? 'completed' : (isCancelled ? 'cancelled' : 'scheduled')}">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                    <strong>${r.key}</strong>
                    <span class="tag ${isDone ? '' : (isCancelled ? 'red' : 'blue')}">${isDone ? 'Completed' : sch.status}</span>
                  </div>
                  <div class="sub" style="margin-bottom:6px">🗓️ ${sch.date}</div>
                  <div class="time-badge">⏰ Opens 5 mins before scheduled time</div>
                  <div class="ext-link-box">
                    <a class="ext-link meet" href="${sch.meet}" target="_blank" rel="noopener noreferrer">🎥 Google Meet Link ↗</a>
                    <a class="ext-link portal" href="${portalHref}" target="_blank" rel="noopener noreferrer">🔗 Open ${r.key} ↗</a>
                  </div>
                </div>
                ${isDone
                  ? `<button class="outline" style="width:100%;color:#059669;border-color:#a7f3d0" onclick="focusCandidateRound(${c.id},'${r.targetPage}')">📊 Result: ${r.score}% — View Full Scorecard ↗</button>`
                  : `<div style="display:flex;flex-direction:column;gap:6px">
                      <div style="display:flex;gap:6px">
                        <button class="outline" style="flex:1" onclick="openScheduleModal(${c.id}, '${r.key}')">✏️ Reschedule</button>
                        <button class="danger" onclick="cancelScheduledRound(${c.id}, '${r.key}')">Cancel</button>
                      </div>
                      <button class="success" style="width:100%" onclick="markRoundDone(${c.id}, '${r.key}')">✔ Done Interview → Show Result</button>
                    </div>`
                }
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');
}

async function cancelScheduledRound(cid, roundKey) {
  const c = state.candidates.find(x => x.id === cid);
  if (!c || !c.schedules?.[roundKey]) return;
  const token = c.schedules[roundKey].token || '';
  c.schedules[roundKey].status = 'Cancelled';
  if (token) {
    try {
      await fetch('/api/interviews/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_token: token })
      });
    } catch (e) {}
  }
  saveState();
  renderAll();
  toast(`${roundKey} cancelled for ${c.name}.`);
}

function markRoundDone(cid, roundKey) {
  const c = state.candidates.find(x => x.id === cid);
  if (!c) return;
  if (c.schedules[roundKey]) c.schedules[roundKey].status = 'Completed';
  if (roundKey === 'Assessment' && !c.assign.score) c.assign.score = 88;
  if (roundKey === 'Tech Round' && !c.tech.score) { c.tech.score = 90; c.tech.rating = 90; c.tech.problemSolving = 90; c.tech.status = 'Recorded & Analyzed'; }
  if (roundKey === 'HR Round' && !c.hr.score) { c.hr.score = 89; c.hr.comm = '90/100'; c.hr.culture = '88/100'; c.hr.status = 'Completed'; c.stage = 'Final Review'; }
  saveState();
  renderAll();
  toast(`${roundKey} completed for ${c.name}.`);
}

function focusCandidateRound(cid, page) {
  focusedCandidateId = cid;
  showPage(page);
}

function clearFocus() {
  focusedCandidateId = null;
  renderAll();
}

function renderAssignments() {
  const clearBtn = document.getElementById('clearAssignFilter');
  if (clearBtn) clearBtn.style.display = focusedCandidateId ? 'inline-flex' : 'none';
  const list = state.candidates.filter(c => c.match >= 75 && c.status !== 'Rejected' && (!focusedCandidateId || c.id === focusedCandidateId));
  document.getElementById('assignmentlist').innerHTML = list.map(c => {
    const job = getJob(c.jobId);
    const a = c.assign;
    const portalUrl = getPortalUrl('Assessment', c.id, c.name);
    return `
      <div class="card">
        <div class="candidate">
          <div>
            <h3><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">${c.name}</a> <span class="sub">(${job.title})</span></h3>
            <div class="sub">Assessment Result • Portal: <a href="${portalUrl}" target="_blank" rel="noopener noreferrer">Open Assessment ↗</a></div>
          </div>
          <div class="actions">
            <button class="outline" onclick="openCandidateDetailsModal(${c.id})">← Candidate Details</button>
            <button class="danger" onclick="openRejectModal(${c.id}, 'Assessment')">✖ Reject</button>
            <button class="success" onclick="showPage('technical')">Pass to Tech Round →</button>
          </div>
        </div>
        <div class="scorebox" style="grid-template-columns:repeat(5,1fr)">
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
  const clearBtn = document.getElementById('clearTechFilter');
  if (clearBtn) clearBtn.style.display = focusedCandidateId ? 'inline-flex' : 'none';
  const list = state.candidates.filter(c => c.match >= 75 && c.status !== 'Rejected' && (!focusedCandidateId || c.id === focusedCandidateId));
  document.getElementById('technicallist').innerHTML = list.map(c => {
    const job = getJob(c.jobId);
    const t = c.tech;
    const portalUrl = getPortalUrl('Tech Round', c.id, c.name);
    return `
      <div class="card">
        <div class="candidate">
          <div>
            <h3><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">${c.name}</a> <span class="sub">(${job.title})</span></h3>
            <div class="sub">Technical Evaluator: ${t.evaluator} • Portal: <a href="${portalUrl}" target="_blank" rel="noopener noreferrer">Open Tech Round ↗</a></div>
          </div>
          <div class="actions">
            <button class="primary" onclick="playVideoModal('${c.name} - Tech Round', '${t.videoUrl}')">▶ Play Interview</button>
            <button class="vlc-btn" onclick="openVLC('${t.videoUrl}')">🎬 Open VLC Player</button>
            <button class="danger" onclick="openRejectModal(${c.id}, 'Tech Round')">✖ Reject</button>
            <button class="success" onclick="showPage('hr')">Pass to HR Round</button>
          </div>
        </div>
        <div class="scorebox">
          <div class="score"><span class="sub">TECHNICAL RATING</span><b>${t.rating ? t.rating+'/100' : 'Pending'}</b></div>
          <div class="score"><span class="sub">PROBLEM SOLVING & DESIGN</span><b>${t.problemSolving ? t.problemSolving+'/100' : 'Pending'}</b></div>
          <div class="score ${t.score>0?'score-green':''}"><span class="sub">TECH SESSION STATUS</span><b>${t.status}</b></div>
          <div class="score score-blue"><span class="sub">RESULT SCORE</span><b>${t.score}%</b></div>
        </div>
        <div class="attempt-strip">
          <strong>Question Summary:</strong>
          <span>Total: <b>${t.transcripts.length || 2}</b></span>
          <span>Attempted: <b>${t.transcripts.length}</b></span>
          <span style="color:#059669">Right: <b>${t.transcripts.filter(x=>x.score>=70).length}</b></span>
          <span style="color:#dc2626">Wrong: <b>${t.transcripts.filter(x=>x.score<70).length}</b></span>
          <a style="margin-left:auto" class="cand-link" onclick="openCandidateDetailsModal(${c.id})">← Candidate Details & Rounds</a>
        </div>
        <div class="transcript-label">AI SPEECH TRANSCRIPTS & TECHNICAL SCORECARD</div>
        ${t.transcripts.length ? t.transcripts.map(tr => `
          <div class="q-card">
            <div class="q-header"><span class="q-title">${tr.q}</span><span class="q-score">Score: ${tr.score}/100</span></div>
            <div class="q-grid">
              <div class="q-box"><div class="q-box-label">CANDIDATE AUDIO RESPONSE</div>${tr.ans}</div>
              <div class="q-box"><div class="q-box-label">AI TECHNICAL & ARCHITECTURE ALIGNMENT</div>${tr.ai}</div>
            </div>
          </div>
        `).join('') : `<div class="sub">No technical interview transcript recorded yet. <a class="cand-link" onclick="openScheduleModal(${c.id}, 'Tech Round')">Schedule interview →</a></div>`}
      </div>
    `;
  }).join('');
}

function renderHR() {
  const clearBtn = document.getElementById('clearHrFilter');
  if (clearBtn) clearBtn.style.display = focusedCandidateId ? 'inline-flex' : 'none';
  const list = state.candidates.filter(c => c.match >= 75 && c.status !== 'Rejected' && (!focusedCandidateId || c.id === focusedCandidateId));
  document.getElementById('hrlist').innerHTML = list.map(c => {
    const job = getJob(c.jobId);
    const h = c.hr;
    const portalUrl = getPortalUrl('HR Round', c.id, c.name);
    return `
      <div class="card">
        <div class="candidate">
          <div>
            <h3><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">${c.name}</a> <span class="sub">(${job.title})</span></h3>
            <div class="sub">HR Evaluator: ${h.evaluator} • Portal: <a href="${portalUrl}" target="_blank" rel="noopener noreferrer">Open HR Round ↗</a></div>
          </div>
          <div class="actions">
            <button class="primary" onclick="playVideoModal('${c.name} - HR Round', '${h.videoUrl}')">▶ Play Interview</button>
            <button class="vlc-btn" onclick="openVLC('${h.videoUrl}')">🎬 Open VLC Player</button>
            <button class="danger" onclick="openRejectModal(${c.id}, 'HR Round')">✖ Reject</button>
            <button class="success" onclick="showPage('final')">Pass to Final AI Review</button>
          </div>
        </div>
        <div class="scorebox">
          <div class="score"><span class="sub">COMMUNICATION RATING</span><b>${h.comm}</b></div>
          <div class="score"><span class="sub">CULTURE & VALUES FIT</span><b>${h.culture}</b></div>
          <div class="score ${h.score>0?'score-green':''}"><span class="sub">HR SESSION STATUS</span><b>${h.status}</b></div>
          <div class="score score-blue"><span class="sub">RESULT SCORE</span><b>${h.score}%</b></div>
        </div>
        <div class="attempt-strip">
          <strong>Question Summary:</strong>
          <span>Total: <b>${h.transcripts.length || 2}</b></span>
          <span>Attempted: <b>${h.transcripts.length}</b></span>
          <span style="color:#059669">Right: <b>${h.transcripts.filter(x=>x.score>=70).length}</b></span>
          <span style="color:#dc2626">Wrong: <b>${h.transcripts.filter(x=>x.score<70).length}</b></span>
          <a style="margin-left:auto" class="cand-link" onclick="openCandidateDetailsModal(${c.id})">← Candidate Details & Rounds</a>
        </div>
        <div class="transcript-label">AI SPEECH TRANSCRIPTS & HR SOFT-SKILLS SCORECARD</div>
        ${h.transcripts.length ? h.transcripts.map(tr => `
          <div class="q-card">
            <div class="q-header"><span class="q-title">${tr.q}</span><span class="q-score">Score: ${tr.score}/100</span></div>
            <div class="q-grid">
              <div class="q-box"><div class="q-box-label">CANDIDATE AUDIO RESPONSE</div>${tr.ans}</div>
              <div class="q-box"><div class="q-box-label">AI BEHAVIORAL & SOFT-SKILLS ALIGNMENT</div>${tr.ai}</div>
            </div>
          </div>
        `).join('') : `<div class="sub">No HR interview transcript recorded yet. <a class="cand-link" onclick="openScheduleModal(${c.id}, 'HR Round')">Schedule interview →</a></div>`}
      </div>
    `;
  }).join('');
}

function renderFinalReview() {
  const list = state.candidates.filter(c => c.match >= 75 && c.status !== 'Rejected');
  document.getElementById('finallist').innerHTML = list.map(c => {
    const job = getJob(c.jobId);
    const overall = getOverallScore(c);
    const rec = overall >= 80 ? 'Strong Hire Recommendation (Selected)' : (c.hr.score === 0 ? 'Pending Remaining Rounds' : 'Needs Further Evaluation');
    return `
      <div class="card">
        <div class="candidate">
          <div>
            <h3><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">${c.name}</a> - ${job.title}</h3>
            <div class="sub">${rec}</div>
          </div>
          <div class="actions">
            <button class="success" onclick="selectCandidate(${c.id})">✔ Approve & Select</button>
            <button class="danger" onclick="openRejectModal(${c.id}, 'Final AI Review')">✖ Reject</button>
          </div>
        </div>
        <div class="scorebox">
          <div class="score score-blue"><span class="sub">OVERALL SCORE</span><b>${overall}%</b></div>
          <div class="score"><span class="sub">HR ROUND</span><b>${c.hr.score}%</b></div>
          <div class="score"><span class="sub">ASSESSMENT</span><b>${c.assign.score}%</b></div>
          <div class="score"><span class="sub">TECH ROUND</span><b>${c.tech.score}%</b></div>
        </div>
        <div class="synth-box">
          <div class="synth-title">🤖 AI Executive Synthesis</div>
          <div style="font-size:12px;color:#334155">Candidate ${c.name} scored ${c.hr.score}% in HR Round, ${c.assign.score}% in Assessment, and ${c.tech.score}% in Tech Round. Final AI Recommendation: <strong>${overall >= 80 ? 'Selected' : (overall >= 65 ? 'Needs Further Evaluation' : 'Pending')}</strong>.</div>
        </div>
      </div>
    `;
  }).join('');
}

function selectCandidate(id) {
  const c = state.candidates.find(x => x.id === id);
  if (!c) return;
  const job = getJob(c.jobId);
  c.status = 'Selected';
  c.stage = 'Selected';
  c.compensation = job.salary || '$145,000 / year';
  c.startDate = 'November 20, 2026';
  saveState();
  renderAll();
  toast(`${c.name} moved to Selected Candidates!`);
}

function openRejectModal(id, defaultStage = 'HR / Tech Review') {
  const c = state.candidates.find(x => x.id === id);
  if (!c) return;
  openModal(`Reject Candidate — ${c.name}`, `
    <div class="field">
      <label>Rejection Pipeline Stage</label>
      <select id="rejStage">
        <option ${defaultStage === 'AI Resume Screening' ? 'selected' : ''}>AI Resume Screening</option>
        <option ${defaultStage === 'HR Round' ? 'selected' : ''}>HR Round</option>
        <option ${defaultStage === 'Assessment' ? 'selected' : ''}>Assessment</option>
        <option ${defaultStage === 'Tech Round' ? 'selected' : ''}>Tech Round</option>
        <option ${defaultStage === 'Final AI Review' ? 'selected' : ''}>Final AI Review</option>
      </select>
    </div>
    <div class="field">
      <label>Rejection Reason (Audit Log)</label>
      <textarea id="rejReason" placeholder="Enter detailed feedback or reason for rejection...">Did not meet technical/role benchmark criteria.</textarea>
    </div>
    <div class="actions" style="justify-content:flex-end">
      <button class="outline" onclick="closeModal()">Cancel</button>
      <button class="danger" onclick="confirmReject(${id})">✖ Confirm & Archive Rejection</button>
    </div>
  `);
}

function confirmReject(id) {
  const stage = document.getElementById('rejStage').value;
  const reason = document.getElementById('rejReason').value.trim() || 'Rejected by HR Admin';
  closeModal();
  rejectCandidate(id, stage, reason);
}

function rejectCandidate(id, stage, reason) {
  const c = state.candidates.find(x => x.id === id);
  if (!c) return;
  c.status = 'Rejected';
  c.stage = 'Rejected';
  c.rejectStage = stage;
  c.rejectReason = reason;
  saveState();
  addLog(`Rejected ${c.name} at ${stage} (${reason}).`);
  renderAll();
  toast(`${c.name} archived in Rejected Archive.`);
}

function restoreCandidate(id) {
  const c = state.candidates.find(x => x.id === id);
  if (!c) return;
  c.status = 'Active';
  c.stage = 'Registered';
  delete c.rejectStage;
  delete c.rejectReason;
  saveState();
  addLog(`Restored ${c.name} from Rejected Archive to Active Pipeline.`);
  renderAll();
  toast(`${c.name} restored to active candidate pipeline.`);
}

function renderSelected() {
  const list = state.candidates.filter(c => c.status === 'Selected');
  document.getElementById('selectedlist').innerHTML = list.length ? list.map(c => {
    const job = getJob(c.jobId);
    return `
      <div class="card-selected">
        <div class="candidate">
          <div>
            <h3><a class="cand-link" onclick="openCandidateDetailsModal(${c.id})">${c.name}</a></h3>
            <div class="sub">${job.title}</div>
          </div>
          <span class="tag">Offer Ready</span>
        </div>
        <div class="offer-box">
          <div><strong>Compensation:</strong> ${c.compensation || '$145,000 / year'}</div>
          <div><strong>Target Start Date:</strong> ${c.startDate || 'November 20, 2026'}</div>
        </div>
        <button class="primary" onclick="toast('Offer Letter dispatched to ${c.email}!')">📨 Dispatch Offer Letter</button>
      </div>
    `;
  }).join('') : '<div class="empty">No selected candidates yet.</div>';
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
            <div class="sub">Rejected at: <strong>${c.rejectStage || 'Screening'}</strong> • AI Match: <strong>${c.match}%</strong></div>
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

function renderCandidatePortal() {
  const activeJobs = state.jobs.filter(j => j.active);
  document.getElementById('candidatePublicJobs').innerHTML = activeJobs.map(j => `
    <div class="card" style="margin:0">
      <div style="display:flex;justify-content:space-between;align-items:start">
        <h3>${j.title}</h3>
        <span class="tag">${j.dept}</span>
      </div>
      <div class="sub" style="margin:6px 0">${j.location || 'Hyderabad'} • ${j.experience || '3+ Years'} • ${j.salary || '$120,000 / year'}</div>
      <p style="font-size:12px;color:#475569">${j.desc}</p>
      <div style="font-size:11px;margin-bottom:12px"><strong>Required Skills:</strong> ${j.skills}</div>
      <div class="actions">
        <button class="outline" onclick="openJobDetailModal(${j.id})">View Details</button>
        <button class="primary" onclick="openCandidate(${j.id})">Register & Apply</button>
      </div>
    </div>
  `).join('');
}

function openJobDetailModal(jobId) {
  const j = getJob(jobId);
  openModal(j.title, `
    <div class="offer-box">
      <div><strong>Department:</strong> ${j.dept} (${j.type})</div>
      <div><strong>Location:</strong> ${j.location || 'Hyderabad'}</div>
      <div><strong>Experience:</strong> ${j.experience || '3+ Years'}</div>
      <div><strong>Salary:</strong> ${j.salary || '$120,000 / year'}</div>
      <div><strong>Required Skills:</strong> ${j.skills}</div>
    </div>
    <p>${j.desc}</p>
    <div class="actions">
      <button class="primary" onclick="openCandidate(${j.id})">Apply for ${j.title}</button>
      <a class="outline" href="${PORTAL_URLS.careers}" target="_blank" rel="noopener noreferrer">Open Career Portal ↗</a>
    </div>
  `);
}

function openCandidateLookup() {
  openModal('My Scheduled Interviews & Invitations', `
    <div class="field">
      <label>Enter Registered Email Address</label>
      <input id="lookupEmail" placeholder="alexandra.chen@example.com" value="alexandra.chen@example.com">
    </div>
    <button class="primary" onclick="lookupCandidateInvitations()">Check Scheduled Interviews</button>
    <div id="lookupResults" style="margin-top:16px"></div>
  `);
}

function lookupCandidateInvitations() {
  const email = document.getElementById('lookupEmail').value.trim().toLowerCase();
  const c = state.candidates.find(x => x.email.toLowerCase() === email);
  const res = document.getElementById('lookupResults');
  if (!c) {
    res.innerHTML = '<div class="sub" style="color:#dc2626">No candidate record found for this email.</div>';
    return;
  }
  const job = getJob(c.jobId);
  const orderedRounds = ['HR Round', 'Assessment', 'Tech Round'];
  res.innerHTML = `
    <div class="offer-box">
      <div><strong>Candidate:</strong> ${c.name}</div>
      <div><strong>Applied Job:</strong> ${job.title}</div>
      <div><strong>Status:</strong> ${c.stage}</div>
      <div><strong>Career Portal:</strong> <a href="${PORTAL_URLS.careers}" target="_blank" rel="noopener noreferrer">${PORTAL_URLS.careers}</a></div>
    </div>
    ${orderedRounds.map(round => {
      const info = c.schedules?.[round] || { date: 'Not Scheduled', meet: 'https://meet.google.com/new', portal: getPortalUrl(round, c.id, c.name), status: 'Pending' };
      const portalHref = info.portal && info.portal.startsWith('http') ? info.portal : getPortalUrl(round, c.id, c.name);
      return `
        <div class="q-card">
          <div class="q-header"><strong>${round}</strong><span class="tag ${info.status==='Completed'?'':'blue'}">${info.status}</span></div>
          <div class="sub">Date & Time: ${info.date}</div>
          <div class="actions" style="margin-top:10px">
            <a class="ext-link meet" href="${info.meet}" target="_blank" rel="noopener noreferrer">🎥 Join Google Meet ↗</a>
            <a class="ext-link portal" href="${portalHref}" target="_blank" rel="noopener noreferrer">🚀 Open Page ↗</a>
          </div>
        </div>
      `;
    }).join('')}
  `;
}

// Modals
function openModal(title, html) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('modal').classList.add('show');
}

function closeModal() {
  document.getElementById('modal').classList.remove('show');
}

function openJob(id = null) {
  const existing = id ? state.jobs.find(j => j.id === id) : null;
  openModal(existing ? 'Edit Job Vacancy' : 'Post New Job Vacancy', `
    <div class="field"><label>Job Title</label><input id="jTitle" value="${existing ? existing.title : ''}" placeholder="e.g. Senior Full Stack AI Engineer"></div>
    <div class="formgrid">
      <div class="field"><label>Department</label><select id="jDept"><option ${existing?.dept==='IT'?'selected':''}>IT</option><option ${existing?.dept==='Non-IT'?'selected':''}>Non-IT</option><option ${existing?.dept==='Medical'?'selected':''}>Medical</option></select></div>
      <div class="field"><label>Location</label><input id="jLoc" value="${existing ? (existing.location || 'Hyderabad') : 'Hyderabad'}"></div>
      <div class="field"><label>Experience</label><input id="jExp" value="${existing ? (existing.experience || '3+ Years') : '3+ Years'}"></div>
      <div class="field"><label>Salary</label><input id="jSal" value="${existing ? (existing.salary || '$120,000 / year') : '$120,000 / year'}"></div>
    </div>
    <div class="field"><label>Required Skills</label><input id="jSkills" value="${existing ? existing.skills : ''}" placeholder="Python, React, SQL"></div>
    <div class="field"><label>Description</label><textarea id="jDesc">${existing ? existing.desc : ''}</textarea></div>
    <div class="field"><label>Status</label><select id="jActive"><option value="true" ${existing?.active !== false ? 'selected' : ''}>Active</option><option value="false" ${existing?.active === false ? 'selected' : ''}>Inactive</option></select></div>
    <button class="primary" onclick="saveJob(${id || 'null'})">Save Job Vacancy</button>
  `);
}

function saveJob(id) {
  const payload = {
    id: id || Date.now(),
    title: document.getElementById('jTitle').value.trim(),
    dept: document.getElementById('jDept').value,
    type: 'Full-time',
    location: document.getElementById('jLoc').value,
    experience: document.getElementById('jExp').value,
    salary: document.getElementById('jSal').value,
    skills: document.getElementById('jSkills').value,
    desc: document.getElementById('jDesc').value,
    active: document.getElementById('jActive').value === 'true'
  };
  if (!payload.title) return toast('Job title is required.');
  if (id) {
    const idx = state.jobs.findIndex(x => x.id === id);
    if (idx > -1) state.jobs[idx] = payload;
  } else {
    state.jobs.unshift(payload);
  }
  saveState();
  closeModal();
  renderAll();
  toast('Job vacancy saved!');
}

function openCandidate(preselectJobId = null) {
  const activeJobs = state.jobs.filter(j => j.active);
  openModal('Candidate Registration & Application', `
    <div class="formgrid">
      <div class="field"><label>Candidate Full Name</label><input id="cName" placeholder="Full Name"></div>
      <div class="field"><label>Email Address</label><input id="cEmail" placeholder="email@example.com"></div>
      <div class="field"><label>Phone Number</label><input id="cPhone" placeholder="+91 98765 43210"></div>
      <div class="field"><label>Education Details</label><input id="cEdu" placeholder="B.Tech / M.Tech / Degree"></div>
      <div class="field"><label>Work Experience</label><input id="cExp" placeholder="e.g. 4 Years"></div>
      <div class="field"><label>Applied Job Position</label>
        <select id="cJob">${activeJobs.map(j => `<option value="${j.id}" ${Number(preselectJobId)===j.id?'selected':''}>${j.title}</option>`).join('')}</select>
      </div>
    </div>
    <div class="field"><label>Technical Skills (comma separated)</label><input id="cSkills" placeholder="Python, JavaScript, React, SQL"></div>
    <div class="field"><label>Resume Upload</label><input type="file" id="cResume"></div>
    <button class="primary" onclick="saveCandidate()">Submit Registration</button>
  `);
}

function saveCandidate() {
  const name = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const jobId = Number(document.getElementById('cJob').value);
  const skills = document.getElementById('cSkills').value;
  if (!name || !email) return toast('Name and email are required.');

  const fileInput = document.getElementById('cResume');
  const file = fileInput?.files?.[0];

  const finalizeSave = (resumeDataUrl = null) => {
    const job = getJob(jobId);
    const req = (job.skills || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    const hits = req.filter(r => skills.toLowerCase().includes(r)).length;
    const match = req.length ? Math.min(98, Math.max(60, Math.round((hits / req.length) * 100))) : 85;
    const resumeFile = file ? file.name : 'Resume.pdf';
    const newId = Date.now();

    state.candidates.unshift({
      id: newId,
      name,
      email,
      phone: document.getElementById('cPhone').value,
      education: document.getElementById('cEdu').value,
      experience: document.getElementById('cExp').value,
      jobId,
      skills,
      resume: resumeFile,
      resumeDataUrl,
      match,
      stage: 'Registered',
      status: 'Active',
      regDate: new Date().toISOString().split('T')[0],
      assign: { total: 20, attempted: 0, right: 0, wrong: 0, score: 0, status: 'Pending' },
      tech: { evaluator: 'AI & Tech Lead', rating: 0, problemSolving: 0, score: 0, status: 'Pending', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
      hr: { evaluator: 'AI & HR Head', comm: 'Pending', culture: 'Pending', score: 0, status: 'Pending', videoUrl: DEFAULT_STREAM_VIDEO, transcripts: [] },
      schedules: {
        'HR Round': { date: 'Not Scheduled', meet: 'https://meet.google.com/new', portal: getPortalUrl('HR Round', newId, name), status: 'Pending' },
        'Assessment': { date: 'Not Scheduled', meet: 'https://meet.google.com/new', portal: getPortalUrl('Assessment', newId, name), status: 'Pending' },
        'Tech Round': { date: 'Not Scheduled', meet: 'https://meet.google.com/new', portal: getPortalUrl('Tech Round', newId, name), status: 'Pending' }
      }
    });
    saveState();
    closeModal();
    addLog(`Registered candidate ${name} (${match}% AI Match).`);
    renderAll();
    toast(`Candidate registered! AI Match: ${match}%`);
  };

  if (file) {
    const reader = new FileReader();
    reader.onload = () => finalizeSave(reader.result);
    reader.readAsDataURL(file);
  } else {
    finalizeSave(null);
  }
}

function openScheduleModal(cid, roundName = 'HR Round') {
  const c = state.candidates.find(x => x.id === cid);
  if (!c) return;
  const autoMeet = `https://meet.google.com/${Math.random().toString(36).substring(2,5)}-${Math.random().toString(36).substring(2,6)}-${Math.random().toString(36).substring(2,5)}`;
  openModal(`Schedule Interview & Email Invitation — ${c.name}`, `
    <div class="field">
      <label>Interview Round (Order: HR Round → Assessment → Tech Round)</label>
      <select id="schRound">
        <option ${roundName==='HR Round' || roundName==='HR Culture Round' ? 'selected' : ''}>HR Round</option>
        <option ${roundName==='Assessment' || roundName==='Tech Assessment' ? 'selected' : ''}>Assessment</option>
        <option ${roundName==='Tech Round' || roundName==='Technical Round' ? 'selected' : ''}>Tech Round</option>
      </select>
    </div>
    <div class="field"><label>Date & Time</label><input type="datetime-local" id="schDate" value="2026-12-10T10:30"></div>
    <div class="field"><label>Google Meet Meeting Link</label><input id="schMeet" value="${autoMeet}"></div>
    <button class="primary" onclick="confirmSchedule(${cid})">📅 Schedule & Send Email to ${c.email}</button>
  `);
}

async function confirmSchedule(cid) {
  const c = state.candidates.find(x => x.id === cid);
  const job = getJob(c.jobId);
  const round = document.getElementById('schRound').value;
  const dt = document.getElementById('schDate').value.replace('T', ' ');
  const meet = document.getElementById('schMeet').value;

  let portalUrl = getPortalUrl(round, cid, c.name);
  let token = '';

  try {
    const res = await fetch('/api/interviews/schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        candidate_id: cid,
        candidate_name: c.name,
        candidate_email: c.email,
        position: job.title,
        round_type: round,
        scheduled_datetime: dt,
        google_meet_link: meet
      })
    });
    const data = await res.json();
    if (data.unique_interview_url) portalUrl = data.unique_interview_url;
    token = data.access_token || '';
  } catch (e) {}

  if (!c.schedules) c.schedules = {};
  c.schedules[round] = { date: dt, meet, portal: portalUrl, token, status: 'Scheduled' };
  c.stage = round;

  saveState();
  closeModal();
  addLog(`Scheduled ${round} for ${c.name} (${job.title}) and emailed invitation.`);
  renderAll();
  toast(`Scheduled & emailed invitation to ${c.email}!`);
}

function openCandidateDetailsModal(cid) {
  const c = state.candidates.find(x => x.id === cid);
  if (!c) return;
  const job = getJob(c.jobId);
  const overall = getOverallScore(c);
  openModal(`${c.name} — Candidate Profile & AI Interview Results`, `
    <div class="offer-box">
      <div><strong>Applied Job Position:</strong> ${job.title} (${job.dept})</div>
      <div><strong>Email & Phone:</strong> ${c.email} • ${c.phone || 'N/A'}</div>
      <div><strong>Education & Experience:</strong> ${c.education || 'N/A'} • ${c.experience || 'N/A'}</div>
      <div><strong>Technical Skills:</strong> ${c.skills}</div>
      <div><strong>Career Portal:</strong> <a href="${PORTAL_URLS.careers}" target="_blank" rel="noopener noreferrer">${PORTAL_URLS.careers}</a></div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:4px">
        <span><strong>Resume & Registration Date:</strong> ${c.resume || 'Resume.pdf'} • Registered: ${c.regDate || '2026-11-12'}</span>
        <button class="soft" onclick="closeModal();openResumeModal(${c.id})">👁 View Resume</button>
        <button class="outline" onclick="downloadCandidateResume(${c.id})">⬇ Download Resume</button>
      </div>
      <div><strong>Interview Status:</strong> ${c.stage} (${c.status})</div>
    </div>
    <div class="scorebox">
      <div class="score"><span class="sub">AI RESUME MATCH</span><b>${c.match}%</b></div>
      <div class="score"><span class="sub">HR ROUND</span><b>${c.hr.score}%</b></div>
      <div class="score"><span class="sub">ASSESSMENT</span><b>${c.assign.score}%</b></div>
      <div class="score"><span class="sub">TECH ROUND</span><b>${c.tech.score}%</b></div>
    </div>
    <div class="scorebox" style="grid-template-columns:1fr;margin-top:0">
      <div class="score score-blue"><span class="sub">OVERALL AI SCORE</span><b>${overall}%</b></div>
    </div>
    <div class="actions">
      <button class="primary" onclick="closeModal();openScheduleModal(${c.id})">📅 Schedule Interview</button>
      <button class="soft" onclick="closeModal();focusCandidateRound(${c.id},'hr')">HR Round</button>
      <button class="soft" onclick="closeModal();focusCandidateRound(${c.id},'assignments')">Assessment</button>
      <button class="soft" onclick="closeModal();focusCandidateRound(${c.id},'technical')">Tech Round</button>
      <a class="outline" href="${PORTAL_URLS.careers}" target="_blank" rel="noopener noreferrer">🌐 Career Portal ↗</a>
      ${c.status !== 'Rejected' ? `<button class="danger" onclick="closeModal();openRejectModal(${c.id}, '${c.stage}')">✖ Reject</button>` : ''}
    </div>
  `);
}

function openAssignment() {
  toast('All active candidates have assessments assigned.');
}

function playVideoModal(title, url) {
  openModal(title, `
    <video src="${url}" controls autoplay style="width:100%;border-radius:10px;background:black"></video>
    <div style="margin-top:12px;display:flex;justify-content:flex-end">
      <button class="vlc-btn" onclick="openVLC('${url}')">🎬 Open VLC Player</button>
    </div>
  `);
}

function openVLC(url) {
  window.open(`vlc://${url}`, '_blank');
  toast('Opening VLC Media Player...');
}

document.addEventListener('DOMContentLoaded', () => {
  syncExternalRoundResults();
  renderAll();
});