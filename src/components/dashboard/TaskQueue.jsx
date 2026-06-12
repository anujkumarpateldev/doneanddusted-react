import { useState } from 'react';
import { useTasks, useCompleteTask } from '../../hooks/useTasks';

const TAG_COLORS = { work:'#3d7bfd', startup:'var(--accent)', learning:'#2ee6a8' };
const PRI_COLORS = { high:'#ff5c7a', med:'#f59e0b', low:'var(--faint)' };

export default function TaskQueue({ onOpen, onNewTask }) {
  const [filter, setFilter] = useState('all');
  const { data, isLoading } = useTasks(filter);
  const completeTask = useCompleteTask();

  const tasks = data?.tasks || [];
  const todayTasks = tasks.filter(t => t.group === 'today');
  const weekTasks = tasks.filter(t => t.group === 'week');
  const openCount = tasks.filter(t => !t.done).length;
  const doneToday = tasks.filter(t => t.group === 'today' && t.done).length;
  const totalToday = todayTasks.length;
  const doneBar = totalToday > 0 ? `${Math.round(doneToday / totalToday * 100)}%` : '0%';

  const chips = ['all','work','startup','learning'];
  const s = {
    wrap: { position:'relative', display:'flex', flexDirection:'column', minHeight:0, borderRadius:14, background:'linear-gradient(180deg,var(--card),var(--card2))', border:'1px solid var(--line)', backdropFilter:'blur(20px)', boxShadow:'0 24px 60px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.05)' },
    accent: { position:'absolute', top:-1, left:'14%', right:'14%', height:1, background:'linear-gradient(90deg,transparent,var(--accent-line),transparent)' },
    header: { display:'flex', alignItems:'center', gap:8, padding:'14px 14px 9px' },
    diamond: { width:5, height:5, background:'var(--accent)', transform:'rotate(45deg)', boxShadow:'0 0 8px var(--accent)', flexShrink:0 },
    title: { font:"700 10px 'JetBrains Mono',monospace", letterSpacing:'2.4px' },
    badge: { font:"600 9px 'JetBrains Mono',monospace", color:'var(--accent)', background:'var(--accent-dim)', border:'1px solid var(--accent-line)', padding:'1.5px 7px', borderRadius:6 },
    addBtn: { width:24, height:24, borderRadius:7, background:'rgba(255,255,255,.04)', border:'1px solid var(--line2)', color:'var(--dim)', cursor:'pointer', display:'grid', placeItems:'center', marginLeft:'auto' },
    chips: { display:'flex', gap:5, padding:'0 14px 11px' },
    chip: (active) => ({ padding:'4px 11px', borderRadius:7, border:`1px solid ${active?'var(--accent-line)':'var(--line2)'}`, background: active?'var(--accent-dim)':'transparent', color: active?'var(--accent)':'var(--dim)', cursor:'pointer', font:"500 10px 'JetBrains Mono',monospace", transition:'all .15s' }),
    list: { flex:1, minHeight:0, overflowY:'auto', padding:'0 8px 8px' },
    group: { display:'flex', alignItems:'center', gap:7, padding:'6px 8px 4px' },
    groupLabel: { font:"600 8.5px 'JetBrains Mono',monospace", letterSpacing:'2px', color:'var(--faint)' },
    groupLine: { flex:1, height:1, background:'var(--line)' },
    row: { display:'flex', gap:9, padding:'8px 8px', borderRadius:9, alignItems:'flex-start', cursor:'pointer', transition:'background .15s' },
    cb: (done) => ({ flexShrink:0, marginTop:1, width:16, height:16, borderRadius:5, border:`1.5px solid ${done?'var(--accent)':'var(--line2)'}`, background: done?'var(--accent)':'transparent', display:'grid', placeItems:'center', cursor:'pointer', transition:'all .15s' }),
    taskTitle: (done) => ({ fontSize:12.5, fontWeight:600, color: done?'var(--faint)':'var(--text)', textDecoration: done?'line-through':'none', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }),
    dot: (tag) => ({ width:6, height:6, borderRadius:'50%', background: TAG_COLORS[tag] || 'var(--dim)', boxShadow:`0 0 6px ${TAG_COLORS[tag]||'var(--dim)'}`, flexShrink:0 }),
    tag: (tag) => ({ font:"600 8.5px 'JetBrains Mono',monospace", color: TAG_COLORS[tag]||'var(--dim)' }),
    due: { marginLeft:'auto', font:"500 9.5px 'JetBrains Mono',monospace", color:'var(--faint)' },
    sub: { font:"500 9px 'JetBrains Mono',monospace", color:'var(--faint)' },
    footer: { padding:'10px 14px 12px', borderTop:'1px solid var(--line)' },
    doneLabel: { display:'flex', justifyContent:'space-between', marginBottom:6 },
    doneLabelText: { font:"600 8.5px 'JetBrains Mono',monospace", letterSpacing:'1.5px', color:'var(--faint)' },
    doneVal: { font:"700 10.5px 'JetBrains Mono',monospace", color:'var(--accent)' },
    bar: { height:4, borderRadius:99, background:'rgba(255,255,255,.06)', overflow:'hidden', marginBottom:9 },
    barFill: { height:'100%', borderRadius:99, background:'linear-gradient(90deg,var(--accent),var(--accent2))', width:doneBar, transition:'width .4s' },
    keys: { display:'flex', alignItems:'center', gap:5 },
    key: { font:"600 8.5px 'JetBrains Mono',monospace", color:'var(--dim)', background:'rgba(255,255,255,.05)', border:'1px solid var(--line2)', borderBottomWidth:2, borderRadius:4, padding:'1px 5px' },
    keyHint: { fontSize:9, color:'var(--faint)' },
    zero: { height:'100%', minHeight:230, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', padding:'20px 14px' },
  };

  function TaskRow({ t }) {
    const subsDone = t.subtasks?.filter(s => s.done).length || 0;
    const subTotal = t.subtasks?.length || 0;
    return (
      <div style={s.row} onClick={() => onOpen(t)} onMouseEnter={e=>e.currentTarget.style.background='rgba(150,185,255,.05)'} onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
        <button style={s.cb(t.done)} onClick={e=>{e.stopPropagation();completeTask.mutate(t.id);}}>
          {t.done && <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="var(--accent-ink)" strokeWidth="3.6" strokeLinecap="round"><path d="M4 13l5 5L20 7"/></svg>}
        </button>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={s.taskTitle(t.done)}>{t.title}</div>
          <div style={{ display:'flex', gap:7, alignItems:'center', marginTop:3.5 }}>
            <span style={s.dot(t.tag)}/>
            <span style={s.tag(t.tag)}>{t.tag}</span>
            {subTotal > 0 && <span style={s.sub}>{subsDone}/{subTotal}</span>}
            <span style={s.due}>{t.due}</span>
          </div>
        </div>
      </div>
    );
  }

  const isZero = openCount === 0;

  return (
    <aside style={s.wrap}>
      <div style={s.accent}/>
      <div style={s.header}>
        <span style={s.diamond}/>
        <span style={s.title}>TASK QUEUE</span>
        <span style={s.badge}>{openCount}</span>
        <button style={s.addBtn} onClick={onNewTask} title="New task">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
        </button>
      </div>
      <div style={s.chips}>
        {chips.map(c => <button key={c} style={s.chip(filter===c)} onClick={() => setFilter(c)}>{c}</button>)}
      </div>
      <div style={s.list}>
        {isLoading && <div style={{ padding:20, textAlign:'center', color:'var(--faint)', fontSize:12 }}>Loading…</div>}
        {isZero && !isLoading && (
          <div style={s.zero}>
            <div style={{ width:64, height:64, borderRadius:'50%', background:'var(--accent-dim)', border:'1px solid var(--accent-line)', display:'grid', placeItems:'center', marginBottom:16 }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round"><path d="M4 13l5 5L20 7"/></svg>
            </div>
            <div style={{ fontSize:16, fontWeight:700 }}>queue cleared</div>
            <div style={{ font:"500 10.5px 'JetBrains Mono',monospace", color:'var(--accent)', letterSpacing:1, marginTop:5 }}>INBOX ZERO · 9-DAY STREAK</div>
          </div>
        )}
        {!isZero && !isLoading && <>
          {todayTasks.length > 0 && <>
            <div style={s.group}><span style={s.groupLabel}>TODAY</span><span style={s.groupLine}/></div>
            {todayTasks.map(t => <TaskRow key={t.id} t={t}/>)}
          </>}
          {weekTasks.length > 0 && <>
            <div style={{ ...s.group, paddingTop:12 }}><span style={s.groupLabel}>THIS WEEK</span><span style={s.groupLine}/></div>
            {weekTasks.map(t => <TaskRow key={t.id} t={t}/>)}
          </>}
        </>}
      </div>
      <div style={s.footer}>
        <div style={s.doneLabel}>
          <span style={s.doneLabelText}>CLEARED TODAY</span>
          <span style={s.doneVal}>{doneToday}/{totalToday}</span>
        </div>
        <div style={s.bar}><div style={s.barFill}/></div>
        <div style={s.keys}>
          {['J','K'].map(k=><span key={k} style={s.key}>{k}</span>)}
          <span style={s.keyHint}>move</span>
          <span style={{...s.key, marginLeft:5}}>X</span>
          <span style={s.keyHint}>complete</span>
          <span style={{...s.key, marginLeft:5}}>⌘K</span>
          <span style={s.keyHint}>anywhere</span>
        </div>
      </div>
    </aside>
  );
}
