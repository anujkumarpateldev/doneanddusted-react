import { useState } from 'react';

const STEPS = [
  {
    step: 1, title: 'Set your work schedule',
    sub: 'Copilot uses your calendar data to schedule deep work in free slots.',
    fields: [
      { label:'WORK START', placeholder:'09:00', type:'time' },
      { label:'WORK END', placeholder:'18:00', type:'time' },
      { label:'TIMEZONE', placeholder:'Asia/Kolkata', type:'text' },
    ],
  },
  {
    step: 2, title: 'Connect Google Calendar',
    sub: 'Sync existing events so Copilot avoids double-booking you.',
    cta: 'Connect Google Calendar',
    ctaSkip: true,
  },
  {
    step: 3, title: "You're set",
    sub: "Copilot has built today's schedule. Your first deep-work block is at 10 AM.",
    done: true,
  },
];

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({});
  const current = STEPS[step];

  const s = {
    overlay: { position:'fixed', inset:0, background:'rgba(0,0,0,.8)', backdropFilter:'blur(12px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1200 },
    modal: { width:460, borderRadius:20, background:'var(--card)', border:'1px solid var(--line)', boxShadow:'0 40px 100px rgba(0,0,0,.7)', overflow:'hidden' },
    header: { background:'var(--accent-dim)', borderBottom:'1px solid var(--accent-line)', padding:'22px 28px 20px', textAlign:'center' },
    steps: { display:'flex', justifyContent:'center', gap:8, marginBottom:16 },
    stepDot: (done, active) => ({ width:done||active?28:8, height:8, borderRadius:99, background: done?'var(--accent)':active?'var(--accent-dim)':'rgba(255,255,255,.1)', border:`1px solid ${done||active?'var(--accent-line)':'var(--line)'}`, transition:'all .3s', boxShadow: done?'0 0 8px var(--accent)':undefined }),
    hTitle: { fontSize:20, fontWeight:700, marginBottom:7 },
    hSub: { fontSize:13, color:'var(--faint)', lineHeight:1.5 },
    body: { padding:'24px 28px 20px' },
    fieldWrap: { marginBottom:14 },
    fieldLabel: { font:"600 8.5px 'JetBrains Mono',monospace", letterSpacing:'1.5px', color:'var(--faint)', marginBottom:6 },
    input: { width:'100%', boxSizing:'border-box', background:'rgba(0,0,0,.3)', border:'1px solid var(--line)', borderRadius:10, padding:'11px 14px', color:'var(--text)', fontFamily:"'JetBrains Mono',monospace", fontSize:12.5, outline:'none' },
    ctaBtn: { width:'100%', padding:'13px', borderRadius:11, background:'linear-gradient(135deg,var(--accent),var(--accent2))', border:'none', color:'var(--accent-ink)', font:"700 13px 'JetBrains Mono',monospace", cursor:'pointer', letterSpacing:'1px', marginBottom:8, boxShadow:'0 0 24px var(--accent-dim)' },
    skipBtn: { width:'100%', padding:'10px', borderRadius:11, background:'transparent', border:'1px solid var(--line)', color:'var(--faint)', font:"600 11px 'JetBrains Mono',monospace", cursor:'pointer' },
    doneIcon: { width:72, height:72, borderRadius:'50%', background:'var(--accent-dim)', border:'1px solid var(--accent-line)', display:'grid', placeItems:'center', margin:'0 auto 18px' },
    doneTitle: { fontSize:20, fontWeight:700, textAlign:'center', marginBottom:8 },
    doneSub: { fontSize:13, color:'var(--faint)', textAlign:'center', lineHeight:1.6, marginBottom:20 },
    footer: { padding:'0 28px 24px' },
    nextBtn: { width:'100%', padding:'13px', borderRadius:11, background:'linear-gradient(135deg,var(--accent),var(--accent2))', border:'none', color:'var(--accent-ink)', font:"700 13px 'JetBrains Mono',monospace", cursor:'pointer', letterSpacing:'1px', boxShadow:'0 0 24px var(--accent-dim)' },
  };

  return (
    <div style={s.overlay}>
      <div style={s.modal}>
        <div style={s.header}>
          <div style={s.steps}>
            {STEPS.map((_,i) => <div key={i} style={s.stepDot(i<step, i===step)}/>)}
          </div>
          <div style={s.hTitle}>{current.title}</div>
          <div style={s.hSub}>{current.sub}</div>
        </div>
        <div style={s.body}>
          {current.fields?.map(f => (
            <div key={f.label} style={s.fieldWrap}>
              <div style={s.fieldLabel}>{f.label}</div>
              <input type={f.type} placeholder={f.placeholder} style={s.input}
                onChange={e=>setValues(v=>({...v,[f.label]:e.target.value}))}/>
            </div>
          ))}
          {current.cta && <>
            <button style={s.ctaBtn}>{current.cta}</button>
            {current.ctaSkip && <button style={s.skipBtn} onClick={()=>setStep(s=>s+1)}>Skip for now</button>}
          </>}
          {current.done && <>
            <div style={s.doneIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round"><path d="M4 13l5 5L20 7"/></svg>
            </div>
            <div style={s.doneTitle}>done&dusted</div>
            <div style={s.doneSub}>Your workspace is ready. Copilot has pre-loaded today's schedule and blocked deep-work time based on your energy model.</div>
          </>}
        </div>
        <div style={s.footer}>
          {!current.cta && (
            <button style={s.nextBtn} onClick={() => step < STEPS.length-1 ? setStep(s=>s+1) : onComplete()}>
              {step < STEPS.length-1 ? 'Next →' : "Let's go"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
