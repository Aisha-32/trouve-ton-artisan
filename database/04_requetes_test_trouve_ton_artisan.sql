USE trouve_ton_artisan;

SHOW TABLES;
DESCRIBE categorie;

DESCRIBE specialite;
SHOW CREATE TABLE specialite;

SELECT
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'trouve_ton_artisan'
  AND TABLE_NAME = 'specialite'
  AND REFERENCED_TABLE_NAME IS NOT NULL;
  
  SELECT
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'trouve_ton_artisan'
  AND TABLE_NAME = 'artisan'
  AND REFERENCED_TABLE_NAME IS NOT NULL;
  
  USE trouve_ton_artisan;
DESCRIBE artisan;

SELECT * FROM artisan;
SELECT * FROM categorie;
SELECT * FROM specialite;

SELECT * FROM artisan;

SELECT id_specialite, nom_specialite
FROM specialite
ORDER BY id_specialite;

SHOW CREATE TABLE specialite;

SELECT
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM information_schema.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'trouve_ton_artisan'
  AND TABLE_NAME = 'specialite'
  AND REFERENCED_TABLE_NAME IS NOT NULL;
  
  SELECT
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM information_schema.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'trouve_ton_artisan'
AND TABLE_NAME = 'specialite'
AND REFERENCED_TABLE_NAME IS NOT NULL;

SELECT
    (SELECT COUNT(*) FROM categorie) AS nombre_categories,
    (SELECT COUNT(*) FROM specialite) AS nombre_specialites,
    (SELECT COUNT(*) FROM artisan) AS nombre_artisans;

SELECT COUNT(*) AS nombre_artisans
FROM artisan;

-- Projet : Trouve ton artisan !
-- Import des 17 artisans depuis le fichier Excel fourni.
-- Les id_specialite sont récupérés par correspondance exacte du nom de spécialité.
-- image_url est omis car cette colonne n'existe pas dans le fichier Excel.

USE `trouve_ton_artisan`;

START TRANSACTION;

INSERT INTO `artisan`
    (`nom_artisan`, `note`, `ville`, `a_propos`, `email`, `site_web`, `top`, `id_specialite`)
SELECT
    donnees.nom_artisan,
    donnees.note,
    donnees.ville,
    donnees.a_propos,
    donnees.email,
    donnees.site_web,
    donnees.top,
    specialite.id_specialite
FROM (
    SELECT 'Boucherie Dumont' AS `nom_artisan`, 4.5 AS `note`, 'Lyon' AS `ville`, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ' AS `a_propos`, 'boucherie.dumond@gmail.com' AS `email`, NULL AS `site_web`, 0 AS `top`, 'Boucher' AS `nom_specialite`
    UNION ALL
    SELECT 'Au pain chaud', 4.8, 'Montélimar', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'aupainchaud@hotmail.com', NULL, 1, 'Boulanger'
    UNION ALL
    SELECT 'Chocolaterie Labbé', 4.9, 'Lyon', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'chocolaterie-labbe@gmail.com', 'https://chocolaterie-labbe.fr', 1, 'Chocolatier'
    UNION ALL
    SELECT 'Traiteur Truchon', 4.1, 'Lyon', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'contact@truchon-traiteur.fr', 'https://truchon-traiteur.fr', 0, 'Traiteur'
    UNION ALL
    SELECT 'Orville Salmons', 5.0, 'Evian', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'o-salmons@live.com', NULL, 1, 'Chauffagiste'
    UNION ALL
    SELECT 'Mont Blanc Eléctricité', 4.5, 'Chamonix', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'contact@mont-blanc-electricite.com', 'https://mont-blanc-electricite.com', 0, 'Electricien'
    UNION ALL
    SELECT 'Boutot & fils', 4.7, 'Bourg-en-bresse', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'boutot-menuiserie@gmail.com', 'https://boutot-menuiserie.com', 0, 'Menuisier'
    UNION ALL
    SELECT 'Vallis Bellemare', 4.0, 'Vienne', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'v.bellemare@gmail.com', 'https://plomberie-bellemare.com', 0, 'Plombier'
    UNION ALL
    SELECT 'Claude Quinn', 4.2, 'Aix-les-bains', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'claude.quinn@gmail.com', NULL, 0, 'Bijoutier'
    UNION ALL
    SELECT 'Amitee Lécuyer', 4.5, 'Annecy', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'a.amitee@hotmail.com', 'https://lecuyer-couture.com', 0, 'Couturier'
    UNION ALL
    SELECT 'Ernest Carignan', 5.0, 'Le Puy-en-Velay', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'e-carigan@hotmail.com', NULL, 0, 'Ferronier'
    UNION ALL
    SELECT 'Royden Charbonneau', 3.8, 'Saint-Priest', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'r.charbonneau@gmail.com', NULL, 0, 'Coiffeur'
    UNION ALL
    SELECT 'Leala Dennis', 3.8, 'Chambéry', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'l.dennos@hotmail.fr', 'https://coiffure-leala-chambery.fr', 0, 'Coiffeur'
    UNION ALL
    SELECT 'C''est sup''hair', 4.1, 'Romans-sur-Isère', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'sup-hair@gmail.com', 'https://sup-hair.fr', 0, 'Coiffeur'
    UNION ALL
    SELECT 'Le monde des fleurs', 4.6, 'Annonay', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'contact@le-monde-des-fleurs-annonay.fr', 'https://le-monde-des-fleurs-annonay.fr', 0, 'Fleuriste'
    UNION ALL
    SELECT 'Valérie Laderoute', 4.5, 'Valence', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'v-laredoute@gmail.com', NULL, 0, 'Toiletteur'
    UNION ALL
    SELECT 'CM Graphisme', 4.4, 'Valence', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'contact@cm-graphisme.com', 'https://cm-graphisme.com', 0, 'Webdesign'
) AS donnees
JOIN `specialite` AS specialite
    ON specialite.nom_specialite = donnees.nom_specialite;

-- Contrôle : le résultat attendu après import est 17.
SELECT COUNT(*) AS nombre_artisans_importes
FROM `artisan`;

COMMIT;

SELECT *
FROM artisan;

SELECT
    artisan.nom_artisan,
    specialite.nom_specialite
FROM artisan
JOIN specialite
    ON artisan.id_specialite = specialite.id_specialite;
    
    SELECT
    artisan.nom_artisan,
    specialite.nom_specialite,
    categorie.nom_categorie
FROM artisan
JOIN specialite
    ON artisan.id_specialite = specialite.id_specialite
JOIN categorie
    ON specialite.id_categorie = categorie.id_categorie;
    
    SELECT
    nom_artisan,
    note,
    top
FROM artisan
WHERE top = 1;
SELECT
    nom_artisan,
    ville,
    note
FROM artisan
WHERE ville = 'Lyon';

SELECT
    nom_artisan,
    COUNT(*) AS nombre
FROM artisan
GROUP BY nom_artisan
HAVING COUNT(*) > 1;

SELECT
    nom_artisan,
    COUNT(*) AS nombre
FROM artisan
GROUP BY nom_artisan
HAVING COUNT(*) > 1;

DELETE a1
FROM artisan AS a1
JOIN artisan AS a2
    ON a1.nom_artisan = a2.nom_artisan
    AND a1.id_artisan > a2.id_artisan;
    
    SET SQL_SAFE_UPDATES = 0;
    
SELECT a1.*
FROM artisan AS a1
JOIN artisan AS a2
    ON a1.nom_artisan = a2.nom_artisan
    AND a1.id_artisan > a2.id_artisan;
    DELETE a1
FROM artisan AS a1
JOIN artisan AS a2
    ON a1.nom_artisan = a2.nom_artisan
    AND a1.id_artisan > a2.id_artisan;
    
    SELECT COUNT(*) AS nombre_artisans
FROM artisan;

SELECT
    nom_artisan,
    COUNT(*) AS nombre
FROM artisan
GROUP BY nom_artisan
HAVING COUNT(*) > 1;

SELECT nom_artisan, note
FROM artisan
WHERE note < 0 OR note > 5;

SELECT *
FROM artisan
WHERE nom_artisan IS NULL
   OR ville IS NULL;
   
   SELECT id_artisan, nom_artisan, email
FROM artisan
WHERE email IS NULL OR email = '';

SELECT COUNT(*) AS sites_manquants
FROM artisan
WHERE site_web IS NULL OR site_web = '';

SELECT id_artisan, nom_artisan, site_web
FROM artisan
WHERE site_web IS NULL OR site_web = '';

SELECT a.id_artisan, a.nom_artisan, a.id_specialite
FROM artisan AS a
LEFT JOIN specialite AS s
ON a.id_specialite = s.id_specialite
WHERE s.id_specialite IS NULL;

SELECT s.id_specialite, s.nom_specialite, s.id_categorie
FROM specialite AS s
LEFT JOIN categorie AS c
ON s.id_categorie = c.id_categorie
WHERE c.id_categorie IS NULL;

SELECT
    a.nom_artisan,
    s.nom_specialite,
    c.nom_categorie
FROM artisan AS a
JOIN specialite AS s
    ON a.id_specialite = s.id_specialite
JOIN categorie AS c
    ON s.id_categorie = c.id_categorie;
    
    SELECT
    c.nom_categorie,
    COUNT(a.id_artisan) AS nombre_artisans,
    ROUND(AVG(a.note), 2) AS moyenne_notes
FROM categorie AS c
JOIN specialite AS s
    ON c.id_categorie = s.id_categorie
JOIN artisan AS a
    ON s.id_specialite = a.id_specialite
GROUP BY c.id_categorie, c.nom_categorie
ORDER BY moyenne_notes DESC;

SELECT
    nom_artisan,
    note,
    ville
FROM artisan
ORDER BY note DESC
LIMIT 5;

SELECT
    nom_artisan,
    ville,
    note
FROM artisan
WHERE ville = 'Lyon'
ORDER BY note DESC;


SELECT
    a.nom_artisan,
    s.nom_specialite,
    a.ville,
    a.note
FROM artisan AS a
JOIN specialite AS s
    ON a.id_specialite = s.id_specialite
WHERE s.nom_specialite = 'Coiffeur'
ORDER BY a.note DESC;

SELECT
    nom_artisan,
    note,
    ville
FROM artisan
WHERE top = 1
ORDER BY note DESC;

SELECT
    nom_artisan,
    site_web
FROM artisan
WHERE site_web IS NOT NULL
  AND site_web <> '';
  
  SELECT
    ville,
    COUNT(*) AS nombre_artisans
FROM artisan
GROUP BY ville
ORDER BY nombre_artisans DESC;


SELECT COUNT(*) AS total_artisans
FROM artisan;

SELECT COUNT(*) AS total_artisans
FROM artisan;

SELECT
    nom_artisan,
    COUNT(*) AS nombre
FROM artisan
GROUP BY nom_artisan
HAVING COUNT(*) > 1;


SELECT nom_artisan, note
FROM artisan
WHERE note < 0 OR note > 5 OR note IS NULL;


SELECT
    a.nom_artisan,
    a.id_specialite
FROM artisan a
LEFT JOIN specialite s
    ON a.id_specialite = s.id_specialite
WHERE s.id_specialite IS NULL;

SELECT
    s.nom_specialite,
    s.id_categorie
FROM specialite s
LEFT JOIN categorie c
    ON s.id_categorie = c.id_categorie
WHERE c.id_categorie IS NULL;