(() => {
  const board = { "/": { x: 0, y: 0 }, "/work/workflow-backend-spring-boot": { x: 11, y: 0 } };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const layer = document.createElement("div");
  layer.className = "board-dot-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.append(layer);

  function pan(e, fromPath, toPath) {
    const a = board[fromPath];
    const b = board[toPath];
    if (!a || !b || !e.viewTransition || reduce) return;
    const dx = (b.x - a.x) * 0.75;
    const dy = (b.y - a.y) * 0.75;
    if (!dx && !dy) return;
    document.documentElement.classList.add("board-panning");
    const dur = 310;
    const root = document.documentElement;
    root.style.setProperty("--board-pan-dur", `${dur}ms`);
    e.viewTransition.ready
      .then(() => {
        document.documentElement.animate(
          [{ transform: "translate(0, 0)" }, { transform: `translate(${-dx}vw, ${-dy}vh)` }],
          { duration: dur, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)", fill: "forwards", pseudoElement: "::view-transition-group(root)" },
        );
      })
      .catch(() => {});
    e.viewTransition.finished.finally(() => document.documentElement.classList.remove("board-panning"));
  }

  window.addEventListener("pageswap", (e) => {
    const to = e.activation.entry?.url ? new URL(e.activation.entry.url).pathname : "";
    const from = location.pathname;
    pan(e, from, to);
  });
  window.addEventListener("pagereveal", (e) => {
    const from = e.activation.from?.url ? new URL(e.activation.from.url).pathname : "";
    pan(e, from, location.pathname);
  });
})();