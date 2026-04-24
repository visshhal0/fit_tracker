"use client";
import styles from "./cases.module.css";
import Link from "next/link";

export default function MyCases() {
  return (
    <main className={styles.mainContent}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>My Cases</h1>
          <p className={styles.subtitle}>View and manage all your registered complaints and FIRs.</p>
        </div>
        <Link href="/portal" className="btn-secondary" style={{ padding: '12px 24px' }}>
          <span className="material-symbols-outlined">add_circle</span>
          New Complaint
        </Link>
      </div>

      <div className={styles.casesGrid}>
        {/* Active Case (Matches Dashboard) */}
        <Link href="/case-details" className={styles.caseCard}>
          <div className={styles.caseInfo}>
            <div className={styles.firTag}>FIR #DL-9022-2024</div>
            <h2 className={styles.caseTitle}>Unauthorized Commercial Encroachment</h2>
            <div className={styles.caseMeta}>
              <span><span className="material-symbols-outlined" style={{fontSize: '16px'}}>location_on</span> Sector 42, Civil Lines</span>
              <span><span className="material-symbols-outlined" style={{fontSize: '16px'}}>calendar_today</span> Filed: Aug 28, 2024</span>
            </div>
          </div>
          <div className={styles.statusContainer}>
            <div className={styles.statusBadge}>
              <div className={styles.statusDot}></div>
              Investigation Active
            </div>
            <div className={styles.actionText}>
              View Details <span className="material-symbols-outlined" style={{fontSize: '18px'}}>chevron_right</span>
            </div>
          </div>
        </Link>

        {/* Newly Submitted Case Mock */}
        <Link href="/case-details" className={styles.caseCard}>
          <div className={styles.caseInfo}>
            <div className={styles.firTag}>Pending Review</div>
            <h2 className={styles.caseTitle}>Online Financial Fraud</h2>
            <div className={styles.caseMeta}>
              <span><span className="material-symbols-outlined" style={{fontSize: '16px'}}>location_on</span> Connaught Place Cyber Cell</span>
              <span><span className="material-symbols-outlined" style={{fontSize: '16px'}}>calendar_today</span> Filed: Just Now</span>
            </div>
          </div>
          <div className={styles.statusContainer}>
            <div className={`${styles.statusBadge} ${styles.statusBadgeSuccess}`}>
              <div className={`${styles.statusDot} ${styles.statusDotSuccess}`}></div>
              Complaint Submitted
            </div>
            <div className={styles.actionText}>
              View Details <span className="material-symbols-outlined" style={{fontSize: '18px'}}>chevron_right</span>
            </div>
          </div>
        </Link>
      </div>
    </main>
  );
}
