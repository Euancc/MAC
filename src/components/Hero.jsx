function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Carpentry + landscaping</p>
        <h1>MAC - Matt Ansley Construction</h1>
        <p className="hero-text">
          Custom decks, fences, driveways, garden builds and property
          maintenance with honest pricing and local craftsmanship.
        </p>
        <div className="hero-actions">
          <a
            className="button button-primary"
            href="mailto:hello@oakandstone.com"
          >
            Email us
          </a>
          <a className="button button-secondary" href="tel:+15551234567">
            Call now
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
