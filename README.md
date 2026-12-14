# Trouve ton artisan

Application web permettant de rechercher des artisans près de chez soi en Auvergne-Rhône-Alpes, de consulter leur fiche et de les contacter.

## Fonctionnalités

- Affichage des artisans et de leurs spécialités.
- Recherche et filtrage par catégorie.
- Consultation de la fiche détaillée d’un artisan.
- Formulaire de contact sur la fiche artisan.

## Technologies

- Frontend : React et Vite
- Backend : Node.js et Express
- Base de données : MySQL

## Structure du projet

```text
trouve-ton-artisan/
├── client/                 # Application React
├── server/                 # API Express et connexion MySQL
├── database/
│   ├── 00_create_schema.sql
│   ├── 01_create_tables.sql
│   ├── 02_insert_data.sql
│   ├── trouve_ton_artisan.sql
│   ├── 03_requetes_test.sql
│   └── 04_requetes_test_trouve_ton_artisan.sql
├── .gitignore
└── README.md
```

## Prérequis

- Node.js et npm
- MySQL Server
- MySQL Workbench, pour exécuter les scripts SQL

## Installation de la base de données

Dans MySQL Workbench, exécuter les scripts dans cet ordre :

1. `database/00_create_schema.sql` — crée la base `trouve_ton_artisan`.
2. `database/01_create_tables.sql` — crée les tables.
3. `database/02_insert_data.sql` — insère les données de test.

Exécuter ces scripts sur une base neuve. Le script `01_create_tables.sql` contient des instructions `DROP TABLE IF EXISTS` qui suppriment les tables existantes avant de les recréer.

Le fichier `database/trouve_ton_artisan.sql` est une sauvegarde complète combinant la structure et les données. Ne pas l’exécuter en plus des deux scripts séparés.

Les fichiers `03_requetes_test.sql` et `04_requetes_test_trouve_ton_artisan.sql` contiennent des requêtes de test facultatives.

## Configuration du serveur

Créer le fichier local `server/.env` avec les informations de connexion MySQL :

```env
DB_HOST=localhost
DB_USER=artisan_app
DB_PASSWORD=your_password_here
DB_NAME=trouve_ton_artisan
PORT=5000
```

Remplacer `your_password_here` par le mot de passe MySQL configuré sur l’ordinateur.

Le serveur utilise également le fichier local `server/mysql-public-key.pem` pour la connexion MySQL. Le fichier `server/.env` et la clé publique sont propres à l’environnement local et ne doivent pas être publiés dans Git.

## Lancement du serveur

Dans un terminal, depuis le dossier du projet :

```bash
cd server
npm install
node server.js
```

Le serveur démarre à l’adresse `http://localhost:5000`.

## Lancement du frontend

Dans un deuxième terminal, depuis le dossier du projet :

```bash
cd client
npm install
npm run dev
```

Ouvrir ensuite l’adresse indiquée par Vite, généralement `http://localhost:5173`.

## Routes de l’API

- `GET /api/health` — vérifie que le serveur et la base de données sont accessibles.
- `GET /api/artisans` — retourne la liste des artisans.

## Informations sensibles

Ne pas publier le mot de passe MySQL ni le fichier `server/.env`. Les fichiers sensibles et les dossiers `node_modules` sont exclus du dépôt avec `.gitignore`.