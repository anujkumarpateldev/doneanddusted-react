import { useState } from 'react';
import { MOCK_MISSIONS, MOCK_TASKS } from '../../mock/data';

const STATUS_COLOR = { active: 'var(--accent)', paused: '#f59e0b', done: '#2ee6a8' };
const TAG_COLORS = { work: '#3d7bfd', startup: 'var(--accent)', learning: '#2ee6a8' };

function ProgressRing({ progress, color, size = 52 }) {
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const fill = (progress / 100) * circ;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flexShrink: 0 }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(150,185,255,.1)" strokeWidth="5"/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="5"
        strokeLinecap="round" strokeDasharray={`${fill} ${circ}`}
        transform={`rotate(-90 ${size/2} ${size/2})`}
        style={{ filter: `drop-shadow(0 0 5px ${color}88)` }}/>
      <text x={size/2} y={size/2 + 4} textAnchor="middle" fill="var(--text)"
        fontSize="11" fontFamily="JetBrains Mono,monospace" fontWeight="700">{progress}</text>
    </svg>
  );
}

export default function Projects({ onClose }) {
  const [selected, setSelected] = useState(MOCK_MISSIONS[0].id);
  const active = MOCK_MISSIONS.find(m => m.id === selected);
  const projectTasks = MOCK_TASKS.filter(t => t.tag === 'startup');

  const s = {
    overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,.65)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
    modal: { width: 680, maxHeight: '84vh', borderRadius: 16, background: 'var(--card)', border: '1px solid var(--line)', boxShadow: '0 32px 80px rgba(0,0,0,.6)', display: 'flex', flexDirection: 'column', overflow: 'hidden' },
    header: { display: 'flex', alignItems: 'center', gap: 9, padding: '15px 20px 13px', borderBottom: '1px solid var(--line)' },
    title: { font: "700 10.5px 'JetBrains Mono',monospace", letterSpacing: '2px' },
    badge: { font: "600 9px 'JetBrains Mono',monospace", color: 'var(--accent)', background: 'var(--accent-dim)', border: '1px solid var(--accent-line)', padding: '2px 8px', borderRadius: 6 },
    closeBtn: { marginLeft: 'auto', width: 28, height: 28, borderRadius: 8, background: 'rgba(255,255,255,.04)', border: '1px solid var(--line2)', color: 'var(--faint)', cursor: 'pointer', display: 'grid', placeItems: 'center' },
    body: { flex: 1, display: 'flex', minHeight: 0, overflow: 'hidden' },
    sidebar: { width: 220, borderRight: '1px solid var(--line)', padding: '10px 8px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 4 },
    sideItem: (active) => ({ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 11px', borderRadius: 10, background: active ? 'var(--accent-dim)' : 'transparent', border: `1px solid ${active ? 'var(--accent-line)' : 'transparent'}`, cursor: 'pointer', transition: 'all .15s' }),
    sideLabel: (active) => ({ flex: 1, fontSize: 12.5, fontWeight: 600, color: active ? 'var(--text)' : 'var(--dim)' }),
    sidePct: (active) => ({ font: "700 9px 'JetBrains Mono',monospace", color: active ? 'var(--accent)' : 'var(--faint)' }),
    detail: { flex: 1, padding: '18px 22px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 18 },
    topRow: { display: 'flex', alignItems: 'center', gap: 16 },
    info: { flex: 1 },
    name: { fontSize: 18, fontWeight: 700, marginBottom: 5 },
    metaRow: { display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' },
    pill: (color) => ({ font: "700 8px 'JetBrains Mono',monospace", letterSpacing: 1.5, padding: '3px 9px', borderRadius: 6, border: `1px solid ${color}55`, color, background: `${color}15` }),
    section: {},
    sLabel: { font: "600 8.5px 'JetBrains Mono',monospace", letterSpacing: '1.5px', color: 'var(--faint)', marginBottom: 9 },
    progRow: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 },
    progBar: { flex: 1, height: 6, borderRadius: 99, background: 'rgba(255,255,255,.06)', overflow: 'hidden' },
    progFill: (pct, color) => ({ height: '100%', borderRadius: 99, width: `${pct}%`, background: `linear-gradient(90deg,${color},${color}aa)`, boxShadow: `0 0 10px ${color}44`, transition: 'width .4s' }),
    progPct: { font: "700 11px 'JetBrains Mono',monospace", color: 'var(--accent)', minWidth: 36 },
    statsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 },
    statBox: { background: 'rgba(0,0,0,.3)', border: '1px solid var(--line)', borderRadius: 9, padding: '9px 12px' },
    statVal: { font: "700 16px 'JetBrains Mono',monospace", color: 'var(--accent)', textShadow: '0 0 12px var(--accent-dim)' },
    statLabel: { font: "500 7.5px 'JetBrains Mono',monospace", color: 'var(--faint)', marginTop: 2, letterSpacing: '.8px' },
    taskList: { display: 'flex', flexDirection: 'column', gap: 4 },
    taskRow: { display: 'flex', alignItems: 'center', gap: 9, padding: '8px 10px', borderRadius: 9, background: 'rgba(0,0,0,.2)', border: '1px solid var(--line)' },
    taskDot: (tag) => ({ width: 6, height: 6, borderRadius: '50%', background: TAG_COLORS[tag] || 'var(--dim)', flexShrink: 0 }),
    taskTitle: (done) => ({ flex: 1, fontSize: 12.5, fontWeight: 500, color: done ? 'var(--faint)' : 'var(--text)', textDecoration: done ? 'line-through' : 'none' }),
    taskDue: { font: "500 9px 'JetBrains Mono',monospace", color: 'var(--faint)' },
    doneCb: (done) => ({ width: 15, height: 15, borderRadius: 4, border: `1.5px solid ${done ? 'var(--accent)' : 'var(--line2)'}`, background: done ? 'var(--accent)' : 'transparent', flexShrink: 0, display: 'grid', placeItems: 'center' }),
    newBtn: { display: 'flex', alignItems: 'center', gap: 7, padding: '9px 14px', borderRadius: 9, background: 'rgba(255,255,255,.03)', border: '1px dashed var(--line2)', color: 'var(--faint)', cursor: 'pointer', font: "500 11.5px 'Space Grotesk',sans-serif", transition: 'all .15s' },
  };

  return (
    <div style={s.overlay} onClick={onClose}>
      <div style={s.modal} onClick={e => e.stopPropagation()}>
        <div style={s.header}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round">
            <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/>
          </svg>
          <span style={s.title}>PROJECTS</span>
          <span style={s.badge}>{MOCK_MISSIONS.length} active</span>
          <button style={s.closeBtn} onClick={onClose}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div style={s.body}>
          {/* sidebar */}
          <div style={s.sidebar}>
            <div style={{ font: "600 8px 'JetBrains Mono',monospace", letterSpacing: '1.5px', color: 'var(--faint)', padding: '4px 11px 6px' }}>ACTIVE</div>
            {MOCK_MISSIONS.map(m => (
              <div key={m.id} style={s.sideItem(selected === m.id)} onClick={() => setSelected(m.id)}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: m.color, boxShadow: `0 0 6px ${m.color}`, flexShrink: 0 }}/>
                <span style={s.sideLabel(selected === m.id)}>{m.title}</span>
                <span style={s.sidePct(selected === m.id)}>{m.progress}%</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid var(--line)', margin: '8px 4px' }}/>
            <button style={s.newBtn}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--accent-line)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--faint)'; e.currentTarget.style.borderColor = 'var(--line2)'; }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
              New project
            </button>
          </div>

          {/* detail */}
          {active && (
            <div style={s.detail}>
              <div style={s.topRow}>
                <ProgressRing progress={active.progress} color={active.color}/>
                <div style={s.info}>
                  <div style={s.name}>{active.title}</div>
                  <div style={s.metaRow}>
                    {active.label && <span style={s.pill('var(--accent)')}>{active.label}</span>}
                    {active.deadline && <span style={s.pill('var(--faint)')}>due {active.deadline}</span>}
                    <span style={s.pill('#2ee6a8')}>{active.completedTasks}/{active.totalTasks} tasks</span>
                  </div>
                </div>
              </div>

              <div style={s.section}>
                <div style={s.sLabel}>OVERALL PROGRESS</div>
                <div style={s.progRow}>
                  <div style={s.progBar}><div style={s.progFill(active.progress, active.color)}/></div>
                  <span style={s.progPct}>{active.progress}%</span>
                </div>
                {active.nextMilestone && (
                  <div style={{ font: "500 10.5px 'JetBrains Mono',monospace", color: 'var(--faint)', marginTop: 2 }}>
                    Next milestone: <span style={{ color: 'var(--text)' }}>{active.nextMilestone}</span>
                  </div>
                )}
                {active.meta && (
                  <div style={{ font: "500 10.5px 'JetBrains Mono',monospace", color: 'var(--faint)', marginTop: 2 }}>{active.meta}</div>
                )}
              </div>

              <div style={s.statsGrid}>
                <div style={s.statBox}>
                  <div style={s.statVal}>{active.completedTasks}</div>
                  <div style={s.statLabel}>TASKS DONE</div>
                </div>
                <div style={s.statBox}>
                  <div style={s.statVal}>{active.totalTasks - active.completedTasks}</div>
                  <div style={s.statLabel}>REMAINING</div>
                </div>
                <div style={s.statBox}>
                  <div style={s.statVal}>{active.progress}%</div>
                  <div style={s.statLabel}>COMPLETE</div>
                </div>
              </div>

              <div style={s.section}>
                <div style={s.sLabel}>RELATED TASKS</div>
                <div style={s.taskList}>
                  {projectTasks.map(t => (
                    <div key={t.id} style={s.taskRow}>
                      <div style={s.doneCb(t.done)}>
                        {t.done && <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="var(--accent-ink)" strokeWidth="3.6" strokeLinecap="round"><path d="M4 13l5 5L20 7"/></svg>}
                      </div>
                      <div style={s.taskDot(t.tag)}/>
                      <span style={s.taskTitle(t.done)}>{t.title}</span>
                      <span style={s.taskDue}>{t.due}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
