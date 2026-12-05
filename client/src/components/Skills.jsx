import React from "react";
import "./Skills.css";

const skillData = [
  {
    number: "01",
    category: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "React Hooks",
      "Responsive Web Design",
    ],
  },
  {
    number: "02",
    category: "Backend Development",
    description: "Creating APIs and server-side application logic.",
    skills: ["Node.js", "Express.js", "REST APIs", "Socket.IO", "C#", "ASP.NET"],
  },
  {
    number: "03",
    category: "Database & ORM",
    description: "Working with databases and data access tools.",
    skills: ["MongoDB", "Mongoose", "PostgreSQL", "Prisma ORM", "SQL Server", "SQLite"],
  },
  {
    number: "04",
    category: "Authentication & Security",
    description: "Implementing secure access and role-based permissions.",
    skills: ["JWT", "bcrypt", "Role-Based Access Control"],
  },
  {
    number: "05",
    category: "Tools & Platforms",
    description: "Tools I use to build, test, and manage applications.",
    skills: ["Git", "GitHub", "VS Code", "Thunder Client"],
  },
  {
    number: "06",
    category: "Deployment",
    description: "Deploying applications and managing hosted services.",
    skills: ["Vercel", "Render", "Neon"],
  },
  {
    number: "07",
    category: "Mobile Development",
    description: "Building cross-platform mobile applications.",
    skills: ["Flutter", "Dart"],
  },
];

function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="skills-inner">
        <header className="skills-header">
          <span className="skills-eyebrow">
            <span className="skills-eyebrow-line" />
            WHAT I WORK WITH
          </span>

          <h2 className="skills-title">
            My <span>Skills</span>
          </h2>

          <p className="skills-subtitle">
            Technologies and tools I use to design, develop, and deploy
            full-stack applications.
          </p>
        </header>

        <div className="skills-grid">
          {skillData.map((group) => (
            <article className="skill-group" key={group.number}>
              <div className="skill-group-top">
                <span className="skill-number">{group.number}</span>
                <span className="skill-card-mark" aria-hidden="true">
                  ✦
                </span>
              </div>

              <h3 className="skill-category">{group.category}</h3>
              <p className="skill-description">{group.description}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;