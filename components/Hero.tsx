export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-wrapper">
          <div className="hero-logo">
            <img src="/icons/favicon.svg" alt="Logo" className="hero-logo-image" />
          </div>
          <div className="hero-image-container">
            <div className="hero-image-placeholder">
              {/* Place your profile image in public/profile.jpg */}
              <img src="/images/profile.jpg" alt="Noam Mandelbaum" className="hero-image" />
            </div>
          </div>
          <div className="hero-content">
            <h1 className="hero-name">Noam Mandelbaum</h1>
            <h2 className="hero-title">
              <span className="highlight">QA Automation Engineer</span>
            </h2>
            <p className="hero-subtitle">
              Specializing in test automation, developing advanced QA tools, and ensuring software quality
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