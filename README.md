# 🍽️ Saveurs & Recettes — Application React

Application React complète de gestion de recettes de cuisine avec JSON Server comme backend.

---

## 📁 Structure du projet

```
recettes-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js         ← Barre de navigation
│   │   └── CarteRecette.js   ← Carte réutilisable
│   ├── pages/
│   │   ├── Accueil.js        ← Page d'accueil (/)
│   │   ├── DetailRecette.js  ← Détail (/recette/:id)
│   │   ├── AjouterRecette.js ← Formulaire (/ajouter)
│   │   └── NotFound.js       ← Page 404
│   ├── App.js                ← Routeur principal
│   ├── index.js              ← Point d'entrée
│   └── index.css             ← Styles globaux
├── db.json                   ← Base de données JSON Server
├── package.json
└── README.md
```

---

## 🚀 Installation et démarrage

### 1. Installer les dépendances
```bash
npm install
```

### 2. Démarrer JSON Server (backend fakir) — Terminal 1
```bash
npm run server
# ou
npx json-server --watch db.json --port 4000
```
→ L'API sera disponible sur : http://localhost:4000/recettes

### 3. Démarrer l'application React — Terminal 2
```bash
npm start
```
→ L'app sera disponible sur : http://localhost:3000

---

## 🔌 Endpoints API (JSON Server)

| Méthode | URL                        | Description             |
|---------|----------------------------|-------------------------|
| GET     | /recettes                  | Liste toutes les recettes |
| GET     | /recettes/:id              | Détail d'une recette    |
| POST    | /recettes                  | Créer une recette       |
| PUT     | /recettes/:id              | Modifier une recette    |
| DELETE  | /recettes/:id              | Supprimer une recette   |

---

## 🧭 Pages et fonctionnalités

| Route          | Page             | Fonctionnalité                              |
|----------------|------------------|---------------------------------------------|
| `/`            | Accueil          | Liste les recettes en cartes, GET API       |
| `/recette/:id` | Détail           | Affiche une recette complète, GET API par id |
| `/ajouter`     | Ajouter          | Formulaire + POST API + redirection         |
| `*`            | 404              | Page introuvable                            |

---

## ✅ Compétences couvertes

- ✅ React Router v6 (BrowserRouter, Routes, Route, Link, NavLink)
- ✅ useState — gestion des états (données, chargement, erreurs)
- ✅ useEffect — appels API au montage du composant
- ✅ useParams — lecture de l'id dans l'URL
- ✅ useNavigate — redirection programmatique
- ✅ AbortController — annulation des requêtes sur démontage
- ✅ fetch GET / POST avec gestion des erreurs HTTP
- ✅ Formulaires contrôlés avec validation
- ✅ Composants réutilisables (CarteRecette, Navbar)
- ✅ CSS moderne avec variables et animations
