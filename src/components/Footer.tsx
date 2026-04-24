import Link from "next/link";
import "./components.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand-section">
          <div className="footer-brand">FIR Tracker</div>
          <p className="footer-copy">© 2024 National Crime Records Bureau. Ministry of Home Affairs, Government of India.</p>
        </div>
        <div className="footer-links">
          <Link href="#" className="footer-link">Police HQ</Link>
          <Link href="#" className="footer-link">Helpline: 112</Link>
          <Link href="#" className="footer-link">Legal Disclaimer</Link>
          <Link href="#" className="footer-link">Privacy Policy</Link>
          <Link href="#" className="footer-link">Digital India Portal</Link>
        </div>
      </div>
    </footer>
  );
}
