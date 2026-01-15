import "./About.css";
import bgVideo from "../assets/bg.mp4";

function About() {
  return (
    <div className="about-page">
      {/* 🎥 Background Video */}
      <video
        className="bg-video"
        src={bgVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* 🌫 Overlay (dark + soft) */}
      <div className="video-overlay"></div>

      {/* 📄 Content Card */}
      <div className="about-card">
        <h1>About This Project</h1>
        <p className="subtitle">
          A modern front-end utilities application built with React
        </p>

        <p className="about-text">
          This project is developed as part of the{" "}
          <strong>Text Translator , Random string genrator</strong>. The objective is
          to understand core React concepts such as components, hooks, routing,
          and API integration through real-world utilities.
        </p>

        <div className="about-grid">
          <div className="about-section">
            <h3>✨ Features</h3>
            <ul>
              <li>Text Translator using RapidAPI</li>
              <li>Supports 20+ languages</li>
              <li>Random String Generator</li>
              <li>React Router based navigation</li>
              <li>Reusable & modular components</li>
            </ul>
          </div>

          <div className="about-section">
            <h3>🛠 Tech Stack</h3>
            <ul>
              <li>React (Vite)</li>
              <li>JavaScript (ES6+)</li>
              <li>CSS (Glassmorphism UI)</li>
              <li>RapidAPI</li>
            </ul>
          </div>
        </div>

        <div className="about-footer">
          <p>
            Created for <strong>learning</strong> and{" "}
            <strong>internship submission</strong> purposes.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
