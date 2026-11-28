// USAStat v4 — hash router, seven views, year picker, sortable tables.
// All numbers come from data.js (verified primary-source figures).
(function () {
  var U = window.USA;
  var state = { year: 2024, sort: { density: { key: "d", dir: -1 }, big: { key: "pop", dir: -1 } } };

  function fmt(n, d) {
    return Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  function indicatorValue(ind, year) { return U.headline[year][ind.key]; }

  function changeCell(ind) {
    var a = U.baseline2015[ind.key], b = U.headline[2024][ind.key];
    var diff = b - a;
    var sign = diff > 0 ? "+" : diff < 0 ? "\u2212" : "";
    var ad = Math.abs(diff);
    var cls = diff > 0 ? "up" : diff < 0 ? "down" : "flat";
    var txt;
    if (ind.unit === "%") {
      txt = sign + fmt(ad, ind.fmt) + " pp";
    } else if (ind.unit === "years") {
      txt = sign + fmt(ad, ind.fmt) + " yrs";
    } else {
      var pct = (ad / Math.abs(a)) * 100;
      txt = sign + fmt(ad, ind.fmt) + " (+" + fmt(pct, 1) + "%)";
      if (diff < 0) txt = "\u2212" + fmt(ad, ind.fmt) + " (\u2212" + fmt(pct, 1) + "%)";
    }
    return '<span class="chg ' + cls + '">' + txt + "</span>";
  }

  function yearPicker() {
    var btns = U.years.map(function (y) {
      return '<button type="button" data-year="' + y + '" class="' + (y === state.year ? "on" : "") + '" aria-pressed="' + (y === state.year) + '">' + y + "</button>";
    }).join("");
    return '<div class="ypicker" role="group" aria-label="Choose a year"><span class="ylabel">Year</span>' + btns + "</div>";
  }

  function navHTML(route) {
    var items = [
      ["", "Home"], ["population", "Population"], ["economy", "Economy"],
      ["prices", "Prices"], ["labor", "Labor"], ["states", "States"], ["sources", "Sources"]
    ];
    return '<nav aria-label="Sections">' + items.map(function (it) {
      var href = it[0] === "" ? "#/" : "#/" + it[0];
      var on = (route === it[0]) ? ' class="on" aria-current="page"' : "";
      return '<a href="' + href + '"' + on + ">" + it[1] + "</a>";
    }).join("") + "</nav>";
  }

  function headlineTiles() {
    return '<div class="tiles">' + U.indicators.map(function (ind) {
      var v = indicatorValue(ind, state.year);
      return '<article class="tile"><div class="t-label">' + esc(ind.label) + '</div>' +
        '<div class="t-value">' + fmt(v, ind.fmt) + '</div>' +
        '<div class="t-unit">' + esc(ind.unit) + " &middot; " + esc(ind.src) + " " + state.year + "</div></article>";
    }).join("") + "</div>";
  }

  function thenNow() {
    return '<div class="thenow">' + U.indicators.map(function (ind) {
      var a = U.baseline2015[ind.key], b = U.headline[2024][ind.key];
      return '<div class="tn-cell"><div class="tn-label">' + esc(ind.label) + "</div>" +
        '<div class="tn-vals"><span class="tn-old">' + fmt(a, ind.fmt) + '</span><span class="tn-arrow">&rarr;</span><span class="tn-new">' + fmt(b, ind.fmt) + "</span></div>" +
        '<div class="tn-chg">' + changeCell(ind) + "</div></div>";
    }).join("") + "</div>";
  }

  function industryPanel() {
    var max = Math.max.apply(null, U.industries.map(function (i) { return i.share; }));
    var rows = U.industries.map(function (i) {
      var w = (i.share / max) * 100;
      return '<div class="ind-row"><span class="ind-name">' + esc(i.name) + '</span>' +
        '<span class="ind-track"><span class="ind-fill" style="width:' + w.toFixed(1) + '%"></span></span>' +
        '<span class="ind-val">' + fmt(i.share, 1) + "%</span></div>";
    }).join("");
    return '<div class="ind-list">' + rows + '</div>' +
      '<p class="src-note">Fifteen industries, shares sum to exactly 100.0% of GDP &mdash; no catch-all &ldquo;other&rdquo;. Source: BEA via Economic Report of the President 2026, Table B-8.</p>';
  }

  function tradePanel() {
    var t = U.trade;
    var wExp = (t.exports / t.imports) * 100;
    return '<div class="trade">' +
      '<div class="trade-row"><span class="trade-label">Exports</span><span class="trade-track"><span class="trade-fill exp" style="width:' + wExp.toFixed(1) + '%"></span></span><span class="trade-val">$' + fmt(t.exports, 1) + "B</span></div>" +
      '<div class="trade-row"><span class="trade-label">Imports</span><span class="trade-track"><span class="trade-fill imp" style="width:100%"></span></span><span class="trade-val">$' + fmt(t.imports, 1) + "B</span></div>" +
      '<div class="trade-deficit">Trade deficit <strong>$' + fmt(t.deficit, 1) + ' billion</strong> &mdash; ' + fmt(t.deficitGdp, 1) + "% of GDP. Exports set a record in " + t.year + ".</div>" +
      '<p class="src-note">Source: BEA, ' + t.year + ".</p></div>";
  }

  function densityTable() {
    var s = state.sort.density;
    var rows = U.density.slice().sort(function (a, b) {
      var k = s.key;
      var d = (a[k] < b[k] ? -1 : a[k] > b[k] ? 1 : 0) * s.dir;
      return d;
    });
    var body = rows.map(function (r, i) {
      return "<tr><td>" + (i + 1) + "</td><td>" + esc(r.state) + "</td><td class=\"num\">" + fmt(r.d, 1) + "</td></tr>";
    }).join("");
    function th(key, label) {
      var arrow = s.key === key ? (s.dir === -1 ? " \u25bc" : " \u25b2") : "";
      return '<th><button type="button" data-sort="density" data-key="' + key + '">' + label + arrow + "</button></th>";
    }
    return '<table class="data"><thead><tr><th>#</th>' + th("state", "State") + th("d", "People per sq mi") + "</tr></thead><tbody>" + body + "</tbody></table>" +
      '<p class="src-note">Density is population divided by land area, all 50 states. Source: Census, Vintage 2024.</p>';
  }

  function bigStatesTable() {
    var s = state.sort.big;
    var rows = U.bigStates.slice().sort(function (a, b) {
      var k = s.key;
      var d = (a[k] < b[k] ? -1 : a[k] > b[k] ? 1 : 0) * s.dir;
      return d;
    });
    var body = rows.map(function (r) {
      var ch = r.change > 0 ? "+" + fmt(r.change, 1) + "%" : "\u2212" + fmt(Math.abs(r.change), 1) + "%";
      return "<tr><td>" + esc(r.state) + '</td><td class="num">' + fmt(r.pop, 1) + '</td><td class="num">' + fmt(r.density, 0) + '</td><td class="num">' + ch + "</td></tr>";
    }).join("");
    function th(key, label) {
      var arrow = s.key === key ? (s.dir === -1 ? " \u25bc" : " \u25b2") : "";
      return '<th><button type="button" data-sort="big" data-key="' + key + '">' + label + arrow + "</button></th>";
    }
    return '<table class="data"><thead><tr>' + th("state", "State") + th("pop", "Population (million)") + th("density", "Density (per sq mi)") + th("change", "Change since 2015") + "</tr></thead><tbody>" + body + "</tbody></table>" +
      '<p class="src-note">The two most populous states, from the eighteen most populous. Source: Census, Vintage 2024.</p>';
  }

  function cpiPoints() {
    return U.years.map(function (y) { return { x: y, label: String(y), y: U.headline[y].cpi }; });
  }

  function viewHome() {
    var cpi = cpiPoints();
    var chart = window.Charts.lineChart({
      w: 640, h: 172, points: cpi, ymin: 0, ymax: 9, yd: 1, target: 2, targetLabel: "Fed target 2%",
      highlight: state.year, note: "2022: 8.0% — the spike", aria: "Consumer price inflation 2020 to 2024, percent"
    });
    return '<section class="block"><div class="block-head"><h2>Headline indicators</h2>' + yearPicker() + "</div>" +
      '<p class="lede">The United States in eight numbers &mdash; ' + state.year + ". Every figure carries its source and year.</p>" +
      headlineTiles() + "</section>" +
      '<section class="block"><div class="block-head"><h2>Then versus Now &middot; 2015 &rarr; 2024</h2><span class="tag">A decade of change</span></div>' +
      thenNow() + "</section>" +
      '<section class="block hero"><div class="hero-main"><div class="block-head"><h2>Inflation: the 2022 spike</h2><span class="tag">BLS</span></div>' +
      '<div class="chart">' + chart + "</div>" +
      '<p class="caption">Consumer prices rose 8.0% in 2022 &mdash; four times the Federal Reserve&rsquo;s 2% target &mdash; before easing to 2.9% in 2024. The red dot marks the year you picked above.</p></div>' +
      '<aside class="hero-side"><div class="block-head"><h2>Trade 2024</h2><span class="tag">BEA</span></div>' +
      '<p class="lede">A record year for exports &mdash; and a record deficit.</p>' + tradePanel() + "</aside></section>" +
      '<section class="block"><div class="block-head"><h2>Where GDP comes from</h2><span class="tag">BEA</span></div>' + industryPanel() + "</section>" +
      '<section class="block duo"><div><div class="block-head"><h2>The densest states</h2><a class="more" href="#/states">Full table &rarr;</a></div>' +
      '<p class="lede">New Jersey packs 1,291.8 people into every square mile &mdash; the densest state in the country.</p>' +
      '<p class="bigstat"><strong>1,291.8</strong><span>people per sq mi &middot; New Jersey, 2024</span></p></div>' +
      '<div><div class="block-head"><h2>Two giants</h2><a class="more" href="#/states">Compare &rarr;</a></div>' +
      '<p class="lede">California holds 39.4 million people; Texas 31.3 million &mdash; and Texas is growing far faster.</p>' +
      '<p class="bigstat"><strong>+7.4%</strong><span>Texas population change since 2015, vs &minus;0.3% for California</span></p></div></section>';
  }

  function viewPopulation() {
    var bars = U.years.map(function (y) { return { label: String(y), value: U.headline[y].pop }; });
    var chart = window.Charts.barChart({ w: 640, h: 240, bars: bars, ymin: 0, ymax: 360, yd: 1, suffix: "M", aria: "Population by year, millions" });
    return '<section class="block"><div class="block-head"><h2>Population</h2>' + yearPicker() + "</div>" +
      '<p class="lede">340.1 million people in 2024 &mdash; up from 321.8 million in 2015. The Census counts every resident, every year.</p>' +
      '<div class="chart wide">' + chart + "</div>" +
      '<p class="caption">Population in millions. Source: Census, Vintage 2024.</p></section>' +
      '<section class="block duo"><div><div class="block-head"><h2>The ten densest states</h2></div>' + densityTable() + "</div>" +
      '<div><div class="block-head"><h2>Two giants</h2></div>' + bigStatesTable() +
      '<p class="lede">California is the largest state and Texas the second &mdash; but Texas added people while California slipped.</p></div></section>';
  }

  function viewEconomy() {
    var gdpBars = U.years.map(function (y) { return { label: String(y), value: U.headline[y].gdp }; });
    var growthBars = U.years.map(function (y) { return { label: String(y), value: U.headline[y].growth }; });
    var gdpChart = window.Charts.barChart({ w: 640, h: 220, bars: gdpBars, ymin: 0, ymax: 32000, yd: 0, suffix: "", aria: "Nominal GDP by year, billion dollars" });
    var growthChart = window.Charts.barChart({ w: 640, h: 220, bars: growthBars, ymin: -3, ymax: 7, yd: 1, suffix: "%", aria: "Real GDP growth by year, percent" });
    return '<section class="block"><div class="block-head"><h2>Economy</h2>' + yearPicker() + "</div>" +
      '<p class="lede">GDP reached $29,381 billion in 2024 &mdash; the largest economy in the world, and still growing at 3.0%.</p></section>' +
      '<section class="block duo"><div><div class="block-head"><h2>GDP, $ billion</h2><span class="tag">BEA</span></div><div class="chart">' + gdpChart + '</div><p class="caption">Nominal GDP. Source: BEA.</p></div>' +
      '<div><div class="block-head"><h2>Real growth, %</h2><span class="tag">BEA</span></div><div class="chart">' + growthChart + '</div><p class="caption">2020: the pandemic contraction, &minus;2.2%. 2021: the rebound, +5.9%. Source: BEA.</p></div></section>' +
      '<section class="block"><div class="block-head"><h2>Where GDP comes from</h2><span class="tag">BEA</span></div>' + industryPanel() + "</section>" +
      '<section class="block"><div class="block-head"><h2>Trade 2024</h2><span class="tag">BEA</span></div><div class="narrow">' + tradePanel() + "</div></section>";
  }

  function viewPrices() {
    var chart = window.Charts.lineChart({
      w: 640, h: 260, points: cpiPoints(), ymin: 0, ymax: 9, yd: 1, target: 2, targetLabel: "Fed target 2%",
      highlight: state.year, note: "2022: 8.0% — the spike", aria: "Consumer price inflation 2020 to 2024, percent"
    });
    var rows = U.years.map(function (y) {
      return "<tr><td>" + y + '</td><td class="num">' + fmt(U.headline[y].cpi, 1) + "%</td></tr>";
    }).join("");
    return '<section class="block"><div class="block-head"><h2>Prices</h2>' + yearPicker() + "</div>" +
      '<p class="lede">Inflation is the number households feel first. In 2024 it was 2.9% &mdash; close to the Federal Reserve&rsquo;s 2% target after the 2022 spike.</p>' +
      '<div class="chart wide">' + chart + "</div>" +
      '<p class="caption">Consumer Price Index, annual change. The dashed line is the Federal Reserve&rsquo;s 2% target. Source: BLS.</p></section>' +
      '<section class="block duo"><div><div class="block-head"><h2>CPI by year</h2></div>' +
      '<table class="data"><thead><tr><th>Year</th><th>CPI inflation</th></tr></thead><tbody>' + rows + "</tbody></table>" +
      '<p class="src-note">Annual average CPI inflation. Source: BLS.</p></div>' +
      '<div><div class="block-head"><h2>Why 2%?</h2></div>' +
      '<p class="lede">The Federal Reserve targets 2% inflation over the longer run: enough to keep prices stable without tipping into deflation. The 2022 spike to 8.0% was the highest in four decades, driven by the post-pandemic recovery and energy prices.</p>' +
      '<p class="bigstat"><strong>8.0%</strong><span>CPI inflation in 2022 &mdash; the peak of the spike</span></p></div></section>';
  }

  function viewLabor() {
    var bars = U.years.map(function (y) { return { label: String(y), value: U.headline[y].unemp }; });
    var chart = window.Charts.barChart({ w: 640, h: 240, bars: bars, ymin: 0, ymax: 9, yd: 1, suffix: "%", aria: "Unemployment rate by year, percent" });
    var rows = U.years.map(function (y) {
      return "<tr><td>" + y + '</td><td class="num">' + fmt(U.headline[y].unemp, 2) + "%</td><td class=\"num\">" + fmt(U.headline[y].poverty, 1) + "%</td><td class=\"num\">" + fmt(U.headline[y].life, 1) + "</td></tr>";
    }).join("");
    return '<section class="block"><div class="block-head"><h2>Labor</h2>' + yearPicker() + "</div>" +
      '<p class="lede">Unemployment was 4.0% in 2024 &mdash; a healthy labor market by any historical measure, after the 8.1% pandemic peak of 2020.</p>' +
      '<div class="chart wide">' + chart + "</div>" +
      '<p class="caption">Unemployment rate, annual average. 2020: the pandemic peak, 8.1%. Source: BLS.</p></section>' +
      '<section class="block duo"><div><div class="block-head"><h2>Work, poverty &amp; health by year</h2></div>' +
      '<table class="data"><thead><tr><th>Year</th><th>Unemployment</th><th>Poverty</th><th>Life expectancy</th></tr></thead><tbody>' + rows + "</tbody></table>" +
      '<p class="src-note">Unemployment: BLS. Poverty rate: Census. Life expectancy at birth, years: NCHS.</p></div>' +
      '<div><div class="block-head"><h2>Reading the table</h2></div>' +
      '<p class="lede">Poverty fell to 10.6% in 2024, its lowest in this five-year span, while life expectancy recovered to 79.0 years &mdash; above its 2019 level after the pandemic drop to 76.4 in 2021.</p>' +
      '<p class="bigstat"><strong>79.0</strong><span>years &middot; life expectancy at birth, 2024 (NCHS)</span></p></div></section>';
  }

  function viewStates() {
    return '<section class="block"><div class="block-head"><h2>States</h2></div>' +
      '<p class="lede">Fifty states, one ranking: how many people live on each square mile. The Northeast dominates the top of the list.</p></section>' +
      '<section class="block duo"><div><div class="block-head"><h2>The ten densest states</h2><span class="tag">Census</span></div>' + densityTable() + "</div>" +
      '<div><div class="block-head"><h2>Two giants</h2><span class="tag">Census</span></div>' + bigStatesTable() +
      '<p class="lede">Click any column heading to sort. Density is population divided by land area, for all 50 states.</p>' +
      '<p class="bigstat"><strong>253</strong><span>people per sq mi &middot; California, vs 120 for Texas</span></p></div></section>';
  }

  function viewSources() {
    return '<section class="block"><div class="block-head"><h2>Sources</h2></div>' +
      '<p class="lede">Every figure on this site comes from a primary source, with its year. Nothing here is estimated by this site.</p></section>' +
      '<section class="block"><div class="src-grid">' +
      '<article class="src-card"><h3>U.S. Census Bureau</h3><p>Population, state populations, population density, and the poverty rate. Headline year 2024 (Vintage 2024 estimates); baseline 2015.</p></article>' +
      '<article class="src-card"><h3>Bureau of Economic Analysis</h3><p>GDP, GDP per capita, real GDP growth, industry shares of GDP, and trade in goods and services. Industry shares via Economic Report of the President 2026, Table B-8.</p></article>' +
      '<article class="src-card"><h3>Bureau of Labor Statistics</h3><p>Consumer Price Index inflation and the unemployment rate, annual averages, 2020&ndash;2024.</p></article>' +
      '<article class="src-card"><h3>National Center for Health Statistics</h3><p>Life expectancy at birth, 2020&ndash;2024.</p></article></div>' +
      '<h3 class="sub">How to read this site</h3>' +
      '<ul class="notes"><li>Headline figures are for 2024 unless a year is shown. Use the year picker to see 2020&ndash;2024.</li>' +
      "<li>Then versus Now compares 2024 with 2015. Changes in rates are shown in percentage points (pp).</li>" +
      "<li>GDP per capita is GDP divided by population. The trade deficit is imports minus exports.</li>" +
      "<li>State density is population divided by land area, computed for all 50 states; the table shows the ten densest.</li></ul></section>";
  }

  var views = {
    "": viewHome, population: viewPopulation, economy: viewEconomy,
    prices: viewPrices, labor: viewLabor, states: viewStates, sources: viewSources
  };
  var titles = {
    "": "United States — National Statistics", population: "Population — National Statistics",
    economy: "Economy — National Statistics", prices: "Prices — National Statistics",
    labor: "Labor — National Statistics", states: "States — National Statistics",
    sources: "Sources — National Statistics"
  };

  function route() {
    var hash = window.location.hash.replace(/^#\/?/, "");
    var key = views[hash] ? hash : "";
    document.title = titles[key];
    var view = document.getElementById("view");
    view.innerHTML = views[key]();
    var nav = document.getElementById("nav");
    nav.innerHTML = navHTML(key);
    window.scrollTo(0, 0);
  }

  document.addEventListener("click", function (e) {
    var y = e.target.closest("[data-year]");
    if (y) { state.year = Number(y.getAttribute("data-year")); route(); return; }
    var s = e.target.closest("[data-sort]");
    if (s) {
      var tbl = s.getAttribute("data-sort"), key = s.getAttribute("data-key");
      var cur = state.sort[tbl];
      if (cur.key === key) { cur.dir = -cur.dir; } else { cur.key = key; cur.dir = (key === "state") ? 1 : -1; }
      route();
    }
  });
  window.addEventListener("hashchange", route);
  route();
})();
