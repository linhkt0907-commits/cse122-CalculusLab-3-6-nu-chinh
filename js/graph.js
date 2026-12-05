/* ============================================================
   CalculusLab – Bộ vẽ đồ thị hàm số bằng Canvas
   ------------------------------------------------------------
   Đây là "điểm nhấn sáng tạo" số 1 của đề tài:
   vẽ y=f(x), tiếp tuyến, miền tích phân và tổng Riemann,
   có rê chuột để xem toạ độ (tooltip).

   Cách dùng:
     const g = new Graph(canvas, { fn: 'cubic', x0: 1 });
     g.set({ showTangent: true });   // đổi tuỳ chọn -> tự vẽ lại
     g.set({ fn: 'sin' });
   ============================================================ */

const FUNCS = {
  sin: { label: 'f(x) = sin x', f: Math.sin, df: Math.cos, xmin: -6.6, xmax: 6.6 },
  quadratic: { label: 'f(x) = x²', f: (x) => x * x, df: (x) => 2 * x, xmin: -3.4, xmax: 3.4 },
  cubic: { label: 'f(x) = x³ − 3x', f: (x) => x ** 3 - 3 * x, df: (x) => 3 * x * x - 3, xmin: -2.8, xmax: 2.8 },
  exp: { label: 'f(x) = eˣ', f: Math.exp, df: Math.exp, xmin: -2.4, xmax: 2 }
};

const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

const niceStep = (raw) => {
  const pow = 10 ** Math.floor(Math.log10(raw));
  const n = raw / pow;
  const mult = n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10;
  return mult * pow;
};

const fmtN = (v, d = 2) => {
  if (!Number.isFinite(v)) return '—';
  const s = Math.abs(v) >= 1000 ? v.toFixed(0) : v.toFixed(d);
  return String(Number(s));
};

/* Tích phân số (Simpson) để so sánh với tổng Riemann */
function integrate(fn, a, b, steps = 400) {
  if (!(b > a)) return 0;
  const n = steps % 2 ? steps + 1 : steps;
  const h = (b - a) / n;
  let sum = fn(a) + fn(b);
  for (let i = 1; i < n; i++) sum += fn(a + i * h) * (i % 2 ? 4 : 2);
  return (h / 3) * sum;
}

class Graph {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.alive = true;
    this.tip = canvas.parentElement.querySelector('.graph-tooltip');
    this.hoverX = null;
    this.opts = {
      fn: 'sin', x0: 1,
      showTangent: true, showRiemann: false, showArea: false,
      a: -2, b: 2, n: 6, labels: true,
      onStats: null,
      ...options
    };
    this._bind();
    const ro = new ResizeObserver(() => this.draw());
    ro.observe(canvas);
    Graph.all.push(() => this.draw());
    this.draw();
  }

  set(patch) {
    Object.assign(this.opts, patch);
    this.draw();
  }

  destroy() {
    this.alive = false;
  }

  _bind() {
    const move = (e) => {
      const r = this.canvas.getBoundingClientRect();
      const pad = { l: 36, r: 14 };
      const w = r.width - pad.l - pad.r;
      if (w <= 0) return;
      const f = FUNCS[this.opts.fn];
      const rel = (e.clientX - r.left - pad.l) / w;
      if (rel < 0 || rel > 1) { this.hoverX = null; this.draw(); return; }
      this.hoverX = f.xmin + rel * (f.xmax - f.xmin);
      this.draw();
    };
    this.canvas.addEventListener('pointermove', move);
    this.canvas.addEventListener('pointerleave', () => { this.hoverX = null; this.draw(); });
  }

  draw() {
    if (!this.alive) return;
    const c = this.canvas;
    const rect = c.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(260, Math.round(rect.width));
    const h = Math.max(170, Math.round(rect.height));
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
    }
    const ctx = this.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const fn = FUNCS[this.opts.fn] || FUNCS.sin;
    const o = this.opts;
    const pad = { l: o.labels ? 36 : 8, r: 12, t: 14, b: o.labels ? 26 : 8 };
    const iw = w - pad.l - pad.r;
    const ih = h - pad.t - pad.b;

    // 1. Lấy mẫu hàm số
    const N = 520;
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const x = fn.xmin + (i / N) * (fn.xmax - fn.xmin);
      pts.push({ x, y: fn.f(x) });
    }

    // 2. Miền giá trị
    let ymin = Math.min(...pts.map((p) => p.y), 0);
    let ymax = Math.max(...pts.map((p) => p.y), 0);
    if (o.showTangent) {
      const tx = [fn.xmin, fn.xmax];
      tx.forEach((x) => {
        const y = fn.f(o.x0) + fn.df(o.x0) * (x - o.x0);
        if (Number.isFinite(y)) { ymin = Math.min(ymin, y); ymax = Math.max(ymax, y); }
      });
    }
    const padY = (ymax - ymin) * 0.12 || 1;
    ymin -= padY; ymax += padY;

    const X = (x) => pad.l + ((x - fn.xmin) / (fn.xmax - fn.xmin)) * iw;
    const Y = (y) => pad.t + ((ymax - y) / (ymax - ymin)) * ih;

    const color = {
      line: cssVar('--brand') || '#4338ca',
      grid: cssVar('--line') || '#e2e7f2',
      axis: cssVar('--line-2') || '#cfd7e8',
      ink: cssVar('--muted') || '#6b7896',
      gold: cssVar('--gold') || '#b45309',
      teal: cssVar('--accent') || '#0e7490',
      surface: cssVar('--surface') || '#fff'
    };

    // 3. Lưới toạ độ
    ctx.strokeStyle = color.grid;
    ctx.lineWidth = 1;
    ctx.font = '10px Inter, system-ui, sans-serif';
    ctx.fillStyle = color.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    const stepX = niceStep((fn.xmax - fn.xmin) / 6);
    for (let x = Math.ceil(fn.xmin / stepX) * stepX; x <= fn.xmax; x += stepX) {
      ctx.beginPath();
      ctx.moveTo(X(x), pad.t);
      ctx.lineTo(X(x), h - pad.b);
      ctx.stroke();
      if (o.labels && Math.abs(x) > 1e-9) ctx.fillText(fmtN(x, 1), X(x), h - pad.b + 5);
    }
    const stepY = niceStep((ymax - ymin) / 5);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let y = Math.ceil(ymin / stepY) * stepY; y <= ymax; y += stepY) {
      ctx.beginPath();
      ctx.moveTo(pad.l, Y(y));
      ctx.lineTo(w - pad.r, Y(y));
      ctx.stroke();
      if (o.labels && Math.abs(y) > 1e-9) ctx.fillText(fmtN(y, 1), pad.l - 6, Y(y));
    }

    // 4. Trục Ox, Oy
    ctx.strokeStyle = color.axis;
    ctx.lineWidth = 1.4;
    if (ymin < 0 && ymax > 0) {
      ctx.beginPath(); ctx.moveTo(pad.l, Y(0)); ctx.lineTo(w - pad.r, Y(0)); ctx.stroke();
    }
    if (fn.xmin < 0 && fn.xmax > 0) {
      ctx.beginPath(); ctx.moveTo(X(0), pad.t); ctx.lineTo(X(0), h - pad.b); ctx.stroke();
    }

    // 5. Tổng Riemann
    let riemann = null;
    if (o.showRiemann && o.b > o.a) {
      const n = Math.max(1, o.n);
      const dx = (o.b - o.a) / n;
      riemann = 0;
      ctx.fillStyle = 'rgba(14, 116, 144, .16)';
      ctx.strokeStyle = 'rgba(14, 116, 144, .55)';
      ctx.lineWidth = 1;
      for (let i = 0; i < n; i++) {
        const x = o.a + i * dx;
        const y = fn.f(x);
        riemann += y * dx;
        const top = Y(Math.max(y, 0));
        const bot = Y(Math.min(y, 0));
        ctx.fillRect(X(x), top, X(x + dx) - X(x), bot - top);
        ctx.strokeRect(X(x), top, X(x + dx) - X(x), bot - top);
      }
    }

    // 6. Miền tích phân
    if (o.showArea && o.b > o.a) {
      ctx.beginPath();
      ctx.moveTo(X(o.a), Y(0));
      const M = 200;
      for (let i = 0; i <= M; i++) {
        const x = o.a + (i / M) * (o.b - o.a);
        ctx.lineTo(X(x), Y(fn.f(x)));
      }
      ctx.lineTo(X(o.b), Y(0));
      ctx.closePath();
      ctx.fillStyle = 'rgba(14, 116, 144, .18)';
      ctx.fill();
    }

    // 7. Đường cong y = f(x)
    ctx.beginPath();
    let started = false;
    let prevY = null;
    pts.forEach((p) => {
      if (!Number.isFinite(p.y)) { started = false; return; }
      const jump = prevY !== null && Math.abs(p.y - prevY) > (ymax - ymin) * 3;
      if (!started || jump) { ctx.moveTo(X(p.x), Y(p.y)); started = true; }
      else ctx.lineTo(X(p.x), Y(p.y));
      prevY = p.y;
    });
    ctx.strokeStyle = color.line;
    ctx.lineWidth = 2.6;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // 8. Tiếp tuyến tại x0
    let slope = null;
    if (o.showTangent) {
      const x0 = o.x0;
      const y0 = fn.f(x0);
      slope = fn.df(x0);
      ctx.save();
      ctx.setLineDash([7, 5]);
      ctx.strokeStyle = color.gold;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(X(fn.xmin), Y(y0 + slope * (fn.xmin - x0)));
      ctx.lineTo(X(fn.xmax), Y(y0 + slope * (fn.xmax - x0)));
      ctx.stroke();
      ctx.restore();

      // điểm tiếp xúc
      ctx.beginPath();
      ctx.arc(X(x0), Y(y0), 5.5, 0, Math.PI * 2);
      ctx.fillStyle = color.gold;
      ctx.fill();
      ctx.strokeStyle = color.surface;
      ctx.lineWidth = 2;
      ctx.stroke();

      if (o.labels) {
        ctx.fillStyle = color.gold;
        ctx.font = 'bold 11px Inter, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.fillText(`k = ${fmtN(slope)}`, X(x0) + 9, Y(y0) - 7);
      }
    }

    // 9. Rê chuột: đường ngắm + tooltip
    if (this.hoverX !== null) {
      const hx = this.hoverX;
      const hy = fn.f(hx);
      if (Number.isFinite(hy)) {
        ctx.save();
        ctx.setLineDash([3, 4]);
        ctx.strokeStyle = color.ink;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(X(hx), pad.t);
        ctx.lineTo(X(hx), h - pad.b);
        ctx.stroke();
        ctx.restore();

        ctx.beginPath();
        ctx.arc(X(hx), Y(hy), 4, 0, Math.PI * 2);
        ctx.fillStyle = color.teal;
        ctx.fill();

        if (this.tip) {
          this.tip.textContent = `x = ${fmtN(hx)}   f(x) = ${fmtN(hy)}`;
          this.tip.classList.add('show');
        }
      }
    } else if (this.tip) {
      this.tip.classList.remove('show');
    }

    // 10. Trả số liệu ra ngoài (để trang hiển thị lời giải thích)
    if (typeof o.onStats === 'function') {
      const exact = o.b > o.a ? integrate(fn.f, o.a, o.b) : 0;
      o.onStats({
        fnLabel: fn.label,
        x0: o.x0,
        y0: fn.f(o.x0),
        slope,
        riemann,
        exact,
        area: Math.abs(exact)
      });
    }
  }
}

/* Vẽ nhanh 1 đồ thị mini (dùng cho card gallery) */
Graph.thumb = function (canvas, fnName) {
  const fn = FUNCS[fnName] || FUNCS.sin;
  const draw = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(120, rect.width);
    const h = Math.max(80, rect.height);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const ys = [];
    const pts = [];
    for (let i = 0; i <= 160; i++) {
      const x = fn.xmin + (i / 160) * (fn.xmax - fn.xmin);
      const y = fn.f(x);
      pts.push({ x, y });
      if (Number.isFinite(y)) ys.push(y);
    }
    const ymin = Math.min(...ys, 0);
    const ymax = Math.max(...ys, 0);
    const p = 12;
    const X = (x) => p + ((x - fn.xmin) / (fn.xmax - fn.xmin)) * (w - p * 2);
    const Y = (y) => h - p - ((y - ymin) / (ymax - ymin || 1)) * (h - p * 2);

    ctx.strokeStyle = cssVar('--line');
    ctx.lineWidth = 1;
    if (ymin < 0 && ymax > 0) { ctx.beginPath(); ctx.moveTo(p, Y(0)); ctx.lineTo(w - p, Y(0)); ctx.stroke(); }
    ctx.beginPath();
    pts.forEach((q, i) => (i ? ctx.lineTo(X(q.x), Y(q.y)) : ctx.moveTo(X(q.x), Y(q.y))));
    ctx.strokeStyle = cssVar('--brand');
    ctx.lineWidth = 2.4;
    ctx.stroke();
  };
  draw();
  new ResizeObserver(draw).observe(canvas);
  Graph.all.push(draw);
};
Graph.all = [];

/* Đồ thị hero trang chủ: tiếp tuyến trượt dọc đường cong */
Graph.hero = function (canvas) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t = 0;
  const draw = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(320, rect.width);
    const h = Math.max(240, rect.height);
    if (canvas.width !== Math.round(w * dpr)) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const xmin = -6.4, xmax = 6.4;
    const f = (x) => 1.5 * Math.sin(x * 0.9) + 0.35 * Math.cos(x * 2.2);
    const df = (x) => 1.35 * Math.cos(x * 0.9) - 0.77 * Math.sin(x * 2.2);
    const p = 26;
    const X = (x) => p + ((x - xmin) / (xmax - xmin)) * (w - p * 2);
    const Y = (y) => h / 2 - y * (h / 5);

    ctx.strokeStyle = cssVar('--line');
    ctx.lineWidth = 1;
    for (let gx = Math.ceil(xmin); gx <= xmax; gx++) {
      ctx.beginPath(); ctx.moveTo(X(gx), 0); ctx.lineTo(X(gx), h); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(0, Y(0)); ctx.lineTo(w, Y(0)); ctx.stroke();

    ctx.beginPath();
    for (let i = 0; i <= 420; i++) {
      const x = xmin + (i / 420) * (xmax - xmin);
      i ? ctx.lineTo(X(x), Y(f(x))) : ctx.moveTo(X(x), Y(f(x)));
    }
    ctx.strokeStyle = cssVar('--brand');
    ctx.lineWidth = 3;
    ctx.stroke();

    // Điểm đang chạy + tiếp tuyến
    const x0 = -4.6 + (t % 1) * 9.2;
    const y0 = f(x0);
    const k = df(x0);
    ctx.save();
    ctx.setLineDash([8, 6]);
    ctx.strokeStyle = cssVar('--gold');
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(X(xmin), Y(y0 + k * (xmin - x0)));
    ctx.lineTo(X(xmax), Y(y0 + k * (xmax - x0)));
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(X(x0), Y(y0), 6, 0, Math.PI * 2);
    ctx.fillStyle = cssVar('--gold');
    ctx.fill();
    ctx.strokeStyle = cssVar('--surface');
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // nhãn công thức nhỏ
    ctx.font = '600 12px Inter, system-ui, sans-serif';
    ctx.fillStyle = cssVar('--muted');
    ctx.textAlign = 'left';
    ctx.fillText('tiếp tuyến  y = f(x₀) + f′(x₀)(x − x₀)', p, 20);

    if (!reduced) t += 0.0016;
    requestAnimationFrame(draw);
  };
  draw();
};

/* Khi đổi theme sáng/tối, vẽ lại mọi đồ thị đang có */
new MutationObserver(() => {
  Graph.all.forEach((redraw) => redraw());
}).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
