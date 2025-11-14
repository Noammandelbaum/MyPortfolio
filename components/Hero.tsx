export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-wrapper">
          <div className="hero-image-container">
            <div className="hero-image-placeholder">
              {/* Place your profile image in public/profile.png */}
              <img src="/images/profile.png" alt="Noam Mandelbaum" className="hero-image" />
            </div>
            <div className="hero-logo-badge">
              <img src="/favicon/favicon.svg" alt="Logo" className="hero-logo-image" />
            </div>
          </div>
          <div className="hero-content">
            <h1 className="hero-name">Noam Mandelbaum</h1>
            <h2 className="hero-title">
              <span className="highlight">QA Automation Engineer</span>
            </h2>
            <p className="hero-subtitle">
              Driven by <strong>empathy</strong> and <strong>creative problem-solving</strong>, ensuring technology serves the <strong>humans</strong> who use it.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                My Projects
              </a>
              <a href="#contact" className="btn">
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}