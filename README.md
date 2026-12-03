# FloraDesk - Gestion de Pépinière & Météo Agricole

**FloraDesk** est une application web 100% Vanilla JavaScript (sans framework) conçue pour digitaliser la gestion quotidienne de l'inventaire d'une pépinière (plantes ornementales, aromatiques et fruitières), tout en offrant un suivi météo local en temps réel.

---

## Fonctionnalités Principales

### 1. Intégration & UI (Sprint 1)
- Interface sémantique et responsive (Mobile, Tablette, Desktop) stylisée avec **Tailwind CSS**.
- Design propre et ergonomique avec un système de **Modale** pour l'ajout et la modification.

### 2. Logique JavaScript, DOM & CRUD (Sprint 2)
- **Chargement des données :** Importation initiale des plantes depuis un fichier `plants.json` via l'API `Fetch` (`async/await`).
- **Affichage dynamique :** Génération d'une grille de cartes responsive avec gestion d'un *Empty State*.
- **Stock Critique :** Badge visuel automatique « Stock critique » affiché dès que la quantité $\le 5$.
- **KPIs en temps réel :** Calcul dynamique du nombre de références, de la quantité totale et de la valeur financière globale (via `reduce` et `filter`).
- **CRUD Complet :**
  - **Ajout :** Formulaire de saisie validé rigoureusement par des **expressions régulières (Regex)**.
  - **Modification :** Pré-remplissage de la modale avec mise à jour immédiate du state et du DOM.
  - **Suppression :** Retrait d'une plante avec demande de confirmation préalable (`confirm`).

### 3. Recherche, Filtrage, Tri, Météo & Bonus (Sprint 3)
- **Recherche & Filtres :** Recherche textuelle dynamique, filtrage par catégorie et tri multi-critères (par nom, prix, et quantité).
- **Pagination :** Affichage de 12 plantes par page avec navigation fluide.
- **Widget Météo :** Consommation de l'API publique **Open-Meteo** (sans clé API) pour afficher la température, le vent, les précipitations et un conseil d'arrosage adapté.
- **Persistance (`localStorage`) :** Sauvegarde automatique des modifications de l'inventaire et de la dernière ville météo sélectionnée après rechargement de la page.

---

## 🛠️ Technologies Utilisées

- **HTML5 / CSS3** (Sémantique & Flexbox/Grid)
- **Tailwind CSS** (via CDN pour un design moderne)
- **JavaScript (ES6+ Modules)** : `import/export`, `async/await`, `fetch`, `Array Methods` (`reduce`, `filter`, `map`, `sort`), `Regex`.
- **API Externe :** Open-Meteo API.
- **Stockage :** `localStorage`.
- **Gestion de Projet :** Git / GitHub & Jira (Méthodologie Agile).

---

## Tâches réalisées
- Préparation & UI (Sprint 1)
1. Création des branches Git et mise en place de l'arborescence (data/, js/).
2. Conception de la structure HTML5 sémantique et intégration responsive avec Tailwind CSS.
- Logique JavaScript, DOM & CRUD (Sprint 2)
1. Récupération des données depuis plants.json et mise en place du localStorage.
2. Création du système d'affichage dynamique des cartes, du badge "Stock critique" et des KPIs.
3. Développement du CRUD complet (Ajout avec validation Regex, Modification via Modale, et Suppression).
- Recherche, Tri, Météo & Bonus (Sprint 3)
1. Implémentation de la barre de recherche, des filtres, du tri multi-critères et de la pagination.
2. Intégration de l'API météo Open-Meteo avec gestion des erreurs (try/catch).
3. Finalisation de la persistance avec localStorage pour l'inventaire et la météo.

## 📂 Architecture du Projet
```text
floradesk/
├── index.html          # Page principale (HTML + Tailwind CSS + Modale)
├── style.css           # Styles personnalisés (si nécessaire)
├── data/
│   └── plants.json     # Données initiales des plantes
├── img/
│   └── FloraDesk.png   # Logo de l'application
└── js/
    ├── data.js         # Gestion des données et fetch initial / localStorage
    ├── render.js       # Fonctions d'affichage (cartes, KPIs, pagination, filtres)
    ├── crud.js         # Logique CRUD, validation par Regex et état d'édition
    ├── weather.js      # Consommation de l'API Open-Meteo
    └── main.js         # Point d'entrée, gestion des événements (DOM & Modale)
```
## Commandes Git utilisées
git init
git add .
git commit -m "message"
git branch main
git push -u origin main

## Remarques Importantes
- L'application doit impérativement être lancée via un serveur local comme Live Server sur VS Code pour éviter les erreurs de CORS liées aux modules JavaScript (type="module") et à l'API fetch.
- Toutes les modifications (ajouts, modifications, suppressions) et la ville météo sont stockées dans le localStorage, ce qui permet de conserver l'état de l'application même après l'actualisation de la page.

## Ressources Utilisées
- W3Schools
- MDN Web Docs
- Open-Meteo Documentation
- Google / YouTube

## Auteur
ABDERRAHMANE LYASI.