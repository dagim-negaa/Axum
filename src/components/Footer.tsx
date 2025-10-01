import React from "react";

const Footer: React.FC = () => {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-logo">
          <img src="/a.png" alt="Axum Logo" />
          <p>Upgrade your projects with our modern equipment. Rent Now.</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/services">Services</a>
          <a href="/projects">Projects</a>
          <a href="/contact">Contact</a>
        </div>
      </div>
      <div className="footer-bottom">
        © 2025 Axum Construction | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
