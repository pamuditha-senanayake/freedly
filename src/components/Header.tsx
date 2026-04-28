import styles from './Header.module.css';
import { Search, ChevronDown, Hexagon } from 'lucide-react';

export default function Header() {
  const links = ['All', 'News', 'Exclusives', 'Guides', 'Recommended'];

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <Hexagon size={20} className={styles.logoIcon} />
          <span>Cryptonews</span>
        </div>
        <nav className={styles.nav}>
          {links.map((link) => (
            <button key={link} className={styles.navItem}>
              {link} <span className={styles.plus}>+</span>
            </button>
          ))}
        </nav>
      </div>

      <div className={styles.right}>
        <button className={styles.langSelector}>
          En <ChevronDown size={14} />
        </button>
        <div className={styles.searchBar}>
          <input type="text" placeholder="Article name, tag, category..." className={styles.searchInput} />
          <button className={styles.searchBtn}>
            <Search size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
