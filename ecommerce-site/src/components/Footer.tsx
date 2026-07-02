import Link from 'next/link';
import './layout.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="logo" style={{ marginBottom: '1.5rem' }}>
              <span>⚡</span> DROPSHIP
            </div>
            <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>
              Experience the future of eCommerce. Powered by AI, curated for you.
            </p>
          </div>
          
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/trending">Trending</Link></li>
              <li><Link href="/categories">Categories</Link></li>
              <li><Link href="/under-499">Under ₹499</Link></li>
              <li><Link href="/problem-solving">Problem Solving</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Customer Care</h4>
            <ul>
              <li><Link href="/track-order">Track Order</Link></li>
              <li><Link href="/returns">Shipping & Returns</Link></li>
              <li><Link href="/faq">FAQs</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Stay Connected</h4>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <span>📸</span> <span>🐦</span> <span>📘</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 DROPSHIP eCommerce. All rights reserved By Jayvir Rathod
          </p>
          <p>Made in India</p>
        </div>
      </div>
    </footer>
  );
}
