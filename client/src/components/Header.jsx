
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '../assets/Logo.png'
import Mascot from '../assets/favicon-32.png'

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  )
}

const categories = ['Bâtiment', 'Services', 'Fabrication', 'Alimentation']

function Header() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  function handleSearch(event) {
    event.preventDefault()
    const query = search.trim()
    navigate(query ? `/artisans?search=${encodeURIComponent(query)}` : '/artisans')
  }

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo" aria-label="Accueil Trouve ton artisan">
          <img className="logo-mascot" src={Mascot} alt="" />
          <img className="logo-wordmark" src={Logo} alt="Trouve ton artisan" />
        </Link>

        <nav className="navigation" aria-label="Catégories d'artisans">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/artisans?category=${encodeURIComponent(category)}`}
            >
              {category}
            </Link>
          ))}
        </nav>

        <form className="header-search" role="search" onSubmit={handleSearch}>
          <label className="visually-hidden" htmlFor="header-search">
            Rechercher un artisan par son nom
          </label>
          <SearchIcon />
          <input
            id="header-search"
            type="search"
            placeholder="Rechercher un artisan..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </form>
      </div>
    </header>
  )
}

export default Header