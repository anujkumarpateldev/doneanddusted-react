import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import TaskQueue from '../components/dashboard/TaskQueue';
import Copilot from '../components/dashboard/Copilot';
import Timeline from '../components/dashboard/Timeline';
import Missions from '../components/dashboard/Missions';
import Performance from '../components/dashboard/Performance';
import CommandPalette from '../components/dashboard/CommandPalette';
import Notifications from '../components/dashboard/Notifications';
import Settings from '../components/dashboard/Settings';
import FocusMode from '../components/dashboard/FocusMode';
import TaskDetail from '../components/dashboard/TaskDetail';
import Onboarding from '../components/dashboard/Onboarding';
import Dock from '../components/dashboard/Dock';
import Projects from '../components/dashboard/Projects';

const THEME_COLORS = { ion:'#00e5ff', plasma:'#b16cff', volt:'#a3e635' };

export default function Dashboard() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const [showCmd, setShowCmd] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  const [settingsTab, setSettingsTab] = useState('profile');
  const [showFocus, setShowFocus] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(() => !localStorage.getItem('dd_onboarded'));
  const [selectedTask, setSelectedTask] = useState(null);
  const [showNewTask, setShowNewTask] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(id);
  }, []);

  const handleKeyDown = useCallback((e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setShowCmd(c => !c); }
    if (e.key === 'Escape') { setShowCmd(false); setShowNotifs(false); setShowSettings(false); }
  }, []);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  function handleCmdAction(action) {
    if (action === 'focus') setShowFocus(true);
    if (action === 'new-task') setShowNewTask(true);
    if (action === 'notifications') setShowNotifs(true);
    if (action === 'settings') setShowSettings(true);
    if (action === 'theme-ion') setTheme('ion');
    if (action === 'theme-plasma') setTheme('plasma');
    if (action === 'theme-volt') setTheme('volt');
  }

  const timeStr = time.toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit', hour12:false });
  const dateStr = time.toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric' }).toUpperCase();
  const themeColor = THEME_COLORS[theme] || '#00e5ff';

  const s = {
    root: { minHeight:'100vh', background:'var(--bg)', color:'var(--text)', fontFamily:"'Space Grotesk',sans-serif", position:'relative', overflow:'hidden' },
    bg1: { position:'absolute', top:'-30%', left:'-10%', width:'60vw', height:'60vw', borderRadius:'50%', background:`radial-gradient(circle,${themeColor}08 0%,transparent 65%)`, animation:'drift1 18s ease-in-out infinite', pointerEvents:'none', zIndex:0 },
    bg2: { position:'absolute', bottom:'-20%', right:'-8%', width:'50vw', height:'50vw', borderRadius:'50%', background:`radial-gradient(circle,${themeColor}05 0%,transparent 65%)`, animation:'drift2 24s ease-in-out infinite', pointerEvents:'none', zIndex:0 },
    grid: { position:'absolute', inset:0, backgroundImage:'linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px)', backgroundSize:'44px 44px', pointerEvents:'none', zIndex:0, opacity:.6 },
    wrap: { position:'relative', zIndex:1, display:'flex', flexDirection:'column', minHeight:'100vh', padding:'0 18px 18px' },

    // Top nav
    nav: { display:'flex', alignItems:'center', gap:8, padding:'12px 0 10px', borderBottom:'1px solid var(--line)', marginBottom:14 },
    logo: { display:'flex', alignItems:'center', gap:8 },
    logoDiamond: { width:7, height:7, background:'var(--accent)', transform:'rotate(45deg)', boxShadow:'0 0 12px var(--accent)' },
    logoText: { font:"800 13px 'JetBrains Mono',monospace", letterSpacing:'3px' },
    logoBeta: { font:"700 8px 'JetBrains Mono',monospace", color:'var(--accent)', border:'1px solid var(--accent-line)', borderRadius:4, padding:'1.5px 6px', background:'var(--accent-dim)' },
    clock: { marginLeft:'auto', font:"600 11.5px 'JetBrains Mono',monospace", color:'var(--dim)' },
    xpBar: { display:'flex', alignItems:'center', gap:7 },
    xpBadge: { font:"700 9px 'JetBrains Mono',monospace", color:'var(--accent)', background:'var(--accent-dim)', border:'1px solid var(--accent-line)', padding:'2.5px 9px', borderRadius:7, letterSpacing:'1px' },
    xpTrack: { width:80, height:5, borderRadius:99, background:'rgba(255,255,255,.06)', overflow:'hidden' },
    xpFill: { height:'100%', borderRadius:99, width:'67%', background:'linear-gradient(90deg,var(--accent),var(--accent2))', transition:'width .4s', boxShadow:'0 0 8px var(--accent-dim)' },
    streak: { display:'flex', alignItems:'center', gap:4 },
    streakDot: { width:6, height:6, borderRadius:'50%', background:'var(--accent)', animation:'pulse 2.2s infinite', boxShadow:'0 0 8px var(--accent)' },
    streakText: { font:"700 10px 'JetBrains Mono',monospace", color:'var(--accent)', letterSpacing:'.5px' },
    themeGroup: { display:'flex', gap:5 },
    themeDot: (t) => ({ width:14, height:14, borderRadius:'50%', background:THEME_COLORS[t], cursor:'pointer', opacity: theme===t?1:0.3, border: theme===t?`2px solid ${THEME_COLORS[t]}`: '2px solid transparent', boxShadow: theme===t?`0 0 8px ${THEME_COLORS[t]}`:undefined, transition:'all .15s' }),
    navBtn: { width:30, height:30, borderRadius:9, background:'rgba(255,255,255,.04)', border:'1px solid var(--line2)', color:'var(--dim)', cursor:'pointer', display:'grid', placeItems:'center', position:'relative' },
    notifDot: { position:'absolute', top:5, right:5, width:6, height:6, borderRadius:'50%', background:'var(--accent)', boxShadow:'0 0 6px var(--accent)' },
    cmdBtn: { display:'flex', alignItems:'center', gap:7, padding:'5px 11px', borderRadius:9, background:'rgba(0,0,0,.3)', border:'1px solid var(--line2)', cursor:'pointer' },
    cmdLabel: { font:"500 10.5px 'JetBrains Mono',monospace", color:'var(--faint)' },
    cmdKbd: { font:"700 8.5px 'JetBrains Mono',monospace", color:'var(--dim)', background:'rgba(255,255,255,.05)', border:'1px solid var(--line2)', borderBottomWidth:2, borderRadius:4, padding:'1.5px 6px' },

    // 3-col layout
    layout: { flex:1, display:'grid', gridTemplateColumns:'280px 1fr 260px', gridTemplateRows:'1fr 1fr', gap:13, minHeight:0, height:'calc(100vh - 100px)' },
    leftPanel: { gridRow:'1 / span 2', display:'flex' },
    centerTop: { gridColumn:2, gridRow:1 },
    centerBot: { gridColumn:2, gridRow:2 },
    rightTop: { gridColumn:3, gridRow:1 },
    rightBot: { gridColumn:3, gridRow:2 },
  };

  return (
    <div style={s.root}>
      <div style={s.bg1}/><div style={s.bg2}/><div style={s.grid}/>
      <div style={s.wrap}>
        {/* Nav */}
        <nav style={s.nav}>
          <div style={s.logo}>
            <div style={s.logoDiamond}/>
            <span style={s.logoText}>DONE&DUSTED</span>
            <span style={s.logoBeta}>BETA</span>
          </div>
          <span style={s.clock}>{timeStr} · {dateStr}</span>
          <div style={s.xpBar}>
            <span style={s.xpBadge}>LV 12</span>
            <div style={s.xpTrack}><div style={s.xpFill}/></div>
            <span style={{ font:"500 9px 'JetBrains Mono',monospace", color:'var(--faint)' }}>2340 XP</span>
          </div>
          <div style={s.streak}>
            <div style={s.streakDot}/>
            <span style={s.streakText}>9-day streak</span>
          </div>
          <div style={s.themeGroup}>
            {['ion','plasma','volt'].map(t=>(
              <div key={t} style={s.themeDot(t)} onClick={()=>setTheme(t)} title={t}/>
            ))}
          </div>
          <button style={s.navBtn} onClick={()=>setShowNotifs(n=>!n)} title="Notifications">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>
            <div style={s.notifDot}/>
          </button>
          <button style={s.navBtn} onClick={()=>setShowFocus(true)} title="Focus mode">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
          <button style={s.navBtn} onClick={()=>{ setSettingsTab('profile'); setShowSettings(true); }} title="Settings">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
          </button>
          <button style={s.cmdBtn} onClick={()=>setShowCmd(true)}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--faint)" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>
            <span style={s.cmdLabel}>command</span>
            <span style={s.cmdKbd}>⌘K</span>
          </button>
        </nav>

        {/* 3-column grid */}
        <div style={s.layout}>
          <div style={s.leftPanel}>
            <TaskQueue onOpen={setSelectedTask} onNewTask={()=>setShowNewTask(true)}/>
          </div>
          <div style={s.centerTop}>
            <Copilot/>
          </div>
          <div style={s.centerBot}>
            <Timeline/>
          </div>
          <div style={s.rightTop}>
            <Missions/>
          </div>
          <div style={s.rightBot}>
            <Performance/>
          </div>
        </div>
      </div>

      {/* Overlays */}
      {showCmd && <CommandPalette onAction={handleCmdAction} onClose={()=>setShowCmd(false)}/>}
      {showNotifs && <Notifications onClose={()=>setShowNotifs(false)}/>}
      {showSettings && <Settings onClose={()=>setShowSettings(false)} initialTab={settingsTab}/>}
      {showFocus && <FocusMode onClose={()=>setShowFocus(false)}/>}
      {selectedTask && <TaskDetail task={selectedTask} onClose={()=>setSelectedTask(null)}/>}
      {showOnboarding && <Onboarding onComplete={()=>{ localStorage.setItem('dd_onboarded','1'); setShowOnboarding(false); }}/>}
      {showProjects && <Projects onClose={()=>setShowProjects(false)}/>}
      <Dock
        unreadCount={3}
        onNotifications={()=>setShowNotifs(true)}
        onSettings={()=>{ setSettingsTab('preferences'); setShowSettings(true); }}
        onIntegrations={()=>{ setSettingsTab('integrations'); setShowSettings(true); }}
        onProjects={()=>setShowProjects(true)}
      />
    </div>
  );
}
