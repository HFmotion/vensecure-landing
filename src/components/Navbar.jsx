import { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { id: 'pilares', label: 'Pilares' },
  { id: 'sectores', label: 'Sectores' },
  { id: 'marquee', label: 'Clientes' },
  { id: 'estandar', label: 'Empresa' },
];

export default function Navbar({ onCotizarClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const navbarRef = useRef(null);

  // IntersectionObserver para detectar sección activa
  useEffect(() => {
    const sections = document.querySelectorAll('main > section[id], main > footer[id]');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0.1 }
    );

    sections.forEach((section) => observer.observe(section));

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        ref={navbarRef}
        className={`lucien-navbar ${isScrolled ? 'is-scrolled' : ''}`}
        role="navigation"
        aria-label="Navegación principal"
      >
        <div className="navbar-container container-lucien">
          {/* Logo - Isotipo + Wordmark vectorizado oficial */}
          <a href="#hero" className="navbar-logo" aria-label="Vensecure C.A. - Inicio">
            <img src={`${import.meta.env.BASE_URL}vensecure-isotipo.svg`} alt="" className="navbar-isotipo" width="27" height="38" />
            <span className="navbar-wordmark">
              <img src={`${import.meta.env.BASE_URL}vensecure-wordmark.svg`} alt="Vensecure C.A." className="navbar-wordmark-svg" width="172" height="13" />
              <span className="wordmark-tagline">Su Solución en Seguridad</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="navbar-desktop">
            <ul className="navbar-links" role="menubar">
              {navLinks.map((link) => (
                <li key={link.id} role="none">
                  <button
                    role="menuitem"
                    className={`lucien-nav-link ${activeSection === link.id ? 'active' : ''}`}
                    onClick={() => scrollToSection(link.id)}
                    aria-current={activeSection === link.id ? 'page' : undefined}
                  >
                    {link.label}
                    <ArrowUpRight className="lucien-nav-link__arrow" aria-hidden="true" size={14} />
                  </button>
                </li>
              ))}
            </ul>

            <button
              className="lucien-btn"
              onClick={() => onCotizarClick(null)}
              aria-label="Solicitar cotización"
            >
              <span className="lucien-btn__mask">
                <span className="lucien-btn__label">COTIZAR</span>
              </span>
              <ArrowUpRight className="btn-arrow" aria-hidden="true" size={14} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="navbar-mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            className="navbar-mobile-overlay"
            onClick={() => setIsMobileMenuOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
          >
            <div className="navbar-mobile-panel" onClick={(e) => e.stopPropagation()}>
              <div className="mobile-panel-header">
                <div className="mobile-panel-brand">
                  <img src={`${import.meta.env.BASE_URL}vensecure-isotipo.svg`} alt="" className="mobile-panel-isotipo" width="24" height="34" />
                  <img src={`${import.meta.env.BASE_URL}vensecure-wordmark.svg`} alt="Vensecure C.A." className="mobile-panel-wordmark" width="145" height="11" />
                </div>
                <button
                  className="mobile-close-btn"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Cerrar menú"
                >
                  <X size={24} />
                </button>
              </div>
              <nav className="mobile-nav-links">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`}
                    onClick={() => scrollToSection(link.id)}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
              <button
                className="lucien-btn mobile-cta"
                onClick={() => { onCotizarClick(null); setIsMobileMenuOpen(false); }}
              >
                <span className="lucien-btn__mask">
                  <span className="lucien-btn__label">COTIZAR</span>
                </span>
                <ArrowUpRight className="btn-arrow" size={14} />
              </button>
              <div className="mobile-contact">
                <a href="tel:+582128984917" className="mobile-contact-item">
                  <span className="contact-label">FIJO</span>
                  <span className="contact-value">(0212) 898.49.17</span>
                </a>
                <a href="https://wa.me/584142347345" target="_blank" rel="noopener noreferrer" className="mobile-contact-item">
                  <span className="contact-label">WHATSAPP</span>
                  <span className="contact-value">(0414) 234.73.45</span>
                </a>
                <a href="mailto:vensecure@gmail.com" className="mobile-contact-item">
                  <span className="contact-label">CORREO</span>
                  <span className="contact-value">vensecure@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}