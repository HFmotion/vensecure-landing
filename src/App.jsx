import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Manifiesto from './components/Manifiesto';
import Marquee from './components/Marquee';
import Pilares from './components/Pilares';
import Sectores from './components/Sectores';
import Estandar from './components/Estandar';
import Footer from './components/Footer';
import CotizacionModal from './components/CotizacionModal';
import './App.css';

function App() {
  const [isCotizacionOpen, setIsCotizacionOpen] = useState(false);
  const [preselectedSector, setPreselectedSector] = useState(null);

  const handleCotizarClick = useCallback((sector = null) => {
    setPreselectedSector(typeof sector === 'string' ? sector : null);
    setIsCotizacionOpen(true);
  }, []);

  const handleCotizacionClose = useCallback(() => {
    setIsCotizacionOpen(false);
    setPreselectedSector(null);
  }, []);

  return (
    <>
      <Navbar onCotizarClick={handleCotizarClick} />
      <main id="main-content">
        <Hero
          onCotizarClick={handleCotizarClick}
          onScrollToPilares={() => document.getElementById('pilares')?.scrollIntoView({ behavior: 'smooth' })}
        />
        <Manifiesto />
        <Marquee />
        <Pilares />
        <Sectores onCotizarClick={handleCotizarClick} />
        <Estandar />
        <Footer onCotizarClick={handleCotizarClick} />
      </main>
      <CotizacionModal
        isOpen={isCotizacionOpen}
        onClose={handleCotizacionClose}
        preselectedSector={preselectedSector}
      />
    </>
  );
}

export default App;