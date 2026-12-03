import './Profile.scss'

function Profile({ logement }) {
  return (
    <div className="profile">
      <p className="profile_name">{logement.host.name}</p>
      <img src={logement.host.picture} alt={logement.host.name} className="profile_picture"/>
    </div>
  )
}

export default Profile