"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./portal.module.css";
import Link from "next/link";
import { useState } from "react";

export default function Portal() {
  const [activeTab, setActiveTab] = useState('track');

  return (
    <>
      <Header />
      <main className={styles.container}>
        <div className={styles.pageHeader}>
          <h1 className={styles.title}>Legal Grievance Portal</h1>
          <p className={styles.subtitle}>
            Access centralized police services to file new complaints or track the real-time status of your registered First Information Reports (FIR).
          </p>
        </div>

        {/* Tabs */}
        <div className={styles.tabsContainer}>
          <button 
            className={`${styles.tab} ${activeTab === 'track' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('track')}
          >
            <span className="material-symbols-outlined">radar</span>
            Track FIR Status
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'file' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('file')}
          >
            <span className="material-symbols-outlined">post_add</span>
            File New Complaint
          </button>
        </div>

        <div className={styles.tabContent}>
          {activeTab === 'track' && (
            <>
              <div className={styles.searchHeader}>
                <h2 className={styles.searchTitle}>Search FIR Database</h2>
                <p className={styles.searchSubtitle}>Enter your FIR credentials to view detailed investigation progress and officer notes.</p>
              </div>

              <div className={styles.searchForm}>
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>FIR NUMBER</label>
                  <input type="text" className={styles.inputDashed} placeholder="# e.g. 120/2024" />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>POLICE STATION</label>
                  <select className={`${styles.inputDashed} ${styles.selectDashed}`}>
                    <option value="">Select Station</option>
                    <option value="cp">Connaught Place</option>
                    <option value="cr">Civil Lines</option>
                  </select>
                </div>
              </div>

              <Link href="/case-details" className={`btn-secondary ${styles.searchBtn}`}>
                <span className="material-symbols-outlined">search</span>
                Track Application
              </Link>

              <div className={styles.recentlyTracked}>
                <div className={styles.recentlyTrackedTitle}>RECENTLY TRACKED</div>
                <div className={styles.recentCards}>
                  <Link href="/case-details" className={styles.recentCard}>
                    <div>
                      <div className={styles.recentFirId}>FIR-9042/DEL/24</div>
                      <div className={styles.recentStatus}>Status: Investigation Pending</div>
                    </div>
                    <span className="material-symbols-outlined" style={{ color: 'var(--color-text-muted)' }}>chevron_right</span>
                  </Link>
                  <Link href="/case-details" className={styles.recentCard}>
                    <div>
                      <div className={styles.recentFirId}>FIR-8821/DEL/24</div>
                      <div className={styles.recentStatus}>Status: Charge Sheet Filed</div>
                    </div>
                    <span className="material-symbols-outlined" style={{ color: 'var(--color-text-muted)' }}>chevron_right</span>
                  </Link>
                </div>
              </div>
            </>
          )}

          {activeTab === 'file' && (
            <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--color-text-muted)' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '48px', marginBottom: '16px' }}>construction</span>
              <h3>File Complaint Interface</h3>
              <p>Please scroll down to see the Digital Complaint Filing form.</p>
            </div>
          )}
        </div>

        {/* Digital Complaint Filing Section */}
        <div className={styles.filingSection}>
          <h2 className={styles.sectionTitle}>Digital Complaint Filing (e-FIR)</h2>
          
          <div className={styles.filingGrid}>
            {/* Stepper Sidebar */}
            <div className={styles.stepperSidebar}>
              <div className={styles.stepper}>
                <div className={`${styles.step} ${styles.stepActive}`}>
                  <div className={styles.stepNumber}>1</div>
                  <div className={styles.stepContent}>
                    <h4>Personal Details</h4>
                    <p>Identify the complainant</p>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>2</div>
                  <div className={styles.stepContent}>
                    <h4>Incident Details</h4>
                    <p>Location, time and description</p>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>3</div>
                  <div className={styles.stepContent}>
                    <h4>Witnesses & Evidence</h4>
                    <p>Supporting documentation</p>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>4</div>
                  <div className={styles.stepContent}>
                    <h4>Review & Submit</h4>
                    <p>Verification and e-signature</p>
                  </div>
                </div>
              </div>

              <div className={styles.legalNotice}>
                <div className={styles.legalNoticeTitle}>
                  <span className="material-symbols-outlined">info</span>
                  LEGAL NOTICE
                </div>
                <p>Filing a false FIR is a punishable offense under Section 211 of the Indian Penal Code. Ensure all details provided are accurate.</p>
              </div>
            </div>

            {/* Form Area */}
            <div className={styles.formArea}>
              <h3 className={styles.formTitle}>Complainant Information</h3>
              
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Full Legal Name</label>
                  <input type="text" className={styles.inputDashed} placeholder="As per Aadhaar/PAN" />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Aadhaar Number (UID)</label>
                  <input type="text" className={styles.inputDashed} placeholder="XXXX-XXXX-XXXX" />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Mobile Number</label>
                  <input type="text" className={styles.inputDashed} placeholder="+91" />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Email Address</label>
                  <input type="email" className={styles.inputDashed} placeholder="name@domain.com" />
                </div>
                <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                  <label className={styles.inputLabel}>Permanent Address</label>
                  <textarea 
                    className={styles.inputDashed} 
                    placeholder="Enter your full residential address..."
                    style={{ minHeight: '100px', resize: 'vertical' }}
                  ></textarea>
                </div>
              </div>

              <div className={styles.formFooter}>
                <Link href="/" className={styles.cancelLink}>Cancel Process</Link>
                <Link href="/dashboard/cases" className="btn-primary" style={{ padding: '16px 24px', fontSize: '14px', textDecoration: 'none' }}>
                  Submit Complaint <span className="material-symbols-outlined">check_circle</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Help Cards */}
        <div className={styles.helpCards}>
          <div className={styles.helpCard}>
            <span className={`material-symbols-outlined ${styles.helpIcon}`}>support_agent</span>
            <h4>Legal Help Desk</h4>
            <p>Talk to a legal consultant for advice on your grievance filing.</p>
          </div>
          <div className={styles.helpCard}>
            <span className={`material-symbols-outlined ${styles.helpIcon}`}>help</span>
            <h4>Filing FAQs</h4>
            <p>Common questions about e-FIR, processing times, and requirements.</p>
          </div>
          <div className={styles.helpCard}>
            <span className={`material-symbols-outlined ${styles.helpIcon}`}>download</span>
            <h4>Sample Forms</h4>
            <p>Download templates for offline submission and declarations.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
