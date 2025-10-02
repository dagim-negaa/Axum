import React from "react";
import "../App.css"; // adjust if App.css is in src/

const Services: React.FC = () => {
  return (
    <div className="services-page">
      {/* Page Hero */}
      <section className="hero">
        <div className="hero-text">
          <h1>Our Services</h1>
          <p>
            At Axum Construction, we provide a wide range of services tailored to your needs,
            ensuring high quality, efficiency, and reliability.
          </p>
        </div>
      </section>

      {/* Core Services */}
      <section className="services-section">
        <div className="services-content">
          <div className="services-text">
            <h2>Core Services</h2>
            <ul className="services-list">
              <li>
                <h4>Full Basement Construction</h4>
                <p>
                  End-to-end basement projects for residential and commercial properties,
                  including excavation, foundation, framing, insulation, and finishing.
                </p>
              </li>
              <li>
                <h4>Landscape Construction</h4>
                <p>
                  Expertly designed and built stairs, walkways, driveways, and patio areas to
                  enhance curb appeal and functionality.
                </p>
              </li>
              <li>
                <h4>General Construction Works</h4>
                <p>
                  Comprehensive solutions including earthwork, concrete pouring, sewage system
                  installation, retaining walls, fencing, and structural repairs.
                </p>
              </li>
              <li>
                <h4>Design & Engineering Services</h4>
                <p>
                  Professional architectural and engineering design with free, no-obligation
                  estimates, ensuring your project is planned with precision.
                </p>
              </li>
              <li>
                <h4>Project Management</h4>
                <p>
                  Coordinating timelines, budgets, and quality control to deliver projects on
                  schedule and within cost.
                </p>
              </li>
              <li>
                <h4>Renovation & Remodeling</h4>
                <p>
                  Transforming existing spaces with modern designs and safe construction
                  practices.
                </p>
              </li>
            </ul>
          </div>
          <div className="services-img-frame">
            <img src="/core-services.png" alt="Core Services" />
          </div>
        </div>
      </section>

      {/* Specialized Services */}
      <section className="services-section reverse">
        <div className="services-content">
          <div className="services-img-frame">
            <img src="/specialized-services.png" alt="Specialized Services" />
          </div>
          <div className="services-text">
            <h2>Specialized Services</h2>
            <ul className="services-list">
              <li>
                <h4>Concrete Cutting & Structural Openings</h4>
                <p>
                  Precision cutting for installing new doors, windows, vents, and custom
                  openings.
                </p>
              </li>
              <li>
                <h4>Flooring, Ceiling & Finishing Works</h4>
                <p>
                  High-quality installation of tiles, hardwood, laminate, suspended ceilings,
                  and professional interior finishes.
                </p>
              </li>
              <li>
                <h4>Pedestrian Pathways & Garden Setup</h4>
                <p>
                  Designing and building safe, attractive walkways, landscaped gardens, and
                  green spaces.
                </p>
              </li>
              <li>
                <h4>Custom Retaining Walls & Decorative Landscaping</h4>
                <p>
                  Functional retaining structures combined with decorative elements for
                  long-lasting beauty.
                </p>
              </li>
              <li>
                <h4>Outdoor Living Spaces</h4>
                <p>
                  Custom-built decks, pergolas, and seating areas for residential and
                  commercial outdoor environments.
                </p>
              </li>
              <li>
                <h4>Fencing & Security Barriers</h4>
                <p>
                  Installation of durable fencing, gates, and privacy screens for safety and
                  style.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
