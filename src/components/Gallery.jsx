import { useState } from 'react'

const galleryModules = import.meta.glob('../assets/*.{jpg,jpeg}', {
  eager: true,
  import: 'default',
})

const galleryItems = Object.entries(galleryModules)
  .map(([path, src]) => {
    const filename = path.split('/').pop() || ''
    const title = filename.replace(/\.(jpe?g)$/i, '').replace(/[-_]/g, ' ')
    return {
      image: src,
      alt: title,
      title,
    }
  })
  .filter((item) => !item.title.toLowerCase().includes('hero'))

function Gallery() {
  const [activeImage, setActiveImage] = useState(null)

  return (
    <section id="gallery" className="gallery-section">
      <div className="section-heading">
        <p>Gallery</p>
        <h2>Our recent work</h2>
      </div>
      <div className="gallery-grid">
        {galleryItems.map((item, index) => (
          <article key={`${item.title}-${index}`} className="gallery-card">
            <button
              type="button"
              className="gallery-button"
              onClick={() => setActiveImage(item)}
            >
              <img src={item.image} alt={item.alt} />
            </button>
          </article>
        ))}
      </div>

      {activeImage && (
        <div className="gallery-lightbox" onClick={() => setActiveImage(null)}>
          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setActiveImage(null)}
              aria-label="Close image"
            >
              ×
            </button>
            <img src={activeImage.image} alt={activeImage.alt} />
            {activeImage.title && <p>{activeImage.title}</p>}
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery
