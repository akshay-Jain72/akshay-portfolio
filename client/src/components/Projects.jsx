import React from "react";
import "./Projects.css";

const projects = [
  {
    number: "01",
    title: "ChatSphere",
    category: "Real-Time Messaging",
    description:
      "A real-time chat application with personal and group conversations, online status, typing indicators, message receipts, media sharing, and audio/video calling.",
    tech: ["Next.js", "TypeScript", "Socket.IO", "PostgreSQL", "Prisma"],
    live: "https://chat-sphere-steel.vercel.app/",
    github: "https://github.com/akshay-Jain72/ChatSphere",
    accent: "cyan",
  },
  {
    number: "02",
    title: "Inventory Management",
    category: "Business Management",
    description:
      "A role-based inventory system to manage products, stock, purchases, sales, suppliers, and reports with separate admin, manager, and staff permissions.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    live: "https://inventory-management-system-seven-flax.vercel.app/",
    github: "https://github.com/akshay-Jain72/inventory-management-system",
    accent: "violet",
  },
  {
    number: "03",
    title: "Job Portal",
    category: "MERN Stack Application",
    description:
      "A job portal with Candidate, Recruiter, and Admin dashboards, job listings, applications, profile and resume management, and recruiter approval.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    live: "https://job-portal-woad-xi.vercel.app/",
    github: "https://github.com/akshay-Jain72/Job-Portal",
    accent: "pink",
  },
  {
    number: "04",
    title: "Travel Website",
    category: "Travel & Exploration",
    description:
      "A travel website that lets visitors explore destinations through a clean, responsive browsing experience.",
    tech: ["React.js", "JavaScript", "CSS"],
    live: "https://travel-website-roan-nine.vercel.app/",
    github: "https://github.com/akshay-Jain72/travel-website",
    accent: "orange",
  },
  {
    number: "05",
    title: "Sundarkand",
    category: "Spiritual Web Experience",
    description:
      "A devotional website centered around Sundarkand, designed to provide a simple and accessible online experience.",
    tech: ["React.js", "JavaScript", "CSS"],
    live: "https://sundarkand.vercel.app/",
    github: "https://github.com/akshay-Jain72/sundarkand",
    accent: "gold",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-background" aria-hidden="true">
        <span className="projects-glow projects-glow-one" />
        <span className="projects-glow projects-glow-two" />
        <span className="projects-grid-pattern" />
      </div>

      <div className="projects-inner">
        <header className="projects-heading">
          <span className="projects-kicker">
            <span className="kicker-line" />
            SELECTED WORK
            <span className="kicker-line" />
          </span>

          <h2>
            Projects that <span>make an impact.</span>
          </h2>

          <p>
            A collection of applications and web experiences built with
            curiosity, practical problem-solving, and modern technologies.
          </p>
        </header>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              className={`project-card accent-${project.accent}`}
              key={project.number}
              style={{ "--card-index": index }}
            >
              <div className="project-card-shine" aria-hidden="true" />

              <div className="project-card-content">
                <div className="project-card-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  <span className="project-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-tech-stack" aria-label="Technologies">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-card-footer">
                  <a
                    className="project-link project-link-primary"
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Live Demo</span>
                    <span className="project-link-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>

                  <a
                    className="project-link project-link-secondary"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Source Code</span>
                    <span className="project-link-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-bottom-note">
          <span className="note-dot" />
          <span>Designed, developed, and continuously improved.</span>
        </div>
      </div>
    </section>
  );
}

export default Projects;