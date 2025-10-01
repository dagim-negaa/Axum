import React from "react";

const About: React.FC = () => {
  return (
    <div>
      <section className="hero" style={{ background: "#f5f5f5", color: "#111" }}>
        <div className="hero-text">
          <h1>About Axum Construction</h1>
          <p>
            Axum Construction & Machineries has been a leader in innovative construction solutions, providing sustainable and high-quality services for residential, commercial, and industrial projects.
          </p>
        </div>
      </section>

      <section>
        <h2>Our Mission</h2>
        <p style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          Our mission is to deliver excellence, safety, and reliability in every project, while continuously innovating and adopting eco-friendly construction methods.
        </p>
      </section>

      <section>
        <h2>Our Vision</h2>
        <p style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          To be the most trusted construction company in Ethiopia, recognized for quality, innovation, and customer satisfaction.
        </p>
      </section>
    </div>
  );
};

export default About;
