"use client";
import styles from "./about.module.css";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <>
      <Header />
      <div className={styles.container}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Empowering Citizens Through Digital Justice</h1>
            <p className={styles.heroSubtitle}>
              FIR Tracker is a centralized, secure, and modern platform designed to bridge the gap between law enforcement agencies and the public, ensuring transparency at every step of the legal process.
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className={styles.statsSection}>
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>100%</div>
              <div className={styles.statLabel}>Digital Filing</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>24/7</div>
              <div className={styles.statLabel}>Real-time Tracking</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>End-to-End</div>
              <div className={styles.statLabel}>Encrypted Security</div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Our Core Pillars</h2>
          <div className={styles.grid}>
            <div className={styles.card}>
              <div className={styles.iconWrapper}>
                <span className="material-symbols-outlined">gavel</span>
              </div>
              <h3 className={styles.cardTitle}>Accessible Justice</h3>
              <p className={styles.cardDesc}>
                We believe that filing a legal complaint should not be a daunting task. Our intuitive portal allows citizens to register FIRs from the comfort of their homes without bureaucratic delays.
              </p>
            </div>
            
            <div className={styles.card}>
              <div className={styles.iconWrapper}>
                <span className="material-symbols-outlined">visibility</span>
              </div>
              <h3 className={styles.cardTitle}>Absolute Transparency</h3>
              <p className={styles.cardDesc}>
                No more waiting in the dark. With our interactive dashboards, complainants can track the live status of their investigation, from evidence collection to court hearings.
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.iconWrapper}>
                <span className="material-symbols-outlined">verified_user</span>
              </div>
              <h3 className={styles.cardTitle}>Data Security</h3>
              <p className={styles.cardDesc}>
                Handling sensitive legal documents requires the highest level of security. We employ end-to-end encryption to ensure your personal data and evidentiary documents remain strictly confidential.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaBox}>
            <h2 className={styles.ctaTitle}>Need to report an incident?</h2>
            <p className={styles.ctaDesc}>
              Our digital e-FIR portal is available round the clock. Submit your details securely to initiate an official police investigation.
            </p>
            <Link href="/portal" className="btn-secondary" style={{ padding: '16px 32px', fontSize: '16px' }}>
              File a Complaint Now
            </Link>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
