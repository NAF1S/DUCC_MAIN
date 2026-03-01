import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/#about' },
  { label: 'Rating', to: '/ratings' },
  { label: 'Gallery', to: '/#gallery' },
  { label: 'Events', to: '/ratings' },
  { label: 'Contact Us', to: '/#contact' },
  { label: 'Join', to: '/#join' },
]

function NavBar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const handleClick = () => {
    setOpen(false)
  }

  return (
    <nav className="main-nav" aria-label="Primary navigation">
      <div className="container nav-inner">
        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                to={item.to}
                onClick={handleClick}
                className={location.pathname === item.to ? 'active' : ''}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default NavBar
