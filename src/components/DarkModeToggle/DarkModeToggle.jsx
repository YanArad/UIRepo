import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import styles from './DarkModeToggle.module.css';

export default function DarkModeToggle() {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className={styles.toggleWrapper} title="Toggle Dark Mode">
      <label className={styles.toggleLabel}>
        <input
          type="checkbox"
          className={styles.toggleInput}
          checked={isDarkMode}
          onChange={toggleTheme}
          aria-label="Toggle dark mode"
        />
        <span className={styles.toggleSlider} />
        <span className={styles.icon} aria-hidden="true">
          {isDarkMode ? '\uD83C\uDF19' : '\u2600\uFE0F'}
        </span>
      </label>
    </div>
  );
}
