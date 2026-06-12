export const MOCK_USER = {
  id: 1, name: 'Arjun Mehta', email: 'arjun@gmail.com',
  role: 'staff engineer', level: 12, xp: 2340, streak: 9, onboarded: true,
};

export const MOCK_TASKS = [
  { id: 1, group: 'today', title: 'Review PR #482 — auth middleware', tag: 'work', priority: 'high', due: '11:00', done: true },
  { id: 2, group: 'today', title: 'Ship onboarding flow v2', tag: 'startup', priority: 'high', due: '14:00', done: false, reminder: '13:45',
    subtasks: [{ id:1,text:'Welcome screen copy',done:true},{id:2,text:'Progress stepper',done:true},{id:3,text:'Email verification flow',done:false},{id:4,text:'Workspace setup step',done:false},{id:5,text:'Polish transitions',done:false}] },
  { id: 3, group: 'today', title: 'Rust ch. 7 — ownership deep dive', tag: 'learning', priority: 'med', due: '45m', done: false, recurrence: 'daily', reminder: '17:00' },
  { id: 4, group: 'today', title: 'Sprint board triage + standup notes', tag: 'work', priority: 'low', due: '9:30', done: true },
  { id: 5, group: 'today', title: 'Fix flaky e2e — checkout spec', tag: 'work', priority: 'med', due: 'EOD', done: false,
    subtasks: [{ id:1,text:'Reproduce locally',done:true},{id:2,text:'Stub payment API in CI',done:false},{id:3,text:'Re-enable retries + verify',done:false}] },
  { id: 6, group: 'week', title: 'Design landing page hero', tag: 'startup', priority: 'med', due: 'Thu', done: false },
  { id: 7, group: 'week', title: 'Migrate DB to Postgres 16', tag: 'startup', priority: 'high', due: 'Fri', done: false, reminder: 'Fri 9:15',
    subtasks: [{ id:1,text:'Backup prod snapshot',done:false},{id:2,text:'pgloader dry run on staging',done:false},{id:3,text:'Cutover + smoke test',done:false}] },
  { id: 8, group: 'week', title: 'System design mock interview', tag: 'learning', priority: 'med', due: 'Sat', done: false },
  { id: 9, group: 'week', title: 'Blog: profiling Node services', tag: 'learning', priority: 'low', due: 'Sun', done: false },
];

export const MOCK_MESSAGES = [
  { id:1, role:'ai', text:"Briefing, 13:42 — your energy peak starts at 14:00. I've locked a 2.5h deep-work block for Onboarding v2 and shielded it from meetings. 5 critical-path items this week; 3 land before Friday." },
  { id:2, role:'user', text:"What's my critical path today?" },
  { id:3, role:'ai', text:"Onboarding v2 → blocks tomorrow's demo. Everything else can slip 24h with zero downstream impact. PR #482 already merged. Next fixed point: standup notes review, 11:00 tomorrow." },
];

export const MOCK_MISSIONS = [
  { id:1, title:'done&dusted MVP', label:'CRIT', totalTasks:18, completedTasks:12, progress:68, deadline:'2026-06-30', nextMilestone:'MVP beta — payments + sync', color:'var(--accent)' },
  { id:2, title:'Rust mastery track', label:null, totalTasks:16, completedTasks:7, progress:42, deadline:null, meta:'ch. 7/16 · 45m daily', color:'var(--accent2)' },
  { id:3, title:'Sprint 24', label:null, totalTasks:16, completedTasks:13, progress:81, deadline:'Fri', meta:'13/16 pts · ends FRI', color:'#2ee6a8' },
];

export const MOCK_NOTIFICATIONS = [
  { id:1, title:'PR #482 approved — merged to main', meta:'github · 2 reviewers · 14m ago', read:false, type:'info' },
  { id:2, title:'Onboarding v2 reminder', meta:'due in 18 min — energy peak ahead', read:false, type:'reminder' },
  { id:3, title:'Standup notes flagged', meta:'copilot · action needed · 1h ago', read:false, type:'action' },
  { id:4, title:'Postgres 16 migration slotted for Friday 9:30', meta:'autopilot · calendar blocked', read:true, type:'info' },
  { id:5, title:'Weekly summary ready', meta:'last week · 86% on-time · +18%', read:true, type:'summary' },
];

export const MOCK_STATS = {
  deepWorkHoursToday: 4.2, onTimeRate: 86, currentStreak: 9,
  weeklyChange: 18, tasksCleared: 412, deepWorkQ2Hours: 147,
  focusHoursThisWeek: [3.5, 4.2, 2.8, 5.1, 2.0, 0.5, 0.2],
  peakStart: '14:00', peakEnd: '16:30',
};
