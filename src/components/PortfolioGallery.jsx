import React, { useState, useEffect } from "react";
import "./PortfolioGallery.css";

import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";
import project4 from "../assets/project4.png";
import project5 from "../assets/project5.png";
import project6 from "../assets/project6.png";

const projects = [
  {
    title: "Book a Bite",
    image: project1,
    description: "A mobile app to book tables, view menus, and order food easily.",
  },
  {
    title: "Medeciel",
    image: project2,
    description: "A web app for managing medical records and appointments.",
  },
  {
    title: "Learn It",
    image: project3,
    description: "An e-learning platform for watching courses and tracking progress.",
  },
  {
    title: "Calculator",
    image: project4,
    description: "A simple calculator app for basic math operations.",
  },
  {
    title: "YouTube Clone",
    image: project5,
    description: "A responsive video streaming site like YouTube.",
  },
  {
    title: "Notes Web App",
    image: project6,
    description: "A simple tool to write and save your notes online.",
  },
];

export default function PortfolioGallery() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const openModal = (project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <div className={`gallery-container ${animate ? "zoom-fade-in" : ""}`}>
      <h2 className="section-title">My Projects</h2>
      <div className="project-grid">
        {projects.map((project, index) => (
          <div
            className="project-card"
            key={index}
            onClick={() => openModal(project)}
          >
            <img src={project.image} alt={project.title} />
            <h3>{project.title}</h3>
          </div>
        ))}
      </div>

      {selectedProject && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={closeModal}>
              ✕
            </button>
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="modal-image"
            />
            <h3>{selectedProject.title}</h3>
            <p>{selectedProject.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
