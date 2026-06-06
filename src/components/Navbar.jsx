import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <NavLink to="/" className="navbar-logo">
          🍽️ Saveurs &amp; <span>Recettes</span>
        </NavLink>

        {/* Liens de navigation */}
        <div className="navbar-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Accueil
          </NavLink>
          

          <NavLink
            to="/ajouter"
            className={({ isActive }) =>
              isActive
                ? 'nav-link nav-link-ajouter active'
                : 'nav-link nav-link-ajouter'
            }
          >
            + Ajouter
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
