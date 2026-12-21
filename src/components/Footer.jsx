import { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, ArrowRight, Zap } from 'lucide-react';
import VensecureParticlesMark from './VensecureParticlesMark';
import './Footer.css';

export default function Footer({ onCotizarClick }) {
  const [caracasTime, setCaracasTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'America/Caracas',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      const timeString = now.toLocaleTimeString('es-VE', options);
      setCaracasTime(`CCS · VET ${timeString}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const generateWhatsAppLink = () => {
    const text = `Hola Vensecure, solicito información sobre sus servicios de seguridad.`;
    return `https://wa.me/584142347345?text=${encodeURIComponent(text)}`;
  };

  const generateMailtoLink = () => {
    const subject = 'Solicitud de información - Vensecure C.A.';
    const body = `Estimados,\n\nSolicito información sobre sus servicios de seguridad integral.\n\nDatos de contacto:\n- Nombre:\n- Empresa:\n- Teléfono:\n- Sector de interés:\n\nQuedo atento a su respuesta.\n\nSaludos,`;
    return `mailto:vensecure@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <footer id="footer" className="footer-section" aria-labelledby="footer-title" style={{ backgroundColor: 'var(--bg-navy)' }}>
      <div className="footer-container container-lucien">
        {/* Grid principal */}
        <div className="footer-grid">
          {/* Columna 1: Marca y Reloj */}
          <div className="footer-brand">
            <div className="brand-header">
              <img src={`${import.meta.env.BASE_URL}vensecure-logo.svg`} alt="Vensecure C.A." className="brand-logo" width="190" height="126" />
              <h3 id="footer-title" className="sr-only">Vensecure C.A.</h3>
              <p className="brand-tagline">Su Solución en Seguridad</p>
            </div>

            <div className="brand-clock" aria-live="polite" aria-label="Hora actual en Caracas">
              <Clock className="clock-icon" aria-hidden="true" />
              <span className="clock-time">{caracasTime}</span>
            </div>

            <p className="brand-description lucien-lead">
              Ingeniería de seguridad integrada para entornos críticos.
              Tres pilares, quince especialidades, un estándar innegociable.
            </p>

            <div className="brand-meta">
              <span className="meta-item"><strong>EST. 2009</strong></span>
              <span className="meta-divider" aria-hidden="true">·</span>
              <span className="meta-item"><strong>RIF J-29739620-9</strong></span>
              <span className="meta-divider" aria-hidden="true">·</span>
              <span className="meta-item"><strong>CARACAS · VENEZUELA</strong></span>
            </div>
          </div>

          {/* Columna 2: Contacto */}
          <div className="footer-contact">
            <h4 className="footer-column-title">Contacto Directo</h4>
            <ul className="contact-list" role="list">
              <li>
                <a href="tel:+582128984917" className="contact-item">
                  <Phone className="contact-icon" aria-hidden="true" />
                  <span className="contact-text">(0212) 898.49.17</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/584142347345" target="_blank" rel="noopener noreferrer" className="contact-item whatsapp">
                  <MessageSquare className="contact-icon" aria-hidden="true" />
                  <span className="contact-text">(0414) 234.73.45</span>
                  <Zap className="whatsapp-badge" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="mailto:vensecure@gmail.com" className="contact-item">
                  <Mail className="contact-icon" aria-hidden="true" />
                  <span className="contact-text">vensecure@gmail.com</span>
                </a>
              </li>
              <li>
                <span className="contact-item location">
                  <MapPin className="contact-icon" aria-hidden="true" />
                  <span className="contact-text">Caracas, Venezuela</span>
                </span>
              </li>
            </ul>
          </div>

          {/* Columna 3: Navegación */}
          <nav className="footer-nav" aria-label="Navegación del sitio">
            <h4 className="footer-column-title">Navegación</h4>
            <ul className="nav-list" role="list">
              <li><a href="#pilares" className="lucien-nav-link">Los 3 Pilares</a></li>
              <li><a href="#sectores" className="lucien-nav-link">Soluciones por Sector</a></li>
              <li><a href="#estandar" className="lucien-nav-link">Estándar Vensecure</a></li>
              <li><a href="#manifiesto" className="lucien-nav-link">Manifiesto y Respaldo</a></li>
            </ul>
          </nav>

          {/* Columna 4: CTAs de Conversión */}
          <div className="footer-ctas">
            <h4 className="footer-column-title">Próximo Paso</h4>
            <div className="cta-buttons">
              <button
                type="button"
                className="lucien-btn"
                onClick={() => onCotizarClick(null)}
              >
                <span className="lucien-btn__mask">
                  <span className="lucien-btn__label">Solicitar Diagnóstico</span>
                </span>
                <ArrowRight className="btn-arrow" aria-hidden="true" size={18} />
              </button>
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="lucien-btn lucien-btn--whatsapp"
              >
                <MessageSquare className="btn-icon" aria-hidden="true" size={18} />
                <span className="lucien-btn__mask">
                  <span className="lucien-btn__label">Hablar por WhatsApp</span>
                </span>
                <ArrowRight className="btn-arrow" aria-hidden="true" size={18} />
              </a>
              <a
                href={generateMailtoLink()}
                className="lucien-btn lucien-btn--email"
              >
                <Mail className="btn-icon" aria-hidden="true" size={18} />
                <span className="lucien-btn__mask">
                  <span className="lucien-btn__label">Escribir por Correo</span>
                </span>
                <ArrowRight className="btn-arrow" aria-hidden="true" size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Vensecure Particles Mark - Efecto MISC */}
        <div className="footer-particles-mark">
          <VensecureParticlesMark />
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="bottom-left">
            <p className="copyright lucien-mono">
              © 2026 Vensecure C.A. · RIF J-29739620-9 · Todos los derechos reservados.
            </p>
          </div>
          <div className="bottom-right">
            <p className="legal-links lucien-mono">
              Caracas, Venezuela · Seguridad Integral
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}