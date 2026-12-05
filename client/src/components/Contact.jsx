import React from "react";
import "./Contact.css";

const contactItems = [
  {
    icon: "💬",
    title: "WhatsApp",
    detail: "Message me directly",
    action: "Send a message",
    href: "https://wa.me/917230953540?text=Hi%20Akshay%2C%20I%20visited%20your%20portfolio.",
    className: "whatsapp",
    external: true,
  },
  {
    icon: "✉️",
    title: "Email",
    detail: "jain47699@gmail.com",
    action: "Write an email",
    href: "mailto:jain47699@gmail.com",
    className: "email",
  },
  {
    icon: "📞",
    title: "Phone",
    detail: "+91 72309 53540",
    action: "Call me",
    href: "tel:+917230953540",
    className: "phone",
  },
  {
    icon: "⌘",
    title: "GitHub",
    detail: "Explore my projects",
    action: "Visit GitHub",
    href: "https://github.com/akshay-Jain72",
    className: "github",
    external: true,
  },
  {
    icon: "in",
    title: "LinkedIn",
    detail: "Let's connect professionally",
    action: "View LinkedIn",
    href: "https://www.linkedin.com/in/akshay-jain-02a621349",
    className: "linkedin",
    external: true,
  },
];

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-wrapper">
        <div className="contact-heading">
          <span className="contact-eyebrow">LET’S CONNECT</span>
          <h2>
            Have a project in <span>mind?</span>
          </h2>
          <p>
            I’m open to full-stack development opportunities, collaborations,
            and interesting ideas. Feel free to reach out.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-intro">
            <span className="contact-status">
              <span className="contact-status-dot" />
              Available for opportunities
            </span>

            <h3>Let’s build something great together.</h3>
            <p>
              Choose the easiest way to reach me. I’d be happy to hear from
              you.
            </p>

            <a
              className="contact-primary-btn"
              href="https://wa.me/917230953540?text=Hi%20Akshay%2C%20I%20visited%20your%20portfolio."
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="contact-grid">
            {contactItems.map((item) => (
              <a
                key={item.title}
                className={`contact-card ${item.className}`}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
              >
                <span className="contact-icon" aria-hidden="true">
                  {item.icon}
                </span>

                <span className="contact-card-copy">
                  <strong>{item.title}</strong>
                  <span className="contact-detail">{item.detail}</span>
                  <span className="contact-action">
                    {item.action} <span aria-hidden="true">↗</span>
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="contact-footer">
          <span>Akshay Jain</span>
          <span>Full Stack Developer</span>
        </div>
      </div>
    </section>
  );
}

export default Contact;