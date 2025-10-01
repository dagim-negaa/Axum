import React from "react";

const Projects: React.FC = () => {
  return (
    <div>
      <section className="hero" style={{ background: "#f5f5f5", color: "#111" }}>
        <div className="hero-text">
          <h1>Our Projects</h1>
          <p>Explore some of the projects we have successfully completed with quality and precision.</p>
        </div>
      </section>

      <section>
        <div className="grid">
          <div className="card">
            <img src="https://picsum.photos/400/300?random=1" alt="Residential Complex"/>
            <div className="card-content">
              <h3>Residential Complex</h3>
              <p>Modern apartments with eco-friendly design and sustainable materials.</p>
            </div>
          </div>
          <div className="card">
            <img src="https://picsum.photos/400/300?random=2" alt="Commercial Building"/>
            <div className="card-content">
              <h3>Commercial Building</h3>
              <p>High-rise office buildings built with precision and safety standards.</p>
            </div>
          </div>
          <div className="card">
            <img src="https://picsum.photos/400/300?random=3" alt="Industrial Facility"/>
            <div className="card-content">
              <h3>Industrial Facility</h3>
              <p>Custom-designed industrial warehouses and production facilities.</p>
            </div>
          </div>
          <div className="card">
            <img src="https://picsum.photos/400/300?random=4" alt="Parks & Landscape"/>
            <div className="card-content">
              <h3>Parks & Landscape</h3>
              <p>Beautiful outdoor spaces and green landscapes for public enjoyment.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
