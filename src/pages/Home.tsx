import { useState, useEffect } from "react";

const Home = () => {
  const reasons = [
    {
      title: "Expertise & Innovation",
      text: "Modern methods and years of experience for reliable results.",
      img: "/choose1.png",
    },
    {
      title: "On-Time Delivery",
      text: "We value deadlines and deliver projects as promised.",
      img: "/choose2.png",
    },
    {
      title: "Quality Assurance",
      text: "Committed to the highest standards in every detail.",
      img: "/choose3.png",
    },
    {
      title: "Reliable Partnership",
      text: "We work closely with clients to bring visions to life.",
      img: "/choose4.png",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % reasons.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + reasons.length) % reasons.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="home-hero">
        <video className="hero-video" autoPlay loop muted playsInline>
          <source src="/home-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="overlay">
          <div className="hero-content">
            <h1>
              WELCOME TO <span>Construct</span>
            </h1>
            <h2>Your Partner in Building Excellence</h2>
            <p>
              Axum Construction and Machineries blends innovation with expertise.
              We deliver projects on time, within budget, and with uncompromised quality.
            </p>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US SLIDER ===== */}
      <section className="why-choose-us">
        <h2>Why Choose Us</h2>
        <div className="slider">
          <button className="prev" onClick={prevSlide}>
            &#10094;
          </button>

          <div className="slide">
            <img src={reasons[current].img} alt={reasons[current].title} />
            <div className="slide-text">
              <h3>{reasons[current].title}</h3>
              <p>{reasons[current].text}</p>
            </div>
          </div>

          <button className="next" onClick={nextSlide}>
            &#10095;
          </button>
        </div>
      </section>
    </>
  );
};

export default Home;
