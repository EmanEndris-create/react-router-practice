import { Link } from "react-router-dom"
import './header.css'

function Header() {
  return (
    <header>
      <nav className="navbar">
      <h2 className="logo">DevPortfolio</h2>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
      </nav>
    </header>
  )
}

export default Header
