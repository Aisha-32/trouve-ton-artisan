
import {
  BrowserRouter,
  Outlet,
  Route,
  Routes,
} from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Artisans from './pages/Artisans'
import ArtisanDetail from './pages/ArtisanDetail'
import StatusPage from './pages/StatusPage'

function SiteLayout() {
  return (
    <div className="site">
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/artisans" element={<Artisans />} />
          <Route path="/artisans/:name" element={<ArtisanDetail />} />

          <Route
            path="/mentions-legales"
            element={<StatusPage title="Mentions légales" />}
          />
          <Route
            path="/donnees-personnelles"
            element={<StatusPage title="Données personnelles" />}
          />
          <Route
            path="/accessibilite"
            element={<StatusPage title="Accessibilité" />}
          />
          <Route
            path="/cookies"
            element={<StatusPage title="Cookies" />}
          />

          <Route path="*" element={<StatusPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App