// motion/cipherScramble.js
// Motor de texto "Encriptado" (ΛΣΠβ Cipher Scramble Decoder)
// Replica el efecto de desencriptado con caracteres griegos sin plugins de pago
// Accesibilidad intacta (aria-label), se ejecuta UNA SOLA VEZ al entrar en viewport

const GLYPHS = "ΛΣΠβΔΩΨΞ01";

function scrambleElement(el, durationMs = 680) {
  const original = el.dataset.originalText || el.textContent.trim();
  el.dataset.originalText = original;
  el.setAttribute("aria-label", original);

  const chars = Array.from(original);
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / durationMs, 1);
    const lockedCount = Math.floor(progress * chars.length);

    let output = "";
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (ch === " " || ch === "\n" || i < lockedCount) {
        output += ch;
      } else {
        output += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
    }
    el.textContent = output;

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      el.textContent = original;
    }
  }

  requestAnimationFrame(frame);
}

export function initScrambleHeadings() {
  const nodes = document.querySelectorAll('[data-scramble="words"]');
  if (!nodes.length) return () => {};

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return () => {};

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        scrambleElement(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.3 }
  );

  nodes.forEach((node) => observer.observe(node));
  return () => observer.disconnect();
}