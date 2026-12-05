import React from "react";
import "./Certificates.css";

// ✅ PDF import
import appCert from "../assets/certificates/akshayapp.pdf";
import softwareCert from "../assets/certificates/akshaysoftware.pdf";

function Certificates() {
  const certificates = [
    {
      title: "Mobile App Development Internship",
      file: appCert,
    },
    {
      title: "Software Development Internship",
      file: softwareCert,
    },
  ];

  return (
    <section id="certificates" className="certificates">
      <h2>Certificates</h2>

      <div className="cert-container">
        {certificates.map((cert, index) => (
          <div key={index} className="cert-card">

            <h3>{cert.title}</h3>

            <button onClick={() => window.open(cert.file, "_blank")}>
              View Certificate
            </button>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;