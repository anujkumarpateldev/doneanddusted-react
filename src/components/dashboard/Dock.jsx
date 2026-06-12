import { useState } from 'react';

export default function Dock({ unreadCount = 3, onNotifications, onSettings, onIntegrations, onProjects }) {
  const [open, setOpen] = useState(false);

  const btnBase = {
    position: 'absolute', width: 46, height: 46, borderRadius: 13,
    background: 'rgba(0,0,0,.35)', border: '1px solid var(--line2)',
    color: 'var(--dim)', cursor: 'pointer', display: 'grid', placeItems: 'center',
    transition: 'all .18s', backdropFilter: 'blur(8px)',
  };

  function DockBtn({ style, title, onClick, active, badge, children }) {
    const [hov, setHov] = useState(false);
    const hoverExtra = hov ? {
      color: active ? 'var(--accent)' : 'var(--accent)',
      borderColor: 'var(--accent-line)',
      background: active ? 'var(--accent-dim)' : 'var(--accent-dim)',
      transform: 'translateY(-4px) scale(1.08)',
      boxShadow: '0 0 18px var(--accent-dim)',
    } : {};
    const activeExtra = active ? {
      background: 'var(--accent-dim)', border: '1px solid var(--accent-line)',
      color: 'var(--accent)', boxShadow: '0 0 20px var(--accent-dim)',
    } : {};
    return (
      <button
        title={title}
        style={{ ...btnBase, ...style, ...activeExtra, ...hoverExtra, position: 'absolute', ...style }}
        onClick={onClick}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
      >
        {children}
        {badge > 0 && (
          <span style={{
            position: 'absolute', top: -4, right: -4, minWidth: 16, height: 16, borderRadius: 99,
            background: 'var(--accent)', color: 'var(--accent-ink)',
            font: "700 9px 'JetBrains Mono',monospace", display: 'grid', placeItems: 'center',
            padding: '0 3px', boxShadow: '0 0 10px var(--accent-dim)',
          }}>
            {badge}
          </span>
        )}
      </button>
    );
  }

  return (
    /* outer clip container — fixed, bottom-centered, overflow hidden so the semicircle peeks */
    <div style={{
      position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
      width: 560, height: 216, overflow: 'hidden', pointerEvents: 'none', zIndex: 20,
    }}>
      {/* the semicircle panel */}
      <div
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        style={{
          position: 'absolute', left: 20, right: 20, top: 16, bottom: -210,
          borderRadius: '260px 260px 0 0',
          background: 'linear-gradient(180deg, rgba(150,185,255,.08), rgba(5,8,14,.5) 70%)',
          border: '1px solid var(--line2)', borderBottom: 'none',
          backdropFilter: 'blur(20px)',
          boxShadow: open
            ? '0 -16px 60px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.1)'
            : 'inset 0 1px 0 rgba(255,255,255,.1)',
          transform: open ? 'translateY(0)' : 'translateY(158px)',
          transition: 'transform .5s cubic-bezier(.22,1.18,.36,1), box-shadow .3s',
          pointerEvents: 'auto',
        }}
      >
        {/* up-arrow hint visible when closed */}
        <div style={{
          position: 'absolute', top: 9, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
        }}>
          <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 4px var(--accent))' }}>
            <path d="M1 7l6-6 6 6"/>
          </svg>
          <div style={{ display: 'flex', gap: 3.5 }}>
            {[0,1,2].map(i => <span key={i} style={{ width: 3.5, height: 3.5, borderRadius: '50%', background: 'var(--dim)' }}/>)}
          </div>
        </div>

        {/* dock items — fade in when open */}
        <div style={{
          position: 'absolute', inset: 0,
          opacity: open ? 1 : 0,
          transform: open ? 'translateY(0)' : 'translateY(10px)',
          transition: 'opacity .3s ease .08s, transform .4s ease .05s',
          pointerEvents: open ? 'auto' : 'none',
        }}>
          {/* Projects — left:107, top:112 */}
          <DockBtn style={{ left: 107, top: 112 }} title="Projects" onClick={onProjects}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/>
            </svg>
          </DockBtn>

          {/* Notifications — left:162, top:57 */}
          <DockBtn style={{ left: 162, top: 57 }} title="Notifications" badge={unreadCount} onClick={onNotifications}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.7 21a2 2 0 01-3.4 0"/>
            </svg>
          </DockBtn>

          {/* Dashboard — center active — left:237, top:33 */}
          <DockBtn style={{ left: 237, top: 33 }} title="Dashboard" active>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="9" rx="1.5"/>
              <rect x="14" y="3" width="7" height="5" rx="1.5"/>
              <rect x="14" y="12" width="7" height="9" rx="1.5"/>
              <rect x="3" y="16" width="7" height="5" rx="1.5"/>
            </svg>
          </DockBtn>

          {/* Integrations — left:312, top:57 */}
          <DockBtn style={{ left: 312, top: 57 }} title="Integrations" onClick={onIntegrations}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="16" rx="2"/>
              <path d="M8 3v4M16 3v4M3 10h18"/>
            </svg>
          </DockBtn>

          {/* Settings — left:367, top:112 */}
          <DockBtn style={{ left: 367, top: 112 }} title="Settings" onClick={onSettings}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33h0a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51h0a1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v0a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
            </svg>
          </DockBtn>
        </div>
      </div>
    </div>
  );
}
