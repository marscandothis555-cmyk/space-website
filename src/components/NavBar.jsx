import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    const savedTheme = window.localStorage.getItem('space-theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });
  const navigate = useNavigate();
  const location = useLocation();
  const navRef = useRef(null);
  const isHome = location.pathname === '/';
  const [lastPathname, setLastPathname] = useState(location.pathname);

  if (location.pathname !== lastPathname) {
    setLastPathname(location.pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    document.documentElement.classList.toggle('theme-light', theme === 'light');
    document.body.classList.toggle('theme-light', theme === 'light');
    window.localStorage.setItem('space-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const goToSection = (id) => {
    closeMenu();
    if (location.pathname === '/') {
      if (!id) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    navigate('/');
    window.setTimeout(() => {
      if (!id) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleBrandClick = () => {
    closeMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <nav className="top-nav" ref={navRef}>
        <button type="button" className="nav-brand" onClick={handleBrandClick}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="32" r="23" fill="currentColor" opacity="0.95" />
              <path d="M24 32C24 24.82 29.82 19 37 19C40.74 19 44.1 20.58 46.5 23.1C44.56 22.37 42.37 21.97 40.1 21.97C30.66 21.97 23 29.63 23 39.07C23 41.34 23.41 43.53 24.13 45.47C21.58 43.08 20 39.72 20 36C20 34.61 20.22 33.27 20.62 32H24Z" fill="#07111f" />
              <path d="M30.4 17.5L31.9 21L35.7 21.3L32.8 23.8L33.7 27.5L30.4 25.5L27.1 27.5L28 23.8L25.1 21.3L28.9 21Z" fill="#07111f" />
            </svg>
          </span>
          <span>Stellar Dominion</span>
        </button>
        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? '☀︎' : '☾'}
          </button>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            ☰
          </button>
        </div>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <button
            type="button"
            className={isHome ? 'active' : ''}
            aria-current={isHome ? 'page' : undefined}
            onClick={() => goToSection('')}
          >
            Home
          </button>
          <button type="button" onClick={() => goToSection('cool-facts')}>Facts</button>
          <button type="button" onClick={() => goToSection('astronomy-categories')}>Topics</button>
        </div>
      </nav>
    </>
  );
}

export default NavBar;
