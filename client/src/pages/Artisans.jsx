import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import '../App.css'

const images = import.meta.glob('../assets/imags/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

const categories = [
  'Tous',
  'Bâtiment',
  'Services',
  'Fabrication',
  'Alimentation',
]

const PAGE_SIZE = 9

export const artisans = [
  {
    name: 'Boucherie Dumont',
    rating: 4.5,
    specialty: 'Boucher',
    city: 'Lyon',
    category: 'Alimentation',
    image: 'Boucherie Dumont',
  },
  {
    name: 'Au pain chaud',
    rating: 4.8,
    specialty: 'Boulanger',
    city: 'Montélimar',
    category: 'Alimentation',
    image: 'Au pain chaud',
  },
  {
    name: 'Chocolaterie Labbé',
    rating: 4.9,
    specialty: 'Chocolatier',
    city: 'Lyon',
    category: 'Alimentation',
    image: 'Chocolaterie Labbé',
  },
  {
    name: 'Traiteur Truchon',
    rating: 4.1,
    specialty: 'Traiteur',
    city: 'Lyon',
    category: 'Alimentation',
    image: 'Traiteur Truchon',
  },
  {
    name: 'Orville Salmons',
    rating: 5.0,
    specialty: 'Chauffagiste',
    city: 'Évian',
    category: 'Bâtiment',
    image: 'Orville Salmons',
  },
  {
    name: 'Mont Blanc Électricité',
    rating: 4.5,
    specialty: 'Électricien',
    city: 'Chamonix',
    category: 'Bâtiment',
    image: 'Mont Blanc Eléctricité',
  },
  {
    name: 'Boutot & fils',
    rating: 4.7,
    specialty: 'Menuisier',
    city: 'Bourg-en-Bresse',
    category: 'Bâtiment',
    image: 'Boutot & fils',
  },
  {
    name: 'Vallis Bellemare',
    rating: 4.0,
    specialty: 'Plombier',
    city: 'Vienne',
    category: 'Bâtiment',
    image: 'Vallis Bellemare',
  },
  {
    name: 'Claude Quinn',
    rating: 4.2,
    specialty: 'Bijoutier',
    city: 'Aix-les-Bains',
    category: 'Fabrication',
    image: 'Claude Quinn',
  },
  {
    name: 'Amitee Lécuyer',
    rating: 4.5,
    specialty: 'Couturier',
    city: 'Annecy',
    category: 'Fabrication',
    image: 'Amitee Lécuyer',
  },
  {
    name: 'Ernest Carignan',
    rating: 5.0,
    specialty: 'Ferronnier',
    city: 'Le Puy-en-Velay',
    category: 'Fabrication',
    image: 'Ernest Carignan',
  },
  {
    name: 'Royden Charbonneau',
    rating: 3.8,
    specialty: 'Coiffeur',
    city: 'Saint-Priest',
    category: 'Services',
    image: 'Royden Charbonneau',
  },
  {
    name: 'Leala Dennis',
    rating: 3.8,
    specialty: 'Coiffeur',
    city: 'Chambéry',
    category: 'Services',
    image: 'Leala Dennis',
  },
  {
    name: "C'est sup'hair",
    rating: 4.1,
    specialty: 'Coiffeur',
    city: 'Romans-sur-Isère',
    category: 'Services',
    image: "C'est sup'hair",
  },
  {
    name: 'Le monde des fleurs',
    rating: 4.6,
    specialty: 'Fleuriste',
    city: 'Annonay',
    category: 'Services',
    image: 'Le monde des fleurs',
  },
  {
    name: 'Valérie Laderoute',
    rating: 4.5,
    specialty: 'Toiletteur',
    city: 'Valence',
    category: 'Services',
    image: 'Valérie Laderoute',
  },
  {
    name: 'CM Graphisme',
    rating: 4.4,
    specialty: 'Webdesign',
    city: 'Valence',
    category: 'Services',
    image: 'CM Graphisme',
  },
]

function normalize(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function getImage(keyword) {
  const match = Object.entries(images).find(([path]) =>
    normalize(path).includes(normalize(keyword))
  )

  return match ? match[1] : ''
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  )
}

function Artisans() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [artisanList, setArtisanList] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const requestedCategory = searchParams.get('category')
  const activeCategory = categories.includes(requestedCategory)
    ? requestedCategory
    : 'Tous'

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

        const formattedArtisans = rows.map((row) => ({
          id: row.id_artisan,
          name: row.nom_artisan,
          rating: Number(row.note),
          specialty: row.nom_specialite,
          city: row.ville,
          category: row.nom_categorie,
          image: row.image_url || row.nom_artisan,
          imageUrl: row.image_url,
        }))

        setArtisanList(formattedArtisans)
        setLoadError('')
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

  useEffect(() => {
    setSearch(searchParams.get('search') || '')
    setCurrentPage(1)
  }, [searchParams])

  const filteredArtisans = useMemo(() => {
    return artisanList.filter((artisan) => {
      const matchesSearch = normalize(artisan.name).includes(
        normalize(search.trim())
      )
      const matchesCategory =
        activeCategory === 'Tous' || artisan.category === activeCategory

      return matchesSearch && matchesCategory
    })
  }, [activeCategory, artisanList, search])

  const pageCount = Math.max(1, Math.ceil(filteredArtisans.length / PAGE_SIZE))
  const visibleArtisans = filteredArtisans.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  function submitSearch(event) {
    event.preventDefault()

    const nextParams = new URLSearchParams()

    if (search.trim()) {
      nextParams.set('search', search.trim())
    }

    if (activeCategory !== 'Tous') {
      nextParams.set('category', activeCategory)
    }

    setCurrentPage(1)
    setSearchParams(nextParams)
  }

  function selectCategory(category) {
    const nextParams = new URLSearchParams()

    if (search.trim()) {
      nextParams.set('search', search.trim())
    }

    if (category !== 'Tous') {
      nextParams.set('category', category)
    }

    setCurrentPage(1)
    setSearchParams(nextParams)
  }

  return (
    <main className="artisans-page">
      <section className="artisans-intro">
        <nav className="breadcrumb" aria-label="Fil d’Ariane">
          <Link to="/">Accueil</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">Les artisans</span>
        </nav>

        <header className="artisans-header">
          <h1>Les artisans</h1>
          <p>Découvrez tous les professionnels près de chez vous</p>
        </header>

        <form
          className="artisans-search"
          role="search"
          onSubmit={submitSearch}
        >
          <label className="visually-hidden" htmlFor="artisan-search">
            Rechercher un artisan par son nom
          </label>

          <div className="artisan-search-field">
            <SearchIcon />
            <input
              id="artisan-search"
              type="search"
              placeholder="Rechercher un artisan par son nom"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value)
                setCurrentPage(1)
              }}
            />
          </div>

          <button type="submit">Rechercher</button>
        </form>
      </section>

      <nav className="artisans-filters" aria-label="Filtrer par catégorie">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={activeCategory === category ? 'active' : ''}
            aria-pressed={activeCategory === category}
            onClick={() => selectCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      <section className="artisans-results" aria-label="Liste des artisans">
        {isLoading ? (
          <p className="artisans-feedback" role="status">
            Chargement des artisans…
          </p>
        ) : loadError ? (
          <p className="artisans-feedback" role="alert">
            {loadError}
          </p>
        ) : visibleArtisans.length > 0 ? (
          visibleArtisans.map((artisan) => (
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
                <strong
                  aria-label={`Note : ${artisan.rating.toFixed(1)} sur 5`}
                >
                  ★ {artisan.rating.toFixed(1)}/5
                </strong>
                <p>{artisan.specialty}</p>
                <small>{artisan.city}</small>
              </div>
            </Link>
          ))
        ) : (
          <p className="artisans-feedback">Aucun artisan trouvé.</p>
        )}
      </section>

      {!isLoading &&
        !loadError &&
        filteredArtisans.length > PAGE_SIZE && (
          <nav className="pagination" aria-label="Pages des résultats">
            <button
              type="button"
              aria-label="Page précédente"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
            >
              ‹
            </button>

            {Array.from(
              { length: pageCount },
              (_, index) => index + 1
            ).map((page) => (
              <button
                key={page}
                type="button"
                className={currentPage === page ? 'active' : ''}
                aria-current={currentPage === page ? 'page' : undefined}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              aria-label="Page suivante"
              disabled={currentPage === pageCount}
              onClick={() => setCurrentPage((page) => page + 1)}
            >
              ›
            </button>
          </nav>
        )}
    </main>
  )
}

export default Artisans