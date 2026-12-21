import { useRef, useEffect, useState } from 'react';
import { CheckCircle2, Award, Building2, Users } from 'lucide-react';
import './Manifiesto.css';

const counters = [
  { id: 'fundacion', label: 'Fundación', value: 2009, suffix: '', icon: Award, delay: 0 },
  { id: 'pilares', label: 'Pilares Integrados', value: 3, suffix: '', icon: CheckCircle2, delay: 150 },
  { id: 'soluciones', label: 'Soluciones Técnicas', value: 15, suffix: '', icon: Building2, delay: 300 },
  { id: 'clientes', label: 'Clientes Corporativos', value: 11, suffix: '+', icon: Users, delay: 450 },
];

export default function Manifiesto() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3, rootMargin: '0px 0px -100px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    counters.forEach((counter) => {
      setTimeout(() => {
        animateCounter(counter.id, counter.value);
      }, counter.delay);
    });
  }, [isVisible]);

  const animateCounter = (id, target) => {
    const duration = 2000;
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Easing: easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(eased * target);
      setCounts((prev) => ({ ...prev, [id]: current }));
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };
    requestAnimationFrame(update);
  };

  const formatNumber = (num, id) => {
    // No separador de miles para el año de fundación (2009)
    if (id === 'fundacion') {
      return num.toString();
    }
    if (num >= 1000 && num < 10000) {
      return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }
    return num.toString();
  };

  return (
    <section
      ref={sectionRef}
      id="manifiesto"
      className="section-lucien"
      aria-labelledby="manifiesto-title"
      style={{ backgroundColor: 'var(--bg-navy)' }}
    >
      <div className="container-lucien">
        <div className="manifiesto-container">
          {/* Declaración institucional - 100% centrada */}
          <div className="manifiesto-declaration section-spine">
            <span className="lucien-eyebrow">MANIFIESTO</span>
            <span className="lucien-dash" aria-hidden="true" />
            <span className="lucien-eyebrow">RESPALDO INSTITUCIONAL</span>

            <h2 id="manifiesto-title" className="lucien-h2 lucien-gradient-wipe text-balance">
              Seguridad como <span className="lucien-gradient-wipe">ingeniería de confianza</span>
            </h2>

            <div className="declaration-text lucien-lead">
              <p>
                Vensecure C.A. nace en 2009 con una convicción técnica: la seguridad no es un servicio,
                es una <strong>disciplina de ingeniería</strong> que exige método, trazabilidad y
                responsabilidad medible.
              </p>
              <p>
                Integramos <strong>Seguridad Electrónica</strong>, <strong>Infraestructura Eléctrica y Redes</strong>
                {' '}y{' '}
                <strong>Seguridad Física, Industrial y Protección Ejecutiva</strong> bajo un único
                estándar de calidad. Quince especialidades técnicas, una sola cadena de mando.
              </p>
              <p>
                No subcontratamos la confianza. Cada sistema, cada recorrido, cada protocolo responde
                a la firma de quien dirige: <strong>M. Sc. Ing. Rafael González</strong>.
              </p>
            </div>

            <div className="declaration-signature" style={{ justifyContent: 'center', width: '100%' }}>
              <div className="signature-line" style={{ maxWidth: '240px' }} />
              <div className="signature-info">
                <p className="signature-name">M. Sc. Ing. Rafael González</p>
                <p className="signature-role">Director General — Vensecure C.A.</p>
              </div>
            </div>
          </div>

          {/* KPIs en fila - 4 columnas desktop, 2 tablet, 1 móvil con glow lucien.com */}
          <div className="manifiesto-kpis" role="region" aria-label="Indicadores clave" data-lucien-cards>
            {counters.map((counter) => {
              const Icon = counter.icon;
              const currentValue = counts[counter.id] ?? 0;
              const displayValue = currentValue > 0 ? formatNumber(currentValue, counter.id) : '0';
              return (
                <article
                  key={counter.id}
                  className="lucien-card counter-card"
                  style={{ animationDelay: `${counter.delay}ms` }}
                >
                  <span className="lucien-card__glow" aria-hidden="true" />
                  <div className="lucien-card__inner">
                    <div className="counter-icon" aria-hidden="true">
                      <Icon size={28} style={{ color: 'var(--accent-blue)' }} />
                    </div>
                    <div className="counter-value" data-target={counter.value}>
                      {displayValue}
                      <span className="counter-suffix">{counter.suffix}</span>
                    </div>
                    <p className="counter-label">{counter.label}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}