import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <section id="home" className="home-section">
      <div className="home-content">
        <h1>Hi, I'm <span className="highlight">Srikanya chandu</span></h1>
        <h2>A Passionate Frontend Developer</h2>
        <p>
          I love building modern, responsive, and user-friendly web applications.
        </p>

        <div className="home-buttons">
          <Link to="/contact" className="btn primary">Contact Me</Link>
          <Link to="/projects" className="btn secondary">View Projects</Link>
        </div>
      </div>

      <div className="home-image">
        <img src="../images/s2.jpeg" alt="Srikanya" />
      </div>
    </section>
  );
}

export default Home;
