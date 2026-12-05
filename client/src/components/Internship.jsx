import React from "react";
import "./Internship.css";

const internshipData = [
  {
    number: "01",
    role: "Mobile App Developer Intern",
    company: "Alphaloop IT Pvt Ltd",
    location: "Udaipur, Rajasthan",
    duration: "Oct 2025 – Jan 2026",
    type: "Mobile Development",
    tech: ["Flutter", "Dart", "Android Studio", "SQLite", "REST APIs"],
    points: [
      "Developed cross-platform mobile application features using Flutter and Dart.",
      "Integrated APIs and SQLite to support data handling and offline functionality.",
      "Contributed to an AI Travel Planner project, including UI improvements, CRUD operations, and bug fixing.",
    ],
  },
  {
    number: "02",
    role: "Software Development Intern",
    company: "Newline Infotech Pvt Ltd",
    location: "Udaipur, Rajasthan",
    duration: "Apr 2025 – Sep 2025",
    type: "Software Development",
    tech: ["C#", "ASP.NET", "SQL Server", "JavaScript"],
    points: [
      "Worked on web application development using C# and ASP.NET.",
      "Created and maintained SQL Server database queries and application data.",
      "Assisted with debugging, resolving issues, and improving application functionality.",
    ],
  },
];

function Internship() {
  return (
    <section id="experience" className="internship">
      <div className="internship-inner">
        <header className="internship-header">
          <span className="internship-eyebrow">
            <span className="internship-eyebrow-dot" />
            WHERE I’VE LEARNED & BUILT
          </span>

          <h2 className="internship-title">
            Experience <span>&</span> Internships
          </h2>

          <p className="internship-subtitle">
            Practical experience, real projects, and continuous learning
            through industry internships.
          </p>
        </header>

        <div className="internship-timeline">
          {internshipData.map((item) => (
            <article className="internship-item" key={item.number}>
              <div className="internship-marker">
                <span>{item.number}</span>
              </div>

              <div className="internship-card">
                <div className="internship-card-top">
                  <div>
                    <span className="internship-type">{item.type}</span>
                    <h3>{item.role}</h3>
                    <h4>{item.company}</h4>
                    <p className="internship-location">{item.location}</p>
                  </div>

                  <span className="internship-duration">
                    {item.duration}
                  </span>
                </div>

                <div className="internship-divider" />

                <ul className="internship-points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="internship-tech">
                  <span className="internship-tech-label">TECH STACK</span>
                  <div className="internship-tech-list">
                    {item.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Internship;