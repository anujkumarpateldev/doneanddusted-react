import { useState, useRef, useEffect } from 'react';
import { useCopilotMessages, useSendMessage } from '../../hooks/useCopilot';

export default function Copilot() {
  const [input, setInput] = useState('');
  const chatRef = useRef(null);
  const { data } = useCopilotMessages();
  const sendMessage = useSendMessage();
  const messages = data?.messages || [];

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  function send(text, quickAction) {
    if (!text.trim() && !quickAction) return;
    sendMessage.mutate({ text: text || quickAction, quickAction });
    setInput('');
  }

  const s = {
    wrap: { position:'relative', display:'flex', flexDirection:'column', minHeight:0, borderRadius:14, background:'linear-gradient(180deg,var(--card),var(--card2))', border:'1px solid var(--line)', backdropFilter:'blur(20px)', boxShadow:'0 24px 60px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.05)' },
    accent: { position:'absolute', top:-1, left:'14%', right:'14%', height:1, background:'linear-gradient(90deg,transparent,var(--accent-line),transparent)' },
    header: { display:'flex', alignItems:'center', gap:9, padding:'13px 18px 10px', borderBottom:'1px solid var(--line)' },
    iconBox: { width:26, height:26, borderRadius:8, background:'var(--accent-dim)', border:'1px solid var(--accent-line)', display:'grid', placeItems:'center' },
    titleBlock: {},
    title: { font:"700 10px 'JetBrains Mono',monospace", letterSpacing:'2.4px', lineHeight:1.2 },
    statusRow: { display:'flex', alignItems:'center', gap:5, marginTop:2 },
    statusDot: { width:5, height:5, borderRadius:'50%', background:'var(--accent)', animation:'pulse 2.2s infinite', boxShadow:'0 0 6px var(--accent)' },
    statusText: { font:"500 8.5px 'JetBrains Mono',monospace", color:'var(--faint)', letterSpacing:'.8px' },
    saved: { marginLeft:'auto', whiteSpace:'nowrap', font:"600 9px 'JetBrains Mono',monospace", color:'var(--accent)', background:'var(--accent-dim)', border:'1px solid var(--accent-line)', padding:'4px 10px', borderRadius:7 },
    chat: { flex:1, minHeight:0, overflowY:'auto', padding:'14px 18px 6px', display:'flex', flexDirection:'column', gap:9 },
    aiMsg: { background:'rgba(150,185,255,.06)', border:'1px solid var(--line)', borderRadius:'10px 10px 10px 3px', padding:'10px 13px', fontSize:12.5, lineHeight:1.55, maxWidth:'88%', color:'var(--text)' },
    userMsg: { background:'var(--accent-dim)', border:'1px solid var(--accent-line)', borderRadius:'10px 10px 3px 10px', padding:'10px 13px', fontSize:12.5, lineHeight:1.55, maxWidth:'88%', marginLeft:'auto', color:'var(--text)' },
    typing: { display:'flex', gap:4, alignItems:'center', padding:'10px 13px', background:'rgba(150,185,255,.06)', border:'1px solid var(--line)', borderRadius:'10px 10px 10px 3px', width:'fit-content' },
    typingDot: (delay) => ({ width:5, height:5, borderRadius:'50%', background:'var(--accent)', animation:`blink 1.2s infinite ${delay}` }),
    footer: { padding:'8px 18px 14px' },
    quickBtns: { display:'flex', gap:6, marginBottom:9, flexWrap:'wrap' },
    quickBtn: { font:"500 10px 'JetBrains Mono',monospace", color:'var(--dim)', background:'rgba(0,0,0,.25)', border:'1px solid var(--line2)', padding:'5px 11px', borderRadius:7, cursor:'pointer', transition:'all .15s' },
    inputRow: { display:'flex', gap:8, alignItems:'center', background:'rgba(0,0,0,.32)', border:'1px solid var(--line2)', borderRadius:11, padding:'4px 4px 4px 14px' },
    input: { flex:1, background:'transparent', border:'none', outline:'none', color:'var(--text)', fontFamily:"'JetBrains Mono',monospace", fontSize:11.5, padding:'9px 0' },
    sendBtn: { width:34, height:34, borderRadius:8, background:'linear-gradient(135deg,var(--accent),var(--accent2))', border:'none', cursor:'pointer', display:'grid', placeItems:'center', boxShadow:'0 0 18px var(--accent-dim)' },
  };

  const QUICK = [
    { label:"today's briefing", action:'briefing' },
    { label:'critical path', action:'critical' },
    { label:'slot rust ch.7', action:'rust' },
    { label:'clear my friday', action:'friday' },
  ];

  return (
    <div style={s.wrap}>
      <div style={s.accent}/>
      {/* corner brackets */}
      {[{top:7,left:7,bt:'borderTop',bl:'borderLeft'},{top:7,right:7,bt:'borderTop',br:'borderRight'},{bottom:7,left:7,bb:'borderBottom',bl:'borderLeft'},{bottom:7,right:7,bb:'borderBottom',br:'borderRight'}].map((c,i)=>(
        <span key={i} style={{ position:'absolute', ...c, width:10, height:10, borderTop: c.bt?'1.5px solid var(--accent-line)':undefined, borderLeft: c.bl?'1.5px solid var(--accent-line)':undefined, borderRight: c.br?'1.5px solid var(--accent-line)':undefined, borderBottom: c.bb?'1.5px solid var(--accent-line)':undefined, opacity:.8 }}/>
      ))}
      <div style={s.header}>
        <div style={s.iconBox}><svg width="13" height="13" viewBox="0 0 24 24" fill="var(--accent)"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z"/></svg></div>
        <div style={s.titleBlock}>
          <div style={s.title}>COPILOT</div>
          <div style={s.statusRow}><div style={s.statusDot}/><span style={s.statusText}>GCAL SYNC · ENERGY MODEL · AUTOPILOT ON</span></div>
        </div>
        <span style={s.saved}>autopilot saved 3.1h this wk</span>
      </div>
      <div ref={chatRef} style={s.chat}>
        {messages.map(m => (
          <div key={m.id} style={{ display:'flex', justifyContent: m.role==='user'?'flex-end':'flex-start' }}>
            <div style={m.role==='ai' ? s.aiMsg : s.userMsg}>{m.text}</div>
          </div>
        ))}
        {sendMessage.isPending && (
          <div style={s.typing}>
            <div style={s.typingDot('')}/><div style={s.typingDot('.2s')}/><div style={s.typingDot('.4s')}/>
          </div>
        )}
      </div>
      <div style={s.footer}>
        <div style={s.quickBtns}>
          {QUICK.map(q => (
            <button key={q.action} style={s.quickBtn} onClick={() => send('', q.action)}
              onMouseEnter={e=>{e.currentTarget.style.color='var(--accent)';e.currentTarget.style.borderColor='var(--accent-line)';e.currentTarget.style.background='var(--accent-dim)'}}
              onMouseLeave={e=>{e.currentTarget.style.color='var(--dim)';e.currentTarget.style.borderColor='var(--line2)';e.currentTarget.style.background='rgba(0,0,0,.25)'}}>
              {q.label}
            </button>
          ))}
        </div>
        <div style={s.inputRow}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send(input)}
            placeholder='Type anything — "ship auth by friday 4pm" schedules itself' style={s.input}/>
          <button onClick={()=>send(input)} style={s.sendBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-ink)" strokeWidth="2.6" strokeLinecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
