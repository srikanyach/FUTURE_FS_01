import React from "react";
import "./Projects.css";

function Projects() {
  const projects = [
       {
        id: 1,
        title: 'add-to-cart',
        description: 'Add to Cart application provides essential e-commerce functionality. It allows users to browse products, add desired items to a virtual shoppingcart, and manage quantities.The cart dynamically calculates the total cost, offering a clear summary before checkout.This system is fundamental for online retail and food delivery services.',
        image: '../images/cart.jpeg',
        techStack: ['Html', 'CSS ', 'js'],
       
        githubLink: 'https://srikanya515.github.io/ADD-TO-CART/',
    },
    {
        id: 2,
        title: 'senior citizens for free bus',
        description: 'My aim is to build special buses for old people because they often struggle to stand during journeys from their source to their destination. These ol..hhVBXBNso, give heading dedicated buses would provide comfortable seating and improved like soft skills or hard skills like accessibility, ensuring a safer and more dignified travel experience for the seniors.',
        image: '../images/oldman.jpeg', // Placeholder image
        techStack: ['Html', 'css', 'js'],
       
        githubLink: 'https://srikanyach.github.io/OldmanFreeBus/',
    },
    {
        id: 3,
        title: 'Drums project',
        description: 'I am creating an interactive drum project using event listeners in JavaScript. Each drum sound is triggered when the user clicks a button or presses a specific key. The event listener captures the user  action and plays the corresponding audio file. This makes the project engaging and responsive, just like playing a real drum set. It iss a fun way to combine coding with music using simple web technologies',
        image: '../images/drums.jpeg', // Placeholder image
        techStack: ['HTML', 'CSS', 'JavaScript'],
       
        githubLink: 'https://srikanyach.github.io/Drums-kit/',
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.image} className={"project-image"}/>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.githubLink} target="_blank" rel="noreferrer" className="btn">
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
