import React from "react";

const Contact: React.FC = () => {
  return (
    <div>
      <section className="hero" style={{ background: "#f5f5f5", color: "#111" }}>
        <div className="hero-text">
          <h1>Contact Us</h1>
          <p>Send us a message or request a quote today!</p>
        </div>
      </section>

      <section className="contact">
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows={5} required />
          <button type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
};

export default Contact;
