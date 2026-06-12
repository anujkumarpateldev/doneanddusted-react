import { useState, useEffect, useRef } from 'react';

const COMMANDS = [
  { id:'today', label:"Today's briefing", icon:'⚡', action:'briefing' },
  { id:'critical', label:'Critical path analysis', icon:'🎯', action:'critical' },
  { id:'focus', label:'Enter focus mode', icon:'🔬', action:'focus' },
  { id:'task', label:'New task', icon:'+', action:'new-task' },
  { id:'notifications', label:'Notifications', icon:'🔔', action:'notifications' },
  { id:'settings', label:'Settings', icon:'⚙', action:'settings' },
  { id:'rust', label:'Slot Rust Ch.7', icon:'📖', action:'rust' },
  { id:'friday', label:'Clear my friday', icon:'🗓', action:'friday' },
  { id:'ion', label:'Theme: ion (cyan)', icon:'◈', action:'theme-ion' },
  { id:'plasma', label:'Theme: plasma (purple)', icon:'◈', action:'theme-plasma' },
  { id:'volt', label:'Theme: volt (lime)', icon:'◈', action:'theme-volt' },
];

export default function CommandPalette({ onAction, onClose }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const filtered = query
    ? COMMANDS.filter(c => c.label.toLowerCase().includes(query.toLowerCase()))
    : COMMANDS;

  useEffect(() => { setSelected(0); }, [query]);

  function handleKey(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(s => Math.min(s+1, filtered.length-1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSelected(s => Math.max(s-1, 0)); }
    if (e.key === 'Enter' && filtered[selected]) { onAction(filtered[selected].action); onClose(); }
    if (e.key === 'Escape') onClose();
  }

  const s = {
    overlay: { position:'fixed', inset:0, background:'rgba(0,0,0,.65)', backdropFilter:'blur(6px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000 },
    modal: { width:480, borderRadius:16, background:'var(--card)', border:'1px solid var(--line)', boxShadow:'0 32px 80px rgba(0,0,0,.6)', overflow:'hidden' },
    inputRow: { display:'flex', alignItems:'center', gap:10, padding:'14px 18px', borderBottom:'1px solid var(--line)' },
    searchIcon: { color:'var(--faint)', flexShrink:0 },
    input: { flex:1, background:'transparent', border:'none', outline:'none', color:'var(--text)', font:"500 14px 'Space Grotesk',sans-serif" },
    kbdEsc: { font:"600 8.5px 'JetBrains Mono',monospace", color:'var(--faint)', background:'rgba(255,255,255,.05)', border:'1px solid var(--line2)', borderBottomWidth:2, borderRadius:4, padding:'2px 6px', flexShrink:0 },
    list: { maxHeight:340, overflowY:'auto', padding:'6px 6px' },
    item: (active) => ({ display:'flex', alignItems:'center', gap:12, padding:'10px 14px', borderRadius:9, background: active?'var(--accent-dim)':'transparent', cursor:'pointer', transition:'background .1s' }),
    iconBox: (active) => ({ width:24, height:24, borderRadius:7, background: active?'var(--accent-line)':'rgba(255,255,255,.06)', border:`1px solid ${active?'var(--accent-line)':'var(--line)'}`, display:'grid', placeItems:'center', fontSize:12, flexShrink:0 }),
    itemLabel: (active) => ({ fontSize:13, fontWeight:500, color: active?'var(--text)':'var(--dim)' }),
    footer: { padding:'9px 18px', borderTop:'1px solid var(--line)', display:'flex', gap:10 },
    footerHint: { font:"500 9px 'JetBrains Mono',monospace", color:'var(--faint)', display:'flex', alignItems:'center', gap:4 },
    kbd: { background:'rgba(255,255,255,.05)', border:'1px solid var(--line2)', borderBottomWidth:2, borderRadius:3, padding:'1px 5px', font:"600 8px 'JetBrains Mono',monospace" },
    empty: { padding:'24px 18px', textAlign:'center', font:"500 11px 'JetBrains Mono',monospace", color:'var(--faint)' },
  };

  return (
    <div style={s.overlay} onClick={onClose}>
      <div style={s.modal} onClick={e=>e.stopPropagation()} onKeyDown={handleKey}>
        <div style={s.inputRow}>
          <svg style={s.searchIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>
          <input ref={inputRef} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Type a command or search…" style={s.input}/>
          <span style={s.kbdEsc}>ESC</span>
        </div>
        <div style={s.list}>
          {filtered.length === 0
            ? <div style={s.empty}>No commands matching "{query}"</div>
            : filtered.map((cmd,i) => (
              <div key={cmd.id} style={s.item(i===selected)} onMouseEnter={()=>setSelected(i)} onClick={()=>{onAction(cmd.action);onClose();}}>
                <div style={s.iconBox(i===selected)}>{cmd.icon}</div>
                <span style={s.itemLabel(i===selected)}>{cmd.label}</span>
              </div>
            ))
          }
        </div>
        <div style={s.footer}>
          <div style={s.footerHint}><span style={s.kbd}>↑↓</span> navigate</div>
          <div style={s.footerHint}><span style={s.kbd}>↵</span> run</div>
          <div style={s.footerHint}><span style={s.kbd}>ESC</span> close</div>
        </div>
      </div>
    </div>
  );
}
