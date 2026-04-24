"use client";
import styles from "./login.module.css";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Login() {
  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.loginCard}>
          <div className={styles.header}>
            <span className={`material-symbols-outlined ${styles.icon}`}>admin_panel_settings</span>
            <h1 className={styles.title}>Secure Login</h1>
            <p className={styles.subtitle}>Access your legal dashboard and track your FIRs</p>
          </div>
          
          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            <div className={styles.formGroup}>
              <label htmlFor="email">Email Address or Phone Number</label>
              <div className={styles.inputWrapper}>
                <span className={`material-symbols-outlined ${styles.inputIcon}`}>person</span>
                <input 
                  type="text" 
                  id="email" 
                  className={styles.input} 
                  placeholder="Enter your registered email or phone" 
                  defaultValue="rajiv.sharma@example.com"
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password">Password</label>
              <div className={styles.inputWrapper}>
                <span className={`material-symbols-outlined ${styles.inputIcon}`}>lock</span>
                <input 
                  type="password" 
                  id="password" 
                  className={styles.input} 
                  placeholder="Enter your password" 
                  defaultValue="password123"
                />
              </div>
            </div>

            <div className={styles.forgotPassword}>
              <a href="#">Forgot your password?</a>
            </div>

            <Link href="/dashboard" className={`btn-primary ${styles.submitBtn}`} style={{ textDecoration: 'none' }}>
              Login to Dashboard <span className="material-symbols-outlined">login</span>
            </Link>
          </form>

          <div className={styles.footer}>
            Don't have an account? <Link href="/portal">File a new complaint</Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
