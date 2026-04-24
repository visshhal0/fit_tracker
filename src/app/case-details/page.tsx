import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./case.module.css";
import Link from "next/link";

export default function CaseDetails() {
  return (
    <>
      <Header />
      <main className={styles.container}>
        <div className="container">
          <Link href="/dashboard" className="nav-link" style={{ display: 'inline-block', marginBottom: '24px' }}>
            ← Back to Dashboard
          </Link>

          <div className={styles.header}>
            <div>
              <h1 className={`h2 ${styles.title}`}>FIR #4529/2024</h1>
              <p className={`body-lg ${styles.subtitle}`}>Cyber Fraud · Filed at Connaught Place Police Station</p>
            </div>
            <div>
              <span className={styles.statusTag}>Investigation Ongoing</span>
            </div>
          </div>

          <div className={styles.content}>
            {/* Timeline */}
            <div className={styles.card}>
              <h2 className={`h3 ${styles.cardTitle}`}>Case Timeline</h2>
              
              <div className={styles.timeline}>
                {/* Step 1: Completed */}
                <div className={`${styles.timelineStep} ${styles.stepCompleted}`}>
                  <div className={styles.stepIndicator}>
                    <div className={styles.stepDot}></div>
                    <div className={styles.stepLine}></div>
                  </div>
                  <div className={styles.stepContent}>
                    <h4 className={`body-lg ${styles.stepTitle}`}>FIR Registered</h4>
                    <p className={styles.stepDate}>12 Apr 2024, 10:30 AM</p>
                    <div className={styles.stepDesc}>
                      Initial complaint registered and FIR number assigned. Investigating Officer (IO) assigned: Insp. Rajesh Kumar.
                    </div>
                  </div>
                </div>

                {/* Step 2: Completed */}
                <div className={`${styles.timelineStep} ${styles.stepCompleted}`}>
                  <div className={styles.stepIndicator}>
                    <div className={styles.stepDot}></div>
                    <div className={styles.stepLine}></div>
                  </div>
                  <div className={styles.stepContent}>
                    <h4 className={`body-lg ${styles.stepTitle}`}>Preliminary Investigation Started</h4>
                    <p className={styles.stepDate}>14 Apr 2024, 02:15 PM</p>
                    <div className={styles.stepDesc}>
                      Cyber cell has initiated tracking of the transaction IDs provided in the complaint. Subpoena sent to the beneficiary bank.
                    </div>
                  </div>
                </div>

                {/* Step 3: Current */}
                <div className={`${styles.timelineStep} ${styles.stepCurrent}`}>
                  <div className={styles.stepIndicator}>
                    <div className={styles.stepDot}></div>
                    <div className={styles.stepLine}></div>
                  </div>
                  <div className={styles.stepContent}>
                    <h4 className={`body-lg ${styles.stepTitle}`}>Witness Statements Recording</h4>
                    <p className={styles.stepDate}>18 Apr 2024 (Ongoing)</p>
                    <div className={styles.stepDesc}>
                      The IO is recording statements from the complainant and reviewing digital evidence. Awaiting response from bank nodal officers.
                    </div>
                  </div>
                </div>

                {/* Step 4: Pending */}
                <div className={styles.timelineStep}>
                  <div className={styles.stepIndicator}>
                    <div className={styles.stepDot}></div>
                    <div className={styles.stepLine}></div>
                  </div>
                  <div className={styles.stepContent}>
                    <h4 className={`body-lg ${styles.stepTitle}`}>Charge Sheet Filing</h4>
                    <p className={styles.stepDate}>Pending</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Details */}
            <div className={styles.sidebar}>
              <div className={styles.card} style={{ marginBottom: '24px' }}>
                <h2 className={`h3 ${styles.cardTitle}`}>Case Metadata</h2>
                
                <div className={styles.sidebarGroup}>
                  <div className={`label-sm ${styles.sidebarLabel}`}>Investigating Officer</div>
                  <div className={`body-lg ${styles.sidebarValue}`}>Insp. Rajesh Kumar</div>
                </div>
                
                <div className={styles.sidebarGroup}>
                  <div className={`label-sm ${styles.sidebarLabel}`}>Police Station</div>
                  <div className={`body-lg ${styles.sidebarValue}`}>Connaught Place, New Delhi</div>
                </div>
                
                <div className={styles.sidebarGroup}>
                  <div className={`label-sm ${styles.sidebarLabel}`}>IPC Sections Applied</div>
                  <div className={`body-lg ${styles.sidebarValue}`}>Sec 420, 406 (IPC)<br/>Sec 66D (IT Act)</div>
                </div>
              </div>

              <div className={styles.card}>
                <h2 className={`h3 ${styles.cardTitle}`}>Documents</h2>
                <div className={styles.docLink}>
                  <span className="material-symbols-outlined">description</span>
                  Original FIR Copy.pdf
                </div>
                <div className={styles.docLink}>
                  <span className="material-symbols-outlined">description</span>
                  Bank_Statement_Annexure.pdf
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
