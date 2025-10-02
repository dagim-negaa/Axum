import React, { useEffect, useState } from "react";
import "../App.css"; // adjust path if needed

const Projects: React.FC = () => {
  // Animated stats
  const [clients, setClients] = useState(0);
  const [projects, setProjects] = useState(0);
  const [uptime, setUptime] = useState(0);
  const [awards, setAwards] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setClients((prev) => (prev < 1200 ? prev + 20 : 1200));
      setProjects((prev) => (prev < 140 ? prev + 2 : 140));
      setUptime((prev) => (prev < 89 ? prev + 1 : 89));
      setAwards((prev) => (prev < 18 ? prev + 1 : 18));
    }, 40);
    return () => clearInterval(interval);
  }, []);

  // showcase images from public folder
  const showcaseImages = [
    "/images/showcase1.jpg",
    "/images/showcase2.jpg",
    "/images/showcase3.jpg",
    "/images/showcase4.jpg",
    "/images/showcase5.jpg",
    "/images/showcase6.jpg",
  ];

  return (
    <div className="projects-page">
      {/* Hero */}
      <section className="hero gradient-hero">
        <div className="hero-text">
          <h1>Our Projects</h1>
          <p>
            Explore some of the projects we have successfully completed with
            quality and precision.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stat-box">
          <h2>{clients}+</h2>
          <p>Happy Clients</p>
        </div>
        <div className="stat-box">
          <h2>{projects}+</h2>
          <p>Projects Completed</p>
        </div>
        <div className="stat-box">
          <h2>{uptime}%</h2>
          <p>Uptime</p>
        </div>
        <div className="stat-box">
          <h2>{awards}+</h2>
          <p>Built Awards</p>
        </div>
      </section>

      {/* Projects Grid */}
      <section>
        <div className="grid">
          <div className="card">
            <div className="img-frame">
              <img src="/images/showcase5.jpg" alt="Residential Complex" />
            </div>
            <div className="card-content">
              <h3>Floor Repair Vinly Laying Work</h3>
              <p>
                This work involves repairing damaged or uneven flooring surfaces and applying a durable vinyl finish.
              </p>
            </div>
          </div>

          <div className="card">
            <div className="img-frame">
              <img src="/images/showcase6.jpg" alt="Commercial Building" />
            </div>
            <div className="card-content">
              <h3>Insulation for soundproofing</h3>
              <p>
                This work focuses on reducing noise transmission between rooms or floors by applying specialized insulation materials.
              </p>
            </div>
          </div>

          <div className="card">
            <div className="img-frame">
              <img src="/images/showcase7.jpg" alt="Industrial Facility" />
            </div>
            <div className="card-content">
              <h3>Plumber and electrical wiring</h3>
              <p>
                Plumbing: Installing and maintaining pipes, fixtures, and systems for water supply, drainage, and sanitation.
Electrical Wiring: Installing electrical cables, outlets, switches, and circuits to provide safe and functional power throughout a building.
              </p>
            </div>
          </div>

          <div className="card">
            <div className="img-frame">
              <img src="/images/showcase8.jpg" alt="Parks & Landscape" />
            </div>
            <div className="card-content">
              <h3>Drywall installation work</h3>
              <p>
                The process of installing gypsum boards to create walls and ceilings. It includes measuring, cutting, 
                fastening panels, and finishing seams for a smooth, paint-ready surface.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Auto-Sliding Collage */}
      <section className="projects-gallery">
        <h2>Project Showcase</h2>
        <div className="slider">
          <div className="slide-track">
            {/* First set of images */}
            {showcaseImages.map((src, i) => (
              <div className="slide" key={`first-${i}`}>
                <img src={src} alt={`showcase-${i}`} />
              </div>
            ))}
            {/* Duplicate set for infinite loop */}
            {showcaseImages.map((src, i) => (
              <div className="slide" key={`dup-${i}`}>
                <img src={src} alt={`showcase-dup-${i}`} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
