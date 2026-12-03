import { Link } from 'react-router-dom'
import Logo from '../../assets/Logo.png'
import './Header.scss'

function Header () {
  return  (
  <header className="header">
    <div className="header_content">
      <img src={Logo} alt="Logo du site" className="header_content--logo" />
      <nav className="header_content--nav">
        <Link to="/" className="nav_link">Accueil</Link>
        <Link to="/about" className="nav_link">A Propos</Link>
      </nav>
    </div>
  </header>
)
}

export default Header