import { useStats } from '../../hooks/useStats';

export default function Performance() {
  const { data: stats } = useStats();
  const focusHours = stats?.focusHoursThisWeek || [3.5,4.2,2.8,5.1,2.0,0.5,0.2];
  const maxH = Math.max(...focusHours);
  const days = ['M','T','W','T','F','S','S'];
  const todayIdx = 3;

  const s = {
    wrap: { position:'relative', display:'flex', flexDirection:'column', borderRadius:14, background:'linear-gradient(180deg,var(--card),var(--card2))', border:'1px solid var(--line)', backdropFilter:'blur(20px)', boxShadow:'0 24px 60px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.05)', padding:'13px 15px' },
    accent: { position:'absolute', top:-1, left:'14%', right:'14%', height:1, background:'linear-gradient(90deg,transparent,var(--accent-line),transparent)' },
    header: { display:'flex', alignItems:'center', gap:8 },
    diamond: { width:5, height:5, background:'var(--accent)', transform:'rotate(45deg)', boxShadow:'0 0 8px var(--accent)', flexShrink:0 },
    title: { font:"700 10px 'JetBrains Mono',monospace", letterSpacing:'2.4px' },
    trend: { marginLeft:'auto', display:'flex', alignItems:'center', gap:4, font:"700 9.5px 'JetBrains Mono',monospace", color:'#2ee6a8' },
    stats: { display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:7, margin:'10px 0' },
    stat: { background:'rgba(0,0,0,.3)', border:'1px solid var(--line)', borderRadius:9, padding:'7px 9px' },
    statVal: (accent) => ({ font:"700 15px 'JetBrains Mono',monospace", color: accent?'var(--accent)':'var(--text)', textShadow: accent?'0 0 12px var(--accent-dim)':undefined }),
    statLabel: { font:"500 7.5px 'JetBrains Mono',monospace", color:'var(--faint)', marginTop:2, letterSpacing:'.8px' },
    energyHeader: { display:'flex', alignItems:'center', gap:7, marginBottom:4 },
    energyLabel: { font:"600 8.5px 'JetBrains Mono',monospace", letterSpacing:'1.5px', color:'var(--faint)' },
    peak: { marginLeft:'auto', font:"600 8.5px 'JetBrains Mono',monospace", color:'var(--accent)' },
    focusLabel: { font:"600 8.5px 'JetBrains Mono',monospace", letterSpacing:'1.5px', color:'var(--faint)', marginBottom:5 },
    bars: { flex:1, display:'flex', alignItems:'flex-end', gap:6, minHeight:0, paddingBottom:2 },
    bar: (i, h) => ({ flex:1, height:`${Math.max(8,(h/maxH)*100)}%`, borderRadius:'4px 4px 2px 2px', background: i===todayIdx?'linear-gradient(180deg,var(--accent),var(--accent2))':'rgba(150,185,255,.14)', boxShadow: i===todayIdx?'0 0 14px var(--accent-dim)':undefined, opacity: i>todayIdx?0.4:1 }),
    dayLabels: { display:'flex', gap:6, marginTop:4 },
    dayLabel: (i) => ({ flex:1, textAlign:'center', font: i===todayIdx?"700 8px 'JetBrains Mono',monospace":"500 8px 'JetBrains Mono',monospace", color: i===todayIdx?'var(--accent)':'var(--faint)' }),
  };

  return (
    <div style={s.wrap}>
      <div style={s.accent}/>
      <div style={s.header}>
        <span style={s.diamond}/><span style={s.title}>PERFORMANCE</span>
        <span style={s.trend}>
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M5 17l7-7 4 4 5-5"/><path d="M16 9h5v5"/></svg>
          +{stats?.weeklyChange||18}% WK
        </span>
      </div>
      <div style={s.stats}>
        <div style={s.stat}><div style={s.statVal(true)}>{stats?.deepWorkHoursToday||4.2}h</div><div style={s.statLabel}>DEEP WORK/DAY</div></div>
        <div style={s.stat}><div style={s.statVal(false)}>{stats?.onTimeRate||86}%</div><div style={s.statLabel}>ON-TIME</div></div>
        <div style={s.stat}><div style={s.statVal(false)}>{stats?.currentStreak||9}d</div><div style={s.statLabel}>STREAK</div></div>
      </div>
      <div style={s.energyHeader}>
        <span style={s.energyLabel}>ENERGY FORECAST</span>
        <span style={s.peak}>PEAK 14:00–16:30</span>
      </div>
      <svg viewBox="0 0 250 52" preserveAspectRatio="none" style={{ width:'100%', height:50, display:'block' }}>
        <rect x="120" y="2" width="50" height="48" fill="var(--accent-dim)" rx="3"/>
        <path d="M0,44 C20,42 32,30 50,26 C68,22 80,30 95,24 C110,18 122,8 145,7 C168,6 185,16 205,26 C220,33 235,40 250,43 L250,52 L0,52 Z" fill="var(--accent-dim)" opacity=".5"/>
        <path d="M0,44 C20,42 32,30 50,26 C68,22 80,30 95,24 C110,18 122,8 145,7 C168,6 185,16 205,26 C220,33 235,40 250,43" fill="none" stroke="var(--accent)" strokeWidth="1.6"/>
        <line x1="113" y1="2" x2="113" y2="50" stroke="var(--text)" strokeWidth="1" strokeDasharray="2 3" opacity=".5"/>
        <circle cx="113" cy="13.5" r="3" fill="var(--accent)"/>
      </svg>
      <div style={{ display:'flex', justifyContent:'space-between', margin:'1px 0 9px' }}>
        {['8a','12p','4p','8p'].map(t=><span key={t} style={{ font:"500 8px 'JetBrains Mono',monospace", color:'var(--faint)' }}>{t}</span>)}
      </div>
      <div style={s.focusLabel}>FOCUS HOURS · WK</div>
      <div style={s.bars}>
        {focusHours.map((h,i) => <div key={i} style={s.bar(i,h)}/>)}
      </div>
      <div style={s.dayLabels}>
        {days.map((d,i) => <span key={i} style={s.dayLabel(i)}>{d}</span>)}
      </div>
    </div>
  );
}
