import React from 'react';
import { Link } from 'react-router-dom';

function CarteRecette({ recette }) {
  const { id, titre, ingredients, imageUrl } = recette;

  return (
    <article className="carte-recette">
      {/* Image */}
      <div className="carte-image-wrapper">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={titre}
            className="carte-image"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div
          className="carte-image-placeholder"
          style={{ display: imageUrl ? 'none' : 'flex' }}
        >
          
        </div>
      </div>

      {/* Corps */}
      <div className="carte-corps">
        <h2 className="carte-titre">{titre}</h2>
        <p className="carte-extrait">{ingredients}</p>
        <Link to={`/recette/${id}`} className="carte-lien">
          Voir la recette
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </article>
  );
}

export default CarteRecette;
