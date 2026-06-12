import { useState } from 'react';
import { useTasks } from '../../hooks/useTasks';

const DAYS = ['MON','TUE','WED','THU','FRI','SAT','SUN'];
const HOURS = Array.from({length:14}, (_,i)=>i+7); // 7am–8pm

export default function Timeline() {
  const [activeTab, setActiveTab] = useState('week');
  const { data } = useTasks();
  const tasks = data?.tasks || [];

  const taskBlocks = [
    { day:0, startH:9, endH:10.5, title:'Design Review', color:'var(--accent)', tag:'work' },
    { day:1, startH:14, endH:16.5, title:'Rust Ch.7', color:'#2ee6a8', tag:'learning' },
    { day:2, startH:10, endH:11, title:'Auth API', color:'#3d7bfd', tag:'startup' },
    { day:3, startH:9, endH:11, title:'Sprint planning', color:'var(--accent)', tag:'work' },
    { day:4, startH:15, endH:16, title:'1:1 sync', color:'var(--accent)', tag:'work' },
  ];
  const gcalEvents = [
    { day:1, startH:11, endH:12, title:'Team sync' },
    { day:3, startH:14, endH:15, title:'Product review' },
  ];
  const nowH = 9.5;

  const TOTAL_H = 13;
  const pct = (h) => `${((h - 7) / TOTAL_H) * 100}%`;
  const height = (sh, eh) => `${((eh - sh) / TOTAL_H) * 100}%`;

  const s = {
    wrap: { position:'relative', display:'flex', flexDirection:'column', minHeight:0, borderRadius:14, background:'linear-gradient(180deg,var(--card),var(--card2))', border:'1px solid var(--line)', backdropFilter:'blur(20px)', boxShadow:'0 24px 60px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.05)' },
    accent: { position:'absolute', top:-1, left:'14%', right:'14%', height:1, background:'linear-gradient(90deg,transparent,var(--accent-line),transparent)' },
    header: { display:'flex', alignItems:'center', gap:9, padding:'11px 16px 9px', borderBottom:'1px solid var(--line)' },
    diamond: { width:5, height:5, background:'var(--accent)', transform:'rotate(45deg)', boxShadow:'0 0 8px var(--accent)', flexShrink:0 },
    title: { font:"700 10px 'JetBrains Mono',monospace", letterSpacing:'2.4px' },
    tabs: { marginLeft:'auto', display:'flex', gap:5 },
    tab: (active) => ({ font:"600 9.5px 'JetBrains Mono',monospace", padding:'4px 11px', borderRadius:7, border:`1px solid ${active?'var(--accent-line)':'var(--line2)'}`, background: active?'var(--accent-dim)':'transparent', color: active?'var(--accent)':'var(--faint)', cursor:'pointer', transition:'all .15s' }),
    body: { flex:1, minHeight:0, overflow:'hidden', display:'flex', flexDirection:'column' },
    dayRow: { display:'flex', borderBottom:'1px solid var(--line)', padding:'6px 16px 5px' },
    dayCell: (today) => ({ flex:1, textAlign:'center', font: today?"700 9px 'JetBrains Mono',monospace":"500 9px 'JetBrains Mono',monospace", color: today?'var(--accent)':'var(--faint)' }),
    calWrap: { flex:1, display:'flex', minHeight:0, overflow:'hidden' },
    timeAxis: { width:36, flexShrink:0, position:'relative', borderRight:'1px solid var(--line)', paddingRight:5 },
    timeLabel: (h) => ({ position:'absolute', right:4, transform:'translateY(-50%)', font:"500 8px 'JetBrains Mono',monospace", color:'var(--faint)', top:pct(h) }),
    grid: { flex:1, display:'flex', position:'relative', minHeight:0 },
    gridLine: (h) => ({ position:'absolute', left:0, right:0, height:1, background:'rgba(150,185,255,.06)', top:pct(h) }),
    dayCol: { flex:1, position:'relative', borderRight:'1px solid rgba(150,185,255,.04)' },
    taskBlock: (b) => ({ position:'absolute', left:2, right:2, top:pct(b.startH), height:height(b.startH, b.endH), borderRadius:5, background:`${b.color}22`, border:`1px solid ${b.color}55`, padding:'3px 5px', overflow:'hidden' }),
    blockTitle: (b) => ({ font:"600 8.5px 'JetBrains Mono',monospace", color:b.color, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }),
    gcalBlock: (e) => ({ position:'absolute', left:2, right:2, top:pct(e.startH), height:height(e.startH, e.endH), borderRadius:5, background:'rgba(255,200,100,.08)', border:'1px solid rgba(255,200,100,.3)', padding:'3px 5px', overflow:'hidden' }),
    gcalTitle: { font:"600 8.5px 'JetBrains Mono',monospace", color:'rgba(255,200,100,.7)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' },
    nowLine: { position:'absolute', left:0, right:0, height:1, background:'var(--accent)', top:pct(nowH), zIndex:10 },
    nowDot: { position:'absolute', left:-3, width:7, height:7, borderRadius:'50%', background:'var(--accent)', top:-3, boxShadow:'0 0 8px var(--accent)' },
    heatmap: { flex:1, padding:'12px 16px', display:'flex', flexDirection:'column', gap:8 },
    weekRow: { display:'flex', gap:5, alignItems:'center' },
    weekLabel: { font:"500 8.5px 'JetBrains Mono',monospace", color:'var(--faint)', width:28 },
    cells: { display:'flex', gap:4, flex:1 },
    cell: (val) => ({ flex:1, height:22, borderRadius:4, background: val>0.8?'var(--accent)':val>0.5?'var(--accent-dim)':val>0.2?'rgba(0,229,255,.08)':'rgba(255,255,255,.03)', border:`1px solid ${val>0.8?'var(--accent-line)':'var(--line)'}`, transition:'all .15s' }),
  };

  const heatData = [
    [0.2,0.8,0.6,1.0,0.4,0.1,0.05],
    [0.3,0.5,0.9,0.7,0.6,0.2,0.1],
    [0.7,0.4,0.3,0.8,0.5,0.15,0.05],
    [0.4,0.9,0.7,0.6,0.8,0.2,0.1],
  ];

  return (
    <div style={s.wrap}>
      <div style={s.accent}/>
      <div style={s.header}>
        <span style={s.diamond}/><span style={s.title}>TIMELINE</span>
        <span style={{ font:"500 8.5px 'JetBrains Mono',monospace", color:'var(--faint)', marginLeft:8 }}>
          <span style={{ color:'#2ee6a8' }}>●</span> task <span style={{ color:'rgba(255,200,100,.7)', marginLeft:5 }}>●</span> gcal
        </span>
        <div style={s.tabs}>
          {['week','pulse'].map(t=><button key={t} style={s.tab(activeTab===t)} onClick={()=>setActiveTab(t)}>{t}</button>)}
        </div>
      </div>
      {activeTab === 'week' ? (
        <div style={s.body}>
          <div style={s.dayRow}>
            {DAYS.map((d,i) => <div key={d} style={s.dayCell(i===3)}>{d}{i===3?'*':''}</div>)}
          </div>
          <div style={s.calWrap}>
            <div style={s.timeAxis}>
              {HOURS.filter(h=>h%2===1).map(h=><div key={h} style={s.timeLabel(h)}>{h>12?h-12:h}{h>=12?'p':'a'}</div>)}
            </div>
            <div style={s.grid}>
              {HOURS.map(h=><div key={h} style={s.gridLine(h)}/>)}
              {DAYS.map((_,di)=>(
                <div key={di} style={s.dayCol}>
                  {taskBlocks.filter(b=>b.day===di).map((b,i)=>(
                    <div key={i} style={s.taskBlock(b)}><div style={s.blockTitle(b)}>{b.title}</div></div>
                  ))}
                  {gcalEvents.filter(e=>e.day===di).map((e,i)=>(
                    <div key={i} style={s.gcalBlock(e)}><div style={s.gcalTitle}>{e.title}</div></div>
                  ))}
                  {di===3 && <div style={s.nowLine}><div style={s.nowDot}/></div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div style={s.heatmap}>
          <div style={{ font:"600 8.5px 'JetBrains Mono',monospace", letterSpacing:'1.5px', color:'var(--faint)', marginBottom:4 }}>FOCUS INTENSITY · LAST 4 WEEKS</div>
          {heatData.map((row,wi)=>(
            <div key={wi} style={s.weekRow}>
              <div style={s.weekLabel}>W{wi+1}</div>
              <div style={s.cells}>
                {row.map((v,di)=><div key={di} style={s.cell(v)} title={`${DAYS[di]}: ${Math.round(v*8)}h focus`}/>)}
              </div>
            </div>
          ))}
          <div style={{ display:'flex', gap:6, marginTop:4, alignItems:'center' }}>
            {[0.03,0.08,0.15,0.4,0.7,1].map((v,i)=><div key={i} style={{ ...s.cell(v), flex:'none', width:18, height:18 }}/>)}
            <span style={{ font:"500 8px 'JetBrains Mono',monospace", color:'var(--faint)', marginLeft:3 }}>less → more</span>
          </div>
        </div>
      )}
    </div>
  );
}
