import React, { useState } from 'react';
import precedent from '../../assets/precedent.png'
import suivant from '../../assets/suivant.png'
import './Carrousel.scss'

const Carrousel = ({ images }) => {
  const [imageActuelle, setImageActuelle] = useState(0);

  const imageSuivante = () => {
    setImageActuelle((prevImage) =>
      prevImage === images.length - 1 ? 0 : prevImage + 1
    );
  };

  const imagePrecedente = () => {
    setImageActuelle((prevImage) =>
      prevImage === 0 ? images.length - 1 : prevImage - 1
    );
  };

  if (!images || images.length === 0) {
    return <p>Aucune image à afficher.</p>;
  }

  return (
    <div className="carrousel">
      <button onClick={imagePrecedente} className="carrousel_btn-precedent">
        <img className="carrousel-precedent"  src={precedent} alt="precedent" />
      </button>
      <img src={images[imageActuelle]} alt="Carrousel de photo du logement" className="carrousel_image" />
      <button onClick={imageSuivante} className="carrousel_btn-suivant">
        <img className="carrousel-suivant"  src={suivant} alt="suivant" />
      </button>
      <div className="carrousel_indicateur">
        {imageActuelle + 1}/{images.length}
      </div>
    </div>
  );
};

export default Carrousel;