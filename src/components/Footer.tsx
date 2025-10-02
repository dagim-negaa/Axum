import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo + About */}
        <div className="footer-logo">
          <img src="/a.png" alt="Axum Logo" />
          <p>Upgrade your projects with our modern equipment. Rent Now.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/services">Services</a>
          <a href="/projects">Projects</a>
          <a href="/contact">Contact</a>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>📍 928 Penmeadows Rd SE, Calgary AB T2A 3R2</p>
          <p>📞 +1 587-644-6279</p>
          <a href="/contact" className="contact-btn">Contact Us</a>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 Axum Construction | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
