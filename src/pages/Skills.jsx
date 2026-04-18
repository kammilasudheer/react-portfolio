import React from "react";
import "../styles/Skills.css";

const Skills = () => {
  return (
    <div className="skills-page">

      {/* HEADER */}
      <section className="skills-header">
        <h1>My Skills</h1>
        <p>
          I specialize in building modern, scalable, and user-friendly web
          applications using a variety of technologies.
        </p>
      </section>

      {/* FRONTEND */}
      <section className="skills-section">
        <h2>Frontend Development</h2>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>React JS</h3>
            <p>Building dynamic UI with reusable components and hooks.</p>
            <div className="progress">
              <div className="progress-bar" style={{ width: "85%" }}></div>
            </div>
          </div>

          <div className="skill-card">
            <h3>JavaScript</h3>
            <p>Strong knowledge of ES6+, async programming, and DOM handling.</p>
            <div className="progress">
              <div className="progress-bar" style={{ width: "90%" }}></div>
            </div>
          </div>

          <div className="skill-card">
            <h3>HTML & CSS</h3>
            <p>Creating responsive layouts and modern UI designs.</p>
            <div className="progress">
              <div className="progress-bar" style={{ width: "95%" }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* BACKEND */}
      <section className="skills-section">
        <h2>Backend Development</h2>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Java</h3>
            <p>Building scalable backend systems with strong OOP concepts.</p>
            <div className="progress">
              <div className="progress-bar" style={{ width: "85%" }}></div>
            </div>
          </div>

          <div className="skill-card">
            <h3>JDBC</h3>
            <p>Connecting Java applications with databases efficiently.</p>
            <div className="progress">
              <div className="progress-bar" style={{ width: "80%" }}></div>
            </div>
          </div>

          <div className="skill-card">
            <h3>Servlets</h3>
            <p>Handling server-side logic and request-response lifecycle.</p>
            <div className="progress">
              <div className="progress-bar" style={{ width: "75%" }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* DATABASE & TOOLS */}
      <section className="skills-section">
        <h2>Database & Tools</h2>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>MySQL</h3>
            <p>Designing relational databases and writing optimized queries.</p>
            <div className="progress">
              <div className="progress-bar" style={{ width: "85%" }}></div>
            </div>
          </div>

          <div className="skill-card">
            <h3>Git & GitHub</h3>
            <p>Version control and collaborative development workflows.</p>
            <div className="progress">
              <div className="progress-bar" style={{ width: "80%" }}></div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Skills;