import React from "react";
import "../App.css";

const Contact: React.FC = () => {
  return (
    <div className="contact-page">
      {/* ===== HEADER ===== */}
      <section className="contact-header gradient-hero">
        <h1>Contact Us</h1>
        <p>Send us a message or request a quote today!</p>
      </section>

      {/* ===== VIDEO + INFO ROW ===== */}
      <section className="contact-row">
        {/* Left side video */}
        <div className="video-container">
          <video className="contact-video" autoPlay loop muted playsInline>
            <source src="/contact-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Right side info */}
        <div className="contact-info">
          <h2>Meet Our General Manager</h2>
          <p>
            Abiy Aberha, our General Manager, brings decades of experience in construction
            management. His leadership emphasizes precision, efficiency, and teamwork.
            With a passion for innovation and client satisfaction, he has successfully guided
            projects that stand as benchmarks of quality and trust in the industry.
          </p>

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

      {/* ===== FORM UNDER ALL ===== */}
      <section className="form-section">
        <div className="form-container">
          <h2>Get In Touch</h2>
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows={5} required />
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
