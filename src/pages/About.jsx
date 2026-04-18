import React from "react";
import "../styles/About.css";

const About = () => {
  return (
    <div className="about-page">

      {/* HEADER */}
      <section className="about-header">
        <h1>About Me</h1>
        <p>Get to know more about me, my journey, and what I do.</p>
      </section>

      {/* MAIN SECTION */}
      <section className="about-main">
        <div className="about-img">
          <img src="https://via.placeholder.com/300" alt="profile" />
        </div>

        <div className="about-content">
          <h2>Hello, I'm Sudheer 👋</h2>
          <h3>Full Stack Developer</h3>

          <p>
            I'm a passionate Computer Science graduate with strong skills in
            building modern web applications. I specialize in React for frontend
            and Java for backend development.
          </p>

          <p>
            I enjoy solving real-world problems, creating user-friendly designs,
            and continuously learning new technologies.
          </p>

          <button>Download Resume</button>
        </div>
      </section>

      {/* OBJECTIVE */}
      <section className="about-section">
        <h2>Career Objective</h2>
        <p>
          To work in a challenging environment where I can utilize my skills and
          grow as a full-stack developer while contributing to organizational success.
        </p>
      </section>

      {/* STRENGTHS */}
      <section className="about-section">
        <h2>My Strengths</h2>

        <div className="strengths-grid">
          <div className="strength-card">Problem Solving</div>
          <div className="strength-card">Quick Learner</div>
          <div className="strength-card">Team Collaboration</div>
          <div className="strength-card">Adaptability</div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="about-section">
        <h2>My Journey</h2>
        <p>
          I started my journey in Computer Science with curiosity about how
          applications work. Over time, I developed skills in frontend and backend
          technologies and built multiple projects like an online bookstore and
          a blood donation app.
        </p>
      </section>

      {/* PERSONAL INFO */}
      <section className="about-section">
        <h2>Personal Details</h2>

        <div className="info-grid">
          <p><strong>Name:</strong> Sudheer</p>
          <p><strong>Email:</strong> yourmail@gmail.com</p>
          <p><strong>Location:</strong> India</p>
          <p><strong>Degree:</strong> B.Tech CSE</p>
        </div>
      </section>

    </div>
  );
};

export default About;