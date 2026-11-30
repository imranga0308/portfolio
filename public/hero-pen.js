(function () {
  const wrap = document.querySelector(".hero-pen-wrap");
  const svg = document.getElementById("hero-pen-svg");
  const cfgNode = document.getElementById("hero-pen-config");
  if (!wrap || !svg || !cfgNode) return;

  const cfg = JSON.parse(cfgNode.textContent);
  const strokes = cfg.strokes || cfg;
  const elbowV = cfg.elbowV;
  const elbowH = cfg.elbowH;

  function strokeFor(anchor) {
    return strokes.find((s) => s.anchor === anchor);
  }

  function lenFor(d) {
    const nums = d.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [];
    let len = 0;
    for (let i = 2; i < nums.length; i += 2) {
      len += Math.hypot(nums[i] - nums[i - 2], nums[i - 1] - nums[i - 1]);
    }
    return Math.ceil(Math.max(len, 40));
  }

  function wrapBox() {
    return wrap.getBoundingClientRect();
  }

  function lineFrags(el) {
    const base = wrapBox();
    const range = document.createRange();
    range.selectNodeContents(el);
    return [...range.getClientRects()]
      .filter((r) => r.width > 2 && r.height > 2)
      .map((r) => ({
        x: r.left - base.left,
        w: r.width,
        bottom: r.bottom - base.top,
      }));
  }

  function em(el, n) {
    return parseFloat(getComputedStyle(el).fontSize) * n;
  }

  function clearSvg() {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
  }

  function addPath(shape, tx, ty, sx, sy) {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("transform", `translate(${tx} ${ty}) scale(${sx} ${sy})`);
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("class", "pen-stroke animate");
    p.setAttribute("d", shape.d);
    const plen = lenFor(shape.d);
    p.style.setProperty("--pen-len", String(plen));
    p.style.setProperty("--pen-dur", `${shape.duration || 140}ms`);
    p.style.setProperty("--pen-delay", `${shape.delay || 0}ms`);
    p.style.setProperty("stroke-dasharray", String(plen));
    p.style.setProperty("stroke-dashoffset", String(plen));
    g.appendChild(p);
    svg.appendChild(g);
  }

  function drawElbow(main, x1, y1, x2, y2, yFloor, h1Bottom) {
    const yMid = Math.max(y1 + 18, yFloor + 10, h1Bottom + 6);
    const timing = { duration: main.duration, delay: main.delay };
    if (elbowV) {
      addPath({ ...elbowV, ...timing }, x1 - elbowV.tplW / 2, y1, 1, Math.max(yMid - y1, 10) / elbowV.tplH);
    }
    if (elbowH && Math.abs(x2 - x1) > 2) {
      const hx = Math.min(x1, x2);
      addPath({ ...elbowH, ...timing }, hx, yMid - elbowH.tplH / 2, Math.abs(x2 - x1) / elbowH.tplW, 1);
    }
    if (elbowV) {
      addPath({ ...elbowV, ...timing }, x2 - elbowV.tplW / 2, yMid, 1, Math.max(y2 - yMid, 10) / elbowV.tplH);
    }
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
      const base = wrapBox();
      const r = circleEl.getBoundingClientRect();
      const pad = em(circleEl, 0.15);
      const sx = (r.width + pad * 2) / circleStroke.tplW;
      const sy = (r.height + pad * 2) / circleStroke.tplH;
      addPath(circleStroke, r.left - base.left - pad, r.top - base.top - pad, sx, sy);
    }

    ["ul-analyse", "ul-build", "ul-live"].forEach((anchor) => {
      const el = wrap.querySelector(`[data-pen="${anchor}"]`);
      const stroke = strokeFor(anchor);
      if (!el || !stroke) return;
      lineFrags(el).forEach((frag) => {
        const y = frag.bottom + em(el, 0.14);
        addPath(stroke, frag.x, y, Math.max(frag.w, 6) / stroke.tplW, 1);
      });
    });

    const doors = wrap.querySelectorAll(".hero-doors .door");
    const hire = doors[0];
    const biz = doors[1];
    const circleWrap = wrap.querySelector(".pen-circle-wrap") || circleEl;
    const keyword = wrap.querySelector(".keyword");
    const base = wrapBox();
    const kwBottom = keyword ? keyword.getBoundingClientRect().bottom - base.top : 0;
    const h1 = wrap.querySelector("h1");
    const h1Bottom = h1 ? h1.getBoundingClientRect().bottom - base.top : kwBottom;
    const arrowsOn = window.matchMedia("(min-width: 720px)").matches;

    if (arrowsOn && circleWrap && hire && biz) {
      const c = circleWrap.getBoundingClientRect();
      const x1 = c.left - base.left + c.width / 2;
      const y1 = c.bottom - base.top + em(circleWrap, 0.06);
      [["arrow-hire", hire], ["arrow-biz", biz]].forEach(([anchor, door]) => {
        const main = strokeFor(anchor);
        if (!main) return;
        const d = door.getBoundingClientRect();
        drawElbow(main, x1, y1, d.left - base.left + d.width / 2, d.top - base.top + 2, kwBottom, h1Bottom);
      });
    } else if (hire && biz) {
      const tick = strokeFor("door-tick");
      if (!tick) return;
      [hire, biz].forEach((door) => {
        const d = door.getBoundingClientRect();
        addPath(tick, d.left - base.left + 8, d.top - base.top + 5, Math.min(d.width * 0.2, 24) / tick.tplW, 1);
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
  window.matchMedia("(min-width: 720px)").addEventListener("change", layout);
  window.addEventListener("pageshow", ready);
})();