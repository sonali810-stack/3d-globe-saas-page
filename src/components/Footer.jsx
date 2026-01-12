import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo-mark">N</div>
          <div>
            <p className="footer-title">NexusFlow Global Cloud</p>
            <p className="footer-subtitle">Secure, real‑time global SaaS infrastructure.</p>
          </div>
        </div>

        <div className="footer-links">
          <div>
            <p className="footer-heading">Product</p>
            <Link to="/features">Features</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/about">Why NexusFlow</Link>
          </div>
          <div>
            <p className="footer-heading">Company</p>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <p className="footer-heading">Legal</p>
            <a href="#!">Privacy</a>
            <a href="#!">Terms</a>
          </div>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} NexusFlow Technologies. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

