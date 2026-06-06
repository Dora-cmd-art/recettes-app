import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="page-404">
      <h1>404</h1>
      <h2>Page introuvable</h2>
      <p>Cette page n'existe pas ou a été déplacée.</p>
      <Link to="/" className="btn-retour" style={{ marginTop: '1rem' }}>
        ← Retour à l'accueil
      </Link>
    </div>
  );
}

export default NotFound;
