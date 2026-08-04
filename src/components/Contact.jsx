function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="section-heading">
        <p>Get in touch</p>
        <h2>Ready to start your next project?</h2>
      </div>
      <div className="contact-grid">
        <div className="contact-card">
          <h3>Schedule a visit</h3>
          <p>
            We’ll review your goals, share material options, and provide a clear
            estimate.
          </p>
          <p>
            <strong>Email</strong>
            <br />
            <a href="mailto:Matt@MAC.com">Matt@MAC.com</a>
          </p>
          <p>
            <strong>Phone</strong>
            <br />
            <a href="tel:+15551234567">(555) 123-4567</a>
          </p>
        </div>
        <div className="contact-card contact-quote">
          <h3>Why choose us</h3>
          <ul>
            <li>Local experience with homes and landscapes</li>
            <li>High-quality materials and attention to detail</li>
            <li>Friendly service and honest pricing</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Contact
