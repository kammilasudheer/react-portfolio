import React from "react";
import "../styles/Education.css";

const Education = () => {
  return (
    <div className="education-page">

      {/* HEADER */}
      <section className="edu-header">
        <h1>Education</h1>
        <p>
          My academic journey and continuous learning path that shaped my technical skills.
        </p>
      </section>

      {/* TIMELINE */}
      <div className="timeline">

        {/* ITEM 1 */}
        <div className="timeline-item">
          <div className="timeline-content">
            <h2>B.Tech - Computer Science</h2>
            <h4>Giet Engineering College</h4>
            <span>2023 - 2026</span>
            <p>
              Focused on full-stack development, data structures, and software engineering.
            </p>
            <ul>
              <li>CGPA: 7.11+</li>
              <li>Worked on multiple real-time projects</li>
            </ul>
          </div>
        </div>

        {/* ITEM 2 */}
        <div className="timeline-item">
          <div className="timeline-content">
            <h2>Diploma(CME)</h2>
            <h4>Giet Polytechnic College</h4>
            <span>2020 - 2023</span>
            <p>
              Strong foundation in operating system, Dbms, and problem-solving.
            </p>
            <ul>
              <li>Percentage:73.4%</li>
            </ul>
          </div>
        </div>

        {/* ITEM 3 */}
        <div className="timeline-item">
          <div className="timeline-content">
            <h2>SSC</h2>
            <h4>Zp.High School</h4>
            <span>2019-2020</span>
            <p>Completed schooling with strong academic performance.</p>
            <ul>
              <li>GPA:7.7</li>
            </ul>
          </div>
        </div>

      </div>

      {/* CERTIFICATIONS */}
      <section className="cert-section">
        <h2>Certifications</h2>

        <div className="cert-grid">
          <div className="cert-card">
            <h3>Full Stack Development</h3>
            <p>Completed training in React, Java, and MySQL.</p>
          </div>

          <div className="cert-card">
            <h3>Java Programming</h3>
            <p>Strong understanding of OOP concepts and backend logic.</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Education;