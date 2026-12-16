Trouve ton artisan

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
- Git, pour récupérer le dépôt

## Installation de la base de données

Dans MySQL Workbench, exécuter les scripts dans cet ordre :

1. `database/00_create_schema.sql` — crée la base `trouve_ton_artisan`.
2. `database/01_create_tables.sql` — crée les tables.
3. `database/02_insert_data.sql` — insère les données de test.

Exécuter ces scripts sur une base neuve. Le script `01_create_tables.sql` contient des instructions `DROP TABLE IF EXISTS` qui suppriment les tables existantes avant de les recréer.

Le fichier `database/trouve_ton_artisan.sql` est une sauvegarde complète combinant la structure et les données. Ne pas l’exécuter en plus des deux scripts séparés.

Les fichiers `03_requetes_test.sql` et `04_requetes_test_trouve_ton_artisan.sql` contiennent des requêtes de test facultatives.

## Configuration et lancement en local

Créer le fichier local `server/.env` avec les informations de connexion MySQL :

```env
DB_HOST=localhost
DB_USER=artisan_app
DB_PASSWORD=your_password_here
DB_NAME=trouve_ton_artisan
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```

Remplacer `your_password_here` par le mot de passe MySQL configuré sur l’ordinateur. Créer au préalable l’utilisateur MySQL `artisan_app` et lui accorder les droits nécessaires sur `trouve_ton_artisan`, ou remplacer `DB_USER` et `DB_PASSWORD` par les identifiants locaux appropriés.

Si le serveur MySQL exige une clé publique RSA, définir aussi `MYSQL_PUBLIC_KEY` dans `server/.env` avec le contenu de la clé PEM sur une seule ligne; représenter chaque saut de ligne par les deux caractères `\n`. Le code convertit ces séquences en retours à la ligne. Le fichier `server/mysql-public-key.pem` peut servir de source pour cette valeur; `db.js` lit la variable d’environnement et ne lit pas ce fichier directement.

### Lancer l’API

Dans un terminal, depuis le dossier du projet :

```bash
cd server
npm install
node server.js
```

L’API démarre à l’adresse `http://localhost:5000`.

### Lancer le frontend

Dans un deuxième terminal, depuis le dossier du projet :

```bash
cd client
npm install
npm run dev
```

Ouvrir ensuite l’adresse indiquée par Vite, généralement `http://localhost:5173`.

## Déploiement sur Railway

Le projet est déployé en deux services Railway reliés au même dépôt GitHub :

- Service API `trouve-ton-artisan`, avec le répertoire racine `/server`.
- Service frontend `responsible-success`, avec le répertoire racine `/client`.

Configurer les variables dans le service API :

- `DB_HOST` : référence à `MySQL.MYSQLHOST`.
- `DB_USER` : référence à `MySQL.MYSQLUSER`.
- `DB_PASSWORD` : référence à `MySQL.MYSQLPASSWORD`.
- `DB_NAME` : `trouve_ton_artisan`.
- `MYSQL_PUBLIC_KEY` : contenu de la clé publique PEM. Les sauts de ligne peuvent être fournis sous la forme `\n`.
- `CLIENT_ORIGIN` : origine publique exacte du frontend, sans barre oblique finale.

Configurer dans le service frontend :

- `VITE_API_URL` : URL publique de base de l’API, sans barre oblique finale. Vite intègre cette variable à la compilation; redéployer le frontend après toute modification.
- Commande de démarrage : `npm run preview -- --host 0.0.0.0 --port $PORT`.

Adresses actuellement publiées :

- Frontend : https://responsible-success-production-4d913079.up.railway.app
- API : https://trouve-ton-artisan-production-a60a58f2.up.railway.app
- Vérification de l’API : `/api/health`
- Liste des artisans : `/api/artisans`

Ces domaines peuvent changer; vérifier les domaines actifs dans Railway avant de les utiliser.

## Routes de l’API

- `GET /api/health` — vérifie que le serveur et la base de données sont accessibles.
- `GET /api/artisans` — retourne la liste des artisans.

## Sécurité et informations sensibles

- Ne jamais publier les mots de passe, `server/.env` ou les valeurs des variables Railway.
- `.gitignore` exclut `server/.env`, `server/mysql-public-key.pem`, les dossiers `node_modules` et les fichiers générés dans `client/dist`.
- Le serveur limite les requêtes cross-origin à l’origine déclarée dans `CLIENT_ORIGIN`.
- Le code prend en charge `MYSQL_PUBLIC_KEY` depuis l’environnement, ce qui évite de dépendre d’un fichier PEM absent du déploiement.
- Utiliser HTTPS en production et ne pas afficher les identifiants dans les journaux ou les réponses de l’API.

Ce résumé ne remplace pas l’analyse de sécurité et la veille demandées dans le dossier PDF; celles-ci doivent décrire les contrôles effectivement vérifiés et les sources consultées.
