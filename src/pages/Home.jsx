import "./Home.css";
import { Link } from "react-router-dom";
import bgVideo from "../assets/bg.mp4";

const Home = () => {
  return (
    <div className="home-page">
      {/* BACKGROUND VIDEO */}
      <video
        className="bg-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* DARK OVERLAY */}
      <div className="overlay"></div>

      {/* HERO CONTENT */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Welcome to <span>Text Translator </span>
          </h1>
          <p>
            A modern React application that translates text across multiple languages and generates random strings, showcasing React hooks, API integration, and a clean, responsive UI.
          </p>

          <div className="hero-actions">
            <Link to="/translator" className="primary-btn">
              🌍 Try Translator
            </Link>
            <Link to="/generator" className="secondary-btn">
              🔐 Generate String
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section">
        <h2>Core Features</h2>

        <div className="features-grid">
          <div className="feature-card">
            <h3>🌍 Text Translator</h3>
            <p>Translate English text into 20+ languages using real APIs.</p>
            <Link to="/translator">Explore →</Link>
          </div>

          <div className="feature-card">
            <h3>🔐 Random String Generator</h3>
            <p>Generate secure random strings using React hooks.</p>
            <Link to="/generator">Explore →</Link>
          </div>

          <div className="feature-card">
            <h3>⚡ Modern React</h3>
            <p>Built with Vite, React Router and clean component structure.</p>
            <Link to="/about">Learn More →</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
