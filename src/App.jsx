import React from 'react'
import PortfolioNavbar from "./components/PortfolioNavbar"
import PortfolioHero from "./components/PortfolioHero"
import PortfolioAbout from './components/PorftfolioAbout'
import PortfolioServices from './components/PortfolioServices'
import PortfolioContact from './components/PortfolioContact'
import PortfolioGallery from './components/PortfolioGallery'


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <Router>
    <PortfolioNavbar />
    <Routes>
      <Route path="/" element={<PortfolioHero />} />
      <Route path="/about" element={<PortfolioAbout />} />
      <Route path="/services" element={<PortfolioServices />} />
      <Route path="/contact" element={<PortfolioContact />} />
      <Route path="/gallery" element={<PortfolioGallery />} />


    </Routes>
  </Router>
  )
}

export default App
