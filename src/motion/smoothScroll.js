// motion/smoothScroll.js
// Lenis + requestAnimationFrame — Sin GSAP/ScrollTrigger
import Lenis from "lenis";

export function initSmoothScroll() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const navbar = document.querySelector(".lucien-navbar");
  const progressBar = document.querySelector(".lucien-scroll-progress__bar");

  const updateChrome = (scrollY, limit) => {
    if (navbar) navbar.classList.toggle("is-scrolled", scrollY > 40);
    if (progressBar && limit > 0) {
      const ratio = Math.min(Math.max(scrollY / limit, 0), 1);
      progressBar.style.transform = `scaleY(${ratio})`;
    }
  };

  if (prefersReduced) {
    const onNativeScroll = () => {
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      updateChrome(window.scrollY, limit);
    };
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    return { cleanup: () => window.removeEventListener("scroll", onNativeScroll) };
  }

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
  });

  lenis.on("scroll", ({ scroll, limit }) => {
    updateChrome(scroll, limit);
  });

  const tick = (time) => lenis.raf(time);
  let rafId = null;
  const loop = (time) => {
    rafId = requestAnimationFrame(loop);
    tick(time);
  };
  rafId = requestAnimationFrame(loop);

  return {
    _lenis: lenis,
    cleanup: () => {
      if (rafId) cancelAnimationFrame(rafId);
      lenis.destroy();
    }
  };
}