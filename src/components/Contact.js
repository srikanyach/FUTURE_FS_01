import React from "react";
import "./Contact.css";


function Contact() {
  return (
    <div className="contact-container">
    <section id="contact" className="contact-section">
      <h2 className="contact-heading">Get in Touch</h2>
      <p className="contact-text">
        I’d love to connect with you! Feel free to reach out for opportunities,
        collaborations, or just a friendly hello.
      </p>

      <div className="contact-details">
        <p><strong>Email:</strong> srikanya515.chandu@gmail.com</p>
        <p><strong>Phone:</strong> +91-9346432794</p>
        <p><strong>Location:</strong> palanadu, India</p>
      </div>

      <div className="contact-actions">
        <a href="srikanya515.chandu@gmail.com" className="contact-btn">
          Send Email
        </a>
        <a href="https://drive.google.com/file/d/1M2VDYxARwESVhVdZo2G-ansLKod2LsA0/view?usp=sharing" download className="contact-btn resume-btn">
          Download Resume
        </a>
        
      </div>
      <div className="thanku-image">
        <img src="../images/thanku.jpeg"></img>
      </div>
    </section>
    </div>
  );
}

export default Contact;
