import { Link } from 'react-router-dom'
import './Error.scss'

function Error() {
  return (
    <div className="error">
      <h2 className="error_title">404</h2>
      <p className="error_text">Oups! La page que vous demandez n'existe pas.</p>
      <Link to="/" className="error_link">Retourner sur la page d’accueil</Link>
    </div>
  )
}

export default Error