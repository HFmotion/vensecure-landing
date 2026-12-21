import { useRef, useEffect, useState } from 'react';
import { MousePointer, ArrowDown, Shield, Zap, Network } from 'lucide-react';
import './Hero.css';

export default function Hero({ onCotizarClick, onScrollToPilares }) {
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const mousePositionRef = useRef({ x: 0.5, y: 0.5 });
  const animationFrameRef = useRef(null);
  const spacingRef = useRef(40);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Canvas 2D Interactive Background (malla táctica/escudo geométrico)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];
    let gridPoints = [];

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

      // Generar puntos de malla
      gridPoints = [];
      const spacing = isMobile ? 60 : 40;
      spacingRef.current = spacing;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          gridPoints.push({
            baseX: x * spacing,
            baseY: y * spacing,
            x: x * spacing,
            y: y * spacing,
            vx: 0,
            vy: 0,
            targetX: x * spacing,
            targetY: y * spacing,
          });
        }
      }

      // Generar partículas flotantes
      particles = [];
      const particleCount = isMobile ? 15 : 30;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.5 + 0.1,
        });
      }
    };

    const animate = () => {
      if (prefersReducedMotion) return;

      ctx.clearRect(0, 0, width, height);

      // Dibujar conexiones de malla (escudo geométrico)
      const mouseX = mousePositionRef.current.x * width;
      const mouseY = mousePositionRef.current.y * height;
      const influenceRadius = isMobile ? 120 : 200;
      const spacing = spacingRef.current;

      // Conexiones entre puntos cercanos
      ctx.strokeStyle = 'rgba(92, 156, 255, 0.08)';
      ctx.lineWidth = 0.5;

      for (let i = 0; i < gridPoints.length; i++) {
        const p1 = gridPoints[i];

        // Efecto de repulsión/atracción del mouse
        const dx = mouseX - p1.x;
        const dy = mouseY - p1.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < influenceRadius && dist > 0) {
          const force = (influenceRadius - dist) / influenceRadius * 0.5;
          p1.targetX = p1.baseX - dx * force * 0.3;
          p1.targetY = p1.baseY - dy * force * 0.3;
        } else {
          p1.targetX = p1.baseX;
          p1.targetY = p1.baseY;
        }

        // Suavizar movimiento
        p1.x += (p1.targetX - p1.x) * 0.08;
        p1.y += (p1.targetY - p1.y) * 0.08;

        // Dibujar conexiones
        for (let j = i + 1; j < gridPoints.length; j++) {
          const p2 = gridPoints[j];
          const ddx = p2.x - p1.x;
          const ddy = p2.y - p1.y;
          const ddist = Math.sqrt(ddx * ddx + ddy * ddy);

          if (ddist < spacing * 1.2) {
            ctx.globalAlpha = (1 - ddist / (spacing * 1.2)) * 0.4;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Dibujar partículas
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Interacción con mouse
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150 && dist > 0) {
          const force = (150 - dist) / 150 * 0.5;
          p.vx -= dx * force * 0.02;
          p.vy -= dy * force * 0.02;
        }

        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = '#5c9cff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Dibujar forma de escudo central sutil
      ctx.globalAlpha = 0.03;
      ctx.strokeStyle = '#5c9cff';
      ctx.lineWidth = 1;
      const centerX = width / 2;
      const centerY = height / 2;
      const shieldSize = Math.min(width, height) * 0.15;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY - shieldSize);
      ctx.lineTo(centerX + shieldSize * 0.8, centerY - shieldSize * 0.3);
      ctx.lineTo(centerX + shieldSize * 0.8, centerY + shieldSize * 0.5);
      ctx.lineTo(centerX, centerY + shieldSize);
      ctx.lineTo(centerX - shieldSize * 0.8, centerY + shieldSize * 0.5);
      ctx.lineTo(centerX - shieldSize * 0.8, centerY - shieldSize * 0.3);
      ctx.closePath();
      ctx.stroke();

      ctx.globalAlpha = 1;

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      const rect = heroRef.current?.getBoundingClientRect();
      if (rect) {
        mousePositionRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        };
      }
    };

    const handleTouchMove = (e) => {
      if (e.touches.length > 0) {
        const rect = heroRef.current?.getBoundingClientRect();
        if (rect) {
          mousePositionRef.current = {
            x: (e.touches[0].clientX - rect.left) / rect.width,
            y: (e.touches[0].clientY - rect.top) / rect.height,
          };
        }
      }
    };

    resize();
    window.addEventListener('resize', resize);
    heroRef.current?.addEventListener('mousemove', handleMouseMove);
    heroRef.current?.addEventListener('touchmove', handleTouchMove, { passive: true });
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      heroRef.current?.removeEventListener('mousemove', handleMouseMove);
      heroRef.current?.removeEventListener('touchmove', handleTouchMove);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isMobile, prefersReducedMotion]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="hero-section section-lucien"
      aria-label="Hero principal"
    >
      {/* Halo atmosférico CSS puro */}
      <div className="lucien-hero-glow" aria-hidden="true" />

      {/* Canvas Background */}
      <div className="hero-canvas-wrapper" aria-hidden="true">
        <canvas ref={canvasRef} className="hero-canvas" />
      </div>

      {/* Overlay degradado sutil */}
      <div className="hero-gradient-overlay" aria-hidden="true" />

      {/* Indicador vertical de progreso de scroll (esquina inferior derecha) */}
      <div className="lucien-scroll-progress" aria-hidden="true">
        <div className="lucien-scroll-progress__bar" />
      </div>

      {/* Contenido principal - Columna única centrada */}
      <div className="hero-content">
        <div className="container-lucien">
          <div className="hero-layout">
            {/* Copy centrado estilo Lucien */}
            <div className="hero-copy section-spine">
              <div className="hero-eyebrow" aria-hidden="true">
                <span className="lucien-eyebrow">INGENIERÍA & SEGURIDAD</span>
                <span className="lucien-dash" aria-hidden="true" />
                <span className="lucien-eyebrow">CARACAS · VENEZUELA</span>
              </div>

              <h1 className="lucien-h1 lucien-gradient-wipe text-balance">
                <span>Vensecure</span>
                <br />
                <span className="lucien-gradient-wipe">C.A.</span>
              </h1>

              <p className="lucien-lead">
                Diseñamos, integramos y operamos <strong>soluciones técnicas de seguridad</strong> para entornos críticos.
                Tres pilares, quince especialidades, un estándar innegociable.
              </p>

              {/* Mini ticker vertical monoespaciado */}
              <div className="lucien-ticker" aria-live="polite" aria-label="Especificaciones técnicas">
                <div className="lucien-ticker__track">
                  <span>CCTV · Control de Acceso · Detección de Incendios</span>
                  <span>Sistemas Eléctricos · Redes · Iluminación LED</span>
                  <span>Seguridad Privada · Perimetral · Protección VIP</span>
                  <span>CCTV · Control de Acceso · Detección de Incendios</span>
                </div>
              </div>

              <div className="hero-pillars-preview" aria-label="Tres pilares integrados">
                <div className="pillar-chip">
                  <Shield className="pillar-icon" aria-hidden="true" />
                  <span>Seguridad Electrónica</span>
                </div>
                <div className="pillar-chip">
                  <Zap className="pillar-icon" aria-hidden="true" />
                  <span>Infraestructura Eléctrica</span>
                </div>
                <div className="pillar-chip">
                  <Network className="pillar-icon" aria-hidden="true" />
                  <span>Seguridad Física & VIP</span>
                </div>
              </div>

              <div className="hero-cta-group">
                <button
                  type="button"
                  className="lucien-btn"
                  onClick={() => onCotizarClick(null)}
                  aria-label="Solicitar diagnóstico técnico"
                >
                  <span className="lucien-btn__mask">
                    <span className="lucien-btn__label">Solicitar Diagnóstico Técnico</span>
                  </span>
                  <ArrowDown className="btn-arrow" aria-hidden="true" size={20} />
                </button>
                <button
                  type="button"
                  className="lucien-btn lucien-btn--secondary"
                  onClick={onScrollToPilares}
                  aria-label="Explorar soluciones"
                >
                  <span className="lucien-btn__mask">
                    <span className="lucien-btn__label">Explorar Soluciones</span>
                  </span>
                  <ArrowDown className="btn-arrow" aria-hidden="true" size={20} />
                </button>
              </div>

              <div className="hero-meta" aria-label="Información corporativa">
                <span className="meta-item"><strong>EST. 2009</strong></span>
                <span className="meta-divider" aria-hidden="true">|</span>
                <span className="meta-item"><strong>RIF J-29739620-9</strong></span>
                <span className="meta-divider" aria-hidden="true">|</span>
                <span className="meta-item"><strong>CARACAS · VENEZUELA</strong></span>
              </div>
            </div>

            {/* Indicador scroll centrado abajo */}
            <div className="hero-visual" aria-hidden="true">
              <div className="scroll-indicator">
                <MousePointer className="scroll-mouse" aria-hidden="true" />
                <span className="scroll-text">EXPLORAR</span>
                <div className="scroll-line">
                  <div className="scroll-line-progress" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}