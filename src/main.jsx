import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Inicialización del lado del cliente después de la hidratación
if (typeof window !== 'undefined') {
  const initMotion = async () => {
    const { initSmoothScroll } = await import('./motion/smoothScroll');
    const { initScrambleHeadings } = await import('./motion/cipherScramble');
    const { initScrollCardsGlow } = await import('./motion/scrollCardsGlow');

    // Inicializar Lenis y obtener la instancia
    const { _lenis, cleanup } = initSmoothScroll();

    // Exponer Lenis globalmente para scrollCardsGlow
    if (_lenis) {
      window.__LENIS_INSTANCE__ = _lenis;
    }

    initScrambleHeadings();
    initScrollCardsGlow();
  };

  if ('requestIdleCallback' in window) {
    requestIdleCallback(initMotion, { timeout: 2000 });
  } else {
    setTimeout(initMotion, 0);
  }
}