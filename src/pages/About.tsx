import React from "react";
import "../App.css";
 // global styles

const About: React.FC = () => {
  return (
    <div className="about-page">
      {/* ===== HERO SECTION ===== */}
      <section className="hero">
        <h1>About Axum Construction</h1>
        <p>
          With years of expertise in the construction industry, Axum Construction & Machineries 
          has delivered countless projects admired for their quality, timeliness, and innovation. 
          We take pride in turning visions into reality with professionalism and trust.
        </p>
      </section>

      {/* ===== MANAGER SECTION ===== */}
      <section className="manager">
        <div className="manager-img-frame">
          <div className="frame"></div>
          <img src="/manager.png" alt="Manager" className="manager-img" />
        </div>

        <div className="manager-info">
          <h2>Meet Our General Manager</h2>
          <p>
            Abiy Aberha, our General Manager, brings decades of experience in construction 
            management. His leadership emphasizes precision, efficiency, and teamwork. 
            With a passion for innovation and client satisfaction, he has successfully guided 
            projects that stand as benchmarks of quality and trust in the industry.
          </p>

          {/* Contact Grid */}
          <div className="contact-grid">
            <div className="contact-card">
              <span className="icon">📞</span>
              <div>
                <p className="label">Phone</p>
                <p className="value">+1 587-644-6279</p>
              </div>
            </div>
            <div className="contact-card">
              <span className="icon">✉️</span>
              <div>
                <p className="label">Email</p>
                <p className="value">abyalemchian@gmail.com</p>
              </div>
            </div>
            <div className="contact-card full">
              <span className="icon">📍</span>
              <div>
                <p className="label">Address</p>
                <p className="value">928 Penmeadows Rd SE, Calgary AB T2A 3R2</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MISSION SECTION ===== */}
      <section className="mission">
        <h2>Our Mission</h2>
        <p>
          To deliver excellence, safety, and reliability in every project we undertake. 
          We are committed to adopting eco-friendly construction methods while embracing 
          innovation and modern technology.
        </p>
        <ul>
          <li>Ensure top-quality craftsmanship in all our projects</li>
          <li>Promote sustainability with green construction practices</li>
          <li>Prioritize client satisfaction and trust</li>
          <li>Maintain the highest safety standards</li>
        </ul>
      </section>

      {/* ===== VISION SECTION ===== */}
      <section className="vision">
        <h2>Our Vision</h2>
        <p>
          To be the most trusted and innovative construction company in Ethiopia and abroad. 
          We strive to set the benchmark for quality, customer care, and sustainable development.
        </p>
        <ul>
          <li>Expand our impact across international markets</li>
          <li>Lead in adopting advanced construction technologies</li>
          <li>Foster long-term partnerships with clients and communities</li>
          <li>Be recognized for innovation and integrity</li>
        </ul>
      </section>
    </div>
  );
};

export default About;
