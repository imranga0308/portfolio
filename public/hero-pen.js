(function () {
  const wrap = document.querySelector(".hero-pen-wrap");
  const svg = document.getElementById("hero-pen-svg");
  const cfgNode = document.getElementById("hero-pen-config");
  if (!wrap || !svg || !cfgNode) return;

  const strokes = JSON.parse(cfgNode.textContent);
  const pad = { circle: { x: 10, y: 8 }, ul: 3 };

  function lenFor(d) {
    const nums = d.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [];
    let len = 0;
    for (let i = 2; i < nums.length; i += 2) {
      len += Math.hypot(nums[i] - nums[i - 2], nums[i - 1] - nums[i - 1]);
    }
    return Math.ceil(Math.max(len, 60));
  }

  function rel(el) {
    const w = wrap.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - w.left, y: r.top - w.top, w: r.width, h: r.height };
  }

  function clearSvg() {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
  }

  function addPath(d, tx, ty, sx, sy, stroke) {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("transform", `translate(${tx} ${ty}) scale(${sx} ${sy})`);
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("class", "pen-stroke animate");
    p.setAttribute("d", d);
    const plen = lenFor(d);
    p.style.setProperty("--pen-len", String(plen));
    p.style.setProperty("--pen-dur", `${stroke.duration}ms`);
    p.style.setProperty("--pen-delay", `${stroke.delay}ms`);
    p.setAttribute(
      "style",
      `${p.getAttribute("style") || ""};stroke-dasharray:${plen};stroke-dashoffset:${plen}`,
    );
    g.appendChild(p);
    svg.appendChild(g);
  }

  function layout() {
    const doors = wrap.querySelectorAll(".hero-doors .door");
    const hire = doors[0];
    const biz = doors[1];
    const circleEl = wrap.querySelector('[data-pen="circle"]');
    const doorsBottom = hire ? rel(hire).y + rel(hire).h : rel(wrap).h;
    const svgH = Math.max(doorsBottom + 8, wrap.offsetHeight);

    svg.setAttribute("width", String(wrap.clientWidth));
    svg.setAttribute("height", String(svgH));
    svg.setAttribute("viewBox", `0 0 ${wrap.clientWidth} ${svgH}`);
    clearSvg();

    strokes.forEach((stroke) => {
      const anchor = stroke.anchor;
      if (anchor === "circle-problem" || anchor === "circle") {
        const t = circleEl;
        if (!t) return;
        const r = rel(t);
        const sx = (r.w + pad.circle.x * 2) / stroke.tplW;
        const sy = (r.h + pad.circle.y * 2) / stroke.tplH;
        addPath(stroke.d, r.x - pad.circle.x, r.y - pad.circle.y, sx, sy, stroke);
        return;
      }
      if (anchor.startsWith("ul-")) {
        const t = wrap.querySelector(`[data-pen="${anchor}"]`);
        if (!t) return;
        const r = rel(t);
        addPath(stroke.d, r.x, r.y + r.h + pad.ul, r.w / stroke.tplW, 1, stroke);
        return;
      }
      if ((anchor === "arrow-hire" || anchor === "arrow-biz") && circleEl && hire && biz) {
        const wrapEl = wrap.querySelector(".pen-circle-wrap") || circleEl;
        const c = rel(wrapEl);
        const door = anchor === "arrow-hire" ? hire : biz;
        const d = rel(door);
        const x1 = c.x + c.w / 2;
        const y1 = c.y + c.h + 4;
        const x2 = d.x + d.w / 2;
        const y2 = d.y + 2;
        const bh = Math.max(y2 - y1, 48);
        const sx = 1;
        const sy = bh / stroke.tplH;
        const tx = x1 - stroke.tplW / 2;
        const flip = anchor === "arrow-biz" ? -1 : 1;
        const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        g.setAttribute(
          "transform",
          `translate(${tx} ${y1}) scale(${sx * flip} ${sy}) translate(${flip < 0 ? -stroke.tplW : 0} 0)`,
        );
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute("class", "pen-stroke animate");
        p.setAttribute("d", stroke.d);
        const plen = lenFor(stroke.d);
        p.style.setProperty("--pen-len", String(plen));
        p.style.setProperty("--pen-dur", `${stroke.duration}ms`);
        p.style.setProperty("--pen-delay", `${stroke.delay}ms`);
        p.setAttribute("style", `${p.getAttribute("style") || ""};stroke-dasharray:${plen};stroke-dashoffset:${plen}`);
        g.appendChild(p);
        svg.appendChild(g);
      }
    });
  }

  function ready() {
    const run = () => requestAnimationFrame(() => requestAnimationFrame(layout));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(run);
    } else {
      run();
    }
  }

  ready();
  const ro = new ResizeObserver(() => layout());
  ro.observe(wrap);
  window.addEventListener("pageshow", ready);
})();