// USAStat v4 — small SVG chart builders. No library: every chart is drawn
// from the verified figures in data.js, with honest scales (zero baselines
// where a bar's length is the message, labelled axes, no truncated axes).
window.Charts = (function () {
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function nice(n, d) { return Number(n).toFixed(d === undefined ? 1 : d); }

  // Line chart with an optional horizontal target line and one annotation.
  // opts: {w,h,points:[{x,label,y}],ymin,ymax,ylabels,target,targetLabel,note}
  function lineChart(o) {
    var W = o.w, H = o.h, padL = 44, padR = 14, padT = 14, padB = 26;
    var iw = W - padL - padR, ih = H - padT - padB;
    var ys = o.points.map(function (p) { return p.y; });
    var ymin = o.ymin !== undefined ? o.ymin : Math.min.apply(null, ys.concat([0]));
    var ymax = o.ymax !== undefined ? o.ymax : Math.max.apply(null, ys);
    if (ymax === ymin) ymax = ymin + 1;
    function X(i) { return padL + (iw * i) / (o.points.length - 1); }
    function Y(v) { return padT + ih * (1 - (v - ymin) / (ymax - ymin)); }
    var s = [];
    s.push('<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.aria || "Line chart") + '">');
    // gridlines + y labels
    var ticks = 4, t;
    for (t = 0; t <= ticks; t++) {
      var v = ymin + ((ymax - ymin) * t) / ticks;
      var y = Y(v);
      s.push('<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="#E3DCC8" stroke-width="1"/>');
      s.push('<text x="' + (padL - 6) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5A6472">' + nice(v, o.yd || 0) + '</text>');
    }
    // target line
    if (o.target !== undefined) {
      var ty = Y(o.target);
      s.push('<line x1="' + padL + '" y1="' + ty.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + ty.toFixed(1) + '" stroke="#C1272D" stroke-width="1.5" stroke-dasharray="6 4"/>');
      s.push('<text x="' + (W - padR) + '" y="' + (ty - 6).toFixed(1) + '" text-anchor="end" font-size="11" font-weight="700" fill="#C1272D">' + esc(o.targetLabel || "") + '</text>');
    }
    // line + points
    var pts = o.points.map(function (p, i) { return X(i).toFixed(1) + "," + Y(p.y).toFixed(1); }).join(" ");
    s.push('<polyline points="' + pts + '" fill="none" stroke="#101E33" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>');
    o.points.forEach(function (p, i) {
      var hot = o.highlight === p.x;
      s.push('<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(p.y).toFixed(1) + '" r="' + (hot ? 6 : 4) + '" fill="' + (hot ? "#C1272D" : "#101E33") + '" stroke="#F7F2E7" stroke-width="1.5"/>');
      s.push('<text x="' + X(i).toFixed(1) + '" y="' + (Y(p.y) - 10).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#101E33">' + nice(p.y, o.yd || 1) + '%</text>');
      s.push('<text x="' + X(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="#5A6472">' + esc(p.label) + '</text>');
    });
    if (o.note) {
      s.push('<text x="' + padL + '" y="' + (padT + 2) + '" font-size="11" font-style="italic" fill="#C1272D">' + esc(o.note) + '</text>');
    }
    s.push("</svg>");
    return s.join("");
  }

  // Vertical bar chart. Handles negative bars (drawn below the zero line).
  // opts: {w,h,bars:[{label,value}],ymin,ymax,negColor,posColor,fmt,aria}
  function barChart(o) {
    var W = o.w, H = o.h, padL = 46, padR = 10, padT = 16, padB = 26;
    var iw = W - padL - padR, ih = H - padT - padB;
    var vals = o.bars.map(function (b) { return b.value; });
    var ymin = o.ymin !== undefined ? o.ymin : Math.min.apply(null, [0].concat(vals));
    var ymax = o.ymax !== undefined ? o.ymax : Math.max.apply(null, [0].concat(vals));
    if (ymax === ymin) ymax = ymin + 1;
    function Y(v) { return padT + ih * (1 - (v - ymin) / (ymax - ymin)); }
    var n = o.bars.length, slot = iw / n, bw = Math.min(46, slot * 0.58);
    var s = [];
    s.push('<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.aria || "Bar chart") + '">');
    var ticks = 4, t;
    for (t = 0; t <= ticks; t++) {
      var v = ymin + ((ymax - ymin) * t) / ticks;
      var y = Y(v);
      s.push('<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="#E3DCC8" stroke-width="1"/>');
      s.push('<text x="' + (padL - 6) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5A6472">' + nice(v, o.yd || 0) + '</text>');
    }
    var y0 = Y(0);
    s.push('<line x1="' + padL + '" y1="' + y0.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y0.toFixed(1) + '" stroke="#101E33" stroke-width="1.5"/>');
    o.bars.forEach(function (b, i) {
      var x = padL + slot * i + (slot - bw) / 2;
      var yTop = Y(Math.max(b.value, 0)), yBot = Y(Math.min(b.value, 0));
      var neg = b.value < 0;
      s.push('<rect x="' + x.toFixed(1) + '" y="' + yTop.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1, yBot - yTop).toFixed(1) + '" fill="' + (neg ? (o.negColor || "#C1272D") : (o.posColor || "#2F5D8A")) + '"/>');
      var ly = neg ? yBot + 16 : yTop - 7;
      s.push('<text x="' + (x + bw / 2).toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#101E33">' + nice(b.value, o.yd === undefined ? 1 : o.yd) + (o.suffix || "") + '</text>');
      s.push('<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="#5A6472">' + esc(b.label) + '</text>');
    });
    s.push("</svg>");
    return s.join("");
  }

  return { lineChart: lineChart, barChart: barChart, esc: esc };
})();
