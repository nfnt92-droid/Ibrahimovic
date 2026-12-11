import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom'
import '@fontsource-variable/space-grotesk'
import '@fontsource/jetbrains-mono/500.css'
import './styles.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import { ClubPage, ContactPage, GalleryPage, NotFound, QualityPage, ServicePage } from './pages/Pages'

const Router = import.meta.env.MODE === 'pregled' ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="djelatnosti/:slug" element={<ServicePage />} />
          <Route path="kvaliteta-goriva" element={<QualityPage />} />
          <Route path="isomax" element={<QualityPage />} />
          <Route path="club-card" element={<ClubPage />} />
          <Route path="galerija" element={<GalleryPage />} />
          <Route path="kontakt" element={<ContactPage />} />
          <Route path="kontakti" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  </StrictMode>,
)
