import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Auth() {
  const [mode, setMode] = useState('login');
  const navigate = useNavigate();

  const highlights = [
    { icon: '⚡', title: 'Energy-aware', desc: 'Schedules around your peak focus hours automatically.' },
    { icon: '🛡️', title: 'Offline-first', desc: 'Works on a plane. Syncs when you land.' },
    { icon: '✦', title: 'AI Copilot', desc: 'Plain language in. Prioritised schedule out.' },
  ];

  function handleContinue(e) {
    e.preventDefault();
    localStorage.setItem('dd_token', 'mock-token');
    navigate('/dashboard');
  }

  const s = {
    page: { position:'fixed', inset:0, background:'var(--bg)', color:'var(--text)', fontFamily:"'Space Grotesk',system-ui,sans-serif", display:'flex', overflow:'hidden' },
    left: { width:'42%', minWidth:320, background:'linear-gradient(180deg,rgba(0,229,255,.04),rgba(0,229,255,.01))', borderRight:'1px solid var(--line2)', padding:'40px 48px', display:'flex', flexDirection:'column', justifyContent:'center' },
    brand: { display:'flex', alignItems:'center', gap:10, marginBottom:40 },
    brandBox: { width:36, height:36, borderRadius:11, background:'linear-gradient(135deg,var(--accent),var(--accent2))', display:'grid', placeItems:'center', boxShadow:'0 0 26px var(--accent-dim)' },
    brandName: { fontSize:21, fontWeight:700, letterSpacing:'-0.3px' },
    accent: { color:'var(--accent)', textShadow:'0 0 12px var(--accent-dim)' },
    headline: { fontSize:26, fontWeight:700, letterSpacing:'-0.4px', lineHeight:1.2, marginBottom:12 },
    sub: { fontSize:13, color:'var(--dim)', lineHeight:1.6, marginBottom:36 },
    card: { display:'flex', alignItems:'flex-start', gap:12, padding:'14px 16px', borderRadius:11, background:'rgba(0,229,255,.04)', border:'1px solid var(--line2)', marginBottom:10 },
    cardIcon: { fontSize:18, flexShrink:0, marginTop:1 },
    cardTitle: { fontSize:13, fontWeight:700, marginBottom:3 },
    cardDesc: { fontSize:11.5, color:'var(--dim)', lineHeight:1.5 },
    right: { flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:40 },
    form: { width:360, maxWidth:'100%' },
    toggle: { display:'flex', background:'rgba(0,0,0,.3)', border:'1px solid var(--line2)', borderRadius:10, padding:3, marginBottom:28 },
    toggleBtn: (active) => ({ flex:1, padding:'8px 0', borderRadius:8, border:'none', cursor:'pointer', fontSize:12.5, fontWeight:600, fontFamily:'inherit', transition:'all .15s', background: active ? 'linear-gradient(135deg,var(--accent),var(--accent2))' : 'transparent', color: active ? 'var(--accent-ink)' : 'var(--dim)' }),
    label: { font:"600 8.5px 'JetBrains Mono',monospace", letterSpacing:'1.5px', color:'var(--faint)', display:'block', marginBottom:7 },
    inputWrap: { display:'flex', alignItems:'center', gap:9, background:'rgba(0,0,0,.32)', border:'1px solid var(--line2)', borderRadius:11, padding:'11px 14px', marginBottom:12 },
    input: { flex:1, background:'transparent', border:'none', outline:'none', color:'var(--text)', fontFamily:"'JetBrains Mono',monospace", fontSize:12 },
    btn: { width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:8, padding:13, borderRadius:11, background:'linear-gradient(135deg,var(--accent),var(--accent2))', border:'none', color:'var(--accent-ink)', cursor:'pointer', font:"700 13px 'Space Grotesk',sans-serif", boxShadow:'0 0 26px var(--accent-dim)', marginTop:4 },
    divider: { display:'flex', alignItems:'center', gap:10, margin:'14px 0' },
    divLine: { flex:1, height:1, background:'var(--line)' },
    divText: { font:"500 9px 'JetBrains Mono',monospace", color:'var(--faint)' },
    googleBtn: { width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:9, padding:12, borderRadius:11, background:'rgba(0,0,0,.3)', border:'1px solid var(--line2)', color:'var(--text)', cursor:'pointer', font:"600 12px 'Space Grotesk',sans-serif" },
    back: { display:'block', textAlign:'center', marginTop:20, fontSize:11, color:'var(--faint)', textDecoration:'none', cursor:'pointer' },
    footer: { font:"500 10px 'JetBrains Mono',monospace", color:'var(--faint)', textAlign:'center', marginTop:20, lineHeight:1.5 },
  };

  return (
    <div style={s.page}>
      <div style={s.left}>
        <div style={s.brand}>
          <div style={s.brandBox}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-ink)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 13l5 5L20 7"/></svg>
          </div>
          <span style={s.brandName}>done<span style={s.accent}>&</span>dusted</span>
        </div>
        <div style={s.headline}>Your unfair advantage,<br/>every single day.</div>
        <div style={s.sub}>The AI planner that protects your peak hours and clears the noise. Built for engineers who ship.</div>
        {highlights.map(h => (
          <div key={h.title} style={s.card}>
            <span style={s.cardIcon}>{h.icon}</span>
            <div>
              <div style={s.cardTitle}>{h.title}</div>
              <div style={s.cardDesc}>{h.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={s.right}>
        <div style={s.form}>
          <div style={s.toggle}>
            <button style={s.toggleBtn(mode==='login')} onClick={() => setMode('login')}>Log in</button>
            <button style={s.toggleBtn(mode==='signup')} onClick={() => setMode('signup')}>Sign up</button>
          </div>

          <form onSubmit={handleContinue}>
            <label style={s.label}>EMAIL</label>
            <div style={s.inputWrap}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--faint)" strokeWidth="1.9" strokeLinecap="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
              <input placeholder="you@company.com" style={s.input} type="email" />
            </div>
            {mode === 'signup' && <>
              <label style={{...s.label, marginTop:4}}>NAME</label>
              <div style={s.inputWrap}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--faint)" strokeWidth="1.9" strokeLinecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
                <input placeholder="Your name" style={s.input} />
              </div>
            </>}
            <button type="submit" style={s.btn}>
              {mode === 'login' ? 'Continue' : 'Create account'}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </button>
          </form>

          <div style={s.divider}>
            <span style={s.divLine}/><span style={s.divText}>OR</span><span style={s.divLine}/>
          </div>

          <button style={s.googleBtn} onClick={handleContinue}>
            <svg width="15" height="15" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0012 23z"/><path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 010-4.2V7.06H2.18a11 11 0 000 9.88l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 002.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/></svg>
            Continue with Google
          </button>

          <span style={s.back} onClick={() => navigate('/')}>← Back to home</span>
          <div style={s.footer}>offline-first · end-to-end encrypted · no credit card</div>
        </div>
      </div>
    </div>
  );
}
