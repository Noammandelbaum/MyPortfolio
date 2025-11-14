export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <img src="/favicon/favicon.svg" alt="Noam Mandelbaum Logo" className="footer-logo-image" />
          </div>
          <div className="footer-info">
            <h3 className="footer-name">Noam Mandelbaum</h3>
            <p className="footer-title">QA Automation Engineer</p>
          </div>
          <div className="footer-links">
            <a href="mailto:noam.mandelbaum@gmail.com" className="footer-link">
              Email
            </a>
            <a href="https://www.linkedin.com/in/noam-mandelbaum-9443471b9/" target="_blank" rel="noopener noreferrer" className="footer-link">
              LinkedIn
            </a>
            <a href="https://github.com/Noammandelbaum" target="_blank" rel="noopener noreferrer" className="footer-link">
              GitHub
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Noam Mandelbaum. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
