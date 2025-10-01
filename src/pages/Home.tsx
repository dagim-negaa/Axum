import React from "react";

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Building With Excellence</h1>
          <p>
            Axum Construction & Machineries - delivering innovation, safety, and sustainable solutions for every project.
          </p>
          <a href="/contact" className="btn-primary">Get in Touch</a>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="whychoose">
        <h2>Why Choose Us</h2>
        <div className="why-icons">
          <div className="why-item"><div className="icon">🏗️</div><h3>Expertise</h3><p>18+ years delivering high-quality projects.</p></div>
          <div className="why-item"><div className="icon">⚡</div><h3>Efficiency</h3><p>On-time delivery with modern equipment.</p></div>
          <div className="why-item"><div className="icon">✅</div><h3>Reliability</h3><p>Trusted for safety and customer satisfaction.</p></div>
          <div className="why-item"><div className="icon">🌍</div><h3>Sustainability</h3><p>Eco-friendly methods protecting tomorrow.</p></div>
        </div>
      </section>

      {/* Commitment */}
      <section className="commitment">
        <h2>Commitment to Excellence</h2>
        <p>
          At Axum Construction, our commitment to excellence and customer satisfaction drives us to deliver outstanding results on every project.
        </p>
      </section>
    </div>
  );
};

export default Home;
