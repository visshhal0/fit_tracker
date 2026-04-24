"use client";
import Link from "next/link";
import styles from "./header.module.css";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarContainer}>
        <div className={styles.leftSection}>
          <Link href="/" className={styles.brand}>
            FIR TRACKER
          </Link>
          <div className={styles.navLinks}>
            <Link href="/" className={`${styles.navLink} ${pathname === '/' ? styles.navLinkActive : ''}`}>Home</Link>
            <Link href="/about" className={`${styles.navLink} ${pathname === '/about' ? styles.navLinkActive : ''}`}>About</Link>
            <Link href="/portal" className={`${styles.navLink} ${pathname === '/portal' ? styles.navLinkActive : ''}`}>Track FIR</Link>
            <Link href="/portal" className={`${styles.navLink} ${pathname === '/portal' ? styles.navLinkActive : ''}`}>File Complaint</Link>
          </div>
        </div>
        
        <div className={styles.rightSection}>
          <div className={styles.searchBar}>
            <span className={`material-symbols-outlined ${styles.searchIcon}`}>search</span>
            <input type="text" placeholder="Search Case ID..." className={styles.searchInput} />
          </div>
          <Link href="/login" className="btn-primary" style={{ padding: '8px 16px', fontSize: '14px' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>account_circle</span>
            User Login
          </Link>
        </div>
      </div>
    </nav>
  );
}
