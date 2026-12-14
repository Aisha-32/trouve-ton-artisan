import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getImage } from './Artisans'
import '../App.css'

const defaultAbout =
  'Les informations concernant cet artisan seront bientôt disponibles.'

function ArtisanDetail() {
  const { name } = useParams()
  const [artisan, setArtisan] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [notFound, setNotFound] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  useEffect(() => {
    const controller = new AbortController()

    async function loadArtisan() {
      setIsLoading(true)
      setLoadError('')
      setNotFound(false)
      setArtisan(null)

      try {
        const apiUrl =
          import.meta.env.VITE_API_URL || 'http://localhost:5000'

        const response = await fetch(`${apiUrl}/api/artisans`, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('La récupération des artisans a échoué.')
        }

        const rows = await response.json()
        const row = rows.find((item) => item.nom_artisan === name)

        if (!row) {
          setNotFound(true)
          return
        }

        setArtisan({
          id: row.id_artisan,
          name: row.nom_artisan,
          rating: Number(row.note),
          specialty: row.nom_specialite,
          city: row.ville,
          about: row.a_propos,
          email: row.email,
          website: row.site_web,
          image: row.image_url || row.nom_artisan,
          imageUrl: row.image_url,
        })
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error(error)
          setLoadError(
            'Impossible de charger cette fiche. Vérifiez que le serveur fonctionne.'
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadArtisan()

    return () => controller.abort()
  }, [name])

  function handleChange(event) {
    const { name: fieldName, value } = event.target

    setForm((currentForm) => ({
      ...currentForm,
      [fieldName]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!artisan?.email) {
      return
    }

    const body = [
      `Nom : ${form.name}`,
      `E-mail : ${form.email}`,
      '',
      form.message,
    ].join('\n')

    const mailto = `mailto:${artisan.email}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(body)}`

    window.location.href = mailto
  }

  if (isLoading) {
    return (
      <main className="artisan-detail-page" aria-busy="true">
        <p className="artisan-detail-status" role="status">
          Chargement de la fiche artisan…
        </p>
      </main>
    )
  }

  if (loadError) {
    return (
      <main className="artisan-detail-page">
        <p className="artisan-detail-status" role="alert">
          {loadError}
        </p>
        <Link to="/artisans">Retour à la liste des artisans</Link>
      </main>
    )
  }

  if (notFound || !artisan) {
    return (
      <main className="artisan-detail-page">
        <h1>Artisan introuvable</h1>
        <Link to="/artisans">Retour à la liste des artisans</Link>
      </main>
    )
  }

  return (
    <main className="artisan-detail-page">
      <nav className="breadcrumb" aria-label="Fil d’Ariane">
        <Link to="/">Accueil</Link>
        <span aria-hidden="true">›</span>
        <Link to="/artisans">Les artisans</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">Fiche artisan</span>
      </nav>

      <div className="artisan-detail-layout">
        <section className="artisan-profile">
          <div className="artisan-profile-heading">
            <img
              className="artisan-profile-image"
              src={getImage(artisan.image) || artisan.imageUrl || ''}
              alt={`Photo de ${artisan.name}`}
            />

            <div className="artisan-profile-info">
              <h1>{artisan.name}</h1>
              <strong>★ {artisan.rating.toFixed(1)}/5</strong>
              <p>{artisan.specialty}</p>
              <p>{artisan.city}</p>

              {artisan.website && (
                <p>
                  Site Web :{' '}
                  <a
                    href={artisan.website}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {artisan.website.replace(/^https?:\/\//, '')}
                  </a>
                </p>
              )}
            </div>
          </div>

          <section className="artisan-about">
            <h2>À propos</h2>
            <p>{artisan.about || defaultAbout}</p>
          </section>
        </section>

        <section className="contact-card">
          <h2>Contacter cet artisan</h2>
          <p>
            Une question ? Contactez cet artisan via le formulaire ci-dessous.
          </p>

          <form onSubmit={handleSubmit}>
            <label>
              <span className="visually-hidden">Votre nom</span>
              <input
                name="name"
                type="text"
                placeholder="Votre nom *"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <span className="visually-hidden">Votre adresse e-mail</span>
              <input
                name="email"
                type="email"
                placeholder="Votre adresse e-mail *"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <span className="visually-hidden">Objet</span>
              <input
                name="subject"
                type="text"
                placeholder="Objet *"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <span className="visually-hidden">Votre message</span>
              <textarea
                name="message"
                placeholder="Votre message *"
                value={form.message}
                onChange={handleChange}
                required
              />
            </label>

            <button type="submit">➤ Envoyer le message</button>
          </form>
        </section>
      </div>
    </main>
  )
}

export default ArtisanDetail