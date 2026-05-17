import React, { useEffect, useState } from "react";
import "./App.css";
import logo from "./assets/myphoto.jpg";
import {  } from "./supabaseClient";

import topagent from "./assets/cert 1.jpg";
import topagent2 from "./assets/cert.jpg";
import topagent3 from "./assets/1778909743938.jpg";
import cert4 from "./assets/1778909743913.jpg";
import cert5 from "./assets/1778909743959.jpg";
import cert6 from "./assets/1778909743982.jpg";
import cert7 from "./assets/1778909743949.jpg";
import cert8 from "./assets/1778909743970.jpg";
import cert9 from "./assets/1778909743928.jpg";
import sixsigmacert from "./assets/1778909743870.jpg";
import RochatBusinessSchool from "./assets/1778909743892.jpg";

function App() {
  const [showCertificatePage, setShowCertificatePage] = useState(false);

  const certificateImages = [
    topagent,
    topagent2,
    topagent3,
    cert4,
    cert5,
    cert6,
    cert7,
    cert8,
    cert9,
    sixsigmacert,
    RochatBusinessSchool,
  ];

  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");

      if (anchor && anchor.hash && anchor.hash.startsWith("#")) {
        e.preventDefault();
        setShowCertificatePage(false);

        setTimeout(() => {
          const element = document.querySelector(anchor.hash);
          if (element) {
            element.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
            history.pushState(null, "", anchor.hash);
          }
        }, 100);
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  if (showCertificatePage) {
    return (
      <div className="app">
        <header className="header">
          <nav>
            <button
              className="back-btn"
              onClick={() => setShowCertificatePage(false)}
            >
              ← Back to Portfolio
            </button>
          </nav>
        </header>

        <section className="card">
          <h2>🏅 My Certificates & Training Timeline</h2>

          <div className="timeline">
            {certificateImages.map((image, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>

                <div className="timeline-content">
                  <h3>Certificate {index + 1}</h3>
                  <p>Hover to view this certificate clearly.</p>

                  <div className="timeline-image-wrapper">
                    <img
                      src={image}
                      alt={`Certificate ${index + 1}`}
                      className="timeline-certificate-image"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>

          <button
            className="nav-button"
            onClick={() => setShowCertificatePage(true)}
          >
            Certificates
          </button>
        </nav>
      </header>

      <section className="hero">
        <div className="profile-image-wrapper">
          <img
            src={logo}
            alt="Antonio Urgada Jr. Profile"
            className="profile-image"
          />
        </div>

        <h2 className="moving-name">Antonio Ayono Urgada Jr.</h2>

        <p className="hero-tagline">
          🎓 Student at Asian College, Dumaguete Campus
        </p>

        <p className="hero-subtitle">
          💬 Chat Agent - Qualfon Philippines Inc.
        </p>

        <div className="hero-badges">
          <span>Customer Service Expert</span>
          <span>Six Sigma Greenbelt</span>
          <span>Process Improvement</span>
        </div>
      </section>

      <section id="about" className="card">
        <h2>📌 About Me</h2>

        <p>
          I am a dedicated <strong>customer service professional</strong>{" "}
          currently studying at{" "}
          <strong>Asian College, Dumaguete Campus</strong> while working as a{" "}
          <strong>Chat Agent at Qualfon Philippines Inc.</strong> I am passionate
          about delivering exceptional customer experiences, effective
          communication, and continuous process improvement.
        </p>

        <div className="about-highlights">
          <div className="highlight-item">
            <span className="highlight-icon">🎯</span>
            <span>Customer Satisfaction</span>
          </div>

          <div className="highlight-item">
            <span className="highlight-icon">⚡</span>
            <span>Quick Problem Solver</span>
          </div>

          <div className="highlight-item">
            <span className="highlight-icon">🤝</span>
            <span>Team Player</span>
          </div>
        </div>
      </section>

      <section id="skills" className="card">
        <h2>⚙️ Core Skills & Expertise</h2>

        <div className="skills-grid">
          <div className="skill-category">
            <h3>Customer Service</h3>
            <div className="skill-tags">
              <span>Chat Support</span>
              <span>Email Management</span>
              <span>Conflict Resolution</span>
              <span>Active Listening</span>
              <span>Empathy Mapping</span>
            </div>
          </div>

          <div className="skill-category">
            <h3>Technical & Analytics</h3>
            <div className="skill-tags">
              <span>CRM Tools</span>
              <span>Data Analysis</span>
              <span>Excel & Reporting</span>
              <span>Zendesk</span>
              <span>Salesforce Basics</span>
              <span>Slack</span>
              <span>AWS</span>
            </div>
          </div>

          <div className="skill-category">
            <h3>Soft Skills</h3>
            <div className="skill-tags">
              <span>Leadership</span>
              <span>Time Management</span>
              <span>Adaptability</span>
              <span>Critical Thinking</span>
              <span>Attention to Detail</span>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="card">
        <h2>💼 Work Experience</h2>

        <div className="experience-item">
          <div className="experience-header">
            <h3>Chat Agent</h3>
            <span className="company">Qualfon Philippines Inc.</span>
            <span className="date">Present · Dumaguete City</span>
          </div>

          <ul className="experience-duties">
            <li>Handle customer chats professionally and efficiently.</li>
            <li>Resolve billing, technical, and account-related concerns.</li>
            <li>Maintain quality customer service performance.</li>
            <li>Apply effective communication and problem-solving skills.</li>
          </ul>
        </div>

        <div className="experience-item">
          <div className="experience-header">
            <h3>Student Leader</h3>
            <span className="company">Asian College, Dumaguete Campus</span>
            <span className="date">2023</span>
          </div>

          <ul className="experience-duties">
            <li>Class President</li>
            <li>Organized academic events and peer activities.</li>
            <li>Supported classmates through leadership and teamwork.</li>
          </ul>
        </div>
      </section>

      <section id="projects" className="card">
        <h2>🚀 Key Projects</h2>

        <div className="projects-grid">
          <div className="project-card">
            <div className="project-icon">📊</div>
            <h3>Customer Feedback Analysis</h3>
            <p>
              Analyzed customer concerns to identify common issues and improve
              service quality.
            </p>
            <span className="project-tag">Data Analytics</span>
          </div>

          <div className="project-card">
            <div className="project-icon">🎓</div>
            <h3>
              Development of a Dental and Pulmonary Record Management System for
              Asian College
            </h3>
            <p>
              A web-based record management system for clinic records,
              student/staff records, and admin management.
            </p>
            <span className="project-tag">System Development</span>
          </div>

          <div className="project-card">
            <div className="project-icon">📅</div>
            <h3>Event Management Summit</h3>
            <p>
              Coordinated event planning, logistics, participant management, and
              post-event documentation.
            </p>
            <span className="project-tag">Event Planning</span>
          </div>
        </div>
      </section>

      <section id="certificates" className="card certificates-card">
        <div className="certificates-header">
          <h2>🏅 Certifications & Training</h2>

          <button
            className="view-cert-btn"
            onClick={() => setShowCertificatePage(true)}
          >
            📅 View Certificate Timeline
          </button>
        </div>

        <div className="certificates-grid">
          <div className="certificate-item">
            <span className="cert-icon">📞</span>
            <div>
              <h4>Contact Center Services NC II</h4>
              <p>TESDA Certified</p>
            </div>
          </div>

          <div className="certificate-item">
            <span className="cert-icon">🚗</span>
            <div>
              <h4>Driving NC II</h4>
              <p>TESDA Certified</p>
            </div>
          </div>

          <div className="certificate-item">
            <span className="cert-icon">🎤</span>
            <div>
              <h4>Event Management NC III</h4>
              <p>TESDA Certified</p>
            </div>
          </div>

          <div className="certificate-item">
            <span className="cert-icon">⚡</span>
            <div>
              <h4>Six Sigma Greenbelt</h4>
              <p>Process Improvement</p>
            </div>
          </div>

          <div className="certificate-item">
            <span className="cert-icon">📋</span>
            <div>
              <h4>Supervisor Readiness Program</h4>
              <p>Leadership Development</p>
            </div>
          </div>

          <div className="certificate-item">
            <span className="cert-icon">📊</span>
            <div>
              <h4>Business Analytics Certificate</h4>
              <p>University of the Philippines</p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <h3>Let's Connect</h3>

        <div className="social-links">
          <a href="#" className="social-link">
            LinkedIn
          </a>
          <a href="#" className="social-link">
            Email
          </a>
          <a href="#" className="social-link">
            GitHub
          </a>
          <a href="#" className="social-link">
            Facebook
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Antonio Urgada Jr. | Open to
          Opportunities
        </p>
        <p className="footer-location">📍 Dumaguete, Philippines</p>
      </footer>
    </div>
  );
}

export default App;