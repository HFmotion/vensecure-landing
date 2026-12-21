import { useRef, useEffect, useState } from 'react';
import './VensecureParticlesMark.css';

export default function VensecureParticlesMark() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const particlesRef = useRef([]);
  const animationFrameRef = useRef(null);
  const offscreenCanvasRef = useRef(null);
  const offscreenCtxRef = useRef(null);
  const formationProgressRef = useRef(0);
  const mousePosRef = useRef({ x: -9999, y: -9999 });
  const targetMousePosRef = useRef({ x: -9999, y: -9999 });
  const formedRef = useRef(false);
  const widthRef = useRef(0);
  const heightRef = useRef(0);
  const dprRef = useRef(1);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let formed = false;
    let formationProgress = 0;

    // Esperar a que las fuentes estén listas
    const waitForFonts = async () => {
      if (document.fonts) {
        await document.fonts.ready;
      }
    };

    // Función para medir y dimensionar el texto
    const measureAndSetFont = (width, height, offscreenCtx) => {
      const baseFontSize = 100;
      offscreenCtx.font = `800 ${baseFontSize}px "Plus Jakarta Sans", sans-serif`;
      const measuredWidth = offscreenCtx.measureText('VENSECURE').width || 620;
      const fontSize = Math.min(height * 0.80, (width * 0.94 / measuredWidth) * 100);
      offscreenCtx.font = `800 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
      return fontSize;
    };

    const resize = async () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const dpr = window.devicePixelRatio || 1;

      widthRef.current = width;
      heightRef.current = height;
      dprRef.current = dpr;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Recalcular offscreen canvas
      const offscreenCanvas = document.createElement('canvas');
      const offscreenCtx = offscreenCanvas.getContext('2d');
      offscreenCanvas.width = width;
      offscreenCanvas.height = height;
      offscreenCanvasRef.current = offscreenCanvas;
      offscreenCtxRef.current = offscreenCtx;

      // Esperar fuentes
      await waitForFonts();

      // Medir y establecer fuente exacta con measureText
      const fontSize = measureAndSetFont(width, height, offscreenCtx);
      offscreenCtx.textAlign = 'center';
      offscreenCtx.textBaseline = 'middle';
      offscreenCtx.fillStyle = '#ffffff';
      offscreenCtx.fillText('VENSECURE', width / 2, height / 2);

      // Muestrear píxeles del texto para crear partículas
      const imageData = offscreenCtx.getImageData(0, 0, width, height);
      const pixels = [];
      const step = width > 768 ? 4 : 5;
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const i = (y * width + x) * 4;
          if (imageData.data[i + 3] > 128) {
            pixels.push({ x, y });
          }
        }
      }

      const half = step * 0.28;
      const dotSize = step * 0.56;

      // Si no hay partículas formadas aún, crearlas dispersas
      if (!formed) {
        particles = pixels.map((p, i) => ({
          x: Math.random() * width,
          y: Math.random() * height,
          targetX: p.x,
          targetY: p.y,
          vx: (Math.random() - 0.5) * 8,
          vy: (Math.random() - 0.5) * 8,
          size: Math.max(1.5, Math.min(width / 180, 2.5)),
          half,
          dotSize,
          baseOpacity: 0.6 + Math.random() * 0.4,
          delay: (i / Math.max(1, pixels.length)) * 0.30,
          displacement: 0,
        }));
        formed = true;
        formationProgress = 0;
      } else {
        // Actualizar targets de partículas existentes
        pixels.forEach((p, i) => {
          if (particles[i]) {
            particles[i].targetX = p.x;
            particles[i].targetY = p.y;
          }
        });
      }
    };

    const animate = () => {
      if (!isInView) {
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }

      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      const width = widthRef.current;
      const height = heightRef.current;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (prefersReducedMotion) {
        // Dibujar matriz estática de puntos nítidos (cuadrados)
        ctx.fillStyle = '#5C9CFF';
        particles.forEach((p) => {
          ctx.fillRect(p.targetX - p.half, p.targetY - p.half, p.dotSize, p.dotSize);
        });
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }

      // Animación de formación - convergencia completa ~0.8s
      if (formationProgress < 1) {
        formationProgress = Math.min(1, formationProgress + 0.028);
      }
      formationProgressRef.current = formationProgress;

      // Suavizar posición del mouse
      const mouseX = mousePosRef.current.x;
      const mouseY = mousePosRef.current.y;
      const targetMouseX = targetMousePosRef.current.x;
      const targetMouseY = targetMousePosRef.current.y;

      // Dibujar partículas
      particles.forEach((p, i) => {
        // Formación: converger a target con delay escalonado
        const formationDelay = Math.max(0, formationProgress - p.delay);
        const formationFactor = Math.min(1, Math.max(0, formationDelay * 3.33));

        // Física de resorte hacia target
        const springK = 0.06;
        const damping = 0.85;

        const dx = p.targetX - p.x;
        const dy = p.targetY - p.y;

        // Repulsión magnética radial fluida (anillo tipo MISC)
        let repulseX = 0;
        let repulseY = 0;
        const mouseDx = targetMousePosRef.current.x - p.x;
        const mouseDy = targetMousePosRef.current.y - p.y;
        const mouseDist = Math.sqrt(mouseDx * mouseDx + mouseDy * mouseDy);
        const repulseRadius = widthRef.current > 768 ? 135 : 85;

        if (mouseDist < repulseRadius && mouseDist > 0 && targetMousePosRef.current.x > 0) {
          const force = (repulseRadius - mouseDist) / repulseRadius * 30;
          repulseX = -(mouseDx / mouseDist) * force;
          repulseY = -(mouseDy / mouseDist) * force;
        }

        // Física de resorte + repulsión
        const ax = dx * springK + repulseX;
        const ay = dy * springK + repulseY;

        p.vx = (p.vx + ax) * damping;
        p.vy = (p.vy + ay) * damping;

        // Calcular desplazamiento para color
        const dispX = p.x - p.targetX;
        const dispY = p.y - p.targetY;
        p.displacement = Math.sqrt(dispX * dispX + dispY * dispY);

        // Durante formación, forzar convergencia
        if (formationFactor < 1) {
          p.x += (p.targetX - p.x) * formationFactor * 0.15 + p.vx;
          p.y += (p.targetY - p.y) * formationFactor * 0.15 + p.vy;
        } else {
          p.x += p.vx;
          p.y += p.vy;
        }

        // Dibujar partícula como punto cuadrado nítido (halftone)
        const half = p.half;
        const dotSize = p.dotSize;

        // Color basado en desplazamiento: #5C9CFF en reposo -> #DCEBFF / #FFFFFF al moverse
        const maxDisp = 30;
        const dispRatio = Math.min(1, p.displacement / maxDisp);
        const r = Math.round(92 + dispRatio * (220 - 92));
        const g = Math.round(156 + dispRatio * (235 - 156));
        const b = Math.round(255 + dispRatio * (255 - 255));
        const color = `rgb(${r}, ${g}, ${b})`;

        ctx.fillStyle = color;
        ctx.fillRect(p.x - half, p.y - half, dotSize, dotSize);
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (rect) {
        targetMousePosRef.current.x = e.clientX - rect.left;
        targetMousePosRef.current.y = e.clientY - rect.top;
      }
    };

    const handleMouseLeave = () => {
      targetMousePosRef.current.x = -9999;
      targetMousePosRef.current.y = -9999;
    };

    const handleTouchMove = (e) => {
      if (e.touches.length > 0) {
        const rect = canvasRef.current?.getBoundingClientRect();
        if (rect) {
          targetMousePosRef.current.x = e.touches[0].clientX - rect.left;
          targetMousePosRef.current.y = e.touches[0].clientY - rect.top;
        }
      }
    };

    const handleTouchEnd = () => {
      targetMousePosRef.current.x = -9999;
      targetMousePosRef.current.y = -9999;
    };

    const handleResize = () => {
      resize();
    };

    // Inicialización asíncrona
    const init = async () => {
      await resize();
      animate();
    };

    init();
    window.addEventListener('resize', handleResize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    canvas.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isInView, prefersReducedMotion]);

  return (
    <div ref={containerRef} className="vensecure-particles-container" style={{ width: '100%', height: 'clamp(120px, 16vw, 240px)' }}>
      <canvas ref={canvasRef} className="vensecure-particles-canvas" aria-hidden="true" />
    </div>
  );
}