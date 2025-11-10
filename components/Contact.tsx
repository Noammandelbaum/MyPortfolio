export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        <div className="contact-content">
          <p className="contact-intro">
            Interested in working together? I'd love to hear from you!
          </p>
          <div className="contact-methods">
            <a href="mailto:noam.mandelbaum@gmail.com" className="contact-item">
              <div className="contact-icon">📧</div>
              <div className="contact-details">
                <h3>Email</h3>
                <p>noam.mandelbaum@gmail.com</p>
              </div>
            </a>
            <a href="tel:+972587699142" className="contact-item">
              <div className="contact-icon">📱</div>
              <div className="contact-details">
                <h3>Phone</h3>
                <p>058-769-9142</p>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/noam-mandelbaum-9443471b9/" target="_blank" rel="noopener noreferrer" className="contact-item">
              <div className="contact-icon">💼</div>
              <div className="contact-details">
                <h3>LinkedIn</h3>
                <p>linkedin/noam-mandelbaum</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}