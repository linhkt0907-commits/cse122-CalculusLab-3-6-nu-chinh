/* ============================================================
   CalculusLab – Biểu đồ đơn giản bằng Canvas (không cần thư viện)
   Gồm: biểu đồ đường, cột và vòng tròn.
   ============================================================ */

const ChartColor = (name, fallback) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

const Chart = {
  _prep(canvas) {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(240, Math.round(rect.width));
    const h = Math.max(140, Math.round(rect.height));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx, w, h };
  },

  _autoRedraw(canvas, fn) {
    const ro = new ResizeObserver(() => fn());
    ro.observe(canvas);
    new MutationObserver(() => fn()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  },

  /* ----- Biểu đồ đường ----- */
  line(canvas, { labels = [], series = [], yMax = null, yMin = 0 }) {
    const render = () => {
      const { ctx, w, h } = this._prep(canvas);
      const pad = { l: 36, r: 14, t: 16, b: 26 };
      const iw = w - pad.l - pad.r;
      const ih = h - pad.t - pad.b;
      const all = series.flatMap((s) => s.values);
      const max = yMax ?? Math.max(...all, 1) * 1.1;
      const min = yMin;
      const grid = ChartColor('--line', '#e2e7f2');
      const muted = ChartColor('--muted', '#6b7896');

      ctx.strokeStyle = grid;
      ctx.fillStyle = muted;
      ctx.font = '10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      const steps = 4;
      for (let i = 0; i <= steps; i++) {
        const y = pad.t + (i / steps) * ih;
        ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
        const val = max - (i / steps) * (max - min);
        ctx.fillText(String(Math.round(val * 10) / 10), pad.l - 6, y);
      }

      const X = (i) => pad.l + (labels.length <= 1 ? iw / 2 : (i / (labels.length - 1)) * iw);
      const Y = (v) => pad.t + ih - ((v - min) / (max - min || 1)) * ih;

      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      labels.forEach((lb, i) => ctx.fillText(lb, X(i), h - pad.b + 6));

      series.forEach((s) => {
        const color = s.color || ChartColor('--brand', '#4338ca');
        // vùng tô dưới đường
        const grad = ctx.createLinearGradient(0, pad.t, 0, h - pad.b);
        grad.addColorStop(0, color + '33');
        grad.addColorStop(1, color + '00');
        ctx.beginPath();
        ctx.moveTo(X(0), h - pad.b);
        s.values.forEach((v, i) => ctx.lineTo(X(i), Y(v)));
        ctx.lineTo(X(s.values.length - 1), h - pad.b);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        s.values.forEach((v, i) => (i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v))));
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.4;
        ctx.lineJoin = 'round';
        ctx.stroke();

        s.values.forEach((v, i) => {
          ctx.beginPath();
          ctx.arc(X(i), Y(v), 3.5, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
          ctx.strokeStyle = ChartColor('--surface', '#fff');
          ctx.lineWidth = 1.6;
          ctx.stroke();
        });
      });
    };
    render();
    this._autoRedraw(canvas, render);
  },

  /* ----- Biểu đồ cột ----- */
  bar(canvas, { labels = [], values = [], colors = null, suffix = '', showValues = true }) {
    const render = () => {
      const { ctx, w, h } = this._prep(canvas);
      const pad = { l: 34, r: 12, t: 20, b: 28 };
      const iw = w - pad.l - pad.r;
      const ih = h - pad.t - pad.b;
      const max = Math.max(...values, 1) * 1.15;
      const grid = ChartColor('--line', '#e2e7f2');
      const muted = ChartColor('--muted', '#6b7896');
      const brand = ChartColor('--brand', '#4338ca');

      ctx.strokeStyle = grid;
      for (let i = 0; i <= 3; i++) {
        const y = pad.t + (i / 3) * ih;
        ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
      }
      ctx.fillStyle = muted;
      ctx.font = '10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';

      const slot = iw / values.length;
      const bw = Math.min(46, slot * 0.55);
      values.forEach((v, i) => {
        const x = pad.l + slot * i + (slot - bw) / 2;
        const bh = (v / max) * ih;
        const y = pad.t + ih - bh;
        ctx.fillStyle = colors ? colors[i] : brand;
        const r = Math.min(6, bw / 2);
        ctx.beginPath();
        ctx.moveTo(x, y + bh);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.lineTo(x + bw - r, y);
        ctx.quadraticCurveTo(x + bw, y, x + bw, y + r);
        ctx.lineTo(x + bw, y + bh);
        ctx.closePath();
        ctx.fill();

        if (showValues) {
          ctx.fillStyle = ChartColor('--ink', '#0e1729');
          ctx.font = 'bold 10px Inter, system-ui, sans-serif';
          ctx.fillText(`${v}${suffix}`, x + bw / 2, y - 14);
        }
        ctx.fillStyle = muted;
        ctx.font = '10px Inter, system-ui, sans-serif';
        ctx.fillText(labels[i] ?? '', pad.l + slot * i + slot / 2, h - pad.b + 7);
      });
    };
    render();
    this._autoRedraw(canvas, render);
  },

  /* ----- Biểu đồ vành khuyên ----- */
  donut(canvas, segments = [], { thickness = 22 } = {}) {
    const render = () => {
      const { ctx, w, h } = this._prep(canvas);
      const total = segments.reduce((s, x) => s + x.value, 0) || 1;
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) / 2 - 8;
      let start = -Math.PI / 2;
      segments.forEach((s) => {
        const angle = (s.value / total) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(cx, cy, R, start, start + angle);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = thickness;
        ctx.lineCap = 'butt';
        ctx.stroke();
        start += angle;
      });
      ctx.fillStyle = ChartColor('--ink', '#0e1729');
      ctx.font = '800 22px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(total), cx, cy - 4);
      ctx.fillStyle = ChartColor('--muted', '#6b7896');
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.fillText('TỔNG', cx, cy + 14);
    };
    render();
    this._autoRedraw(canvas, render);
  }
};
