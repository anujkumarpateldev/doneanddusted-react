import { useNotifications, useMarkAllRead } from '../../hooks/useNotifications';

const TYPE_ICONS = {
  task: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 13l5 5L20 7"/></svg>,
  ai: <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--accent)"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z"/></svg>,
  warn: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round"><path d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>,
  system: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--faint)" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>,
};

export default function Notifications({ onClose }) {
  const { data } = useNotifications();
  const markAllRead = useMarkAllRead();
  const notifications = data?.notifications || [];
  const unread = notifications.filter(n => !n.read).length;

  const s = {
    overlay: { position:'fixed', inset:0, zIndex:900 },
    drawer: { position:'absolute', top:52, right:0, width:320, maxHeight:'80vh', borderRadius:14, background:'var(--card)', border:'1px solid var(--line)', boxShadow:'0 24px 60px rgba(0,0,0,.6)', display:'flex', flexDirection:'column', overflow:'hidden' },
    header: { display:'flex', alignItems:'center', gap:8, padding:'13px 16px 11px', borderBottom:'1px solid var(--line)' },
    title: { font:"700 10px 'JetBrains Mono',monospace", letterSpacing:'2px' },
    badge: { font:"600 9px 'JetBrains Mono',monospace", color:'var(--accent)', background:'var(--accent-dim)', border:'1px solid var(--accent-line)', padding:'1.5px 7px', borderRadius:6 },
    clearBtn: { marginLeft:'auto', font:"600 9px 'JetBrains Mono',monospace", color:'var(--faint)', cursor:'pointer', background:'none', border:'none', padding:0 },
    list: { flex:1, overflowY:'auto', padding:'6px 8px' },
    item: (unread) => ({ display:'flex', gap:10, padding:'10px 10px', borderRadius:9, background: unread?'rgba(0,229,255,.04)':'transparent', marginBottom:3, cursor:'default' }),
    iconBox: { width:28, height:28, borderRadius:8, background:'rgba(255,255,255,.05)', border:'1px solid var(--line2)', display:'grid', placeItems:'center', flexShrink:0 },
    content: { flex:1, minWidth:0 },
    nTitle: { fontSize:12.5, fontWeight:600, marginBottom:2 },
    nMeta: { font:"500 9px 'JetBrains Mono',monospace", color:'var(--faint)' },
    dot: { width:5, height:5, borderRadius:'50%', background:'var(--accent)', boxShadow:'0 0 6px var(--accent)', flexShrink:0, marginTop:6 },
    empty: { padding:32, textAlign:'center', font:"500 10px 'JetBrains Mono',monospace", color:'var(--faint)' },
  };

  return (
    <div style={s.overlay} onClick={onClose}>
      <div style={s.drawer} onClick={e=>e.stopPropagation()}>
        <div style={s.header}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>
          <span style={s.title}>NOTIFICATIONS</span>
          {unread > 0 && <span style={s.badge}>{unread}</span>}
          {unread > 0 && <button style={s.clearBtn} onClick={()=>markAllRead.mutate()}>mark all read</button>}
        </div>
        <div style={s.list}>
          {notifications.length === 0
            ? <div style={s.empty}>All caught up.</div>
            : notifications.map(n => (
              <div key={n.id} style={s.item(!n.read)}>
                <div style={s.iconBox}>{TYPE_ICONS[n.type] || TYPE_ICONS.system}</div>
                <div style={s.content}>
                  <div style={s.nTitle}>{n.title}</div>
                  <div style={s.nMeta}>{n.time || n.meta}</div>
                </div>
                {!n.read && <div style={s.dot}/>}
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
}
