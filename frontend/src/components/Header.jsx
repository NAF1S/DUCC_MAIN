import { Link } from 'react-router-dom'
import logo from '/logo.png'

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Dhaka University Chess Club home">
          <img src={logo} alt="DUCC logo" className="brand-logo" />
          <span className="brand-text">Dhaka University Chess Club</span>
        </Link>
      </div>
    </header>
  )
}

export default Header
