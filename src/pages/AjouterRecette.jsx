import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:4000/recettes';


const CHAMPS_VIDES = {
  titre: '',
  ingredients: '',
  instructions: '',
  imageUrl: '',
};

function AjouterRecette() {
  const navigate = useNavigate();

  const [champs, setChamps] = useState(CHAMPS_VIDES);
  const [erreursSaisie, setErreursSaisie] = useState({});
  const [envoi, setEnvoi] = useState(false);
  const [erreurEnvoi, setErreurEnvoi] = useState(null);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setChamps((prev) => ({ ...prev, [name]: value }));
    if (erreursSaisie[name]) {
      setErreursSaisie((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const valider = () => {
    const erreurs = {};
    if (!champs.titre.trim()) erreurs.titre = 'Le titre est obligatoire.';
    if (!champs.ingredients.trim()) erreurs.ingredients = 'Les ingrédients sont obligatoires.';
    if (!champs.instructions.trim()) erreurs.instructions = 'Les instructions sont obligatoires.';
    return erreurs;
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

   
    const erreurs = valider();
    if (Object.keys(erreurs).length > 0) {
      setErreursSaisie(erreurs);
      return;
    }

    try {
      setEnvoi(true);
      setErreurEnvoi(null);

      const reponse = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          titre: champs.titre.trim(),
          ingredients: champs.ingredients.trim(),
          instructions: champs.instructions.trim(),
          imageUrl: champs.imageUrl.trim(),
        }),
      });

      if (!reponse.ok) {
        throw new Error(`Erreur serveur : ${reponse.status}`);
      }

     
      navigate('/');
    } catch (err) {
      setErreurEnvoi(
        "L'envoi a échoué. Vérifiez que le serveur JSON est démarré sur le port 4000."
      );
    } finally {
      setEnvoi(false);
    }
  };

  
  return (
    <main className="ajouter-wrapper">
      {/* En-tête */}
      <div className="ajouter-en-tete">
        <h1 className="ajouter-titre">Partager une recette</h1>
        <p className="ajouter-sous-titre">
          Partagez votre savoir-faire culinaire avec la communauté.
        </p>
      </div>

      {/* Message d'erreur d'envoi */}
      {erreurEnvoi && (
        <div className="alerte alerte-erreur" style={{ marginBottom: '1.5rem' }}>
          ⚠️ {erreurEnvoi}
        </div>
      )}

      {/* Formulaire */}
      <form className="formulaire" onSubmit={handleSubmit} noValidate>

        {/* Titre */}
        <div className="champ-groupe">
          <label className="champ-label" htmlFor="titre">
            Titre <span className="champ-obligatoire">*</span>
          </label>
          <input
            type="text"
            id="titre"
            name="titre"
            value={champs.titre}
            onChange={handleChange}
            placeholder="Ex : Poulet Yassa, Thiéboudienne..."
            className="champ-input"
            disabled={envoi}
          />
          {erreursSaisie.titre && (
            <span className="champ-erreur">⚠ {erreursSaisie.titre}</span>
          )}
        </div>

        {/* Ingrédients */}
        <div className="champ-groupe">
          <label className="champ-label" htmlFor="ingredients">
            Ingrédients <span className="champ-obligatoire">*</span>
          </label>
          <textarea
            id="ingredients"
            name="ingredients"
            value={champs.ingredients}
            onChange={handleChange}
            placeholder="Ex : 1 poulet, 4 oignons, 2 citrons, moutarde..."
            className="champ-textarea"
            rows={4}
            disabled={envoi}
          />
          {erreursSaisie.ingredients && (
            <span className="champ-erreur">⚠ {erreursSaisie.ingredients}</span>
          )}
        </div>

        {/* Instructions */}
        <div className="champ-groupe">
          <label className="champ-label" htmlFor="instructions">
            Instructions <span className="champ-obligatoire">*</span>
          </label>
          <textarea
            id="instructions"
            name="instructions"
            value={champs.instructions}
            onChange={handleChange}
            placeholder="Ex : 1. Faire mariner le poulet... 2. ..."
            className="champ-textarea"
            rows={6}
            disabled={envoi}
          />
          {erreursSaisie.instructions && (
            <span className="champ-erreur">⚠ {erreursSaisie.instructions}</span>
          )}
        </div>

        {/* URL de l'image */}
        <div className="champ-groupe">
          <label className="champ-label" htmlFor="imageUrl">
            URL de l'image <span style={{ color: 'var(--couleur-texte-faible)', fontWeight: 400 }}>(optionnel)</span>
          </label>
          <input
            type="url"
            id="imageUrl"
            name="imageUrl"
            value={champs.imageUrl}
            onChange={handleChange}
            placeholder="https://exemple.com/photo-plat.jpg"
            className="champ-input"
            disabled={envoi}
          />
          {/* Aperçu de l'image */}
          {champs.imageUrl.trim() && (
            <div className="apercu-image">
              <img
                src={champs.imageUrl}
                alt="Aperçu"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
          )}
        </div>

        {/* Bouton de soumission */}
        <button type="submit" className="btn-publier" disabled={envoi}>
          {envoi ? (
            <>
              <div className="spinner" style={{ width: 20, height: 20, borderWidth: 2 }} />
              Publication en cours...
            </>
          ) : (
            <>
              ✓ Publier la recette
            </>
          )}
        </button>
      </form>
    </main>
  );
}

export default AjouterRecette;
