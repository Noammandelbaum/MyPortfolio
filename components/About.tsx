export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a QA Automation Engineer specializing in developing advanced testing solutions.
              I excel at creating robust automation frameworks, CI/CD tools, and performance testing systems.
            </p>
            <p>
              My experience includes working with diverse technologies such as Selenium, Cypress,
              Jest, Docker, and more. I believe in software quality as the key to success.
            </p>
          </div>
          <div className="skills">
            <h3>My Technologies</h3>
            <div className="skills-grid">
              <span className="skill">JavaScript/TypeScript</span>
              <span className="skill">Java</span>
              <span className="skill">Node.js</span>
              <span className="skill">React</span>
              <span className="skill">MongoDB</span>
              <span className="skill">Express</span>
              <span className="skill">Git</span>
              <span className="skill">API Testing</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}