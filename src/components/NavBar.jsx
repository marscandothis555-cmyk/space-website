import { useEffect, useState } from 'react';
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

  useEffect(() => {
    document.documentElement.classList.toggle('theme-light', theme === 'light');
    document.body.classList.toggle('theme-light', theme === 'light');
    window.localStorage.setItem('space-theme', theme);
  }, [theme]);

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
    <nav className="top-nav">
      <button type="button" className="nav-brand" onClick={handleBrandClick}>
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="32" r="22" fill="currentColor" opacity="0.95" />
            <path d="M18 20L24 14L26 20L34 18L32 26L40 28L32 32L34 40L26 38L24 44L18 38L10 32L18 28L18 20Z" fill="#07111f" />
          </svg>
        </span>
        <span>Cosmos Atlas</span>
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
        <button type="button" onClick={() => goToSection('')}>Home</button>
        <button type="button" onClick={() => goToSection('cool-facts')}>Facts</button>
        <button type="button" onClick={() => goToSection('astronomy-categories')}>Topics</button>
      </div>
    </nav>
  );
}

export default NavBar;
