import { useQuery } from '@tanstack/react-query';
import { MOCK_MISSIONS } from '../../mock/data';

function Circle({ progress, color, label }) {
  const r = 19, circ = 2 * Math.PI * r;
  const fill = (progress / 100) * circ;
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" style={{ flexShrink:0, filter:`drop-shadow(0 0 6px ${color}33)` }}>
      <circle cx="24" cy="24" r={r} fill="none" stroke="rgba(150,185,255,.1)" strokeWidth="4"/>
      <circle cx="24" cy="24" r={r} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round"
        strokeDasharray={`${fill} ${circ}`} transform="rotate(-90 24 24)"/>
      <text x="24" y="28" textAnchor="middle" fill="var(--text)" fontSize="11" fontFamily="JetBrains Mono,monospace" fontWeight="700">{progress}</text>
    </svg>
  );
}

export default function Missions() {
  const { data: missions = MOCK_MISSIONS } = useQuery({
    queryKey: ['missions'],
    queryFn: () => Promise.resolve(MOCK_MISSIONS),
  });

  const s = {
    wrap: { position:'relative', display:'flex', flexDirection:'column', minHeight:0, borderRadius:14, background:'linear-gradient(180deg,var(--card),var(--card2))', border:'1px solid var(--line)', backdropFilter:'blur(20px)', boxShadow:'0 24px 60px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.05)', padding:'13px 15px' },
    accent: { position:'absolute', top:-1, left:'14%', right:'14%', height:1, background:'linear-gradient(90deg,transparent,var(--accent-line),transparent)' },
    header: { display:'flex', alignItems:'center', gap:8, marginBottom:4 },
    diamond: { width:5, height:5, background:'var(--accent)', transform:'rotate(45deg)', boxShadow:'0 0 8px var(--accent)', flexShrink:0 },
    title: { font:"700 10px 'JetBrains Mono',monospace", letterSpacing:'2.4px' },
    badge: { marginLeft:'auto', font:"600 9px 'JetBrains Mono',monospace", color:'var(--dim)', background:'rgba(0,0,0,.3)', border:'1px solid var(--line)', padding:'2px 8px', borderRadius:6 },
    list: { flex:1, display:'flex', flexDirection:'column', justifyContent:'space-evenly' },
    row: { display:'flex', alignItems:'center', gap:12 },
    info: { minWidth:0 },
    nameRow: { display:'flex', alignItems:'center', gap:6 },
    name: { fontSize:12, fontWeight:600 },
    critBadge: { font:"700 7.5px 'JetBrains Mono',monospace", letterSpacing:1, color:'var(--accent)', border:'1px solid var(--accent-line)', borderRadius:4, padding:'1px 4px' },
    meta: { font:"500 9px 'JetBrains Mono',monospace", color:'var(--faint)', marginTop:2 },
    milestone: { borderTop:'1px solid var(--line)', paddingTop:10, marginTop:6 },
    milestoneHeader: { display:'flex', alignItems:'center', gap:7 },
    milestoneLabel: { font:"600 8.5px 'JetBrains Mono',monospace", letterSpacing:'1.5px', color:'var(--faint)' },
    countdown: { marginLeft:'auto', font:"700 10px 'JetBrains Mono',monospace", color:'var(--accent)', textShadow:'0 0 10px var(--accent-dim)' },
    mName: { fontSize:11.5, fontWeight:600, margin:'4px 0 7px' },
    bar: { height:4, borderRadius:99, background:'rgba(255,255,255,.06)', overflow:'hidden' },
    barFill: { height:'100%', borderRadius:99, background:'linear-gradient(90deg,var(--accent),var(--accent2))', width:'68%', boxShadow:'0 0 10px var(--accent-dim)' },
  };

  return (
    <div style={s.wrap}>
      <div style={s.accent}/>
      <div style={s.header}>
        <span style={s.diamond}/><span style={s.title}>MISSIONS</span>
        <span style={s.badge}>{missions.length} active</span>
      </div>
      <div style={s.list}>
        {missions.map(m => (
          <div key={m.id} style={s.row}>
            <Circle progress={m.progress} color={m.color} label={m.title}/>
            <div style={s.info}>
              <div style={s.nameRow}>
                <span style={s.name}>{m.title}</span>
                {m.label && <span style={s.critBadge}>{m.label}</span>}
              </div>
              <div style={s.meta}>{m.meta || `${m.completedTasks}/${m.totalTasks} tasks · beta ${m.deadline}`}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={s.milestone}>
        <div style={s.milestoneHeader}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round"><path d="M4 21V4M4 4h13l-2 4 2 4H4"/></svg>
          <span style={s.milestoneLabel}>NEXT MILESTONE</span>
          <span style={s.countdown}>T−19d</span>
        </div>
        <div style={s.mName}>MVP beta — payments + sync</div>
        <div style={s.bar}><div style={s.barFill}/></div>
      </div>
    </div>
  );
}
