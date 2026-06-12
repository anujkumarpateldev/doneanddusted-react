import { useState } from 'react';
import { useToggleSubtask, useDeleteTask } from '../../hooks/useTasks';

const TAG_COLORS = { work:'#3d7bfd', startup:'var(--accent)', learning:'#2ee6a8' };
const PRI_COLORS = { high:'#ff5c7a', med:'#f59e0b', low:'var(--faint)' };

export default function TaskDetail({ task, onClose }) {
  const [localTask, setLocalTask] = useState(task);
  const toggleSubtask = useToggleSubtask();
  const deleteTask = useDeleteTask();

  if (!task) return null;

  const subsDone = localTask.subtasks?.filter(s=>s.done).length || 0;
  const subTotal = localTask.subtasks?.length || 0;
  const pct = subTotal > 0 ? `${Math.round(subsDone/subTotal*100)}%` : '0%';

  function handleToggleSub(subId) {
    setLocalTask(t => ({ ...t, subtasks: t.subtasks.map(s => s.id===subId ? {...s, done:!s.done} : s) }));
    toggleSubtask.mutate({ taskId: task.id, subId });
  }

  function handleDelete() { deleteTask.mutate(task.id); onClose(); }

  const s = {
    overlay: { position:'fixed', inset:0, background:'rgba(0,0,0,.65)', backdropFilter:'blur(6px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000 },
    modal: { width:480, borderRadius:16, background:'var(--card)', border:'1px solid var(--line)', boxShadow:'0 32px 80px rgba(0,0,0,.6)', overflow:'hidden', maxHeight:'80vh', display:'flex', flexDirection:'column' },
    header: { padding:'16px 20px 13px', borderBottom:'1px solid var(--line)' },
    tagRow: { display:'flex', gap:7, alignItems:'center', marginBottom:9 },
    tagPill: { font:"700 8px 'JetBrains Mono',monospace", letterSpacing:1.5, padding:'3px 9px', borderRadius:6, border:'1px solid', cursor:'default' },
    priPill: (p) => ({ font:"700 8px 'JetBrains Mono',monospace", letterSpacing:1.5, padding:'3px 9px', borderRadius:6, border:`1px solid ${PRI_COLORS[p]}55`, color:PRI_COLORS[p], background:`${PRI_COLORS[p]}15` }),
    closeBtn: { marginLeft:'auto', width:28, height:28, borderRadius:8, background:'rgba(255,255,255,.04)', border:'1px solid var(--line2)', color:'var(--faint)', cursor:'pointer', display:'grid', placeItems:'center' },
    title: { fontSize:17, fontWeight:700, marginBottom:6 },
    dueLine: { font:"500 10px 'JetBrains Mono',monospace", color:'var(--faint)', display:'flex', gap:12 },
    body: { flex:1, overflow:'auto', padding:'16px 20px' },
    section: { marginBottom:18 },
    sLabel: { font:"600 8.5px 'JetBrains Mono',monospace", letterSpacing:'1.5px', color:'var(--faint)', marginBottom:8 },
    subRow: { display:'flex', gap:10, padding:'7px 0', alignItems:'center', borderBottom:'1px solid rgba(255,255,255,.03)' },
    cb: (done) => ({ width:15, height:15, borderRadius:4, border:`1.5px solid ${done?'var(--accent)':'var(--line2)'}`, background: done?'var(--accent)':'transparent', flexShrink:0, cursor:'pointer', display:'grid', placeItems:'center' }),
    subText: (done) => ({ fontSize:12.5, color: done?'var(--faint)':'var(--text)', textDecoration: done?'line-through':'none' }),
    progBar: { height:3, borderRadius:99, background:'rgba(255,255,255,.06)', marginTop:10, overflow:'hidden' },
    progFill: { height:'100%', borderRadius:99, background:'linear-gradient(90deg,var(--accent),var(--accent2))', width:pct, transition:'width .3s' },
    fieldRow: { display:'flex', gap:10, marginBottom:10 },
    field: { flex:1, background:'rgba(0,0,0,.3)', border:'1px solid var(--line)', borderRadius:9, padding:'8px 11px' },
    fieldLabel: { font:"500 8px 'JetBrains Mono',monospace", color:'var(--faint)', marginBottom:4 },
    fieldVal: { font:"500 12px 'JetBrains Mono',monospace", color:'var(--text)' },
    footer: { padding:'12px 20px 15px', borderTop:'1px solid var(--line)', display:'flex', gap:9 },
    delBtn: { flex:1, padding:'9px', borderRadius:9, background:'rgba(255,80,100,.08)', border:'1px solid rgba(255,80,100,.2)', color:'#ff5c7a', font:"600 12px 'JetBrains Mono',monospace", cursor:'pointer' },
    saveBtn: { flex:2, padding:'9px', borderRadius:9, background:'linear-gradient(135deg,var(--accent),var(--accent2))', border:'none', color:'var(--accent-ink)', font:"700 12px 'JetBrains Mono',monospace", cursor:'pointer' },
  };

  const tagStyle = { ...s.tagPill, color:TAG_COLORS[localTask.tag]||'var(--dim)', borderColor:`${TAG_COLORS[localTask.tag]||'var(--dim)'}55`, background:`${TAG_COLORS[localTask.tag]||'var(--dim)'}15` };

  return (
    <div style={s.overlay} onClick={onClose}>
      <div style={s.modal} onClick={e=>e.stopPropagation()}>
        <div style={s.header}>
          <div style={s.tagRow}>
            <span style={tagStyle}>{localTask.tag?.toUpperCase()}</span>
            <span style={s.priPill(localTask.priority)}>{localTask.priority?.toUpperCase()}</span>
            <button style={s.closeBtn} onClick={onClose}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>
          <div style={s.title}>{localTask.title}</div>
          <div style={s.dueLine}>
            <span>DUE {localTask.due}</span>
            {localTask.reminder && <span>⏰ {localTask.reminder}</span>}
            {localTask.recurrence && <span>↺ {localTask.recurrence}</span>}
          </div>
        </div>
        <div style={s.body}>
          {subTotal > 0 && (
            <div style={s.section}>
              <div style={s.sLabel}>SUBTASKS · {subsDone}/{subTotal}</div>
              {localTask.subtasks.map(sub => (
                <div key={sub.id} style={s.subRow}>
                  <div style={s.cb(sub.done)} onClick={()=>handleToggleSub(sub.id)}>
                    {sub.done && <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="var(--accent-ink)" strokeWidth="3.6" strokeLinecap="round"><path d="M4 13l5 5L20 7"/></svg>}
                  </div>
                  <span style={s.subText(sub.done)}>{sub.text}</span>
                </div>
              ))}
              <div style={s.progBar}><div style={s.progFill}/></div>
            </div>
          )}
          <div style={s.section}>
            <div style={s.sLabel}>SCHEDULE</div>
            <div style={s.fieldRow}>
              <div style={s.field}>
                <div style={s.fieldLabel}>REMINDER</div>
                <div style={s.fieldVal}>{localTask.reminder || '—'}</div>
              </div>
              <div style={s.field}>
                <div style={s.fieldLabel}>REPEAT</div>
                <div style={s.fieldVal}>{localTask.recurrence || '—'}</div>
              </div>
            </div>
          </div>
        </div>
        <div style={s.footer}>
          <button style={s.delBtn} onClick={handleDelete}>Delete</button>
          <button style={s.saveBtn} onClick={onClose}>Done</button>
        </div>
      </div>
    </div>
  );
}
