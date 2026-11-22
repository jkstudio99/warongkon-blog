const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

const stripeThemes = [
  { bg: "#dae2ff", color: "#00419f", label1: "E-Commerce / Sleep Platform", label2: "Lunio Taiwan" },
  { bg: "#ffdf92", color: "#594400", label1: "Home SPA / E-Commerce", label2: "Lunio Life Taiwan" },
  { bg: "#b8ffb5", color: "#00530d", label1: "Health Tech / Mobile App", label2: "Gofit" },
  { bg: "#e1e0ff", color: "#3031b6", label1: "Full-Stack Web App", label2: "DropStock" },
];

function applyStripeTheme(index: number) {
  const theme = stripeThemes[index] || stripeThemes[0];
  document.querySelectorAll<HTMLElement>("[data-works-stripe]").forEach((el, stripeIndex) => {
    el.style.backgroundColor = theme.bg;
    el.style.color = theme.color;
    const text = stripeIndex === 0 ? theme.label1 : theme.label2;
    el.querySelectorAll<HTMLElement>("[data-stripe-text]").forEach((span) => {
      span.textContent = text;
    });
  });
}

function observeReveals() {
  const targets = document.querySelectorAll<HTMLElement>(
    "[data-gsap-reveal], [data-gsap-service-card]"
  );
  if (!targets.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -14% 0px", threshold: 0.01 }
  );

  targets.forEach((target) => observer.observe(target));
}

function observeWorkStripes() {
  const slots = Array.from(document.querySelectorAll<HTMLElement>("[data-work-slot]"));
  if (!slots.length || !("IntersectionObserver" in window)) {
    if (slots.length) applyStripeTheme(0);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        applyStripeTheme(Number((entry.target as HTMLElement).dataset.workIndex || 0));
      }
    },
    { rootMargin: "-45% 0px -45% 0px" }
  );

  slots.forEach((slot) => observer.observe(slot));
}

function init() {
  if (reduceMotion) return;
  observeReveals();
  observeWorkStripes();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}
document.addEventListener("astro:page-load", init);
