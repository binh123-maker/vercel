import React from 'react';
import './Projects.css';

const projectData = [
  {
    title: "Men's Jewelry E-commerce",
    duration: "MAY 2025 - JUNE 2025",
    tech: ["Django", "HTML", "CSS", "JavaScript"],
    description: "Developed an e-commerce website for selling men's jewelry with shopping cart, user auth, and basic order management.",
    github: "https://github.com/binh123-maker/JewelryWeb"
  },
  {
    title: "Responsive Landing Pages",
    duration: "MAY 2025 - JULY 2025",
    tech: ["React", "Express.js", "MongoDB"],
    description: "Internship at COWI Group: Built component-based UIs and developed scalable backend APIs for real-world campaigns.",
    github: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects container">
      <h2 className="section-title">Nổi bật <span>Dự án.</span></h2>
      <div className="projects-grid">
        {projectData.map((project, index) => (
          <div key={index} className="project-card glass-card">
            <div className="project-header">
              <h3>{project.title}</h3>
              <span className="project-duration">{project.duration}</span>
            </div>
            <p className="project-desc">{project.description}</p>
            <div className="project-tech">
              {project.tech.map((t, idx) => (
                 <span key={idx} className="tech-badge">{t}</span>
              ))}
            </div>
            <div className="project-links">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">GitHub Repo</a>
              <a href="#" className="btn btn-primary btn-sm">Live Demo</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
