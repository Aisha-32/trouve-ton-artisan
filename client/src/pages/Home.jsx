import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

const images = import.meta.glob('../assets/imags/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

const categories = [
  { name: 'Bâtiment', icon: 'house' },
  { name: 'Services', icon: 'tools' },
  { name: 'Fabrication', icon: 'factory' },
  { name: 'Alimentation', icon: 'food' },
]

const preferredArtisanNames = [
  'Au pain chaud',
  'Chocolaterie Labbé',
  'Orville Salmons',
]

function normalize(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

function getImage(keyword) {
  const match = Object.entries(images).find(([path]) =>
    normalize(path).includes(normalize(keyword))
  )

  return match ? match[1] : ''
}

function Icon({ type }) {
  const paths = {
    house: (
      <>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9v11h14V9M9 20v-7h6v7" />
      </>
    ),
    tools: (
      <>
        <path d="m14 7 3-3 4 4-3 3" />
        <path d="m13 8 3 3-9 9a2 2 0 0 1-3-3z" />
        <path d="m5 5 5 5" />
      </>
    ),
    factory: (
      <>
        <path d="M3 21V10l6 4v-4l6 4V7h6v14z" />
        <path d="M7 18h2m4 0h2m3 0h1" />
      </>
    ),
    food: (
      <>
        <path d="M4 3v7m4-7v7M4 7h4m-2 3v11M16 3v18m0-18c4 3 4 7 0 10" />
      </>
    ),
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[type]}
    </svg>
  )
}

function Home() {
  const heroImage = getImage('menuisier')
  const [artisanList, setArtisanList] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadArtisans() {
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

        setArtisanList(
          rows.map((row) => ({
            id: row.id_artisan,
            name: row.nom_artisan,
            rating: Number(row.note),
            specialty: row.nom_specialite,
            city: row.ville,
            category: row.nom_categorie,
            image: row.image_url || row.nom_artisan,
            imageUrl: row.image_url,
            isTop: Number(row.top) === 1,
          }))
        )
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error(error)
          setLoadError(
            'Impossible de charger les artisans. Vérifiez que le serveur fonctionne.'
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadArtisans()

    return () => controller.abort()
  }, [])

  const categoryCards = useMemo(
    () =>
      categories.map((category) => {
        const count = artisanList.filter(
          (artisan) => artisan.category === category.name
        ).length

        return {
          ...category,
          count: isLoading ? '… artisans' : `${count} artisans`,
        }
      }),
    [artisanList, isLoading]
  )

  const featuredArtisans = useMemo(() => {
    if (artisanList.length === 0) {
      return []
    }

    const selected = artisanList.filter((artisan) => artisan.isTop).slice(0, 3)

    for (const name of preferredArtisanNames) {
      if (selected.length >= 3) {
        break
      }

      const artisan = artisanList.find((item) => item.name === name)

      if (artisan && !selected.some((item) => item.id === artisan.id)) {
        selected.push(artisan)
      }
    }

    for (const artisan of artisanList) {
      if (selected.length >= 3) {
        break
      }

      if (!selected.some((item) => item.id === artisan.id)) {
        selected.push(artisan)
      }
    }

    return selected
  }, [artisanList])

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <h1>
            Trouvez votre artisan
            <br />
            près de chez vous
          </h1>
          <p>
            Des professionnels qualifiés pour tous vos projets
            <br />
            en Auvergne-Rhône-Alpes
          </p>
        </div>

        <div className="hero-image">
          {heroImage && (
            <img src={heroImage} alt="Artisan menuisier au travail" />
          )}
        </div>
      </section>

      <nav className="categories" id="categories" aria-label="Catégories">
        {categoryCards.map((category) => (
          <Link
            key={category.name}
            to={`/artisans?category=${encodeURIComponent(category.name)}`}
            className={`category-card ${
              category.icon === 'tools' ? 'services' : category.icon
            }`}
          >
            <span className="category-icon">
              <Icon type={category.icon} />
            </span>

            <span className="category-info">
              <strong>{category.name}</strong>
              <small>{category.count}</small>
            </span>

            <span className="category-arrow" aria-hidden="true">
              ›
            </span>
          </Link>
        ))}
      </nav>

      <section className="steps">
        <h2>Comment trouver mon artisan ?</h2>

        <div className="steps-list">
          <div className="step">
            <span>1</span>
            <p>Choisir la catégorie d’artisanat dans le menu</p>
          </div>

          <div className="step">
            <span>2</span>
            <p>Choisir un artisan</p>
          </div>

          <div className="step">
            <span>3</span>
            <p>Le contacter via le formulaire de contact</p>
          </div>

          <div className="step">
            <span>4</span>
            <p>Une réponse sera apportée sous 48h</p>
          </div>
        </div>
      </section>

      <section className="artisans">
        <h2>Les artisans du mois</h2>

        <div className="artisans-list">
          {isLoading ? (
            <p className="home-feedback" role="status">
              Chargement des artisans…
            </p>
          ) : loadError ? (
            <p className="home-feedback" role="alert">
              {loadError}
            </p>
          ) : featuredArtisans.length > 0 ? (
            featuredArtisans.map((artisan) => (
              <Link
                className="artisan-card"
                key={artisan.id}
                to={`/artisans/${encodeURIComponent(artisan.name)}`}
              >
                <img
                  src={getImage(artisan.image) || artisan.imageUrl || ''}
                  alt=""
                />

                <div className="artisan-info">
                  <h3>{artisan.name}</h3>
                  <strong>★ {artisan.rating.toFixed(1)}/5</strong>
                  <p>{artisan.specialty}</p>
                  <small>{artisan.city}</small>
                </div>
              </Link>
            ))
          ) : (
            <p className="home-feedback">Aucun artisan disponible.</p>
          )}
        </div>
      </section>
    </main>
  )
}

export default Home