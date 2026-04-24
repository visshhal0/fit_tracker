"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./layout.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <Header />
      <div className={styles.container}>
        <aside className={styles.sidebar}>
          <nav className={styles.sidebarNav}>
            <Link href="/dashboard" className={`${styles.sidebarLink} ${pathname === '/dashboard' ? styles.sidebarLinkActive : ''}`}>
              <span className="material-symbols-outlined">dashboard</span>
              Dashboard
            </Link>
            <Link href="/dashboard/cases" className={`${styles.sidebarLink} ${pathname === '/dashboard/cases' ? styles.sidebarLinkActive : ''}`}>
              <span className="material-symbols-outlined">folder_open</span>
              My Cases
            </Link>
            <Link href="/dashboard/documents" className={`${styles.sidebarLink} ${pathname === '/dashboard/documents' ? styles.sidebarLinkActive : ''}`}>
              <span className="material-symbols-outlined">description</span>
              Documents
            </Link>
            <Link href="/dashboard/messages" className={`${styles.sidebarLink} ${pathname === '/dashboard/messages' ? styles.sidebarLinkActive : ''}`}>
              <span className="material-symbols-outlined">chat_bubble_outline</span>
              Messages
            </Link>
            <Link href="#" className={styles.sidebarLink}>
              <span className="material-symbols-outlined">settings</span>
              Settings
            </Link>
          </nav>
          
          <div className={styles.emergencyBox}>
            <div className={styles.emergencyTitle}>EMERGENCY HELPLINE</div>
            <div className={styles.emergencyNumber}>112</div>
            <div className={styles.emergencyDesc}>Immediate assistance for ongoing safety threats.</div>
          </div>
        </aside>

        {children}
      </div>
    </>
  );
}
