// motion/scrollCardsGlow.js
// Animación de tarjetas estilo lucien.com — compatible con Lenis, sin ScrollTrigger
// Ilumina progresivamente cada tarjeta .lucien-card según el avance del scroll en la sección
// Respeta prefers-reduced-motion

export function initScrollCardsGlow() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return () => {};

  // Buscar todos los contenedores con data-lucien-cards
  const containers = document.querySelectorAll("[data-lucien-cards]");
  if (!containers.length) return () => {};

  // Configuración Lenis (si está disponible) para sync de scroll
  let lenis = null;
  try {
    // Lenis se expone globalmente si se inicializó en main.jsx
    lenis = window.__LENIS_INSTANCE__ || null;
  } catch {}

  const cardData = [];

  containers.forEach((container) => {
    const cards = Array.from(container.querySelectorAll(".lucien-card"));
    if (!cards.length) return;

    // Guardar referencia para cada tarjeta
    cards.forEach((card, index) => {
      cardData.push({
        card,
        container,
        index,
        rect: null,
      });
    });
  });

  if (!cardData.length) return () => {};

  const updateRects = () => {
    cardData.forEach((data) => {
      data.rect = data.card.getBoundingClientRect();
    });
  };

  const computeProgress = (data) => {
    if (!data.rect) return 0;
    const viewportHeight = window.innerHeight;
    const cardCenter = data.rect.top + data.rect.height / 2;

    // Progreso 0-1 cuando la tarjeta cruza la zona activa del viewport
    const start = viewportHeight * 0.78;
    const end = viewportHeight * 0.18;
    const progress = 1 - (cardCenter - end) / (start - end);
    return Math.max(0, Math.min(1, progress));
  };

  const animateCards = () => {
    updateRects();
    cardData.forEach((data) => {
      const progress = computeProgress(data);
      if (progress > 0.15) {
        data.card.classList.add("is-active");
      } else {
        data.card.classList.remove("is-active");
      }
    });
  };

  // Animación de entrada escalonada al cargar
  const initStaggeredEntry = () => {
    cardData.forEach((data, i) => {
      const card = data.card;
      card.style.opacity = "0";
      card.style.transform = "translate3d(0, 2rem, 0)";
      card.style.transition = "opacity 0.8s cubic-bezier(0.165, 0.84, 0.44, 1), transform 0.8s cubic-bezier(0.165, 0.84, 0.44, 1)";
      setTimeout(() => {
        card.style.opacity = "1";
        card.style.transform = "translate3d(0, 0, 0)";
        // Limpiar estilos inline después de la animación para no bloquear hover lift
        setTimeout(() => {
          card.style.opacity = "";
          card.style.transform = "";
          card.style.transition = "";
        }, 800 + 120 * i);
      }, 120 * i);
    });
  };

  // Initial setup
  updateRects();
  animateCards();
  initStaggeredEntry();

  // Scroll listener (Lenis o nativo)
  let rafId = null;
  const onScroll = () => {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      animateCards();
      rafId = null;
    });
  };

  if (lenis) {
    lenis.on("scroll", onScroll);
  } else {
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Cleanup
  return () => {
    if (lenis) {
      lenis.off("scroll", onScroll);
    } else {
      window.removeEventListener("scroll", onScroll);
    }
    if (rafId) cancelAnimationFrame(rafId);
  };
}