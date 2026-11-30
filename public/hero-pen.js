(function () {
  const wrap = document.querySelector(".hero-pen-wrap");
  const svg = document.getElementById("hero-pen-svg");
  const cfgNode = document.getElementById("hero-pen-config");
  if (!wrap || !svg || !cfgNode) return;

  const cfg = JSON.parse(cfgNode.textContent);
  const strokes = cfg.strokes || cfg;

  function strokeFor(anchor) {
    return strokes.find((s) => s.anchor === anchor);
  }

  function origin() {
    return svg.getBoundingClientRect();
  }

  function toSvg(clientRect) {
    const o = origin();
    return {
      left: clientRect.left - o.left,
      top: clientRect.top - o.top,
      right: clientRect.right - o.left,
      bottom: clientRect.bottom - o.top,
      width: clientRect.width,
      height: clientRect.height,
    };
  }

  function lineFrags(el) {
    const range = document.createRange();
    range.selectNodeContents(el);
    return [...range.getClientRects()]
      .filter((r) => r.width > 6 && r.height > 4)
      .map((r) => {
        const box = toSvg(r);
        return { x: box.left, w: box.width, top: box.top, bottom: box.bottom, height: box.height };
      });
  }

  function fontSize(el) {
    return parseFloat(getComputedStyle(el).fontSize);
  }

  function clearSvg() {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
  }

  function settleStroke(path) {
    path.addEventListener(
      "animationend",
      () => {
        path.style.strokeDasharray = "none";
        path.style.strokeDashoffset = "0";
      },
      { once: true },
    );
  }

  function addPath(shape, tx, ty, sx, sy, meta) {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("transform", `translate(${tx} ${ty}) scale(${sx} ${sy})`);
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("class", "pen-stroke animate");
    p.setAttribute("d", shape.d);
    p.setAttribute("pathLength", "1");
    if (meta?.anchor) p.dataset.penAnchor = meta.anchor;
    if (meta?.role) p.dataset.penRole = meta.role;
    p.style.setProperty("--pen-dur", `${shape.duration || 140}ms`);
    p.style.setProperty("--pen-delay", `${shape.delay || 0}ms`);
    p.style.strokeDasharray = "1";
    p.style.strokeDashoffset = "1";
    settleStroke(p);
    g.appendChild(p);
    svg.appendChild(g);
  }

  function layout() {
    const w = wrap.clientWidth;
    const h = wrap.offsetHeight;
    svg.setAttribute("width", String(w));
    svg.setAttribute("height", String(h));
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    clearSvg();

    const circleEl = wrap.querySelector('[data-pen="circle"]');
    const circleStroke = strokeFor("circle");
    if (circleEl && circleStroke) {
      const r = toSvg(circleEl.getBoundingClientRect());
      const pad = fontSize(circleEl) * 0.15;
      const sx = (r.width + pad * 2) / circleStroke.tplW;
      const sy = (r.height + pad * 2) / circleStroke.tplH;
      addPath(circleStroke, r.left - pad, r.top - pad, sx, sy, {
        anchor: "circle",
        role: "circle",
      });
    }

    ["ul-analyse", "ul-build", "ul-live"].forEach((anchor) => {
      const el = wrap.querySelector(`[data-pen="${anchor}"]`);
      const stroke = strokeFor(anchor);
      if (!el || !stroke) return;
      const fs = fontSize(el);
      const tplY = 3;
      lineFrags(el).forEach((frag) => {
        const y = frag.top + fs * 0.92 - tplY;
        addPath(stroke, frag.x, y, Math.max(frag.w, 6) / stroke.tplW, 1, {
          anchor,
          role: "underline",
        });
      });
    });

    const tick = strokeFor("door-tick");
    const doors = wrap.querySelectorAll(".hero-doors .door");
    if (tick && doors.length) {
      doors.forEach((door) => {
        const d = toSvg(door.getBoundingClientRect());
        addPath(tick, d.left + 4, d.top - 24, 1, 1, { anchor: "door-tick", role: "door-tick" });
      });
    }
  }

  function ready() {
    const run = () => requestAnimationFrame(() => requestAnimationFrame(layout));
    if (document.fonts?.ready) document.fonts.ready.then(run);
    else run();
  }

  ready();
  new ResizeObserver(() => layout()).observe(wrap);
  window.addEventListener("pageshow", ready);
})();