import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:4000/recettes';

function DetailRecette() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recette, setRecette] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  const [suppression, setSuppression] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const chargerRecette = async () => {
      try {
        setChargement(true);
        setErreur(null);
        const reponse = await fetch(`${API_URL}/${id}`, { signal });
        if (reponse.status === 404) { setErreur('introuvable'); return; }
        if (!reponse.ok) throw new Error(`Erreur serveur : ${reponse.status}`);
        const donnees = await reponse.json();
        setRecette(donnees);
      } catch (err) {
        if (err.name !== 'AbortError') setErreur('reseau');
      } finally {
        if (!signal.aborted) setChargement(false);
      }
    };

    chargerRecette();
    return () => controller.abort();
  }, [id]);

  // ── Fonction suppression ──
  const handleSupprimer = async () => {
    const confirmation = window.confirm(`Supprimer "${recette.titre}" ?`);
    if (!confirmation) return;

    try {
      setSuppression(true);
      const reponse = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!reponse.ok) throw new Error('Erreur lors de la suppression');
      navigate('/');
    } catch (err) {
      alert('Impossible de supprimer la recette.');
      setSuppression(false);
    }
  };

  if (chargement) {
    return (
      <div className="etat-chargement">
        <div className="spinner" />
        <p>Chargement de la recette...</p>
      </div>
    );
  }

  if (erreur === 'introuvable') {
    return (
      <div className="etat-erreur">
        <div className="etat-erreur-icone"></div>
        <h2>Recette introuvable</h2>
        <p>Aucune recette ne correspond à l'identifiant « {id} ».</p>
        <Link to="/" className="btn-retour">← Retour à l'accueil</Link>
      </div>
    );
  }

  if (erreur === 'reseau') {
    return (
      <div className="etat-erreur">
        <div className="etat-erreur-icone"></div>
        <h2>Erreur de connexion</h2>
        <p>Impossible de charger la recette.</p>
        <Link to="/" className="btn-retour">← Retour à l'accueil</Link>
      </div>
    );
  }

  return (
    <main className="detail-wrapper">
      {/* Bouton retour */}
      <Link to="/" className="detail-retour">← Retour aux recettes</Link>

      {/* Image */}
      {recette.imageUrl && (
        <div className="detail-image-wrapper">
          <img src={recette.imageUrl} alt={recette.titre} className="detail-image" />
        </div>
      )}

      {/* Titre */}
      <h1 className="detail-titre">{recette.titre}</h1>

      {/* Ingrédients */}
      <section className="detail-section">
        <h2 className="detail-section-titre">🛒 Ingrédients</h2>
        <p className="detail-ingredients">{recette.ingredients}</p>
      </section>

      {/* Instructions */}
      <section className="detail-section">
        <h2 className="detail-section-titre"> Instructions</h2>
        <p className="detail-instructions">{recette.instructions}</p>
      </section>

      {/* Bouton supprimer */}
      <button
        className="btn-supprimer"
        onClick={handleSupprimer}
        disabled={suppression}
      >
        {suppression ? ' Suppression...' : ' Supprimer cette recette'}
      </button>
    </main>
  );
}

export default DetailRecette;