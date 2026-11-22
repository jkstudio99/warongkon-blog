import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initFramerGsapAnimations() {
  if (typeof window === "undefined") return;
  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

  if (prefersReducedMotion) {
    return;
  }

  // Kill previous triggers if re-initialized on navigation
  ScrollTrigger.getAll().forEach((t) => t.kill());

  // 1. Hero subtle Framer spring entrance
  const heroCopy = document.querySelectorAll<HTMLElement>("[data-gsap-hero-text]");
  const heroMetrics = document.querySelectorAll<HTMLElement>("[data-gsap-hero-metric]");

  if (heroCopy.length) {
    gsap.fromTo(
      heroCopy,
      { y: 24, opacity: 0.01 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: "power3.out", clearProps: "transform" }
    );
  }
  if (heroMetrics.length) {
    gsap.fromTo(
      heroMetrics,
      { y: 20, opacity: 0.01 },
      { y: 0, opacity: 1, duration: 0.55, stagger: 0.09, delay: 0.12, ease: "power2.out", clearProps: "transform" }
    );
  }

  // 2. Services 3D shapes continuous mirror float + scroll scale-in
  const pyramid = document.querySelector<HTMLElement>("[data-gsap-float='pyramid']");
  if (pyramid) {
    gsap.fromTo(
      pyramid,
      { scale: 0.72, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.65,
        ease: "back.out(1.4)",
        scrollTrigger: { trigger: pyramid, start: "top 90%", once: true },
      }
    );
    gsap.to(pyramid, {
      y: -25,
      rotation: 3,
      duration: 2,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
  }

  const sphere = document.querySelector<HTMLElement>("[data-gsap-float='sphere']");
  if (sphere) {
    gsap.fromTo(
      sphere,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.65,
        delay: 0.15,
        ease: "back.out(1.4)",
        scrollTrigger: { trigger: sphere, start: "top 90%", once: true },
      }
    );
    gsap.to(sphere, {
      y: 15,
      rotation: -9,
      duration: 3,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
  }

  // 3. Services cards stagger reveal
  const serviceCards = document.querySelectorAll<HTMLElement>("[data-gsap-service-card]");
  if (serviceCards.length) {
    gsap.fromTo(
      serviceCards,
      { y: 26, opacity: 0.01 },
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "[data-gsap-services-grid]", start: "top 82%", once: true },
      }
    );
  }

  // 4. Selected Works: ScrollTrigger Card Stack Tilt + Dynamic Ribbon Stripes
  const mm = gsap.matchMedia();
  const workWrappers = gsap.utils.toArray<HTMLElement>("[data-work-slot]");
  const workCards = gsap.utils.toArray<HTMLElement>("[data-work-card]");

  const stripeThemes = [
    { bg: "#dae2ff", color: "#00419f", label1: "E-Commerce / Sleep Platform", label2: "Lunio Taiwan" },
    { bg: "#ffdf92", color: "#594400", label1: "Home SPA / E-Commerce", label2: "Lunio Life Taiwan" },
    { bg: "#b8ffb5", color: "#00530d", label1: "Health Tech / Mobile App", label2: "Gofit" },
    { bg: "#e1e0ff", color: "#3031b6", label1: "Full-Stack Web App", label2: "DropStock" },
  ];

  function applyStripeTheme(index: number) {
    const theme = stripeThemes[index] || stripeThemes[0];
    document.querySelectorAll<HTMLElement>("[data-works-stripe]").forEach((el, sIdx) => {
      el.style.backgroundColor = theme.bg;
      el.style.color = theme.color;
      const text = sIdx === 0 ? theme.label1 : theme.label2;
      el.querySelectorAll<HTMLElement>("[data-stripe-text]").forEach((span) => {
        span.textContent = text;
      });
    });
  }

  workWrappers.forEach((slot, idx) => {
    ScrollTrigger.create({
      trigger: slot,
      start: "top 55%",
      end: "bottom 45%",
      onEnter: () => applyStripeTheme(idx),
      onEnterBack: () => applyStripeTheme(idx),
    });
  });

  // Desktop-only 3D-feel stack tilt as next card scrolls over previous card
  mm.add("(min-width: 1200px)", () => {
    for (let i = 0; i < workCards.length - 1; i++) {
      const currentCard = workCards[i];
      const nextSlot = workWrappers[i + 1];
      if (!currentCard || !nextSlot) continue;

      const targetRotation = i % 2 === 0 ? -6 : 6;
      gsap.fromTo(
        currentCard,
        { rotation: 0, scale: 1 },
        {
          rotation: targetRotation,
          scale: 0.96,
          ease: "power2.out",
          scrollTrigger: {
            trigger: nextSlot,
            start: "top 80%",
            end: "top 30%",
            scrub: 0.35,
          },
        }
      );
    }
  });

  // 5. General Editorial Section Reveals
  document.querySelectorAll<HTMLElement>("[data-gsap-reveal]").forEach((el) => {
    gsap.fromTo(
      el,
      { y: 24, opacity: 0.01 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: el, start: "top 86%", once: true },
      }
    );
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initFramerGsapAnimations, { once: true });
} else {
  initFramerGsapAnimations();
}
document.addEventListener("astro:page-load", initFramerGsapAnimations);
