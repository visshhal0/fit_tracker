"use client";
import styles from "./documents.module.css";
import Link from "next/link";

export default function Documents() {
  return (
    <main className={styles.mainContent}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Documents Repository</h1>
          <p className={styles.subtitle}>Securely access all FIR copies, charge sheets, and evidence files.</p>
        </div>
        <button className="btn-outline" style={{ padding: '12px 24px' }}>
          <span className="material-symbols-outlined">upload_file</span>
          Upload Evidence
        </button>
      </div>

      <div className={styles.grid}>
        <a href="#" className={styles.docCard}>
          <div className={styles.docHeader}>
            <div className={styles.docIcon}>
              <span className="material-symbols-outlined">picture_as_pdf</span>
            </div>
            <div className={styles.docInfo}>
              <h3>FIR_Copy_DL9022.pdf</h3>
              <p>Uploaded: Aug 28, 2024</p>
            </div>
          </div>
          <div className={styles.docFooter}>
            <div className={styles.docSize}>2.4 MB</div>
            <div className={styles.downloadBtn}>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>download</span> Download
            </div>
          </div>
        </a>

        <a href="#" className={styles.docCard}>
          <div className={styles.docHeader}>
            <div className={styles.docIcon}>
              <span className="material-symbols-outlined">image</span>
            </div>
            <div className={styles.docInfo}>
              <h3>Site_Photographs_Evd.zip</h3>
              <p>Uploaded: Sept 01, 2024</p>
            </div>
          </div>
          <div className={styles.docFooter}>
            <div className={styles.docSize}>14.8 MB</div>
            <div className={styles.downloadBtn}>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>download</span> Download
            </div>
          </div>
        </a>

        <a href="#" className={styles.docCard}>
          <div className={styles.docHeader}>
            <div className={styles.docIcon}>
              <span className="material-symbols-outlined">picture_as_pdf</span>
            </div>
            <div className={styles.docInfo}>
              <h3>Verification_Report_IO.pdf</h3>
              <p>Uploaded: Sept 05, 2024</p>
            </div>
          </div>
          <div className={styles.docFooter}>
            <div className={styles.docSize}>1.1 MB</div>
            <div className={styles.downloadBtn}>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>download</span> Download
            </div>
          </div>
        </a>

        <a href="#" className={styles.docCard}>
          <div className={styles.docHeader}>
            <div className={styles.docIcon} style={{ background: '#FFF3E0', color: '#E65100' }}>
              <span className="material-symbols-outlined">gavel</span>
            </div>
            <div className={styles.docInfo}>
              <h3>Hearing_Notice_Oct14.pdf</h3>
              <p>Uploaded: Yesterday</p>
            </div>
          </div>
          <div className={styles.docFooter}>
            <div className={styles.docSize}>0.5 MB</div>
            <div className={styles.downloadBtn}>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>download</span> Download
            </div>
          </div>
        </a>
      </div>
    </main>
  );
}
