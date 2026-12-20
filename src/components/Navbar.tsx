import React, { useEffect, useState } from 'react';

type Theme = 'forest' | 'ocean' | 'paper';

function readSavedTheme(): Theme {
  try {
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'ocean' || saved === 'paper' ? saved : 'forest';
  } catch {
    return 'forest';
  }
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(readSavedTheme);
  const links = [['Home', '#home'], ['Projects', '#projects'], ['About', '#about'], ['Skills', '#skills'], ['Now', '#now'], ['Contact', '#contact']];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const changeTheme = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextTheme = event.target.value as Theme;
    setTheme(nextTheme);
    try {
      window.localStorage.setItem('portfolio-theme', nextTheme);
    } catch {
      // The selected theme still applies for this visit when storage is unavailable.
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/6 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 md:px-10 lg:px-12">
        <div className="flex items-center gap-3">
          <img src="/profile.jpg" alt="Lanze" className="h-9 w-9 rounded-full object-cover shadow-sm ring-1 ring-white/6" />
          <span className="sr-only">Lanze Pedrezuela</span>
        </div>

        <button type="button" className="rounded-lg border border-white/15 px-3 py-2 text-sm text-white md:hidden" aria-expanded={menuOpen} aria-controls="site-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? 'Close' : 'Menu'}</button>
        <nav id="site-navigation" aria-label="Main navigation" className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-1 border-b border-white/10 bg-slate-950/95 p-4 text-sm text-slate-300 backdrop-blur-xl md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}>
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className={`rounded-lg px-3 py-2 transition hover:bg-white/5 hover:text-white ${label === 'Contact' ? 'md:border md:border-white/10 md:bg-white/5' : ''}`}>{label}</a>)}
          <label className="theme-control">
            <span>Theme</span>
            <select aria-label="Choose color theme" value={theme} onChange={changeTheme} className="theme-select">
              <option value="forest">Forest</option>
              <option value="ocean">Ocean</option>
              <option value="paper">Paper</option>
            </select>
          </label>
        </nav>
      </div>
    </header>
  );
}
