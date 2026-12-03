import { Link } from 'react-router-dom'
import './Card.scss'

function Card({ logements }) {


  return (
    <div className="gallery">
      {logements.map((logement) => (
        <Link to={`/fiche-logement/${logement.id}`} key={logement.id} className="gallery_card">
          <article className="gallery_card">
            <img src={logement.cover} alt={logement.title} className="gallery_card_image" />
            <h3 className="gallery_card_title">{logement.title}</h3>
          </article>
        </Link>
      ))}   
 </div >
  )
}

export default Card