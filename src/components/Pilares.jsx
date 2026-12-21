import { useState, useRef, useEffect } from 'react';
import { ChevronRight, Shield, Zap, Network, Check, ExternalLink } from 'lucide-react';
import './Pilares.css';

const pilaresData = [
  {
    id: 'pilar-1',
    number: '01',
    title: 'Seguridad Electrónica y Sistemas Inteligentes',
    icon: Shield,
    color: '#5c9cff',
    glowColor: 'rgba(92, 156, 255, 0.15)',
    specialties: [
      { name: 'CCTV', description: 'Videovigilancia IP, analítica de video, grabación perimetral y monitoreo remoto 24/7.' },
      { name: 'SCA (Control de Acceso)', description: 'Lectores biométricos, tarjetas de proximidad, tornos, barreras vehiculares y gestión de visitantes.' },
      { name: 'Controles de Asistencia', description: 'Terminales huella/rostro, reportes automáticos, integración nómina y control de rondas.' },
      { name: 'Alarmas', description: 'Intrusión, pánico, perímetro, sabotaje; centrales certificadas, monitoreo propio y respuesta inmediata.' },
      { name: 'Sistemas Inteligentes para Seguridad Bancaria/Casinos/Casas de Apuestas/Casas de Cambio', description: 'Soluciones normativas SUDEBAN/CNC: vault monitoring, ATM protection, cash-in-transit tracking, salas de conteo.' },
      { name: 'Detección de Incendios', description: 'Detección temprana por aspiración, convencional, direccionable; supresión por gas, agua nebulizada; integración BMS.' },
    ],
  },
  {
    id: 'pilar-2',
    number: '02',
    title: 'Infraestructura Eléctrica, Redes e Iluminación',
    icon: Zap,
    color: '#5c9cff',
    glowColor: 'rgba(92, 156, 255, 0.15)',
    specialties: [
      { name: 'Sistemas Eléctricos', description: 'Tableros BT/MT, transformadores, UPS, generadores, bancadas de baterías, protección diferencial y selectiva.' },
      { name: 'Sistemas de Redes', description: 'Cableado estructurado Cat6/6A/Fibra, switches gestionados, VLANs, wireless enterprise, racking y certificación Fluke.' },
      { name: 'Sistemas de Iluminación', description: 'Iluminación LED técnica, emergencia, périmetral, deportiva, ornamental; control DALI/KNX, eficiencia energética.' },
    ],
  },
  {
    id: 'pilar-3',
    number: '03',
    title: 'Seguridad Física, Industrial y Protección Ejecutiva',
    icon: Network,
    color: '#5c9cff',
    glowColor: 'rgba(92, 156, 255, 0.15)',
    specialties: [
      { name: 'Seguridad Privada', description: 'Guardia estática, móvil, mixta; supervisión GPS, parte digital, escalamiento automático, KPIs de servicio.' },
      { name: 'Seguridad Perimetral', description: 'Cerco eléctrico, fibra óptica sensorizada, microondas, radar, CCTV térmico, respuesta integrada a SOC.' },
      { name: 'Seguridad para Eventos', description: 'Planificación de riesgos, control de accesos masivos, barreras, coordinación policial y médica.' },
      { name: 'Seguridad Industrial', description: 'Lockout/Tagout, espacios confinados, trabajo en alturas, manejo sustancias peligrosas, brigadas, auditorías HSE.' },
      { name: 'Protección y Traslado VIP', description: 'Choferes de seguridad, escolta armada/desarmada, inteligencia de ruta, contra-vigilancia.' },
      { name: 'Seguridad Integral (Control de Pérdidas y Formación en Prevención)', description: 'Auditoría de merma, investigación interna, capacitación normativa, simulacros, cultura preventiva.' },
    ],
  },
];

export default function Pilares() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredSpecialty, setHoveredSpecialty] = useState(null);

  const pilar = pilaresData[activeIndex];

  return (
    <section id="pilares" className="section-lucien" aria-labelledby="pilares-title" style={{ backgroundColor: 'var(--bg-navy)' }}>
      <div className="container-lucien">
        <div className="pilares-container">
          {/* Header centrado a ancho completo */}
          <div className="pilares-header section-spine">
            <span className="lucien-eyebrow">TRES PILARES</span>
            <span className="lucien-dash" aria-hidden="true" />
            <span className="lucien-eyebrow">INTEGRADOS</span>

            <h2 id="pilares-title" className="lucien-h2 lucien-gradient-wipe text-balance">
              Arquitectura de <span className="lucien-gradient-wipe">seguridad unificada</span>
            </h2>
          </div>

          {/* Fila de 3 pestañas centradas */}
          <nav className="pilares-tabs" role="tablist" aria-label="Seleccionar pilar">
            {pilaresData.map((p, i) => {
              const Icon = p.icon;
              const isActive = i === activeIndex;
              return (
                <button
                  key={p.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${p.id}`}
                  id={`tab-${p.id}`}
                  className={`pilar-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveIndex(i)}
                  onMouseEnter={() => setHoveredSpecialty(null)}
                >
                  <div className="pilar-tab-icon" style={{ background: `linear-gradient(135deg, ${p.color} 0%, ${p.color}dd 100%)` }}>
                    <Icon size={28} aria-hidden="true" />
                  </div>
                  <span className="pilar-tab-title">{p.title}</span>
                  {isActive && <span className="pilar-tab-indicator" />}
                </button>
              );
            })}
          </nav>

          {/* Panel centrado debajo - SIN .lucien-card macro */}
          <div
            className="pilares-panel"
            role="tabpanel"
            id={`panel-${pilar.id}`}
            aria-labelledby={`tab-${pilar.id}`}
          >
            <div className="pilares-panel__inner">
              <div className="pilar-flow lucien-flow-wrap">
                <div className="lucien-ambient-orb" aria-hidden="true" />
                <DiagramaFlujoPilar pilar={pilar} />
              </div>

              {/* Grid de especialidades con spotlight individual */}
              <div className="specialties-grid" role="list" aria-label="Especialidades técnicas">
                {pilar.specialties.map((spec, i) => (
                  <article
                    key={spec.name}
                    className={`lucien-card specialty-card ${hoveredSpecialty === i ? 'spotlight' : ''}`}
                    role="listitem"
                    onMouseEnter={() => setHoveredSpecialty(i)}
                    onMouseLeave={() => setHoveredSpecialty(null)}
                    style={{ '--spotlight-color': pilar.color }}
                  >
                    <span className="lucien-card__glow" aria-hidden="true" />
                    <div className="lucien-card__inner">
                      <div className="specialty-header">
                        <span className="specialty-name">{spec.name}</span>
                        <ExternalLink className="specialty-link" aria-label={`Ver detalle de ${spec.name}`} />
                      </div>
                      <p className="specialty-description">{spec.description}</p>
                      <div className="specialty-tag">ESPECIALIDAD TÉCNICA</div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function IconComponent({ icon: Icon, color }) {
  return <Icon size={28} style={{ color }} aria-hidden="true" />;
}

function DiagramaFlujoPilar({ pilar }) {
  // Diagramas específicos por pilar usando el sistema visual Lucien
  if (pilar.id === 'pilar-1') {
    return (
      <svg className="lucien-flow-svg" viewBox="0 0 1000 320" fill="none" role="img" aria-label="Diagrama de arquitectura Seguridad Electrónica">
        <defs>
          <filter id="p1-pulse-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Rutas base curvas */}
        <path id="p1-beam-in-1" d="M 160 80 C 280 80, 300 160, 410 160" stroke="var(--border-subtle)" strokeWidth="1.25" />
        <path id="p1-beam-in-2" d="M 160 240 C 280 240, 300 160, 410 160" stroke="var(--border-subtle)" strokeWidth="1.25" />
        <path id="p1-beam-out-1" d="M 590 160 C 700 160, 720 80, 840 80" stroke="var(--border-subtle)" strokeWidth="1.25" />
        <path id="p1-beam-out-2" d="M 590 160 C 700 160, 720 240, 840 240" stroke="var(--border-subtle)" strokeWidth="1.25" />

        {/* Haces luminosos animados */}
        <path d="M 160 80 C 280 80, 300 160, 410 160" className="lucien-beam" />
        <path d="M 160 240 C 280 240, 300 160, 410 160" className="lucien-beam lucien-beam--delay" />
        <path d="M 590 160 C 700 160, 720 80, 840 80" className="lucien-beam lucien-beam--delay" />
        <path d="M 590 160 C 700 160, 720 240, 840 240" className="lucien-beam" />

        {/* Esferas de luz viajando */}
        <circle r="3.5" fill="#ffffff" filter="url(#p1-pulse-glow)">
          <animateMotion dur="3.4s" repeatCount="indefinite"><mpath href="#p1-beam-in-1" /></animateMotion>
        </circle>
        <circle r="3.5" fill="var(--accent-blue)" filter="url(#p1-pulse-glow)">
          <animateMotion dur="3.4s" begin="1.1s" repeatCount="indefinite"><mpath href="#p1-beam-out-1" /></animateMotion>
        </circle>

        {/* Nodos entrada - Unificados a rectángulos redondeados 128x56 rx=10 */}
        <rect x="96" y="52" width="128" height="56" rx="10" fill="var(--bg-navy-900)" stroke="var(--accent-blue)" strokeWidth="1.5" />
        <text x="160" y="85" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-blue)" fontWeight="500">CCTV</text>
        <text x="160" y="100" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-secondary)">NODO</text>

        <rect x="96" y="212" width="128" height="56" rx="10" fill="var(--bg-navy-900)" stroke="var(--accent-blue)" strokeWidth="1.5" />
        <text x="160" y="245" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-blue)" fontWeight="500">ALARMA</text>
        <text x="160" y="260" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-secondary)">INCENDIO</text>

        {/* Núcleo central */}
        <rect x="410" y="118" width="180" height="84" rx="10" fill="var(--bg-navy-900)" stroke="var(--accent-blue)" strokeWidth="1.25" />
        <text x="500" y="150" textAnchor="middle" fill="var(--text-primary)" fontFamily="var(--font-mono)" fontSize="12" letterSpacing="1.5">SOC MONITOR</text>
        <text x="500" y="170" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="10">CENTRAL 24/7</text>

        {/* Nodos salida - Unificados a rectángulos redondeados 128x56 rx=10 */}
        <rect x="776" y="52" width="128" height="56" rx="10" fill="var(--bg-navy-900)" stroke="var(--accent-blue)" strokeWidth="1.5" />
        <text x="840" y="85" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-blue)" fontWeight="500">SCA</text>
        <text x="840" y="100" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-secondary)">ACCESO</text>

        <rect x="776" y="212" width="128" height="56" rx="10" fill="var(--bg-navy-900)" stroke="var(--accent-blue)" strokeWidth="1.5" />
        <text x="840" y="245" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-blue)" fontWeight="500">CONTEO</text>
        <text x="840" y="260" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-secondary)">VALORES</text>
      </svg>
    );
  }

  if (pilar.id === 'pilar-2') {
    return (
      <svg className="lucien-flow-svg" viewBox="0 0 1000 320" fill="none" role="img" aria-label="Diagrama de arquitectura Infraestructura Eléctrica">
        <defs>
          <filter id="p2-pulse-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Rutas base */}
        <path id="p2-beam-in-1" d="M 160 80 C 280 80, 300 160, 410 160" stroke="var(--border-subtle)" strokeWidth="1.25" />
        <path id="p2-beam-in-2" d="M 160 240 C 280 240, 300 160, 410 160" stroke="var(--border-subtle)" strokeWidth="1.25" />
        <path id="p2-beam-out-1" d="M 590 160 C 700 160, 720 80, 840 80" stroke="var(--border-subtle)" strokeWidth="1.25" />
        <path id="p2-beam-out-2" d="M 590 160 C 700 160, 720 240, 840 240" stroke="var(--border-subtle)" strokeWidth="1.25" />

        {/* Haces luminosos */}
        <path d="M 160 80 C 280 80, 300 160, 410 160" className="lucien-beam" />
        <path d="M 160 240 C 280 240, 300 160, 410 160" className="lucien-beam lucien-beam--delay" />
        <path d="M 590 160 C 700 160, 720 80, 840 80" className="lucien-beam lucien-beam--delay" />
        <path d="M 590 160 C 700 160, 720 240, 840 240" className="lucien-beam" />

        {/* Esferas */}
        <circle r="3.5" fill="#ffffff" filter="url(#p2-pulse-glow)">
          <animateMotion dur="3.4s" repeatCount="indefinite"><mpath href="#p2-beam-in-1" /></animateMotion>
        </circle>
        <circle r="3.5" fill="var(--accent-blue)" filter="url(#p2-pulse-glow)">
          <animateMotion dur="3.4s" begin="1.1s" repeatCount="indefinite"><mpath href="#p2-beam-out-1" /></animateMotion>
        </circle>

        {/* Nodos entrada - Rectángulos redondeados 128x56 rx=10 */}
        <rect x="96" y="52" width="128" height="56" rx="10" fill="var(--bg-navy-900)" stroke="var(--accent-blue)" strokeWidth="1.5" />
        <text x="160" y="85" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-blue)" fontWeight="500">ELÉCTRICO</text>
        <text x="160" y="100" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-secondary)">TABLERO BT/MT</text>

        <rect x="96" y="212" width="128" height="56" rx="10" fill="var(--bg-navy-900)" stroke="var(--accent-blue)" strokeWidth="1.5" />
        <text x="160" y="245" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-blue)" fontWeight="500">REDES</text>
        <text x="160" y="260" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-secondary)">RACK DATOS</text>

        {/* Núcleo central */}
        <rect x="410" y="118" width="180" height="84" rx="10" fill="var(--bg-navy-900)" stroke="var(--accent-blue)" strokeWidth="1.25" />
        <text x="500" y="150" textAnchor="middle" fill="var(--text-primary)" fontFamily="var(--font-mono)" fontSize="12" letterSpacing="1.5">CORE ENGINE</text>
        <text x="500" y="170" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="10">UPS · GENSET · DALI</text>

        {/* Nodos salida - Rectángulos redondeados 128x56 rx=10 */}
        <rect x="776" y="52" width="128" height="56" rx="10" fill="var(--bg-navy-900)" stroke="var(--accent-blue)" strokeWidth="1.5" />
        <text x="840" y="85" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-blue)" fontWeight="500">ILUMINA</text>
        <text x="840" y="100" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-secondary)">LED TÉCNICA</text>

        <rect x="776" y="212" width="128" height="56" rx="10" fill="var(--bg-navy-900)" stroke="var(--accent-blue)" strokeWidth="1.5" />
        <text x="840" y="245" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-blue)" fontWeight="500">CERTIFICA</text>
        <text x="840" y="260" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-secondary)">FLUKE</text>
      </svg>
    );
  }

  if (pilar.id === 'pilar-3') {
    return (
      <svg className="lucien-flow-svg" viewBox="0 0 1000 320" fill="none" role="img" aria-label="Diagrama de arquitectura Seguridad Física">
        <defs>
          <filter id="p3-pulse-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Rutas base */}
        <path id="p3-beam-in-1" d="M 160 80 C 280 80, 300 160, 410 160" stroke="var(--border-subtle)" strokeWidth="1.25" />
        <path id="p3-beam-in-2" d="M 160 240 C 280 240, 300 160, 410 160" stroke="var(--border-subtle)" strokeWidth="1.25" />
        <path id="p3-beam-out-1" d="M 590 160 C 700 160, 720 80, 840 80" stroke="var(--border-subtle)" strokeWidth="1.25" />
        <path id="p3-beam-out-2" d="M 590 160 C 700 160, 720 240, 840 240" stroke="var(--border-subtle)" strokeWidth="1.25" />

        {/* Haces luminosos */}
        <path d="M 160 80 C 280 80, 300 160, 410 160" className="lucien-beam" />
        <path d="M 160 240 C 280 240, 300 160, 410 160" className="lucien-beam lucien-beam--delay" />
        <path d="M 590 160 C 700 160, 720 80, 840 80" className="lucien-beam lucien-beam--delay" />
        <path d="M 590 160 C 700 160, 720 240, 840 240" className="lucien-beam" />

        {/* Esferas */}
        <circle r="3.5" fill="#ffffff" filter="url(#p3-pulse-glow)">
          <animateMotion dur="3.4s" repeatCount="indefinite"><mpath href="#p3-beam-in-1" /></animateMotion>
        </circle>
        <circle r="3.5" fill="var(--accent-blue)" filter="url(#p3-pulse-glow)">
          <animateMotion dur="3.4s" begin="1.1s" repeatCount="indefinite"><mpath href="#p3-beam-out-1" /></animateMotion>
        </circle>

        {/* Nodos entrada - Rectángulos redondeados 128x56 rx=10 */}
        <rect x="96" y="52" width="128" height="56" rx="10" fill="var(--bg-navy-900)" stroke="var(--accent-blue)" strokeWidth="1.5" />
        <text x="160" y="85" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-blue)" fontWeight="500">PERÍMETRO</text>
        <text x="160" y="100" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-secondary)">CERCO ACTIVO</text>

        <rect x="96" y="212" width="128" height="56" rx="10" fill="var(--bg-navy-900)" stroke="var(--accent-blue)" strokeWidth="1.5" />
        <text x="160" y="245" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-blue)" fontWeight="500">INDUSTRIAL</text>
        <text x="160" y="260" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-secondary)">HSE · LOTO</text>

        {/* Núcleo central */}
        <rect x="410" y="118" width="180" height="84" rx="10" fill="var(--bg-navy-900)" stroke="var(--accent-blue)" strokeWidth="1.25" />
        <text x="500" y="150" textAnchor="middle" fill="var(--text-primary)" fontFamily="var(--font-mono)" fontSize="12" letterSpacing="1.5">COP CENTRAL</text>
        <text x="500" y="170" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="10">OPS 24/7 · GPS</text>

        {/* Nodos salida - Rectángulos redondeados 128x56 rx=10 */}
        <rect x="776" y="52" width="128" height="56" rx="10" fill="var(--bg-navy-900)" stroke="var(--accent-blue)" strokeWidth="1.5" />
        <text x="840" y="85" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-blue)" fontWeight="500">VIP</text>
        <text x="840" y="100" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-secondary)">TRANSPORTE</text>

        <rect x="776" y="212" width="128" height="56" rx="10" fill="var(--bg-navy-900)" stroke="var(--accent-blue)" strokeWidth="1.5" />
        <text x="840" y="245" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent-blue)" fontWeight="500">EVENTOS</text>
        <text x="840" y="260" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-secondary)">MASIVOS</text>
      </svg>
    );
  }

  return null;
}