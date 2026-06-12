import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FEATURES = [
  { icon: '⌘', title: 'Natural language capture', desc: 'Type anything. "ship auth by friday 4pm" becomes a scheduled task.' },
  { icon: '⚡', title: 'Energy-aware scheduling', desc: 'Copilot learns your peak hours and locks deep work in automatically.' },
  { icon: '📅', title: 'Calendar context', desc: 'Reads your Google and Outlook events so it never overbooks your day.' },
  { icon: '🎯', title: 'Critical path', desc: 'Flags the one task blocking everything else. Every single day.' },
  { icon: '🔄', title: 'Recurring & reminders', desc: 'Daily, weekly or custom repeats with push and email reminders.' },
  { icon: '🛡️', title: 'Offline-first sync', desc: 'Local database plus background sync. Works on a plane.' },
  { icon: '📊', title: 'Weekly planning summary', desc: '"5 high-priority tasks, 3 fit Monday…" Proactive planning, every Monday 9am.' },
  { icon: '✦', title: 'Focus mode', desc: 'Flow timer keeps you in the zone. End every day done and dusted.' },
];

const STEPS = [
  { n: '1', icon: '+', title: 'Capture', desc: 'Brain-dump in plain language or hit ⌘K from anywhere. The parser handles dates, tags, and priority automatically.' },
  { n: '2', icon: '◇', title: 'Copilot plans', desc: 'It schedules around your calendar and energy, auto-tags, flags the critical path, and blocks deep-work time.' },
  { n: '3', icon: '▶', title: 'You execute', desc: 'Focus mode and the flow timer keep you in the zone. End every day done and dusted.' },
];

const FAQS = [
  { q: 'Is it really free?', a: 'Solo plan is free forever — unlimited tasks, Copilot, and calendar sync. Pro adds team features and advanced analytics.' },
  { q: 'How does energy-aware scheduling work?', a: 'Copilot learns your focus patterns from calendar history and task completion times, then protects your peak hours from meetings.' },
  { q: 'Does it work with Google Calendar?', a: 'Yes. Connect once via OAuth and Copilot reads your events to avoid double-booking and surface the right task at the right time.' },
  { q: 'What about privacy?', a: 'Tasks are end-to-end encrypted. Your calendar data is never stored — only read in real time to power scheduling.' },
  { q: 'Can I use it offline?', a: 'Yes. done&dusted uses a local-first database that syncs in the background when you reconnect.' },
];

export default function Home() {
  const [billing, setBilling] = useState('annual');
  const [faqOpen, setFaqOpen] = useState(null);
  const navigate = useNavigate();

  const price = (monthly, annual) => billing === 'annual' ? annual : monthly;

  const s = {
    page: { background:'var(--bg)', color:'var(--text)', fontFamily:"'Space Grotesk',system-ui,sans-serif", minHeight:'100vh' },
    nav: { display:'flex', alignItems:'center', gap:16, padding:'14px 48px', borderBottom:'1px solid var(--line)', position:'sticky', top:0, background:'rgba(3,5,9,.85)', backdropFilter:'blur(20px)', zIndex:10 },
    brand: { display:'flex', alignItems:'center', gap:9, marginRight:'auto' },
    brandBox: { width:28, height:28, borderRadius:8, background:'linear-gradient(135deg,var(--accent),var(--accent2))', display:'grid', placeItems:'center' },
    brandName: { fontSize:16, fontWeight:700 },
    accent: { color:'var(--accent)', textShadow:'0 0 12px var(--accent-dim)' },
    navLink: { fontSize:13, color:'var(--dim)', cursor:'pointer', textDecoration:'none', background:'none', border:'none', fontFamily:'inherit' },
    loginBtn: { padding:'7px 18px', borderRadius:9, border:'1px solid var(--line2)', background:'transparent', color:'var(--text)', cursor:'pointer', fontSize:13, fontWeight:600, fontFamily:'inherit' },
    ctaBtn: { padding:'7px 18px', borderRadius:9, background:'linear-gradient(135deg,var(--accent),var(--accent2))', border:'none', color:'var(--accent-ink)', cursor:'pointer', fontSize:13, fontWeight:700, fontFamily:'inherit' },
    hero: { textAlign:'center', padding:'88px 24px 72px', position:'relative' },
    badge: { display:'inline-flex', alignItems:'center', gap:8, padding:'5px 14px', borderRadius:99, border:'1px solid var(--accent-line)', background:'var(--accent-dim)', marginBottom:28, fontSize:12, fontWeight:600 },
    h1: { fontSize:'clamp(38px,6vw,72px)', fontWeight:700, letterSpacing:'-1px', lineHeight:1.1, marginBottom:20 },
    heroSub: { fontSize:16, color:'var(--dim)', maxWidth:560, margin:'0 auto 36px', lineHeight:1.6 },
    heroBtns: { display:'flex', gap:12, justifyContent:'center', marginBottom:16 },
    startBtn: { display:'flex', alignItems:'center', gap:8, padding:'12px 28px', borderRadius:11, background:'linear-gradient(135deg,var(--accent),var(--accent2))', border:'none', color:'var(--accent-ink)', cursor:'pointer', font:"700 14px 'Space Grotesk',sans-serif", boxShadow:'0 0 30px var(--accent-dim)' },
    liveBtn: { display:'flex', alignItems:'center', gap:8, padding:'12px 24px', borderRadius:11, background:'rgba(0,0,0,.3)', border:'1px solid var(--line2)', color:'var(--dim)', cursor:'pointer', font:"600 14px 'Space Grotesk',sans-serif" },
    heroNote: { fontSize:11, color:'var(--faint)', font:"500 11px 'JetBrains Mono',monospace", letterSpacing:1 },
    section: (pb=80) => ({ padding:`80px 48px ${pb}px`, maxWidth:1100, margin:'0 auto' }),
    grid: { display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:16, marginTop:48 },
    featureCard: { background:'var(--card)', border:'1px solid var(--line)', borderRadius:14, padding:'20px 20px 22px' },
    featureIcon: { fontSize:22, marginBottom:14 },
    featureTitle: { fontSize:14, fontWeight:700, marginBottom:6 },
    featureDesc: { fontSize:12.5, color:'var(--dim)', lineHeight:1.55 },
    sectionLabel: { font:"700 11px 'JetBrains Mono',monospace", letterSpacing:'2.5px', color:'var(--accent)', textTransform:'uppercase', textAlign:'center', marginBottom:16 },
    h2: { fontSize:'clamp(28px,4vw,44px)', fontWeight:700, letterSpacing:'-0.5px', textAlign:'center', marginBottom:0 },
    stepsGrid: { display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24, marginTop:56 },
    step: { background:'var(--card)', border:'1px solid var(--line)', borderRadius:16, padding:'28px 24px', position:'relative' },
    stepN: { position:'absolute', top:16, right:20, font:"700 48px 'JetBrains Mono',monospace", color:'rgba(150,185,255,.07)', lineHeight:1 },
    stepIcon: { width:40, height:40, borderRadius:11, background:'var(--accent-dim)', border:'1px solid var(--accent-line)', display:'grid', placeItems:'center', marginBottom:18, fontSize:20, color:'var(--accent)' },
    stepTitle: { fontSize:18, fontWeight:700, marginBottom:8 },
    stepDesc: { fontSize:12.5, color:'var(--dim)', lineHeight:1.6 },
    billingToggle: { display:'flex', justifyContent:'center', gap:0, marginTop:36, marginBottom:48 },
    billingBtn: (active) => ({ padding:'8px 22px', borderRadius:active ? 9 : 9, border:'1px solid var(--line2)', background: active ? 'var(--accent-dim)' : 'transparent', color: active ? 'var(--accent)' : 'var(--dim)', cursor:'pointer', fontSize:12.5, fontWeight:600, fontFamily:'inherit' }),
    pricingGrid: { display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 },
    priceCard: (highlighted) => ({ background: highlighted ? 'linear-gradient(180deg,rgba(0,229,255,.07),rgba(0,229,255,.02))' : 'var(--card)', border: `1px solid ${highlighted ? 'var(--accent-line)' : 'var(--line)'}`, borderRadius:16, padding:'28px 24px', position:'relative' }),
    planName: { fontSize:13, fontWeight:700, font:"700 11px 'JetBrains Mono',monospace", letterSpacing:'2px', color:'var(--faint)', marginBottom:12 },
    planPrice: { fontSize:36, fontWeight:700, letterSpacing:'-1px', marginBottom:4 },
    planSub: { fontSize:12, color:'var(--dim)', marginBottom:22 },
    planFeatures: { listStyle:'none', display:'flex', flexDirection:'column', gap:8, marginBottom:24 },
    planFeature: { fontSize:12.5, display:'flex', gap:8, alignItems:'flex-start' },
    planBtn: (highlighted) => ({ width:'100%', padding:'11px 0', borderRadius:10, border: highlighted ? 'none' : '1px solid var(--line2)', background: highlighted ? 'linear-gradient(135deg,var(--accent),var(--accent2))' : 'transparent', color: highlighted ? 'var(--accent-ink)' : 'var(--dim)', cursor:'pointer', fontSize:13, fontWeight:700, fontFamily:'inherit' }),
    faqWrap: { maxWidth:680, margin:'48px auto 0' },
    faqItem: { borderBottom:'1px solid var(--line)' },
    faqQ: { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'16px 4px', cursor:'pointer', fontSize:14, fontWeight:600 },
    faqA: { fontSize:13, color:'var(--dim)', lineHeight:1.6, padding:'0 4px 16px' },
    footer: { borderTop:'1px solid var(--line)', padding:'48px 48px 32px', maxWidth:1100, margin:'0 auto' },
    footerGrid: { display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', gap:40, marginBottom:36 },
    footerBrand: { fontSize:16, fontWeight:700, marginBottom:10 },
    footerTagline: { fontSize:12.5, color:'var(--dim)', lineHeight:1.6, maxWidth:240 },
    footerCol: { fontSize:12, color:'var(--dim)', lineHeight:2 },
    footerTitle: { fontSize:11, fontWeight:700, font:"700 11px 'JetBrains Mono',monospace", letterSpacing:'1.5px', color:'var(--faint)', marginBottom:12 },
    footerBot: { display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:11.5, color:'var(--faint)', paddingTop:24, borderTop:'1px solid var(--line)' },
  };

  return (
    <div style={s.page}>
      {/* Nav */}
      <nav style={s.nav}>
        <div style={s.brand}>
          <div style={s.brandBox}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--accent-ink)" strokeWidth="3.4" strokeLinecap="round"><path d="M4 13l5 5L20 7"/></svg></div>
          <span style={s.brandName}>done<span style={s.accent}>&</span>dusted</span>
        </div>
        {['Features','How it works','Integrations','Pricing','FAQ'].map(l => <button key={l} style={s.navLink}>{l}</button>)}
        <button style={s.loginBtn} onClick={() => navigate('/auth')}>Log in</button>
        <button style={s.ctaBtn} onClick={() => navigate('/auth')}>Get started</button>
      </nav>

      {/* Hero */}
      <div style={s.hero}>
        <div style={s.badge}><span style={{ color:'var(--accent)', fontWeight:700 }}>NEW</span> Energy-aware scheduling is live <span>›</span></div>
        <h1 style={s.h1}>The AI planner for<br />people who <span style={{ color:'var(--accent)', textShadow:'0 0 30px var(--accent-dim)' }}>ship.</span></h1>
        <p style={s.heroSub}>done&dusted captures tasks in plain language, protects your peak hours, and clears the noise — so every day ends done and dusted.</p>
        <div style={s.heroBtns}>
          <button style={s.startBtn} onClick={() => navigate('/auth')}>Start free →</button>
          <button style={s.liveBtn} onClick={() => navigate('/dashboard')}>▶ See it live</button>
        </div>
        <div style={s.heroNote}>FREE FOREVER FOR SOLO BUILDERS · NO CREDIT CARD</div>
      </div>

      {/* Features */}
      <div style={s.section()}>
        <div style={s.sectionLabel}>FEATURES</div>
        <h2 style={s.h2}>Everything you need to ship.</h2>
        <div style={s.grid}>
          {FEATURES.map(f => (
            <div key={f.title} style={s.featureCard}>
              <div style={s.featureIcon}>{f.icon}</div>
              <div style={s.featureTitle}>{f.title}</div>
              <div style={s.featureDesc}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div style={s.section()}>
        <div style={s.sectionLabel}>HOW IT WORKS</div>
        <h2 style={s.h2}>Three steps to done & dusted</h2>
        <div style={s.stepsGrid}>
          {STEPS.map(step => (
            <div key={step.n} style={s.step}>
              <div style={s.stepN}>{step.n}</div>
              <div style={s.stepIcon}>{step.icon}</div>
              <div style={s.stepTitle}>{step.title}</div>
              <div style={s.stepDesc}>{step.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div style={s.section()}>
        <div style={s.sectionLabel}>PRICING</div>
        <h2 style={s.h2}>Simple, honest pricing.</h2>
        <div style={s.billingToggle}>
          <button style={{ ...s.billingBtn(billing==='monthly'), borderRadius:'9px 0 0 9px' }} onClick={() => setBilling('monthly')}>Monthly</button>
          <button style={{ ...s.billingBtn(billing==='annual'), borderRadius:'0 9px 9px 0' }} onClick={() => setBilling('annual')}>Annual · save 20%</button>
        </div>
        <div style={s.pricingGrid}>
          {[
            { name:'SOLO', price:'$0', sub:'Free forever', features:['Unlimited tasks','Copilot (10 msgs/day)','Calendar sync','Focus mode','Mobile app'], highlighted:false },
            { name:'PRO', price:`$${price(10,8)}`, sub:`/mo ${billing==='annual'?'billed annually':'billed monthly'}`, features:['Everything in Solo','Unlimited Copilot','Energy model','Team missions (up to 3)','Priority support'], highlighted:true },
            { name:'TEAM', price:`$${price(18,16)}`, sub:'/mo per seat', features:['Everything in Pro','Unlimited seats','Shared missions','Admin dashboard','SSO + SAML'], highlighted:false },
          ].map(plan => (
            <div key={plan.name} style={s.priceCard(plan.highlighted)}>
              <div style={s.planName}>{plan.name}</div>
              <div style={s.planPrice}>{plan.price}</div>
              <div style={s.planSub}>{plan.sub}</div>
              <ul style={s.planFeatures}>{plan.features.map(f => <li key={f} style={s.planFeature}><span style={{ color:'var(--accent)' }}>✓</span>{f}</li>)}</ul>
              <button style={s.planBtn(plan.highlighted)} onClick={() => navigate('/auth')}>{plan.name==='SOLO' ? 'Start free' : `Get ${plan.name}`}</button>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div style={s.section()}>
        <div style={s.sectionLabel}>FAQ</div>
        <h2 style={s.h2}>Questions answered.</h2>
        <div style={s.faqWrap}>
          {FAQS.map((faq, i) => (
            <div key={i} style={s.faqItem}>
              <div style={s.faqQ} onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                {faq.q} <span style={{ color:'var(--accent)', fontSize:18 }}>{faqOpen===i ? '−' : '+'}</span>
              </div>
              {faqOpen === i && <div style={s.faqA}>{faq.a}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={s.footer}>
        <div style={s.footerGrid}>
          <div>
            <div style={s.footerBrand}>done<span style={s.accent}>&</span>dusted</div>
            <div style={s.footerTagline}>The AI planner for engineers who ship. End every day done and dusted.</div>
          </div>
          {[
            { title:'PRODUCT', links:['Features','Integrations','Changelog','Roadmap'] },
            { title:'COMPANY', links:['About','Blog','Careers','Press'] },
            { title:'LEGAL', links:['Privacy','Terms','Security','Cookie policy'] },
          ].map(col => (
            <div key={col.title}>
              <div style={s.footerTitle}>{col.title}</div>
              <div style={s.footerCol}>{col.links.map(l => <div key={l}>{l}</div>)}</div>
            </div>
          ))}
        </div>
        <div style={s.footerBot}>
          <span>© 2026 done&dusted. All rights reserved.</span>
          <span>Made for people who ship.</span>
        </div>
      </footer>
    </div>
  );
}
