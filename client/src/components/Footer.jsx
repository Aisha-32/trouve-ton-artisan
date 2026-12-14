import { Link } from 'react-router-dom'
import Logo from '../assets/Logo.png'
import Mascot from '../assets/favicon-32.png'

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3H4.8A1.8 1.8 0 0 0 3 4.8C3 13.7 10.3 21 19.2 21a1.8 1.8 0 0 0 1.8-1.8V17l-5-2-1.2 2a14 14 0 0 1-5.8-5.8l2-1.2-2-5Z" />
    </svg>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <Link to="/" className="footer-logo" aria-label="Accueil Trouve ton artisan">
        <img className="logo-mascot" src={Mascot} alt="" />
        <img className="logo-wordmark" src={Logo} alt="Trouve ton artisan" />
      </Link>

      <div className="footer-contact">
        <strong>Nous contacter</strong>

        <div className="footer-contact-details">
          <div className="footer-address">
            <LocationIcon />
            <address>
              101 cours Charlemagne<br />
              CS 20033<br />
              69269 LYON CEDEX 02<br />
              France
            </address>
          </div>

          <a className="footer-phone" href="tel:+33426734000">
            <PhoneIcon />
            <span>+33 (0)4 26 73 40 00</span>
          </a>
        </div>
      </div>

      <nav className="footer-links" aria-label="Informations légales">
        <Link to="/mentions-legales">Mentions légales</Link>
        <Link to="/donnees-personnelles">Données personnelles</Link>
        <Link to="/cookies">Cookies</Link>
        <Link to="/accessibilite">Accessibilité</Link>
      </nav>
    </footer>
  )
}

export default Footer