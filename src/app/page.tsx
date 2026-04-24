import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={`container ${styles.heroGrid}`}>
            <div>
              <div className={styles.heroTag}>
                <span className="label-sm">GOVERNMENT OF INDIA INITIATIVE</span>
              </div>
              <h1 className={`h1 ${styles.heroTitle}`}>
                Digital India: Transparent FIR Tracking & Legal Communication
              </h1>
              <p className={`body-lg ${styles.heroDesc}`}>
                Ensuring justice is accessible, transparent, and efficient. Track your First Information Report in real-time and communicate securely with legal authorities.
              </p>
              <div className={styles.heroActions}>
                <Link href="/portal" className="btn-secondary">
                  Track Your FIR →
                </Link>
                <Link href="/portal" className="btn-outline">
                  File a Complaint
                </Link>
              </div>
            </div>
            <div className={styles.heroImageContainer}>
              <div className={styles.heroImageBg}></div>
              <div className={styles.heroImageWrapper}>
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcd0JVYaL4OKtrjHN0Ue1e5i7aaAgnMswvppGjvpK2rgzAENFuVWfp7DCBZKe4DR_vo5O0vyye55YpkYNzOJa7ucpMkLn14d7sDA3Wb8dARpflfoDm9Rv96Ig2FIdMh1ZYWzN7p7KlLAEZAKceWYrrUZ8PHG-6DSlZ2OTdc_FKlnzx1HQRMysENGQbT63l-uBLEp5fY3pi2hLcdv3g2onfnBEG3Yj4Q-OMrgjxfy6og6_rnd-eMrcsnNvy6G5lfwrPaEJ69cGS6vBJ" 
                  alt="Indian Court" 
                  className={styles.heroImg} 
                />
                <div className={styles.heroLiveStatus}>
                  <div>
                    <p className="label-sm" style={{color: 'var(--color-primary)'}}>LIVE STATUS</p>
                    <p className="body-md" style={{fontWeight: 'bold'}}>FIR #4529/2024</p>
                  </div>
                  <span className={styles.statusTag}>Investigation Ongoing</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className={styles.features}>
          <div className="container">
            <div className={styles.featuresHeader}>
              <h2 className="h2">Advanced Digital Infrastructure</h2>
              <p className="body-md">Modernizing legal procedures through secure digital gateways and automated notification systems.</p>
            </div>
            <div className={styles.featuresGrid}>
              <div className={styles.featureCard}>
                <div className={`${styles.featureIcon} ${styles.icon1}`}>
                  <span className="material-symbols-outlined">update</span>
                </div>
                <h3 className="h3">Real-time Updates</h3>
                <p className="body-md">Get instant SMS and email notifications whenever there is progress in your case status or a new document is filed.</p>
              </div>
              <div className={styles.featureCard}>
                <div className={`${styles.featureIcon} ${styles.icon2}`}>
                  <span className="material-symbols-outlined">security</span>
                </div>
                <h3 className="h3">Secure Communication</h3>
                <p className="body-md">Encrypted messaging channel for direct communication between complainants and investigating officers.</p>
              </div>
              <div className={styles.featureCard}>
                <div className={`${styles.featureIcon} ${styles.icon3}`}>
                  <span className="material-symbols-outlined">calendar_month</span>
                </div>
                <h3 className="h3">Hearing Schedules</h3>
                <p className="body-md">Integrated court calendar showing upcoming hearing dates, courtroom locations, and judicial officers assigned.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stakeholders Section */}
        <section className={styles.stakeholders}>
          <div className={`container ${styles.stakeGrid}`}>
            <div className={styles.stakeImages}>
              <div className={styles.stakeCol}>
                <div className={styles.stakeImgBox}>
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBHy2TxDgA47-eY9UOEMNeVy4D6jxlVP5pWaPRo85u6cpCLfC5iBTKRdpIzrgCSl1Jm3zKr_rgnLSgzfLcM0QTgmA_5hFOc6wa5LTpx1UvHF7-aSLjo4-W5OUGuKTW_lCjBF4gc70hlfF9ijxqpNOQSJ2crX_bP4ZBc32GlcztZlvEI9tYAhzv5EG4b5qOoJ30o-rn10-MOBZUlzYl7lRETIUIcJYysQTWDUQl2tedYtHZBdO1XWYl8-uUXm2zAV5AH2znVpzP77Vv" alt="Police Personnel" />
                </div>
                <div className={`${styles.stakeCard} ${styles.card1}`}>
                  <h4 className="body-lg" style={{fontWeight: 'bold', marginBottom: '8px'}}>Public Trust</h4>
                  <p className="label-sm" style={{opacity: 0.8}}>Building bridges between citizens and the law enforcement system.</p>
                </div>
              </div>
              <div className={styles.stakeCol}>
                <div className={`${styles.stakeCard} ${styles.card2}`}>
                  <h4 className="body-lg" style={{fontWeight: 'bold', marginBottom: '8px'}}>Legal Accuracy</h4>
                  <p className="label-sm" style={{opacity: 0.8}}>Reducing clerical errors through digital standardization of reports.</p>
                </div>
                <div className={styles.stakeImgBox}>
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKpWdcJfyzpDCOi1Hvz4yVjYxZ6ja9Q7pcDdjtwX2G2oQAiff5msYRYqEWwXMiHJEiV3BySobXoQjPAP8picyeMh15R4zV1l6yaL2NBe4K-7VVFZMUMYlnRARr_DjiPBoOO2TdxPbza3UxBRnjAc72KJOFXgnFwsh-C3VfIzjyT0DjXqWq6K09BWGWpRuvj0yatSFw_4hSDK9cbk6pLYKTLP8c6QAZ3nH4KOYVzB-ZV-ytqUSTRm8BnD7jsv_fIvRz8kZTJHtIVw0C" alt="Legal Consultation" />
                </div>
              </div>
            </div>
            <div>
              <h2 className={`h2 ${styles.stakeTitle}`}>Empowering Every Stakeholder</h2>
              <div className={styles.stakeList}>
                <div className={styles.stakeItem}>
                  <h4 className="body-lg">For Complainants</h4>
                  <p className="body-md">Full visibility into the status of your FIR without needing to visit the police station repeatedly. Transparent access to legal documents.</p>
                </div>
                <div className={styles.stakeItem}>
                  <h4 className="body-lg">For Legal Authorities</h4>
                  <p className="body-md">Streamlined case management, automated filing, and efficient tracking of investigation milestones to improve conviction rates.</p>
                </div>
                <div className={styles.stakeItem}>
                  <h4 className="body-lg">For the Accused</h4>
                  <p className="body-md">Right to information ensured through digital availability of FIR copies and clear notification of court summons.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className={styles.stats}>
          <div className={`container ${styles.statsGrid}`}>
            <div>
              <div className={`h1 ${styles.statValue}`}>1.2M+</div>
              <div className={`label-sm ${styles.statLabel}`}>FIRs Digitized</div>
            </div>
            <div>
              <div className={`h1 ${styles.statValue}`}>450k+</div>
              <div className={`label-sm ${styles.statLabel}`}>Cases Resolved</div>
            </div>
            <div>
              <div className={`h1 ${styles.statValue}`}>98%</div>
              <div className={`label-sm ${styles.statLabel}`}>Transparency Rating</div>
            </div>
            <div>
              <div className={`h1 ${styles.statValue}`}>15k+</div>
              <div className={`label-sm ${styles.statLabel}`}>Police Stations Linked</div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.cta}>
          <div className="container">
            <div className={styles.ctaBox}>
              <h2 className="h2">Take the First Step Towards Justice</h2>
              <p className="body-lg">Join thousands of citizens utilizing the FIR Tracker for a more efficient and transparent legal experience. Your right to information is just a click away.</p>
              <div className={styles.ctaActions}>
                <Link href="/dashboard" className="btn-primary" style={{padding: '16px 32px', fontSize: '16px', fontWeight: 'bold'}}>
                  Access Your Dashboard
                </Link>
                <Link href="/dashboard" className="btn-secondary">
                  Verify Document Authenticity
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}



