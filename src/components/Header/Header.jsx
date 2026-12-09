import { Link } from 'react-router-dom'
import LogoD from '../../assets/LogoD.png'
import LogoM from '../../assets/LogoM.png'
import './Header.scss'

function Header () {
  return  (
  <header className="header">
    <div className="header_content">
      <picture>
        <source media="(max-width: 600px)" srcSet={LogoM} />
        <img src={LogoD} alt="Logo du site" className="header_content--logo" />
      </picture>
      <nav className="header_content--nav">
        <Link to="/" className="nav_link">Accueil</Link>
        <Link to="/about" className="nav_link">A Propos</Link>
      </nav>
    </div>
  </header>
)
}

export default Header