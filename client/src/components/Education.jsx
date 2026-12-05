import React from "react";
import "./Education.css";

const educationData = [
  {
    year: "2022 – 2026",
    level: "Bachelor’s Degree",
    title: "B.Tech — Computer Science Engineering",
    institute: "SS College of Engineering, Umarda, Udaipur",
    description:
      "Completed graduation with a foundation in computer science and a focus on software and web application development.",
    status: "Graduated",
    icon: "🎓",
  },
  {
    year: "2022",
    level: "Senior Secondary",
    title: "Class 12th — Science (PCM)",
    institute: "Govt. Senior Secondary School, Bankora, Dungarpur",
    description:
      "Completed senior secondary education with Physics, Chemistry, and Mathematics.",
    status: "Passed",
    icon: "📘",
  },
  {
    year: "2020",
    level: "Secondary",
    title: "Class 10th",
    institute: "Vidyaniketan Secondary School, Bankora",
    description:
      "Completed secondary school education and built a strong academic foundation.",
    status: "Passed",
    icon: "📚",
  },
];

function Education() {
  return (
    <section id="education" className="education-section">
      <div className="education-container">
        <div className="education-heading">
          <span className="education-eyebrow">MY ACADEMIC JOURNEY</span>
          <h2>
            Education <span>& Learning</span>
          </h2>
          <p>
            The academic foundation behind my journey in software development.
          </p>
        </div>

        <div className="education-timeline">
          {educationData.map((edu, index) => (
            <article className="education-card" key={edu.title}>
              <div className="education-marker">
                <span>{edu.icon}</span>
              </div>

              <div className="education-card-content">
                <div className="education-card-top">
                  <span className="education-year">{edu.year}</span>
                  <span className="education-status">
                    <span className="status-dot" />
                    {edu.status}
                  </span>
                </div>

                <span className="education-level">{edu.level}</span>
                <h3>{edu.title}</h3>
                <h4>{edu.institute}</h4>
                <p>{edu.description}</p>
              </div>

              <span className="education-index">
                {String(index + 1).padStart(2, "0")}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;