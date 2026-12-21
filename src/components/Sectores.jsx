import { useState, useRef, useEffect } from 'react';
import { ChevronRight, Shield, Zap, Network, Building2, Home, Factory, HeartPulse, Landmark, Store } from 'lucide-react';
import './Sectores.css';

const sectoresData = {
  'banca-casinos': {
    id: 'banca-casinos',
    label: 'Banca & Casinos',
    icon: Landmark,
    color: '#5c9cff',
    glowColor: 'rgba(92, 156, 255, 0.1)',
    riesgos: [
      'Fraude interno y externo en áreas de efectivo',
      'Robo a transporte de valores (cash-in-transit)',
      'Acceso no autorizado a vaults y salas de conteo',
      'Manipulación de sistemas de juego (casinos/bingos)',
      'Cumplimiento normativo SUDEBAN / CNC',
      'Amenazas cibernéticas a infraestructura bancaria',
    ],
    servicios: [
      { pilar: 'Pilar 1', items: ['CCTV con analítica de comportamiento', 'Control de acceso biométrico vaults', 'Monitoreo ATM 24/7', 'Detección incendios salas técnicas'] },
      { pilar: 'Pilar 2', items: ['Sistemas eléctricos redundantes (UPS/Genset)', 'Cableado estructurado certificado', 'Iluminación de emergencia normativa'] },
      { pilar: 'Pilar 3', items: ['Escolta armada transporte de valores', 'Seguridad perimetral cerco eléctrico', 'Protección VIP directivos', 'Control de pérdidas sucursales'] },
    ],
    combinacion: 'Integración total: SOC centralizado + escolta GPS + control de acceso biométrico + certificación SUDEBAN.',
  },
  'salud-clinicas': {
    id: 'salud-clinicas',
    label: 'Salud & Clínicas',
    icon: HeartPulse,
    color: '#5c9cff',
    glowColor: 'rgba(92, 156, 255, 0.1)',
    riesgos: [
      'Acceso no autorizado a áreas críticas (UCI, quirófanos, farmacia)',
      'Robo de insumos, medicamentos controlados e historiales clínicos',
      'Seguridad de pacientes VIP y personal médico',
      'Continuidad eléctrica en equipos de soporte vital',
      'Gestión de visitantes y control de infecciones',
      'Evacuación y emergencias en edificios verticales',
    ],
    servicios: [
      { pilar: 'Pilar 1', items: ['CCTV zonas críticas y farmacia', 'Control acceso huella/rostro áreas restringidas', 'Alarma pánico consultorios', 'Detección incendios aspiración'] },
      { pilar: 'Pilar 2', items: ['UPS médico grado hospitalario', 'Redes segregadas HIS/PACS', 'Iluminación quirúrgica y emergencia'] },
      { pilar: 'Pilar 3', items: ['Guardia especializada salud', 'Rondas perímetro y estacionamientos', 'Traslado seguro pacientes VIP', 'Brigadas emergencia y simulacros'] },
    ],
    combinacion: 'Entorno estéril y seguro: control biométrico farmacia + UPS crítico + guardia entrenada HSE + evacuación vertical.',
  },
  'industria-corporativo': {
    id: 'industria-corporativo',
    label: 'Industria & Corporativo',
    icon: Factory,
    color: '#5c9cff',
    glowColor: 'rgba(92, 156, 255, 0.1)',
    riesgos: [
      'Intrusión perimetral en plantas extensas',
      'Robo de materia prima, producto terminado y chatarra',
      'Riesgos HSE: espacios confinados, alturas, sustancias peligrosas',
      'Sabotaje a líneas de producción y sistemas SCADA',
      'Seguridad de ejecutivos y propiedad intelectual',
      'Gestión de contratistas y personal eventual masivo',
    ],
    servicios: [
      { pilar: 'Pilar 1', items: ['CCTV térmico perimetral km', 'Control acceso vehicular y peatonal', 'Alarma perímetro fibra óptica/microondas', 'Detección incendios áreas clasifica'] },
      { pilar: 'Pilar 2', items: ['Subestaciones y tableros MT/BT', 'Redes industriales OT/IT segregadas', 'Iluminación zona peligrosa ATEX/LED'] },
      { pilar: 'Pilar 3', items: ['Guardia industrial certificada HSE', 'Lockout/Tagout y espacios confinados', 'Escolta ejecutivos planta', 'Control pérdidas y auditoría merma'] },
    ],
    combinacion: 'Planta blindada: perímetro sensorizado + red OT segura + guardia HSE + control pérdidas integrado.',
  },
  'comercial-eventos': {
    id: 'comercial-eventos',
    label: 'Comercial & Eventos',
    icon: Store,
    color: '#5c9cff',
    glowColor: 'rgba(92, 156, 255, 0.1)',
    riesgos: [
      'Hurto hormiga y organizado (merma comercial)',
      'Aglomeraciones y control de aforo en eventos',
      'Seguridad de estacionamientos y zonas de carga',
      'Protección de arrendatarios y visitantes',
      'Gestión de emergencias en centros comerciales',
      'Imagen de marca y experiencia de cliente',
    ],
    servicios: [
      { pilar: 'Pilar 1', items: ['CCTV analítica merma y heatmaps', 'Control acceso empleados/proveedores', 'Alarma pánico locales ancla', 'Detección incendios centralizada'] },
      { pilar: 'Pilar 2', items: ['Eléctrico zonas comunes y locales', 'Redes WiFi empresarial y gestión', 'Iluminación arquitectónica y emergencia'] },
      { pilar: 'Pilar 3', items: ['Guardia comercial atención cliente', 'Seguridad eventos masivos', 'Control pérdidas y auditoría'] },
    ],
    combinacion: 'Experiencia segura: analítica merma + WiFi gestión + guardia hospitalaria + eventos protocolizados.',
  },
  'residencial-institucional': {
    id: 'residencial-institucional',
    label: 'Residencial & Institucional',
    icon: Home,
    color: '#5c9cff',
    glowColor: 'rgba(92, 156, 255, 0.1)',
    riesgos: [
      'Ingreso no autorizado a urbanizaciones/condominios',
      'Robo en áreas comunes y viviendas',
      'Seguridad de personal doméstico y proveedores',
      'Gestión de visitantes y entregas (last mile)',
      'Protección de sedes diplomáticas/gubernamentales',
      'Continuidad de servicios básicos (agua, electricidad)',
    ],
    servicios: [
      { pilar: 'Pilar 1', items: ['CCTV perimetral y áreas comunes', 'Control acceso vehicular LPR/QR', 'Videoportería IP integrada app', 'Alarma perímetro cerco eléctrico'] },
      { pilar: 'Pilar 2', items: ['Planta eléctrica y bombas agua', 'Redes fibra FTTH y WiFi zonas comunes', 'Iluminación vial y ornamental LED'] },
      { pilar: 'Pilar 3', items: ['Guardia residencial 24/7', 'Rondas GPS verificables', 'Protección VIP residentes', 'Brigadas emergencia y primeros auxilios'] },
    ],
    combinacion: 'Condominio inteligente: LPR + app residentes + cerco activo + guardia de proximidad + planta autónoma.',
  },
};

const sectorOrder = [
  'banca-casinos',
  'salud-clinicas',
  'industria-corporativo',
  'comercial-eventos',
  'residencial-institucional',
];

export default function Sectores({ onCotizarClick }) {
  const [activeSector, setActiveSector] = useState('banca-casinos');
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const panelRef = useRef(null);

  const sector = sectoresData[activeSector];

  const handleSectorChange = (sectorId) => {
    setActiveSector(sectorId);
    setIsPanelOpen(true);
    // Scroll suave al panel en móvil
    setTimeout(() => {
      panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleCotizarSector = () => {
    onCotizarClick(activeSector);
  };

  return (
    <section id="sectores" className="section-lucien" aria-labelledby="sectores-title" style={{ backgroundColor: 'var(--bg-navy)' }}>
      <div className="container-lucien">
        {/* Header centrado */}
        <div className="sectores-header section-spine">
          <span className="lucien-eyebrow">MATRIZ INTERACTIVA</span>
          <span className="lucien-dash" aria-hidden="true" />
          <span className="lucien-eyebrow">SOLUCIONES POR SECTOR</span>

          <h2 id="sectores-title" className="lucien-h2 lucien-gradient-wipe text-balance">
            Cada sector, su <span className="lucien-gradient-wipe">arquitectura de riesgo</span>
          </h2>

          <p className="lucien-lead">
            Seleccione un sector para visualizar la matriz de riesgos, la combinación recomendada de servicios
            y solicitar una cotización sectorial preconfigurada.
          </p>
        </div>

        {/* Tabs de sectores */}
        <div className="sectores-tabs" role="tablist" aria-label="Seleccionar sector">
          {sectorOrder.map((sectorId) => {
            const s = sectoresData[sectorId];
            const Icon = s.icon;
            const isActive = activeSector === sectorId;
            return (
              <button
                key={sectorId}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${sectorId}`}
                id={`tab-${sectorId}`}
                className={`sector-tab ${isActive ? 'active' : ''}`}
                onClick={() => handleSectorChange(sectorId)}
              >
                <span className="tab-icon" style={{ color: s.color }}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="tab-label">{s.label}</span>
                {isActive && <span className="tab-indicator" style={{ background: s.color }} />}
              </button>
            );
          })}
        </div>

        {/* Panel dinámico (Blueprint) */}
        <div
          ref={panelRef}
          className="sectores-panel lucien-card"
          role="tabpanel"
          id={`panel-${activeSector}`}
          aria-labelledby={`tab-${activeSector}`}
        >
          <div className="lucien-card__inner">
            <div className="panel-header">
              <div className="panel-title-group">
                <span className="panel-badge" style={{ background: sector.glowColor, borderColor: sector.color }}>
                  <IconComponent icon={sector.icon} color={sector.color} size={18} />
                  {sector.label}
                </span>
              </div>
              <div className="panel-actions">
                <button
                  className="lucien-btn lucien-btn--secondary"
                  onClick={() => setIsPanelOpen(!isPanelOpen)}
                  aria-expanded={isPanelOpen}
                  aria-label={isPanelOpen ? 'Contraer panel' : 'Expandir panel'}
                >
                  <span className="lucien-btn__mask">
                    <span className="lucien-btn__label">{isPanelOpen ? 'OCULTAR DETALLE' : 'VER BLUEPRINT COMPLETO'}</span>
                  </span>
                </button>
              </div>
            </div>

            <div className={`panel-content ${isPanelOpen ? 'open' : 'closed'}`}>
              {/* Riesgos Clave */}
              <div className="panel-section">
                <h3 className="panel-section-title">
                  <span className="section-number">01</span>
                  Riesgos Clave Identificados
                </h3>
                <ul className="risks-list" role="list">
                  {sector.riesgos.map((riesgo, i) => (
                    <li key={i} className="risk-item">
                      <span className="risk-bullet" aria-hidden="true" />
                      <span className="risk-text">{riesgo}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Combinación Recomendada */}
              <div className="panel-section">
                <h3 className="panel-section-title">
                  <span className="section-number">02</span>
                  Combinación Recomendada de Servicios
                </h3>
                <div className="services-grid">
                  {sector.servicios.map((grupo, i) => (
                    <div key={i} className="service-group lucien-card">
                      <div className="lucien-card__inner">
                        <div className="service-group-header">
                          <span className="service-pilar">{grupo.pilar}</span>
                          <span className="service-count">{grupo.items.length} servicios</span>
                        </div>
                        <ul className="service-items" role="list">
                          {grupo.items.map((item, j) => (
                            <li key={j} className="service-item">
                              <span className="service-check" aria-hidden="true">✓</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resumen Blueprint */}
              <div className="panel-section blueprint-summary">
                <h3 className="panel-section-title">
                  <span className="section-number">03</span>
                  Blueprint de Integración
                </h3>
                <p className="blueprint-text">{sector.combinacion}</p>
              </div>

              {/* CTA Cotizar */}
              <div className="panel-cta">
                <button
                  type="button"
                  className="lucien-btn"
                  onClick={handleCotizarSector}
                  style={{ maxWidth: '100%' }}
                >
                  <span className="lucien-btn__mask">
                    <span className="lucien-btn__label">Cotizar este Sector</span>
                  </span>
                  <ChevronRight className="btn-arrow" aria-hidden="true" size={18} />
                </button>
                <p className="cta-note lucien-mono">Preselecciona el sector en el formulario de cotización</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function IconComponent({ icon: Icon, color, size = 24 }) {
  return <Icon size={size} style={{ color }} aria-hidden="true" />;
}