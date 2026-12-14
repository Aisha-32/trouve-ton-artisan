const express = require('express')
const cors = require('cors')
const pool = require('./db')

const app = express()

const allowedOrigin =
    process.env.CLIENT_ORIGIN || 'http://localhost:5173'

app.use(cors({ origin: allowedOrigin }))
app.use(express.json())

app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1')
        res.json({ status: 'ok', database: 'connected' })
    } catch (error) {
        console.error(error.message)
        res.status(500).json({
            status: 'error',
            message: 'Database connection failed',
        })
    }
})

app.get('/api/artisans', async (req, res) => {
    try {
        const [artisans] = await pool.query(`
      SELECT
        a.id_artisan,
        a.nom_artisan,
        a.note,
        a.ville,
        a.a_propos,
        a.email,
        a.site_web,
        a.top,
        a.image_url,
        s.nom_specialite,
        c.nom_categorie
      FROM artisan AS a
      INNER JOIN specialite AS s
        ON a.id_specialite = s.id_specialite
      INNER JOIN categorie AS c
        ON s.id_categorie = c.id_categorie
      ORDER BY a.id_artisan
    `)

        res.json(artisans)
    } catch (error) {
        console.error(error.message)
        res.status(500).json({
            message: 'Unable to retrieve artisans',
        })
    }
})

const port = process.env.PORT || 5000

app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})