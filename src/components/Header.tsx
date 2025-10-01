import React from "react";
import { NavLink } from "react-router-dom";

const Header: React.FC = () => {
  return (
    <header>
      <h1>
        <NavLink to="/" style={{ display: "flex", alignItems: "center" }}>
          <img
            src="/a.png"
            alt="Axum Logo"
            style={{ height: "50px", marginRight: "10px" }}
          />
          Axum Construction
        </NavLink>
      </h1>
      <nav>
        <ul>
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/services">Services</NavLink></li>
          <li><NavLink to="/projects">Projects</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
