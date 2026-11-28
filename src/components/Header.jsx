import { useEffect, useRef, useState } from 'react';
import logoUrl from '../assets/nexa_logo.svg';
import styles from './Header.module.css';

const NAV_LINKS = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Our approach', href: '#approach' },
  { label: 'Contact', href: '#register' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  function handleLinkClick() {
    setMenuOpen(false);
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a
          href="#top"
          className={styles.logoLink}
          aria-label="Nexa Manufacturing home"
          onClick={handleLinkClick}
        >
          <img
            src={logoUrl}
            alt="Nexa Manufacturing"
            width="184"
            height="47"
            className={styles.logo}
          />
        </a>

        <button
          ref={toggleRef}
          type="button"
          className={styles.menuToggle}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={styles.menuIcon}
          >
            {menuOpen ? (
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>

        <nav
          id="primary-navigation"
          aria-label="Primary"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
        >
          <ul className={styles.navList}>
            {NAV_LINKS.map((item) => (
              <li key={item.href} className={styles.navItem}>
                <a
                  href={item.href}
                  className={styles.navLink}
                  onClick={handleLinkClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#register"
            className={styles.ctaPill}
            onClick={handleLinkClick}
          >
            Get in touch
          </a>
        </nav>
      </div>
    </header>
  );
}
