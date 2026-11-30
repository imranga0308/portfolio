(() => {
  const root = document.querySelector(".board");
  if (!root) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dots = root.querySelector(".board-dots");
  const pencil = root.querySelector(".board-pencil");
  const cards = () => [...root.querySelectorAll("[data-board-card]")];

  const maxDrift = reduce
    ? 0
  : Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--board-drift-max")) || 6;

  let driftY = 0;

  const onScroll = () => {
    if (!dots || reduce) return;
    const y = window.scrollY || 0;
    const next = Math.max(-maxDrift, Math.min(maxDrift, (y % (maxDrift * 2 + 1)) - maxDrift));
    if (next !== driftY) {
      driftY = next;
      dots.style.transform = `translate3d(0, ${driftY}px, 0)`;
    }
  };

  const regionSections = [...root.querySelectorAll("[data-board-region]")];
  if (regionSections.length && !reduce) {
    const pick = (entries) => {
      const visible = entries.filter((e) => e.isIntersecting);
      if (!visible.length) return;
      const top = visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      const region = top.target.getAttribute("data-board-region");
      if (region) root.setAttribute("data-region", region);
    };
    const io = new IntersectionObserver(pick, { root: null, threshold: [0.35, 0.55, 0.75] });
    regionSections.forEach((el) => io.observe(el));
  }

  const pencilRadius = 150;
  const pencilMax = reduce ? 0.4 : 0.6;

  const onPointer = (ev) => {
    if (!pencil || reduce) return;
    const list = cards();
    if (!list.length) return;
    const px = ev.clientX;
    const py = ev.clientY;
    let best = null;
    let bestD = Infinity;
    for (const card of list) {
      const r = card.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const d = Math.hypot(px - cx, py - cy);
      if (d < bestD) {
        bestD = d;
        best = card;
      }
    }
    if (!best || bestD > pencilRadius) {
      pencil.classList.remove("is-near");
      pencil.style.opacity = "0";
      return;
    }
    const br = best.getBoundingClientRect();
    const ox = Math.max(8, Math.min(br.width - 56, px - br.left - 24));
    const oy = Math.max(8, Math.min(br.height - 56, py - br.top - 24));
    pencil.classList.add("is-near");
    pencil.style.opacity = String(Math.min(pencilMax, 0.25 + (1 - bestD / pencilRadius) * pencilMax));
    pencil.style.transform = `translate3d(${br.left + ox}px, ${br.top + oy}px, 0)`;
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  root.addEventListener("pointermove", onPointer, { passive: true });
  root.addEventListener("pointerleave", () => {
    if (pencil) {
      pencil.classList.remove("is-near");
      pencil.style.opacity = "0";
    }
  });
})();