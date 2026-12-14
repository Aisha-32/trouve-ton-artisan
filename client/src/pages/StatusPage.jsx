import { Link } from 'react-router-dom'
import image404 from '../assets/imags/image 404.png'
import constructionImage from '../assets/imags/image 14 (1).png'

function StatusPage({ title }) {
  
  if (!title) {
    return (
      <main className="status-page status-page-404">
        <div className="status-404-content">
          <img
            className="status-404-image"
            src={image404}
            alt="Illustration de la page 404"
          />

          <h1>Page non trouvée</h1>

          <p>
            Désolé, la page que vous recherchez
            <br />
            n’existe pas ou a été déplacée.
          </p>

          <Link className="status-home-button" to="/">
            Retour à l’accueil
          </Link>
        </div>
      </main>
    )
  }

 
  return (
    <main className="status-page status-page-construction">
      <div className="status-construction-content">
        <nav className="status-breadcrumb" aria-label="Fil d’Ariane">
          <Link to="/">Accueil</Link>
          <span>›</span>
          <span>{title}</span>
        </nav>

        <h1>{title}</h1>

        <img
          className="status-construction-image"
          src={constructionImage}
          alt="Illustration d’une page en construction"
        />

        <h2>Page en construction</h2>

        <p>
          Cette page est en cours de réalisation.
          <br />
          Elle sera bientôt disponible.
        </p>
      </div>
    </main>
  )
}

export default StatusPage