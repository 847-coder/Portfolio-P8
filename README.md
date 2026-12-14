# Portfolio Développeur Web — V2

## Présentation

Ce portfolio a été réalisé dans le cadre du projet final de la formation Développeur Web d'OpenClassrooms.

Il présente mon parcours, mes compétences techniques et mes réalisations à travers une application web full-stack développée avec la stack MERN et une architecture backend inspirée de la Clean Architecture.

L'application dispose également d'un espace d'administration sécurisé permettant de gérer dynamiquement les projets sans modifier le code source.

## Objectifs du projet

- Présenter mon parcours et mes compétences techniques.
- Mettre en valeur mes réalisations.
- Développer une application web dynamique et responsive.
- Concevoir une API REST structurée et sécurisée.
- Mettre en place une architecture maintenable et évolutive.
- Administrer les projets depuis une interface dédiée.
- Déployer une application full-stack en production.

## Démonstration

Portfolio en production : https://portfolio-p8-two.vercel.app

## Fonctionnalités

### Espace public

- Page d'accueil.
- Présentation du développeur.
- Présentation des compétences techniques.
- Affichage dynamique des projets depuis MongoDB.
- Consultation des détails de chaque projet.
- Carrousel de présentation des projets.
- Formulaire de contact fonctionnel avec EmailJS.
- Interface responsive.
- Optimisation du référencement naturel (SEO).
- Prise en compte des bonnes pratiques d'accessibilité.

### Espace administrateur

- Authentification sécurisée par JWT.
- Protection des routes privées.
- Tableau de bord administrateur.
- Consultation des projets.
- Création de nouveaux projets.
- Modification des projets existants.
- Suppression des projets.
- Validation des données.
- Gestion de l'expiration de la session.
- Déconnexion de l'administrateur.

## Stack technique

### Frontend

| Technologie | Utilisation |
|---|---|
| React 19 | Développement de l'interface utilisateur |
| Vite 8 | Environnement de développement et compilation |
| React Router 7 | Gestion de la navigation |
| JavaScript | Logique applicative |
| Sass / SCSS | Mise en forme de l'interface |
| React Icons | Gestion des icônes |
| Fetch API | Communication avec le backend |
| EmailJS | Envoi des messages du formulaire de contact |
| ESLint | Analyse statique du code |

### Backend

| Technologie | Utilisation |
|---|---|
| Node.js | Environnement d'exécution JavaScript |
| Express 5 | Création de l'API REST |
| Mongoose 9 | Communication avec MongoDB |
| JSON Web Token | Authentification |
| bcrypt | Hachage et vérification des mots de passe |
| Zod 4 | Validation des données |
| Helmet | En-têtes HTTP de sécurité |
| CORS | Configuration des origines autorisées |
| Express Rate Limit | Limitation des tentatives de connexion |
| dotenv | Gestion des variables d'environnement |

### Base de données

- MongoDB.
- MongoDB Atlas.
- Modélisation des données avec Mongoose.
- Persistance des projets et des comptes administrateurs.

## Architecture du projet

Le backend repose sur quatre couches inspirées des principes de la Clean Architecture.

### Domain

Cette couche contient les entités métier et les contrats des repositories.

Elle définit les principales structures métier indépendamment des détails liés à la base de données ou au framework HTTP.

### Application

Cette couche contient les cas d'utilisation de l'application.

Les principaux cas d'utilisation sont :

- GetProjects : récupérer tous les projets.
- GetProjectById : récupérer un projet.
- CreateProject : créer un projet.
- UpdateProject : modifier un projet.
- DeleteProject : supprimer un projet.
- LoginAdmin : authentifier un administrateur.

### Infrastructure

Cette couche contient les implémentations techniques nécessaires au fonctionnement de l'application :

- Connexion à MongoDB.
- Modèles Mongoose.
- Implémentation des repositories MongoDB.
- Persistance et récupération des données.

### Presentation

Cette couche gère les interactions HTTP avec les clients de l'application :

- Routes Express.
- Contrôleurs.
- Middlewares d'authentification.
- Validation des données avec Zod.
- Transmission des réponses HTTP.

### Communication entre les couches

```text
Frontend React
      |
      v
API REST Express
      |
      v
Presentation
      |
      v
Application
      |
      v
Contrats des repositories (Domain)
      |
      v
Implémentations MongoDB (Infrastructure)
      |
      v
MongoDB Atlas
```

Les implémentations des repositories sont injectées dans les cas d'utilisation depuis le fichier `app.js`.

Cette organisation favorise la séparation des responsabilités, la maintenabilité et l'évolution de l'application.

## Arborescence du projet

```text
Portfolio-P8/
├── backend/
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── createAdmin.js
│       ├── updateProjects.js
│       │
│       ├── domain/
│       │   ├── entities/
│       │   │   ├── Admin.js
│       │   │   └── Project.js
│       │   └── repositories/
│       │       ├── AdminRepository.js
│       │       └── ProjectRepository.js
│       │
│       ├── application/
│       │   └── usecases/
│       │       ├── CreateProject.js
│       │       ├── DeleteProject.js
│       │       ├── GetProjectById.js
│       │       ├── GetProjects.js
│       │       ├── LoginAdmin.js
│       │       └── UpdateProject.js
│       │
│       ├── infrastructure/
│       │   ├── database/
│       │   │   └── mongodb.js
│       │   ├── models/
│       │   │   ├── AdminModel.js
│       │   │   └── ProjectModel.js
│       │   └── repositories/
│       │       ├── MongoAdminRepository.js
│       │       └── MongoProjectRepository.js
│       │
│       └── presentation/
│           ├── controllers/
│           │   ├── AuthController.js
│           │   └── ProjectController.js
│           ├── middlewares/
│           │   └── auth.js
│           ├── routes/
│           │   ├── AuthRoutes.js
│           │   └── ProjectRoutes.js
│           └── validators/
│               ├── authValidator.js
│               └── projectValidator.js
│
├── frontend/
│   ├── public/
│   ├── package.json
│   └── src/
│       ├── assets/
│       ├── components/
│       │   └── admin/
│       │       ├── AdminHeader.jsx
│       │       ├── ProjectForm.jsx
│       │       ├── ProjectTable.jsx
│       │       └── ProtectedRoute.jsx
│       ├── data/
│       ├── pages/
│       │   └── admin/
│       │       ├── AdminPage.jsx
│       │       └── LoginPage.jsx
│       ├── services/
│       │   ├── authService.js
│       │   └── projectService.js
│       ├── App.jsx
│       └── main.jsx
│
└── README.md
```

## API REST

### Routes publiques

| Méthode | Endpoint | Description |
|---|---|---|
| GET | /api/projects | Récupérer tous les projets |
| GET | /api/projects/:id | Récupérer un projet par son identifiant |
| POST | /api/auth/login | Authentifier un administrateur |

### Routes protégées

| Méthode | Endpoint | Description |
|---|---|---|
| POST | /api/projects | Créer un projet |
| PUT | /api/projects/:id | Modifier un projet |
| DELETE | /api/projects/:id | Supprimer un projet |

Les routes protégées nécessitent un token JWT valide associé au rôle administrateur.

Le token est transmis dans l'en-tête HTTP suivant :

```http
Authorization: Bearer <token>
```

## Authentification et sécurité

### Authentification JWT

L'authentification repose sur JSON Web Token.

Lors de la connexion :

1. L'administrateur transmet son adresse électronique et son mot de passe.
2. Les données sont validées avec Zod.
3. Le compte administrateur est recherché dans MongoDB.
4. Le mot de passe est vérifié avec bcrypt.
5. Un token JWT est généré si les identifiants sont valides.
6. Le frontend conserve le token dans sessionStorage.
7. Le token est transmis lors des requêtes protégées.
8. Le backend vérifie sa signature, sa validité et le rôle administrateur.

### Configuration JWT

| Paramètre | Valeur |
|---|---|
| Algorithme | HS256 |
| Durée de validité | 1 heure |
| Rôle autorisé | admin |
| Stockage frontend | sessionStorage |
| Variable de signature | JWT_SECRET |

### Protection des mots de passe

Les mots de passe sont hachés avec bcrypt avant leur enregistrement dans MongoDB.

- Facteur de coût bcrypt : 12.
- Longueur minimale du mot de passe initial : 12 caractères.
- Vérification des identifiants avec bcrypt.compare().

### Validation des données

Zod est utilisé pour valider les données transmises lors :

- De la connexion administrateur.
- De la création d'un projet.
- De la modification d'un projet.

### Autres mécanismes de sécurité

- Helmet : configuration des en-têtes HTTP de sécurité.
- CORS : configuration de l'origine frontend autorisée.
- Express Rate Limit : limitation à cinq tentatives de connexion par fenêtre de quinze minutes.
- Variables d'environnement : externalisation des paramètres sensibles.
- Middleware JWT : vérification des tokens et des autorisations.
- ProtectedRoute : contrôle de l'accès aux pages privées côté frontend.
- Gestion de l'expiration des sessions.
- Gestion centralisée des erreurs HTTP.
- Communication HTTPS en production.

### Gestion des erreurs HTTP

| Code HTTP | Signification |
|---|---|
| 400 | Données ou identifiant invalides |
| 401 | Authentification manquante ou invalide |
| 403 | Accès interdit |
| 429 | Trop de tentatives de connexion |
| 500 | Erreur interne du serveur |

## Administration des projets

L'espace administrateur permet de gérer les projets à travers les quatre opérations CRUD.

| Opération | Description |
|---|---|
| Create | Créer un projet |
| Read | Consulter les projets |
| Update | Modifier un projet |
| Delete | Supprimer un projet |

Les modifications sont enregistrées dans MongoDB et peuvent être consultées depuis l'interface publique sans modifier directement le code source.

## Formulaire de contact

Le formulaire de contact utilise EmailJS afin de permettre l'envoi de messages directement depuis l'interface React.

### Fonctionnalités

- Saisie du nom.
- Saisie de l'adresse électronique.
- Saisie de l'objet.
- Saisie du message.
- Gestion de l'état du formulaire avec React.
- Indicateur d'envoi.
- Désactivation du bouton pendant l'envoi.
- Message de confirmation ou d'erreur.
- Réinitialisation du formulaire après un envoi réussi.

## Installation locale

### Prérequis

- Node.js compatible avec les dépendances du projet.
- npm.
- Git.
- Une base de données MongoDB.
- Un compte EmailJS configuré.

### 1. Cloner le projet

```bash
git clone https://github.com/847-coder/Portfolio-P8.git
cd Portfolio-P8
```

### 2. Installer le backend

```bash
cd backend
npm install
```

### 3. Configurer les variables d'environnement du backend

Créer un fichier `.env` dans le dossier `backend`.

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password
```

| Variable | Description |
|---|---|
| PORT | Port du serveur Express |
| MONGODB_URI | URI de connexion MongoDB |
| JWT_SECRET | Clé secrète utilisée pour signer et vérifier les JWT |
| FRONTEND_URL | Origine frontend autorisée par CORS |
| ADMIN_EMAIL | Adresse électronique de l'administrateur initial |
| ADMIN_PASSWORD | Mot de passe de l'administrateur initial |

Les valeurs présentées sont des exemples et doivent être remplacées par une configuration personnelle.

Les fichiers `.env` contenant des informations sensibles ne doivent pas être publiés sur GitHub.

### 4. Créer un administrateur

Depuis le dossier `backend` :

```bash
node src/createAdmin.js
```

Le script vérifie les identifiants, recherche un éventuel compte existant, hache le mot de passe et enregistre le nouvel administrateur dans MongoDB.

### 5. Démarrer le backend

```bash
npm run dev
```

Le serveur utilise par défaut le port 4000.

Pour démarrer le backend sans le mode de surveillance :

```bash
npm start
```

### 6. Installer le frontend

Dans un second terminal, depuis la racine du projet :

```bash
cd frontend
npm install
```

### 7. Configurer les variables d'environnement du frontend

Créer un fichier `.env` dans le dossier `frontend`.

```env
VITE_API_URL=http://localhost:4000/api/projects
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

| Variable | Description |
|---|---|
| VITE_API_URL | URL de l'API des projets |
| VITE_EMAILJS_SERVICE_ID | Identifiant du service EmailJS |
| VITE_EMAILJS_TEMPLATE_ID | Identifiant du modèle de message |
| VITE_EMAILJS_PUBLIC_KEY | Clé publique EmailJS |

Les variables préfixées par `VITE_` sont accessibles depuis le navigateur et ne doivent pas contenir de secrets privés.

### 8. Démarrer le frontend

```bash
npm run dev
```

L'application est accessible localement sur le port 5173 par défaut.

## Design et expérience utilisateur

Les maquettes du portfolio ont été réalisées avec Figma.

L'identité visuelle repose sur :

- Une interface sombre.
- Une palette de couleurs anthracite et violet.
- Les typographies Inter et Space Grotesk.
- Des composants réutilisables.
- Une navigation cohérente.
- Une adaptation aux différentes tailles d'écran.

## SEO et accessibilité

Plusieurs optimisations ont été intégrées au projet :

- Composant SEO dédié.
- Utilisation d'une structure HTML sémantique.
- Optimisation des images.
- Utilisation du format WebP.
- Vérification des contrastes.
- Adaptation responsive.
- Association des champs de formulaire à leurs labels.
- Messages de statut accessibles dans le formulaire de contact.
- Audits avec Lighthouse.

## Tests et qualité

La validation du projet repose sur des tests fonctionnels manuels et des vérifications techniques.

### Vérifications fonctionnelles

- Affichage des projets.
- Consultation des détails des projets.
- Authentification administrateur.
- Création des projets.
- Modification des projets.
- Suppression des projets.
- Protection des fonctionnalités d'administration.
- Envoi des messages depuis le formulaire de contact.
- Navigation en production.
- Comportement responsive.

### Vérifications techniques

- Tests de l'API avec Postman.
- Vérification des dépendances avec npm audit.
- Audits Lighthouse.
- Vérifications d'accessibilité.
- Vérification du fonctionnement de l'application en production.

### Analyse statique du frontend

Depuis le dossier `frontend` :

```bash
npm run lint
```

### Compilation pour la production

```bash
npm run build
```

### Prévisualisation du build

```bash
npm run preview
```

## Déploiement

L'application repose sur une infrastructure distribuée.

| Composant | Solution |
|---|---|
| Frontend | Vercel |
| Backend | Hébergement Node.js distant |
| Base de données | MongoDB Atlas |
| Service de messagerie | EmailJS |
| Gestion du code source | GitHub |

### Architecture de déploiement

```text
Utilisateur
     |
     v
Frontend React - Vercel
     |
     | Requêtes HTTPS
     v
API REST - Node.js / Express
     |
     v
MongoDB Atlas
```

Le formulaire de contact communique séparément avec le service EmailJS.

La configuration Vercel permet également de gérer les routes de la Single Page Application lors de l'actualisation d'une page.

## Gestion de projet

Le développement du portfolio a été organisé selon une démarche Agile inspirée de Scrum, adaptée à un projet individuel.

### Outils utilisés

- Trello : gestion et suivi des tâches.
- Figma : conception des maquettes.
- Git : gestion des versions.
- GitHub : hébergement du code source.
- Visual Studio Code : développement.
- Postman : tests de l'API.
- Lighthouse : audits de qualité.

### Organisation du développement

- Découpage du projet en tickets.
- Définition des tâches techniques.
- Priorisation des fonctionnalités.
- Estimation de la complexité avec les Story Points.
- Définition des critères de validation.
- Suivi de l'avancement avec un tableau Kanban.
- Développement itératif et incrémental.
- Gestion des branches Git.
- Vérification des fonctionnalités avant validation.

## Versionnement

Le projet utilise Git et GitHub pour assurer le suivi des modifications du code source.

Le développement de la V2 a été réalisé sur une branche dédiée avant son intégration dans la branche principale.

- Branche principale : main.
- Branche de développement : v2.
- Version du portfolio : 2.0.0.

## Perspectives d'évolution

Plusieurs améliorations pourront être apportées ultérieurement :

- Mise en place de tests unitaires.
- Mise en place de tests d'intégration.
- Mise en place de tests End-to-End.
- Automatisation des vérifications avec une pipeline CI/CD.
- Renforcement de la protection du formulaire contre les envois abusifs.
- Amélioration continue des performances.
- Amélioration continue de l'accessibilité.
- Enrichissement des fonctionnalités d'administration.

## Auteur

**Wassim Bentafat — Développeur Web**

Projet réalisé dans le cadre de la formation Développeur Web d'OpenClassrooms.

**Version 2.0.0 — Décembre 2026**