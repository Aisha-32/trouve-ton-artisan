USE trouve_ton_artisan;

SELECT
    a.nom_artisan,
    a.note,
    s.nom_specialite
FROM artisan a
JOIN specialite s
    ON a.id_specialite = s.id_specialite
WHERE s.nom_specialite = 'Boulanger';

SELECT
    c.nom_categorie,
    COUNT(a.id_artisan) AS nombre_artisans
FROM categorie c
JOIN specialite s
    ON c.id_categorie = s.id_categorie
JOIN artisan a
    ON s.id_specialite = a.id_specialite
GROUP BY c.id_categorie, c.nom_categorie
ORDER BY c.nom_categorie;

SELECT
    nom_artisan,
    note,
    top
FROM artisan
WHERE top = 1;

SELECT
    nom_artisan,
    note
FROM artisan
ORDER BY note DESC;

SELECT
    nom_artisan,
    site_web
FROM artisan
WHERE site_web IS NULL OR site_web = '';