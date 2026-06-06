import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CarteRecette from '../components/CarteRecette';

const API_URL = 'http://localhost:4000/recettes';

function Accueil() {
  const [recettes, setRecettes] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
   
    const controller = new AbortController();
    const signal = controller.signal;

    const chargerRecettes = async () => {
      try {
        setChargement(true);
        setErreur(null);

        const reponse = await fetch(API_URL, { signal });

        if (!reponse.ok) {
          throw new Error(`Erreur serveur : ${reponse.status}`);
        }

        const donnees = await reponse.json();
        setRecettes(donnees);
      } catch (err) {
        
        if (err.name !== 'AbortError') {
          setErreur('Impossible de charger les recettes. Vérifiez que le serveur JSON est démarré sur le port 4000.');
        }
      } finally {
        if (!signal.aborted) {
          setChargement(false);
        }
      }
    };

    chargerRecettes();

   
    return () => {
      controller.abort();
    };
  }, []);

 
  if (chargement) {
    return (
      <div className="etat-chargement">
        <div className="spinner" />
        <p>Chargement des recettes...</p>
      </div>
    );
  }

  
  if (erreur) {
    return (
      <div className="etat-erreur">
        <div className="etat-erreur-icone"></div>
        <h2>Oups !</h2>
        <p>{erreur}</p>
        <button
          className="btn-retour"
          onClick={() => window.location.reload()}
        >
          Réessayer
        </button>
      </div>
    );
  }

  
  return (
    <main className="page-wrapper">
      {/* Hero */}
      <section className="hero">
        
        <h1 className="hero-titre">
          Des recettes qui font<br />
          <em>voyager</em>
        </h1>
        <p className="hero-sous-titre">
          Découvrez, partagez et cuisinez des recettes savoureuses du monde entier.
        </p>
      </section>

      {/* Liste des recettes */}
      <section>
        <h2 className="section-titre">
          {recettes.length === 0
            ? 'Aucune recette pour le moment'
            : `${recettes.length} recette${recettes.length > 1 ? 's' : ''} disponible${recettes.length > 1 ? 's' : ''}`
          }
        </h2>

        {recettes.length === 0 ? (
          <div className="etat-erreur">
            <div className="etat-erreur-icone">🍽️</div>
            <h2>Aucune recette</h2>
            <p>Soyez le premier à partager une recette !</p>
            <Link to="/ajouter" className="btn-retour">
              + Ajouter une recette
            </Link>
          </div>
        ) : (
          <div className="grille-recettes">
            {recettes.map((recette) => (
              <CarteRecette key={recette.id} recette={recette} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Accueil;
