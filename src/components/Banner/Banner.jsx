
import './Banner.scss'

function Banner ({image,title}) {
    let divTitle;
    if (title) {
      divTitle = <h1 className="banner_title">{title}</h1>
    }
    return  (
        <div className="banner">
          <img src={image} alt="Image de la bannière" className="banner_image" />
          {divTitle}
        </div>
)
}

export default Banner