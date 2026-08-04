const services = [
  {
    label: 'Fence and deck building',
    description:
      'Quality fencing and deck solutions built for durability, style, and outdoor living.',
  },
  {
    label: 'Interior renovations',
    description:
      'Kitchen, bathroom and interior upgrades delivered with attention to detail and finish.',
  },
  {
    label: 'Garage and shed building',
    description:
      'Custom garages and sheds built on time to suit your storage and workspace needs.',
  },
  {
    label: 'Portable tiny homes',
    description:
      'Compact, movable homes and studio spaces designed for small-footprint living.',
  },
]

function Services() {
  return (
    <section id="services" className="services-section">
      <div className="section-heading">
        <p>Services</p>
        <h2>What MAC can do for you?</h2>
      </div>
      <div className="services-grid">
        {services.map((service) => (
          <article key={service.label} className="service-card">
            <h3>{service.label}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Services
