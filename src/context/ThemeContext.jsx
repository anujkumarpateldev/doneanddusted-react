import { createContext, useContext, useState, useEffect } from 'react';

const THEMES = {
  ion:    { '--bg':'#030509','--text':'#e8eef8','--dim':'#8fa0b8','--faint':'#52617a','--card':'rgba(13,18,30,.66)','--card2':'rgba(6,9,16,.55)','--line':'rgba(130,170,255,.09)','--line2':'rgba(150,185,255,.18)','--accent':'#00e5ff','--accent2':'#3d7bfd','--accent-dim':'rgba(0,229,255,.1)','--accent-line':'rgba(0,229,255,.38)','--accent-ink':'#001318','--glow1':'rgba(0,170,255,.13)','--glow2':'rgba(80,80,255,.11)','--grid':'rgba(140,180,255,.05)' },
  plasma: { '--bg':'#070310','--text':'#eee8f8','--dim':'#a194bd','--faint':'#5f5480','--card':'rgba(20,12,34,.66)','--card2':'rgba(10,6,20,.55)','--line':'rgba(190,150,255,.1)','--line2':'rgba(200,165,255,.2)','--accent':'#b16cff','--accent2':'#ff5ce1','--accent-dim':'rgba(177,108,255,.12)','--accent-line':'rgba(177,108,255,.42)','--accent-ink':'#16031f','--glow1':'rgba(150,80,255,.16)','--glow2':'rgba(255,60,180,.1)','--grid':'rgba(190,150,255,.05)' },
  volt:   { '--bg':'#020806','--text':'#e9f5e8','--dim':'#93a89a','--faint':'#56695c','--card':'rgba(10,20,14,.66)','--card2':'rgba(4,10,7,.55)','--line':'rgba(160,230,140,.09)','--line2':'rgba(170,235,150,.18)','--accent':'#a3e635','--accent2':'#2dd4bf','--accent-dim':'rgba(163,230,53,.1)','--accent-line':'rgba(163,230,53,.4)','--accent-ink':'#0a1402','--glow1':'rgba(140,230,60,.11)','--glow2':'rgba(45,212,191,.1)','--grid':'rgba(160,230,140,.045)' },
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('dd_theme') || 'ion');

  useEffect(() => {
    const vars = THEMES[theme] || THEMES.ion;
    Object.entries(vars).forEach(([k, v]) => document.documentElement.style.setProperty(k, v));
    localStorage.setItem('dd_theme', theme);
  }, [theme]);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
