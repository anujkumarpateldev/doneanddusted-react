import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

const TABS = ['profile','preferences','integrations','alerts'];
const THEMES = [
  { id:'ion', label:'ION', color:'#00e5ff' },
  { id:'plasma', label:'PLASMA', color:'#b16cff' },
  { id:'volt', label:'VOLT', color:'#a3e635' },
];

export default function Settings({ onClose, initialTab = 'profile' }) {
  const [tab, setTab] = useState(initialTab);
  const { theme, setTheme } = useTheme();
  const [notifs, setNotifs] = useState({ deadlines:true, ai:true, streak:true, weekly:false });

  const s = {
    overlay: { position:'fixed', inset:0, background:'rgba(0,0,0,.65)', backdropFilter:'blur(6px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000 },
    modal: { width:520, maxHeight:'82vh', borderRadius:16, background:'var(--card)', border:'1px solid var(--line)', boxShadow:'0 32px 80px rgba(0,0,0,.6)', display:'flex', flexDirection:'column', overflow:'hidden' },
    header: { display:'flex', alignItems:'center', gap:9, padding:'15px 20px 13px', borderBottom:'1px solid var(--line)' },
    title: { font:"700 10.5px 'JetBrains Mono',monospace", letterSpacing:'2px' },
    closeBtn: { marginLeft:'auto', width:28, height:28, borderRadius:8, background:'rgba(255,255,255,.04)', border:'1px solid var(--line2)', color:'var(--faint)', cursor:'pointer', display:'grid', placeItems:'center' },
    tabs: { display:'flex', gap:2, padding:'10px 20px 0', borderBottom:'1px solid var(--line)' },
    tabBtn: (active) => ({ font:"600 9.5px 'JetBrains Mono',monospace", letterSpacing:'1px', padding:'7px 14px', borderRadius:'7px 7px 0 0', border:`1px solid ${active?'var(--accent-line)':'transparent'}`, borderBottom:'none', background: active?'var(--accent-dim)':'transparent', color: active?'var(--accent)':'var(--faint)', cursor:'pointer', marginBottom:-1 }),
    body: { flex:1, overflowY:'auto', padding:'20px 20px' },
    section: { marginBottom:22 },
    sLabel: { font:"600 8.5px 'JetBrains Mono',monospace", letterSpacing:'1.5px', color:'var(--faint)', marginBottom:12 },
    fieldRow: { display:'flex', gap:10, marginBottom:10 },
    field: { flex:1 },
    fieldLabel: { font:"500 9px 'JetBrains Mono',monospace", color:'var(--faint)', marginBottom:5 },
    input: { width:'100%', boxSizing:'border-box', background:'rgba(0,0,0,.3)', border:'1px solid var(--line)', borderRadius:9, padding:'9px 12px', color:'var(--text)', fontFamily:"'JetBrains Mono',monospace", fontSize:12, outline:'none' },
    themeRow: { display:'flex', gap:9 },
    themeBtn: (active, color) => ({ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:8, padding:'12px', borderRadius:11, border:`1px solid ${active?color+'88':'var(--line)'}`, background: active?`${color}11`:'transparent', cursor:'pointer' }),
    themeDot: (color) => ({ width:26, height:26, borderRadius:'50%', background:color, boxShadow:`0 0 14px ${color}66` }),
    themeLabel: (active, color) => ({ font:"700 8px 'JetBrains Mono',monospace", letterSpacing:1.5, color: active?color:'var(--faint)' }),
    toggleRow: { display:'flex', alignItems:'center', gap:12, padding:'10px 0', borderBottom:'1px solid rgba(255,255,255,.04)' },
    toggleLabel: { flex:1, fontSize:12.5, fontWeight:500 },
    toggleSub: { font:"500 9px 'JetBrains Mono',monospace", color:'var(--faint)', display:'block', marginTop:2 },
    toggle: (on) => ({ width:38, height:20, borderRadius:99, background: on?'var(--accent)':'rgba(255,255,255,.08)', border:`1px solid ${on?'var(--accent-line)':'var(--line)'}`, cursor:'pointer', position:'relative', flexShrink:0, transition:'all .2s' }),
    knob: (on) => ({ position:'absolute', top:2, left: on?18:2, width:14, height:14, borderRadius:'50%', background: on?'var(--accent-ink)':'var(--faint)', transition:'left .2s', boxShadow: on?'0 0 6px var(--accent)':undefined }),
    intRow: { display:'flex', alignItems:'center', gap:12, padding:'10px 0', borderBottom:'1px solid rgba(255,255,255,.04)' },
    intIcon: { width:32, height:32, borderRadius:9, background:'rgba(255,255,255,.05)', border:'1px solid var(--line)', display:'grid', placeItems:'center', flexShrink:0 },
    intLabel: { flex:1, fontSize:12.5, fontWeight:500 },
    intStatus: { font:"600 9px 'JetBrains Mono',monospace", color:'var(--faint)', background:'rgba(255,255,255,.04)', border:'1px solid var(--line)', padding:'3px 9px', borderRadius:6, cursor:'pointer' },
    footer: { padding:'12px 20px 15px', borderTop:'1px solid var(--line)', display:'flex', justifyContent:'flex-end', gap:9 },
    cancelBtn: { padding:'9px 18px', borderRadius:9, background:'transparent', border:'1px solid var(--line)', color:'var(--faint)', font:"600 12px 'JetBrains Mono',monospace", cursor:'pointer' },
    saveBtn: { padding:'9px 22px', borderRadius:9, background:'linear-gradient(135deg,var(--accent),var(--accent2))', border:'none', color:'var(--accent-ink)', font:"700 12px 'JetBrains Mono',monospace", cursor:'pointer' },
  };

  return (
    <div style={s.overlay} onClick={onClose}>
      <div style={s.modal} onClick={e=>e.stopPropagation()}>
        <div style={s.header}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
          <span style={s.title}>SETTINGS</span>
          <button style={s.closeBtn} onClick={onClose}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div style={s.tabs}>
          {TABS.map(t => <button key={t} style={s.tabBtn(tab===t)} onClick={()=>setTab(t)}>{t}</button>)}
        </div>
        <div style={s.body}>
          {tab === 'profile' && <>
            <div style={s.section}>
              <div style={s.sLabel}>PERSONAL INFO</div>
              <div style={s.fieldRow}>
                <div style={s.field}><div style={s.fieldLabel}>DISPLAY NAME</div><input style={s.input} defaultValue="Arjun Mehta"/></div>
                <div style={s.field}><div style={s.fieldLabel}>EMAIL</div><input style={s.input} defaultValue="arjun@done-dusted.app"/></div>
              </div>
            </div>
            <div style={s.section}>
              <div style={s.sLabel}>THEME</div>
              <div style={s.themeRow}>
                {THEMES.map(th => (
                  <button key={th.id} style={s.themeBtn(theme===th.id, th.color)} onClick={()=>setTheme(th.id)}>
                    <div style={s.themeDot(th.color)}/>
                    <div style={s.themeLabel(theme===th.id, th.color)}>{th.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </>}
          {tab === 'preferences' && <>
            <div style={s.section}>
              <div style={s.sLabel}>WORK SCHEDULE</div>
              <div style={s.fieldRow}>
                <div style={s.field}><div style={s.fieldLabel}>WORK START</div><input style={s.input} defaultValue="09:00"/></div>
                <div style={s.field}><div style={s.fieldLabel}>WORK END</div><input style={s.input} defaultValue="18:00"/></div>
                <div style={s.field}><div style={s.fieldLabel}>TIMEZONE</div><input style={s.input} defaultValue="Asia/Kolkata"/></div>
              </div>
            </div>
          </>}
          {tab === 'integrations' && <>
            <div style={s.section}>
              <div style={s.sLabel}>CONNECTED SERVICES</div>
              {[{icon:'G',name:'Google Calendar',status:'connected'},{icon:'Gh',name:'GitHub',status:'connect'},{icon:'Lk',name:'Linear',status:'connect'},{icon:'Sl',name:'Slack',status:'connect'}].map(svc => (
                <div key={svc.name} style={s.intRow}>
                  <div style={s.intIcon}><span style={{ font:"700 9px 'JetBrains Mono',monospace", color:'var(--accent)' }}>{svc.icon}</span></div>
                  <span style={s.intLabel}>{svc.name}</span>
                  <span style={{ ...s.intStatus, color: svc.status==='connected'?'#2ee6a8':'var(--faint)' }}>{svc.status}</span>
                </div>
              ))}
            </div>
          </>}
          {tab === 'alerts' && <>
            <div style={s.section}>
              <div style={s.sLabel}>NOTIFICATION PREFERENCES</div>
              {[
                {key:'deadlines', label:'Task deadlines', sub:'30 min before due'},
                {key:'ai', label:'Copilot suggestions', sub:'When autopilot rescheduled tasks'},
                {key:'streak', label:'Streak reminders', sub:'Daily at 9pm if not yet done'},
                {key:'weekly', label:'Weekly report', sub:'Sundays at 7pm'},
              ].map(item => (
                <div key={item.key} style={s.toggleRow}>
                  <div>
                    <span style={s.toggleLabel}>{item.label}</span>
                    <span style={s.toggleSub}>{item.sub}</span>
                  </div>
                  <div style={s.toggle(notifs[item.key])} onClick={()=>setNotifs(n=>({...n,[item.key]:!n[item.key]}))}>
                    <div style={s.knob(notifs[item.key])}/>
                  </div>
                </div>
              ))}
            </div>
          </>}
        </div>
        <div style={s.footer}>
          <button style={s.cancelBtn} onClick={onClose}>Cancel</button>
          <button style={s.saveBtn} onClick={onClose}>Save changes</button>
        </div>
      </div>
    </div>
  );
}
