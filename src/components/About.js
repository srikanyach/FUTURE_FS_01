
import React from "react";
import "./About.css";


function About() {
  return (
    <section className="about-section">
      <div className="about-container">
     
        <div className="about-image">
          <img src="../images/s2.jpeg" alt="Professional Profile" />
        </div>

        <div className="about-content">
          <h2 className="section-heading">Professional Overview</h2>
          <p className="about-description">
            Hardworking and passionate web development enthusiast with strong
            organizational skills, eager to secure an entry-level developer
            position. Recognized for reliability, adaptability, and a swift
            capacity to learn and apply emerging technologies. Proven ability to
            lead projects from inception to delivery while contributing to team
            and organizational growth.
          </p>

         
          <div className="competency-container">
            <h3 className="competency-heading">Core Competencies</h3>
            <div className="competency-list">
              <span className="competency-badge">HTML5</span>
              <span className="competency-badge">CSS</span>
              <span className="competency-badge">JavaScript</span>
              <span className="competency-badge">React.js</span>
              <span className="competency-badge">Git & GitHub</span>
            </div>
          </div>

        <div className="strengths-section">
        <h2 className="section-title">Strengths</h2>
        <div className="strengths-grid">
          <div className="strength-card">Team Collaboration</div>
          <div className="strength-card">Problem Solving</div>
          <div className="strength-card">Quick Learner</div>
          <div className="strength-card">Adaptability</div>
        </div>
      </div>
        </div>
      </div>
    </section>
  );
}

export default About;
