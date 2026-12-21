import { useRef, useEffect, useState } from 'react';
import './Marquee.css';

const pillars = [
  'SEGURIDAD ELECTRÓNICA Y SISTEMAS INTELIGENTES',
  'INFRAESTRUCTURA ELÉCTRICA, REDES E ILUMINACIÓN',
  'SEGURIDAD FÍSICA, INDUSTRIAL Y PROTECCIÓN EJECUTIVA',
];

const clients = [
  { name: 'Seguros Caracas', sector: 'Seguros' },
  { name: 'Centro Médico de Caracas', sector: 'Salud' },
  { name: 'Millennium Mall', sector: 'Centro Comercial' },
  { name: 'Médicos Sin Fronteras', sector: 'ONG Internacional' },
  { name: 'Pharmetique Labs', sector: 'Farmacéutico' },
  { name: 'La Santé', sector: 'Farmacéutico' },
  { name: 'Subway', sector: 'Franquicia' },
  { name: 'Cámara de Aseguradores de Venezuela', sector: 'Gremial' },
  { name: 'Vantage Latin America Corp Group', sector: 'Corporativo' },
  { name: 'Kabuki', sector: 'Gastronomía' },
  { name: 'Industria Metalmecánica Rainbow C.A.', sector: 'Industrial' },
];

export default function Marquee() {
  const marqueeRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee || prefersReducedMotion) return;

    let animationId;
    let position = 0;
    const speed = 0.5;

    const animate = () => {
      if (!isPaused) {
        position -= speed;
        const contentWidth = marquee.scrollWidth / 2;
        if (Math.abs(position) >= contentWidth) {
          position = 0;
        }
        marquee.style.transform = `translateX(${position}px)`;
      }
      animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationId);
  }, [isPaused, prefersReducedMotion]);

  const createMarqueeContent = () => {
    const repeatedPillars = Array(3).fill(pillars).flat();
    return repeatedPillars.map((pillar, i) => (
      <span key={i} className="marquee-item">
        <span className="marquee-dot" aria-hidden="true" />
        {pillar}
      </span>
    ));
  };

  return (
    <section id="marquee" className="section-lucien" aria-labelledby="marquee-title" style={{ backgroundColor: 'var(--bg-navy)' }}>
      {/* Marquee Cinético */}
      <div className="marquee-wrapper">
        <h3 id="marquee-title" className="visually-hidden">Nuestros Pilares</h3>
        <div
          ref={marqueeRef}
          className="marquee-track"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          aria-live="off"
          aria-hidden="true"
        >
          {createMarqueeContent()}
        </div>
      </div>

      {/* Lista Editorial de Clientes - Vertical centrada */}
      <div className="clients-wall">
        <div className="clients-header section-spine">
          <span className="lucien-eyebrow">CONFIANZA INSTITUCIONAL</span>
          <span className="lucien-dash" aria-hidden="true" />
          <span className="lucien-eyebrow">11 REFERENCIAS CORPORATIVAS</span>
        </div>
        <div className="clients-list" role="list" aria-label="Clientes corporativos">
          {clients.map((client, i) => (
            <div key={i} className="client-row" role="listitem">
              <span className="client-index">{String(i + 1).padStart(2, '0')}</span>
              <span className="client-name">{client.name}</span>
              <span className="client-sector">{client.sector}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}