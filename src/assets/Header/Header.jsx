import { useEffect, useRef, useState } from 'react';
import './Header.css';

const NAV_ITEMS = [
  { href: '#education', id: 'education', label: 'Education' },
  { href: '#certifications', id: 'certifications', label: 'Certifications' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const progressRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    let ticking = false;
    const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id)];

    const updateOnScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (progressRef.current) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      const probe = y + 140;
      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      }
      setActiveId(current);
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) closeMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={scrolled ? 'scrolled' : ''}>
        <div className="container">
          <nav aria-label="Primary navigation">
            <a href="#hero" className="logo" onClick={closeMenu}>
              Home
            </a>

            <button
              type="button"
              className={`menu-toggle ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              <span />
              <span />
              <span />
            </button>

            <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={isActive ? 'active' : ''}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={closeMenu}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
        <div className="scroll-progress-track" aria-hidden="true">
          <div ref={progressRef} className="scroll-progress-bar" />
        </div>
      </header>
      <div
        className={`nav-overlay ${menuOpen ? 'active' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
    </>
  );
}
