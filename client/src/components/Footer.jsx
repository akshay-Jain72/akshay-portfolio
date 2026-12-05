import React from "react";
import "./Footer.css";

const navigationLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Education", href: "#education" },
  { label: "Internships", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const projectLinks = [
  {
    name: "ChatSphere",
    live: "https://chat-sphere-steel.vercel.app/",
    source: "https://github.com/akshay-Jain72/ChatSphere",
  },
  {
    name: "Inventory Management",
    live: "https://inventory-management-system-seven-flax.vercel.app/",
    source: "https://github.com/akshay-Jain72/inventory-management-system",
  },
  {
    name: "Job Portal",
    live: "https://job-portal-woad-xi.vercel.app/",
    source: "https://github.com/akshay-Jain72/Job-Portal",
  },
  {
    name: "Travel Website",
    live: "https://travel-website-roan-nine.vercel.app/",
    source: "https://github.com/akshay-Jain72/travel-website",
  },
  {
    name: "Sundarkand",
    live: "https://sundarkand.vercel.app/",
    source: "https://github.com/akshay-Jain72/sundarkand",
  },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-logo" href="#about" aria-label="Akshay Jain — back to top">
              <span className="footer-logo-mark">AJ</span>
              <span className="footer-logo-name">
                Akshay <span>Jain</span>
              </span>
            </a>

            <p className="footer-tagline">
              Full Stack Developer crafting responsive, user-friendly web
              applications and digital experiences.
            </p>

            <a className="footer-contact-link" href="#contact">
              Let’s connect <span aria-hidden="true">↗</span>
            </a>
          </div>

          <nav className="footer-column" aria-label="Portfolio navigation">
            <h3>Explore</h3>
            <ul>
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-column footer-projects">
            <h3>Projects</h3>
            <ul>
              {projectLinks.map((project) => (
                <li key={project.name}>
                  <a
                    className="footer-project-name"
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.name}
                    <span aria-hidden="true">↗</span>
                  </a>

                  <a
                    className="footer-source-link"
                    href={project.source}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View source code
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Akshay Jain. All rights reserved.</p>

          <a className="footer-back-top" href="#about">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;