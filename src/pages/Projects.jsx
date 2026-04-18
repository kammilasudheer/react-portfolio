import React from "react";
import "../styles/Projects.css";

const Projects = () => {
  const projectData = [
    {
      title: "Online Book Store",
      desc: "A full-stack web app to buy and sell books with authentication and database integration.",
      tech: ["React", "Java", "MySQL"],
      img: "https://via.placeholder.com/400",
      github: "#",
      live: "#",
    },
    {
      title: "Blood Donation App",
      desc: "Mobile app to connect blood donors with patients based on location and blood group.",
      tech: ["React Native", "Firebase"],
      img: "https://via.placeholder.com/400",
      github: "#",
      live: "#",
    },
    {
      title: "Portfolio Website",
      desc: "Personal portfolio website to showcase skills, projects, and achievements.",
      tech: ["React", "CSS"],
      img: "https://via.placeholder.com/400",
      github: "#",
      live: "#",
    },
  ];

  return (
    <div className="projects-page">

      {/* HEADER */}
      <section className="projects-header">
        <h1>My Projects</h1>
        <p>Here are some of the projects I’ve worked on.</p>
      </section>

      {/* PROJECT GRID */}
      <div className="projects-grid">
        {projectData.map((proj, index) => (
          <div className="project-card" key={index}>

            {/* IMAGE */}
            <div className="project-img">
              <img src={proj.img} alt="project" />

              {/* OVERLAY */}
              <div className="overlay">
                <a href={proj.github} target="_blank">GitHub</a>
                <a href={proj.live} target="_blank">Live</a>
              </div>
            </div>

            {/* CONTENT */}
            <div className="project-content">
              <h3>{proj.title}</h3>
              <p>{proj.desc}</p>

              <div className="tech">
                {proj.tech.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Projects;