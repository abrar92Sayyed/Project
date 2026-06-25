import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function LandingPage() {
  return (
    <div className="landing-page">
      <nav className="landing-navbar">
        <img src={logo} alt="Moriah Tech Labs" className="landing-logo" />

        <div className="landing-menu">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#careers">Careers</a>
          <a href="#contact">Contact</a>
          <Link to="/login" className="login-btn">Candidate Login</Link>
        </div>
      </nav>

      <section id="home" className="landing-hero">
        <div className="hero-content">
          <h1>Start Your <span>Journey</span><br />With Us</h1>
          <p>A complete digital onboarding experience built for a better tomorrow.</p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">Apply Now</Link>
            <Link to="/application-tracking" className="secondary-btn">Track Application</Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200"
            alt="Employee Onboarding"
            className="landing-banner-image"
          />
        </div>
      </section>

      <div className="landing-features">
        <div className="feature-card"><span>📋</span><p>Digital Process</p></div>
        <div className="feature-card"><span>📄</span><p>Paperless</p></div>
        <div className="feature-card"><span>🔐</span><p>Secure</p></div>
        <div className="feature-card"><span>⚡</span><p>Timely Updates</p></div>
      </div>

      <section id="about" className="info-section about-premium">
        <h2>About Employee Onboarding System</h2>
        <p>
          This onboarding portal helps companies manage complete hiring and joining
          workflow in one place. It includes candidate registration, resume upload,
          interview tracking, offer letter, NDA acceptance, document verification,
          onboarding checklist, training assignment, asset allocation and application tracking.
        </p>

        <div className="about-grid">
          <div><h3>Role Based Access</h3><p>Separate Admin and Candidate portals with secure access.</p></div>
          <div><h3>Document Management</h3><p>Upload, verify and track candidate documents easily.</p></div>
          <div><h3>Real-time Progress</h3><p>Track onboarding stage from application to joining.</p></div>
        </div>
      </section>

      <section id="careers" className="info-section careers-section">
        <h2>Careers</h2>
        <p>Apply for open roles and complete onboarding digitally.</p>

        <div className="career-boxes">
          <div><h3>Frontend Developer</h3><p>React, HTML, CSS, JavaScript</p></div>
          <div><h3>Backend Developer</h3><p>Java, Spring Boot, Laravel, MySQL</p></div>
          <div><h3>QA Tester</h3><p>Manual Testing, API Testing, Bug Tracking</p></div>
        </div>
      </section>

      <section id="contact" className="info-section contact-section">
        <h2>Contact Us</h2>

        <div className="contact-boxes">
          <div><h3>Email</h3><p>hr@moriahtechlabs.com</p></div>
          <div><h3>Phone</h3><p>+91 9876543210</p></div>
          <div><h3>Location</h3><p>Pune, Maharashtra</p></div>
        </div>
      </section>

      <footer className="landing-footer-pro">
        <div>
          <img src={logo} alt="logo" />
          <p>Innovation Starts Here</p>
        </div>

        <span>🔒 Secure</span>
        <span>👥 Role Based Access</span>
        <span>📊 Real-time Tracking</span>
        <span>✉️ Email Notifications</span>
        <span>📈 Reports & Analytics</span>
        <span>💻 Fully Responsive</span>
      </footer>
    </div>
  );
}

export default LandingPage;