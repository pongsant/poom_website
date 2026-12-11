// Reveal content once, including galleries with their own scroll containers.
(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

  const targets = [...document.querySelectorAll([
    ".gallery-head", ".project-cover", ".photo-card", ".project-hero-photo",
    ".book-pages > .photo-open", ".in-ner-photos > .photo-open",
    ".about-image", ".about-copy", ".in-ner-options > a",
    ".home-brand", ".home-menu-item", ".site-footer"
  ].join(","))];

  const reveal = (element) => {
    element.classList.remove("reveal-pending");
    observer.unobserve(element);
  };
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting);
    visible.forEach((entry, index) => {
      entry.target.style.setProperty("--reveal-delay", `${Math.min(index, 2) * 45}ms`);
      reveal(entry.target);
    });
  }, { threshold: 0, rootMargin: "0px 0px 48px 0px" });

  targets.forEach((element) => {
    element.classList.add("scroll-reveal", "reveal-pending");
    observer.observe(element);
  });

  // Keyboard navigation always exposes the focused item immediately.
  document.addEventListener("focusin", (event) => {
    const target = event.target.closest(".reveal-pending");
    if (target) reveal(target);
  });
  const showAll = () => {
    targets.forEach(reveal);
    observer.disconnect();
  };
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) showAll();
  });
  window.addEventListener("beforeprint", showAll);
})();
