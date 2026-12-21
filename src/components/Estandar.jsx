import { useRef, useEffect, useState } from 'react';
import { Target, Heart, Shield, Users, Award, Star, Flag, Eye, BookOpen } from 'lucide-react';
import './Estandar.css';

const valores = [
  {
    id: 'honestidad',
    title: 'Honestidad',
    icon: Heart,
    description: 'Actuamos con veracidad y transparencia en cada relación. La confianza se gana con hechos, no con promesas.',
    principio: 'Cero tolerancia a la simulación. Reportes reales, costos reales, resultados reales.',
  },
  {
    id: 'etica-profesional',
    title: 'Ética Profesional',
    icon: Shield,
    description: 'Nuestro criterio técnico prevalece sobre la conveniencia comercial. No vendemos lo que no resuelve.',
    principio: 'Independencia de juicio. Rechazamos proyectos que comprometan seguridad o legalidad.',
  },
  {
    id: 'responsabilidad',
    title: 'Responsabilidad',
    icon: Target,
    description: 'Asumimos las consecuencias de nuestras decisiones. Cada sistema instalado lleva nuestra firma técnica.',
    principio: 'Trazabilidad total. Garantía escrita, respuesta medida en minutos, no en excusas.',
  },
  {
    id: 'compromiso',
    title: 'Compromiso',
    icon: Flag,
    description: 'La palabra empeñada es contrato. Entregamos en fecha, en especificación y en presupuesto acordado.',
    principio: 'Cumplimiento contractual 100%. Escalamiento automático ante desviaciones.',
  },
  {
    id: 'enfoque-cliente',
    title: 'Enfoque al Cliente',
    icon: Users,
    description: 'Escuchamos para entender, diseñamos para resolver, acompañamos para sostener. No hay cliente estándar.',
    principio: 'Diagnóstico previo obligatorio. Solución a medida, no catálogo. Soporte vitalicio del proyecto.',
  },
  {
    id: 'calidad-servicio',
    title: 'Calidad de Servicio',
    icon: Award,
    description: 'La excelencia es el estándar mínimo. Medimos, auditamos y mejoramos cada proceso continuamente.',
    principio: 'KPIs contractuales. Auditoría trimestral. Mejora continua documentada.',
  },
];

const institucionales = [
  {
    id: 'mision',
    title: 'Misión',
    icon: Target,
    text: 'Proteger activos, personas y continuidad operativa de organizaciones críticas mediante la integración experta de Seguridad Electrónica, Infraestructura Eléctrica y Redes, y Seguridad Física, bajo un único estándar de ingeniería, ética y responsabilidad medible.',
  },
  {
    id: 'vision',
    title: 'Visión',
    icon: Eye,
    text: 'Ser referente en seguridad integral, reconocido por la excelencia técnica, la cero tolerancia a la improvisación, la trazabilidad total de cada proyecto y el aporte a la transformación exitosa de organizaciones en materia de seguridad y prevención.',
  },
  {
    id: 'politica-calidad',
    title: 'Política de Calidad',
    icon: BookOpen,
    text: 'Vensecure C.A. se compromete a satisfacer los requisitos de sus partes interesadas y a mejorar continuamente la eficacia de su Sistema de Gestión de Calidad, basándose en: cumplimiento legal y normativo, competencia técnica del personal, metodologías validadas, medición de resultados y responsabilidad de la alta dirección.',
  },
];

export default function Estandar() {
  const sectionRef = useRef(null);
  const [visibleCards, setVisibleCards] = useState(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.id;
            setVisibleCards((prev) => new Set([...prev, id]));
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
    );

    sectionRef.current?.querySelectorAll('[data-id]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="estandar"
      className="section-lucien"
      aria-labelledby="estandar-title"
      style={{ backgroundColor: 'var(--bg-navy)' }}
    >
      <div className="container-lucien">
        {/* Header centrado */}
        <div className="estandar-header section-spine">
          <span className="lucien-eyebrow">ESTÁNDAR VENSECURE</span>
          <span className="lucien-dash" aria-hidden="true" />
          <span className="lucien-eyebrow">SEIS VALORES INNEGOCIABLES</span>

          <h2 id="estandar-title" className="lucien-h2 lucien-gradient-wipe text-balance">
            La brújula que <span className="lucien-gradient-wipe">guía cada decisión</span>
          </h2>

          <p className="lucien-lead">
            No son aspiraciones. Son reglas de operación. Cada proyecto, cada guardia, cada tablero, cada informe
            responde a estos seis principios. Sin excepción.
          </p>
        </div>

        {/* Grid de Valores en tarjetas lucien-card */}
        <div className="valores-grid" role="list" aria-label="Valores corporativos">
          {valores.map((valor, index) => (
            <article
              key={valor.id}
              className={`lucien-card valor-card ${visibleCards.has(valor.id) ? 'visible' : ''}`}
              data-id={valor.id}
              role="listitem"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="lucien-card__inner">
                {/* Top: Icon + Number */}
                <div className="valor-top">
                  <div className="valor-icon" style={{ background: `linear-gradient(135deg, ${getIconColor(index)} 0%, ${getIconColor(index, true)} 100%)` }}>
                    <IconComponent icon={valor.icon} />
                  </div>
                  <span className="valor-number">{String(index + 1).padStart(2, '0')}</span>
                </div>

                {/* Middle: Title + Description */}
                <div className="valor-middle">
                  <h3 className="valor-title">{valor.title}</h3>
                  <p className="valor-description">{valor.description}</p>
                </div>

                {/* Bottom: Principio operativo */}
                <div className="valor-bottom">
                  <div className="principio-tag">PRINCIPIO OPERATIVO</div>
                  <p className="principio-text">{valor.principio}</p>
                </div>

                {/* Border accent line */}
                <div className="valor-accent-line" style={{ background: `linear-gradient(90deg, ${getIconColor(index)} 0%, ${getIconColor(index, true)} 100%)` }} />
              </div>
            </article>
          ))}
        </div>

        {/* Divisor arquitectónico */}
        <div className="architectural-divider" aria-hidden="true">
          <div className="divider-line" />
          <div className="divider-node" />
          <div className="divider-line" />
        </div>

        {/* Institucionales en tarjetas lucien-card con glow y animación scroll */}
        <div className="institucionales-grid" role="region" aria-label="Misión, Visión y Política de Calidad" data-lucien-cards>
          {institucionales.map((item, index) => (
            <article
              key={item.id}
              className="lucien-card institucional-card"
              style={{ transitionDelay: `${(valores.length + index) * 80}ms` }}
            >
              <span className="lucien-card__glow" aria-hidden="true" />
              <div className="lucien-card__inner">
                <div className="institucional-icon" style={{ background: `linear-gradient(135deg, var(--accent-blue) 0%, var(--accent-blue-glow) 100%)` }}>
                  <IconComponent icon={item.icon} />
                </div>
                <h3 className="institucional-title">{item.title}</h3>
                <p className="institucional-text">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function IconComponent({ icon: Icon }) {
  return <Icon size={24} aria-hidden="true" style={{ color: 'var(--text-primary)' }} />;
}

function getIconColor(index, isEnd = false) {
  const colors = [
    ['#5c9cff', '#7fa3ff'],
    ['#7fa3ff', '#5c9cff'],
    ['#5c9cff', '#7fa3ff'],
    ['#7fa3ff', '#5c9cff'],
    ['#5c9cff', '#7fa3ff'],
    ['#7fa3ff', '#5c9cff'],
  ];
  return isEnd ? colors[index][1] : colors[index][0];
}