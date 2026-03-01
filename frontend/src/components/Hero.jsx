import { useState, useEffect } from 'react'

// Placeholder images — replace these paths with your own images later
const slides = [
  '/slides/slide1.jpg',
  '/slides/slide2.jpg',
  '/slides/slide3.jpg',
]

function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="hero-slideshow">
      {/* Background slides */}
      {slides.map((src, i) => (
        <div
          key={i}
          className={`hero-slide ${i === current ? 'active' : ''}`}
          style={{ backgroundImage: `url(${src})` }}
          aria-hidden={i !== current}
        />
      ))}

      {/* Dark overlay */}
      <div className="hero-overlay" />

      {/* Content */}
      <div className="hero-content container">
        <h1>Stay with DUCC</h1>
        <p className="hero-subtitle">It's all about Making Moves</p>
        <p className="hero-body">
          Join one of the most vibrant chess communities in Dhaka University.
          Whether you are a beginner learning the ropes or a seasoned player
          chasing your next title, DUCC is the place where strategy meets
          passion and every move counts.
        </p>
        <a href="#join" className="btn-join">JOIN DUCC</a>
      </div>

      {/* Slide indicators */}
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero
