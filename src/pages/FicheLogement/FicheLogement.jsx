import { Navigate,useParams } from 'react-router-dom'
import Profile from '../../components/Profile/Profile'
import Tag from '../../components/Tag/Tag'
import StarRating from '../../components/StarRating/StarRating'
import Carrousel from '../../components/Carrousel/Carrousel'
import Collapse from '../../components/Collapse/Collapse'
import './FicheLogement.scss'

function FicheLogement({ logements }) {
  const { id } = useParams()
  const logement = logements.find((item) => item.id === id)

  if (!logement) {
    return <Navigate to="/page-introuvable" replace />
  }

  const equipements = logement.equipments

  return (
    <section className="logement">
      <Carrousel images={logement.pictures} />
      <section className="logement_detail">
        <div className="logement_infos">
          <div className="logement_title">
            <h2 className="logement_title_titre">{logement.title} </h2>
            <p className="logement_title_localisation">{logement.location}</p>
          </div>
          <Profile logement={logement} />
        </div>
        <div className="logement_tagstar">
          <Tag tags={logement.tags} />
          <StarRating rating={logement.rating} />
        </div> 
      </section>
      <div className="logement_collapses">
        <Collapse titre="Description">
          {logement.description}
        </Collapse>
        <Collapse titre="Équipements">
          <ul>
            {equipements.map((equipement) => (
              <li key={equipement}>{equipement}</li>
            ))}
          </ul>
        </Collapse>
      </div>
      
    </section>
  )
}

export default FicheLogement