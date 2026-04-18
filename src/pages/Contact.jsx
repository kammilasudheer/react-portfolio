import React from "react";
import "../styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-page">

      {/* HEADER */}
      <section className="contact-header">
        <h1>Contact Me</h1>
        <p>Feel free to reach out for collaborations or opportunities.</p>
      </section>

      {/* MAIN */}
      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>I’m always open to discussing new projects or job opportunities.</p>

          <div className="info">
            <p><strong>Email:</strong> kammilasudheer@gmail.com</p>
            <p><strong>Phone:</strong> +91 7013630859</p>
            <p><strong>Location:</strong> India</p>
          </div>

          <div className="socials">
            <a href="#">GitHub</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>

      </div>

    </div>
  );
};

export default Contact;