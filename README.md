# Fédération Togolaise d'Escrime (FTE) - Site Web Officiel

![FTE Logo](assets/images/armoiries.png)

## Description

Ce dépôt contient le code source du site web officiel de la **Fédération Togolaise d'Escrime (FTE)**. Créée en 2008, la FTE a pour mission de développer l'escrime au Togo et de faire rayonner ses athlètes à l'international. 

Le site sert de vitrine numérique pour présenter :
- La fédération et ses missions
- Les différentes disciplines de l'escrime (Épée, Fleuret, Sabre)
- Les ligues régionales et les clubs civils
- Les équipes nationales et les athlètes
- Les compétitions à venir et les actualités
- Les programmes de formation

## Technologies Utilisées

Ce projet est un site web statique moderne, construit sans framework lourd pour garantir de bonnes performances et une maintenance simplifiée :
- **HTML5** pour la sémantique et la structure.
- **CSS3** (Vanilla) avec utilisation avancée des variables CSS (`variables.css`), Flexbox et CSS Grid. Architecture modulaire (base, layout, components, pages).
- **JavaScript (ES6+)** pour la logique d'interface (menu mobile, thème clair/sombre, animations au défilement, compteurs).
- **[Lucide Icons](https://lucide.dev/)** pour une iconographie légère et moderne.
- **Google Fonts** (Inter & Montserrat) pour la typographie.

## Structure de l'Application

Le projet suit une organisation claire par pages et ressources :

```text
📁 FTE_webSite/
├── 📄 index.html                # Page d'accueil
├── 📄 federation.html           # Page "La Fédération" (Statuts, historique)
├── 📄 escrime.html              # Page "L'Escrime" (Présentation des armes)
├── 📄 ligues-clubs.html         # Page "Ligues & Clubs"
├── 📄 equipes-nationales.html   # Page "Équipes Nationales"
├── 📄 competitions.html         # Page "Compétitions"
├── 📄 formation.html            # Page "Formation"
├── 📄 actualites.html           # Page "Actualités"
├── 📄 galeries.html             # Page "Galeries"
├── 📄 contact.html              # Page "Contact"
├── 📁 css/                      # Stylesheets
│   ├── variables.css            # Thème, couleurs, espacements
│   ├── base.css                 # Reset et styles de base
│   ├── layout.css               # Structure globale (navbar, footer, etc.)
│   ├── components.css           # Composants réutilisables (boutons, cartes)
│   └── pages/                   # Styles spécifiques à chaque page
├── 📁 js/                       # Scripts
│   ├── main.js                  # Logique principale (thème, nav, reveal)
│   └── counter.js               # Animation des chiffres clés
└── 📁 assets/                   # Ressources statiques
    └── 📁 images/               # Images et logos
```

## Installation et Utilisation Locale

Étant un site purement statique, aucune installation complexe (comme `npm install`) n'est requise.

1. **Cloner ou télécharger le projet** sur votre machine locale.
2. **Pour le développement** : 
   - Il est recommandé d'utiliser une extension comme **Live Server** (sur VS Code) ou de lancer un serveur HTTP local (par exemple avec Python : `python -m http.server`) à la racine du projet. Cela évite les problèmes liés aux requêtes CORS ou au chargement de certains scripts en local (`file://`).
3. **Pour la production** :
   - Les fichiers peuvent être hébergés directement sur n'importe quel serveur web classique (Apache, Nginx, GitHub Pages, Vercel, Netlify, etc.).

## Fonctionnalités Clés

- **Design Responsive** : Optimisé pour fonctionner sur tous les supports (mobiles, tablettes, ordinateurs de bureau).
- **Mode Sombre (Dark Mode)** : Intégration native d'un basculeur de thème Clair/Sombre, mémorisant le choix de l'utilisateur.
- **Animations fluides** : Effets de révélation au défilement et micro-interactions pour une expérience utilisateur moderne.
- **Accessibilité** : Prise en compte des bonnes pratiques d'accessibilité web.

## Contact

Pour toute question technique relative au site web, veuillez contacter l'équipe technique de la FTE à l'adresse : **contact@fte-escrime.tg**
