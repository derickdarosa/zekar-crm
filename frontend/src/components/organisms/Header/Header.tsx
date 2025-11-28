'use client';

import styles from './Header.module.css';

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className={styles.header}>
      <button 
        className={styles.menuButton}
        onClick={onMenuClick}
        aria-label="Abrir menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <div className={styles.headerContent}>
        <div className={styles.search}>
          <input 
            type="text"
            placeholder="Buscar leads..."
            className={styles.searchInput}
          />
        </div>

        <div className={styles.actions}>
          <button className={styles.iconButton} aria-label="Notificações">
            <span className={styles.badge}>3</span>
            🔔
          </button>
        </div>
      </div>
    </header>
  );
}
