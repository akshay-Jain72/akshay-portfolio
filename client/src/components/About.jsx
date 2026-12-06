import React from "react";
import "./About.css";

import resume from "../assets/certificates/Akshay_Jain_Resume.pdf";

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        {/* Left: About content */}
        <div className="about-content">
          <span className="about-label">
            <span className="about-label-dot" />
            GET TO KNOW ME
          </span>

          <h2 className="about-heading">
            About <span>Me</span>
          </h2>

          <h3 className="about-intro">
            Hi, I'm <span>Akshay Jain</span>
          </h3>

          <p className="about-role">
            Full Stack Developer <span>·</span> MERN Stack Developer
          </p>

          <p className="about-description">
            I am a Computer Science Engineering graduate passionate about
            building responsive, user-friendly web applications. I enjoy
            turning ideas into practical digital solutions using modern
            frontend and backend technologies.
          </p>

          <p className="about-description">
            I have hands-on experience developing full-stack applications,
            integrating REST APIs, implementing authentication, and working
            with databases. I’m always eager to learn, solve problems, and
            build products that deliver a great user experience.
          </p>

          <div className="about-highlights">
            <div className="about-highlight">
              <span className="about-highlight-icon" aria-hidden="true">
                &lt;/&gt;
              </span>
              <div>
                <strong>Full Stack</strong>
                <span>Web Development</span>
              </div>
            </div>

            <div className="about-highlight">
              <span className="about-highlight-icon" aria-hidden="true">
                ✦
              </span>
              <div>
                <strong>Always Learning</strong>
                <span>Building Better Solutions</span>
              </div>
            </div>
          </div>

          <div className="about-buttons">
            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="about-btn about-btn-primary"
            >
              View Resume
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href={resume}
              download="Akshay-Jain-Resume.pdf"
              className="about-btn about-btn-secondary"
            >
              Download Resume
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        {/* Right: Decorative tech card */}
        <div className="about-visual" aria-hidden="true">
          <div className="about-visual-glow" />

          <div className="about-orbit about-orbit-one" />
          <div className="about-orbit about-orbit-two" />

          <div className="about-tech-card">
            <div className="about-card-top">
              <span className="about-card-status">
                <span />
                AVAILABLE TO BUILD
              </span>
              <span className="about-card-dots">•••</span>
            </div>

            <div className="about-code-icon">&lt;/&gt;</div>

            <p className="about-card-kicker">DEVELOPER MINDSET</p>
            <h4>
              Turning ideas into
              <span> real-world solutions.</span>
            </h4>

            <div className="about-card-divider" />

            <div className="about-card-bottom">
              <span>Plan</span>
              <i />
              <span>Build</span>
              <i />
              <span>Improve</span>
            </div>
          </div>

          <span className="about-floating about-floating-react">React</span>
          <span className="about-floating about-floating-node">Node.js</span>
          <span className="about-floating about-floating-mongo">MongoDB</span>
          <span className="about-floating about-floating-next">Next.js</span>
        </div>
      </div>
    </section>
  );
}

export default About;