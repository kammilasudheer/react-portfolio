import React from "react";
import "../styles/Home.css";
import image from "../assets/myimages/myimage.jpeg"

const Home = () => {
  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <h1>Hi, I'm <span>Sudheer</span></h1>
          <h2>Full Stack Developer</h2>
          <p>I build modern web applications using React & Java.</p>
          <button>Download Resume</button>
        </div>

        <div className="hero-img">
          <img src={image} alt="profile" />
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <h2>About Me</h2>
        <p>
          I'm a Computer Science graduate passionate about building scalable web
          applications. I love working with React, Java, and modern technologies.
        </p>
      </section>

      {/* SKILLS */}
      <section className="section">
        <h2>Skills</h2>
        <div className="card-container">
          <div className="card">HTML</div>
          <div className="card">CSS</div>
          <div className="card">JavaScript</div>
          <div className="card">React</div>
          <div className="card">Java</div>
          <div className="card">SQL</div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section">
        <h2>Education</h2>
        <div className="card-container">
          <div className="card">
            <h3>B.Tech - CSE</h3>
            <p>Godavari institute of engineering and technology College</p>
            <span>2023 - 2026</span>
          </div>

          <div className="card">
            <h3>Diploma - CME</h3>
            <p>Giet Polytechnic College</p>
            <span>2020 - 2023</span>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section">
        <h2>Projects</h2>
        <div className="card-container">

          <div className="card">
            <h3>Online Travel and Tourism managment system</h3>
            <p>Explore Destination and book titckets</p>
            <span>Tech:Html,Css,JavaScript,java,mysql</span>
          </div>

          <div className="card">
            <h3>Blood Donation webApplication</h3>
            <p>Find nearby donors easily</p>
            <span>Tech:Html,Css,JavaScript,java,mysql</span>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;