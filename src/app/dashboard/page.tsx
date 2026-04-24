"use client";
import styles from "./dashboard.module.css";
import Link from "next/link";

export default function Dashboard() {
  return (
    <main className={styles.mainContent}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Welcome, Rajiv Sharma</h1>
          <p className={styles.subtitle}>Manage your legal filings and track investigation progress in real-time.</p>
        </div>
        <Link href="/portal" className="btn-secondary" style={{ padding: '12px 24px' }}>
          <span className="material-symbols-outlined">add_circle</span>
          New Complaint
        </Link>
      </div>

      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiTitle}>ACTIVE CASES</div>
          <div className={styles.kpiValue}>
            <span className={styles.kpiNumber}>02</span>
            <span className={styles.kpiDesc}>Ongoing investigations</span>
          </div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiTitle}>PENDING MILESTONES</div>
          <div className={styles.kpiValue}>
            <span className={`${styles.kpiNumber} ${styles.kpiNumberSecondary}`}>04</span>
            <span className={styles.kpiDesc}>Action items required</span>
          </div>
        </div>
        <div className={`${styles.kpiCard} ${styles.kpiAccent}`}>
          <div className={styles.kpiTitle}>NEXT HEARING DATE</div>
          <div className={styles.kpiDate}>Oct 14, 2024</div>
          <div className={styles.kpiDateDesc}>Session Court 4B, 10:30 AM</div>
        </div>
      </div>

      <div className={styles.bottomGrid}>
        {/* Left Column */}
        <div>
          <div className={styles.sectionHeader}>
            <span className="material-symbols-outlined">article</span>
            <h3>Primary Case Summary</h3>
          </div>
          
          <div className={styles.caseCard}>
            <div className={styles.caseHeader}>
              <div>
                <div className={styles.firTag}>FIR #DL-9022-2024</div>
                <h2 className={styles.caseTitle}>Unauthorized Commercial Encroachment</h2>
                <div className={styles.caseLocation}>Sector 42, Civil Lines Division</div>
              </div>
              <div className={styles.statusBadge}>
                <div className={styles.statusDot}></div>
                Investigation<br/>Active
              </div>
            </div>

            <div className={styles.timeline}>
              <div className={styles.timelineItem}>
                <div className={styles.timelineLine}></div>
                <div className={`${styles.timelineDot} ${styles.timelineDotCompleted}`}></div>
                <div className={styles.timelineContent}>
                  <h4>FIR Registered</h4>
                  <p>August 28, 2024 - 14:20 PM</p>
                </div>
              </div>
              <div className={styles.timelineItem}>
                <div className={styles.timelineLine}></div>
                <div className={`${styles.timelineDot} ${styles.timelineDotCompleted}`}></div>
                <div className={styles.timelineContent}>
                  <h4>Evidence Collection</h4>
                  <p>September 05, 2024 - Completed</p>
                </div>
              </div>
              <div className={`${styles.timelineItem} ${styles.active}`}>
                <div className={styles.timelineLine}></div>
                <div className={`${styles.timelineDot} ${styles.timelineDotActive}`}></div>
                <div className={styles.timelineContent}>
                  <h4>Statement Recording</h4>
                  <p>In Progress - Scheduled for Sept 30</p>
                </div>
              </div>
              <div className={`${styles.timelineItem} ${styles.disabled}`}>
                <div className={styles.timelineLine}></div>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <h4>Charge Sheet Filing</h4>
                  <p>Estimated: October 15, 2024</p>
                </div>
              </div>
            </div>

            <div className={styles.caseFooter}>
              <div className={styles.ioInfo}>
                Investigating Officer: <strong>S.I. Ramesh Singh</strong>
              </div>
              <Link href="/case-details" className={styles.fullCaseLink}>
                Full Case File <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          <div className={styles.sectionHeader}>
            <span className="material-symbols-outlined">notifications_active</span>
            <h3>Recent Activity</h3>
          </div>
          
          <div className={styles.activityCard}>
            <div className={styles.activityItem}>
              <div className={`${styles.activityIcon} ${styles.iconBlue}`}>
                <span className="material-symbols-outlined">description</span>
              </div>
              <div className={styles.activityContent}>
                <h4>Document Uploaded</h4>
                <p>Verification report for Case #DL-9022-2024 was added by IO.</p>
                <div className={styles.activityTime}>2 hours ago</div>
              </div>
            </div>

            <div className={styles.activityItem}>
              <div className={`${styles.activityIcon} ${styles.iconOrange}`}>
                <span className="material-symbols-outlined">gavel</span>
              </div>
              <div className={styles.activityContent}>
                <h4>Hearing Scheduled</h4>
                <p>Next hearing set for Oct 14 at Session Court Room 4B.</p>
                <div className={styles.activityTime}>Yesterday</div>
              </div>
            </div>

            <div className={styles.activityItem}>
              <div className={`${styles.activityIcon} ${styles.iconPurple}`}>
                <span className="material-symbols-outlined">chat</span>
              </div>
              <div className={styles.activityContent}>
                <h4>New Message</h4>
                <p>Counseling team sent a briefing on the witness statement process.</p>
                <div className={styles.activityTime}>2 days ago</div>
              </div>
            </div>

            <div className={styles.activityItem}>
              <div className={`${styles.activityIcon} ${styles.iconGreen}`}>
                <span className="material-symbols-outlined">verified</span>
              </div>
              <div className={styles.activityContent}>
                <h4>Milestone Reached</h4>
                <p>Evidence Collection phase for FIR #DL-9022-2024 marked complete.</p>
                <div className={styles.activityTime}>Sept 05, 2024</div>
              </div>
            </div>
          </div>

          <div className={styles.legalAidCard}>
            <span className={`material-symbols-outlined ${styles.shieldIcon}`}>local_police</span>
            <div className={styles.legalAidTag}>LEGAL ASSISTANCE</div>
            <h3 className={styles.legalAidTitle}>Request Pro Bono Legal Aid</h3>
            <p className={styles.legalAidDesc}>Qualified complainants can apply for free legal representation through the DLSA portal.</p>
            <button className={styles.btnWhite}>Apply Now</button>
          </div>
        </div>
      </div>
    </main>
  );
}
