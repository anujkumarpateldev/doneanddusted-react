import { useState, useEffect, useRef } from 'react';

export default function FocusMode({ onClose }) {
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [session, setSession] = useState(1);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds(s => {
          if (s <= 1) { clearInterval(intervalRef.current); setRunning(false); setSession(n=>n+1); return 25*60; }
          return s - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const mins = String(Math.floor(seconds / 60)).padStart(2,'0');
  const secs = String(seconds % 60).padStart(2,'0');
  const progress = 1 - seconds / (25 * 60);
  const r = 80, circ = 2 * Math.PI * r;

  const s = {
    overlay: { position:'fixed', inset:0, background:'rgba(0,0,0,.95)', backdropFilter:'blur(16px)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', zIndex:1100 },
    grain: { position:'absolute', inset:0, backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.04'/%3E%3C/svg%3E")`, pointerEvents:'none', opacity:.6 },
    title: { font:"700 11px 'JetBrains Mono',monospace", letterSpacing:'3px', color:'var(--faint)', marginBottom:40 },
    ring: { position:'relative', marginBottom:36 },
    time: { position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' },
    timeNum: { font:"200 56px 'JetBrains Mono',monospace", color:'var(--text)', letterSpacing:-2 },
    timeSub: { font:"500 9px 'JetBrains Mono',monospace", color:'var(--faint)', letterSpacing:'2px', marginTop:5 },
    controls: { display:'flex', gap:14, marginBottom:32 },
    btn: (primary) => ({ width:52, height:52, borderRadius:14, border:`1px solid ${primary?'var(--accent-line)':'var(--line)'}`, background: primary?'var(--accent-dim)':'rgba(255,255,255,.04)', color: primary?'var(--accent)':'var(--faint)', cursor:'pointer', display:'grid', placeItems:'center' }),
    sessions: { display:'flex', gap:7, marginBottom:40 },
    sessionDot: (active, done) => ({ width:10, height:10, borderRadius:'50%', background: done?'var(--accent)':active?'var(--accent-dim)':'rgba(255,255,255,.07)', border:`1px solid ${done||active?'var(--accent-line)':'var(--line)'}`, boxShadow: done?'0 0 8px var(--accent)':undefined }),
    closeBtn: { font:"600 9.5px 'JetBrains Mono',monospace", letterSpacing:'1px', color:'var(--faint)', background:'none', border:'1px solid var(--line)', padding:'8px 20px', borderRadius:9, cursor:'pointer' },
  };

  return (
    <div style={s.overlay}>
      <div style={s.grain}/>
      <div style={s.title}>FOCUS MODE · SESSION {session}</div>
      <div style={s.ring}>
        <svg width={200} height={200}>
          <circle cx={100} cy={100} r={r} fill="none" stroke="rgba(150,185,255,.08)" strokeWidth={6}/>
          <circle cx={100} cy={100} r={r} fill="none" stroke="var(--accent)" strokeWidth={6} strokeLinecap="round"
            strokeDasharray={`${progress * circ} ${circ}`} transform="rotate(-90 100 100)"
            style={{ filter:'drop-shadow(0 0 8px var(--accent))' }}/>
        </svg>
        <div style={s.time}>
          <div style={s.timeNum}>{mins}:{secs}</div>
          <div style={s.timeSub}>{running ? 'RUNNING' : 'PAUSED'}</div>
        </div>
      </div>
      <div style={s.controls}>
        <button style={s.btn(false)} onClick={()=>setSeconds(25*60)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M3 2v6h6"/><path d="M21 12A9 9 0 006 5.3L3 8"/></svg>
        </button>
        <button style={s.btn(true)} onClick={()=>setRunning(r=>!r)}>
          {running
            ? <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--accent)"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            : <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--accent)"><polygon points="5,3 19,12 5,21"/></svg>
          }
        </button>
        <button style={s.btn(false)} onClick={()=>{setSeconds(25*60);setRunning(false);setSession(n=>n+1);}}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 4h14M5 20h14"/><path d="M9 4l6 8-6 8"/></svg>
        </button>
      </div>
      <div style={s.sessions}>
        {Array.from({length:4},(_,i)=>(
          <div key={i} style={s.sessionDot(i===session-1, i<session-1)}/>
        ))}
      </div>
      <button style={s.closeBtn} onClick={onClose}>EXIT FOCUS</button>
    </div>
  );
}
