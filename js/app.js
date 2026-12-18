// EMIRA — páginas del sitio. Los datos están en js/data.js; aquí solo se arman las vistas.
(function () {
  'use strict';

  var root = document.documentElement;
  var lang = localStorage.getItem('emira-idioma') === 'en' ? 'en' : 'es';
  var pubFilter = 'all';
  function t(es, en) { return lang === 'es' ? es : en; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  // Nombres de microorganismos y de genes en cursiva (blaKPC-2 → bla con subíndice): se aplica sobre el texto ya armado de cada sección (no toca SVG ni lo que ya está en cursiva).
  var TAXON = /\b(?:(?:Klebsiella|Escherichia|Proteus|Staphylococcus|Pseudomonas|Achromobacter|Acinetobacter|Enterobacter|Citrobacter|Serratia|Salmonella|Morganella|Providencia)(?: (?:pneumoniae|oxytoca|coli|aureus|aeruginosa|mirabilis|baumannii|cloacae|freundii|marcescens|enterica|morganii|xylosoxidans))?|[KEPSA]\. (?:pneumoniae|coli|aureus|aeruginosa|mirabilis|baumannii)|Enterobacterales|Enterobacteriaceae|mcr-\d+(?:\.\d+)?|bla[A-Z]{2,5}(?:-\d+)?|hicAB)\b/g;
  function cursivaTaxones(el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        return n.parentNode.closest('svg, i, em, script, style, textarea, input') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) { TAXON.lastIndex = 0; if (TAXON.test(walker.currentNode.nodeValue)) nodes.push(walker.currentNode); }
    nodes.forEach(function (n) {
      var frag = document.createDocumentFragment(), txt = n.nodeValue, last = 0, m;
      TAXON.lastIndex = 0;
      while ((m = TAXON.exec(txt))) {
        frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        var i = document.createElement('i');
        if (/^bla[A-Z]/.test(m[0])) { i.textContent = 'bla'; var sub = document.createElement('sub'); sub.textContent = m[0].slice(3); i.appendChild(sub); }
        else i.textContent = m[0];
        frag.appendChild(i);
        last = m.index + m[0].length;
      }
      frag.appendChild(document.createTextNode(txt.slice(last)));
      n.parentNode.replaceChild(frag, n);
    });
  }
  function doiLink(doi, label) {
    return '<a href="https://doi.org/' + esc(doi) + '" target="_blank" rel="noopener">' + (label || 'doi:' + esc(doi)) + '</a>';
  }
  function go(id) { return '#' + id; }

  // ---------- Navegación ----------
  var PAGES = [
    ['home', 'Inicio', 'Home'],
    ['about', 'Sobre el grupo', 'About'],
    ['research', 'Investigación', 'Research'],
    ['people', 'Equipo', 'Team'],
    ['pubs', 'Publicaciones', 'Publications'],
    ['tools', 'Herramientas', 'Tools'],
    ['events', 'Congresos', 'Congresses'],
    ['news', 'Novedades', 'News'],
    ['teaching', 'Tesis', 'Theses'],
    ['contact', 'Contacto', 'Contact'],
  ];
  // Mientras las demás secciones se revisan, solo se publican las de ABIERTAS: el menú muestra el resto en gris con «Próximamente».
  // En el servidor local (localhost) se ven todas, para revisarlas. Para publicarlas todas, poner SOLO_INICIO = false.
  var SOLO_INICIO = false; // todas las pestañas publicadas; para volver a bloquear: !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)
  var ABIERTAS = ['home', 'about', 'research', 'people', 'contact'];
  function abierta(id) { return !SOLO_INICIO || ABIERTAS.indexOf(id) >= 0; }
  function moreLink(id, text) { return abierta(id) ? '<a class="more" href="#' + id + '">' + text + ' →</a>' : ''; }
  function current() {
    var h = location.hash.replace('#', '');
    return abierta(h) && PAGES.some(function (p) { return p[0] === h; }) ? h : 'home';
  }

  // ---------- Piezas compartidas ----------
  // Números pseudoaleatorios con semilla: el mismo dibujo en cada visita.
  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var x = Math.imul(seed ^ seed >>> 15, 1 | seed);
      x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x;
      return ((x ^ x >>> 14) >>> 0) / 4294967296;
    };
  }
  // Picos a lo largo de un ancho dado; cada pico difiere en altura del anterior.
  function genPeaks(x0, x1, gap, seed, minDiff) {
    var r = rng(seed), out = [], prev = -1, x = x0 + r() * gap * 0.4;
    while (x < x1) {
      var h, n = 0;
      do { h = 0.14 + r() * 0.86; n++; } while (prev >= 0 && Math.abs(h - prev) < (minDiff || 0.28) && n < 50);
      out.push([x, h, 4 + r() * 4]);
      prev = h;
      x += gap * (0.75 + r() * 0.6);
    }
    return out;
  }
  // Espectro estilizado: curva continua (suma de picos gaussianos) y una línea recta en cada pico detectado.
  var PEAKS = [
    [70, .32, 6], [135, .55, 7], [210, .22, 6], [290, .78, 8], [350, .35, 6], [430, .48, 7], [505, .26, 6],
    [580, .95, 9, 1], [655, .30, 7], [730, .60, 8], [810, .20, 6], [880, .42, 8, 1], [960, .28, 7], [1040, .50, 9], [1120, .18, 7]
  ];
  function curveFn(peaks, W, base, amp, k, wide) {
    return function (x) {
      var v = 0.05 * Math.exp(-x / (380 * k)) + 0.012 * Math.sin(x / (23 * k)) + 0.008 * Math.sin(x / (7.3 * k)) + 0.02;
      peaks.forEach(function (p) { var d = x - p[0] * k, w = p[2] * k * (wide || 1); v += p[1] * Math.exp(-(d * d) / (2 * w * w)); });
      return base - amp * Math.min(v, 1.02);
    };
  }
  function curvePath(y, W, step, x0) {
    var pts = [];
    for (var x = x0 || 0; x <= W; x += step) pts.push(x.toFixed(1) + ',' + y(x).toFixed(1));
    return 'M' + pts.join(' L');
  }
  function spectrum(o) {
    o = o || {};
    var W = o.w || 1200, H = o.h || 140, peaks = o.peaks || PEAKS, k = o.peaks ? 1 : W / 1200;
    var base = H - 2, top = o.labels ? 34 : 10, amp = base - top;
    var y = curveFn(peaks, W, base, amp, k, o.wide);
    var d = curvePath(y, W, 2 * Math.max(k, 0.5));
    var s = '<svg class="spec' + (o.on ? ' on' : '') + '" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="' + (o.labels || o.fit ? 'xMidYMid meet' : 'none') + '" aria-hidden="true">' +
      '<path class="area" d="' + d + ' L' + W + ',' + base + ' L0,' + base + ' Z"/>' +
      '<path class="curve" pathLength="1" d="' + d + '"/>';
    if (!o.bare) peaks.forEach(function (p, i) {
      var px = (p[0] * k).toFixed(1), py = (y(p[0] * k) - 5).toFixed(1), delay = (0.9 + i * 0.05).toFixed(2) + 's';
      var m = p[3] ? ' m' : '';
      s += '<line class="pk' + m + '" x1="' + px + '" y1="' + base + '" x2="' + px + '" y2="' + py + '" style="transition-delay:' + delay + '"/>';
      if (o.labels || o.dots) s += '<circle class="dot' + m + '" cx="' + px + '" cy="' + py + '" r="3.2" style="transition-delay:' + delay + '"/>';
      if (o.labels && p[3]) s += '<text class="lbl" x="' + px + '" y="' + (py - 10) + '" text-anchor="middle">' + t('señal de interés', 'signal of interest') + '</text>';
    });
    return s + '</svg>';
  }
  // Espectro a todo el ancho: se dibuja con el ancho real del contenedor para que los picos y puntos no se deformen.
  function fullSpectrum(h, seed) { return '<div class="spec-full" data-h="' + h + '" data-seed="' + seed + '"></div>'; }
  function fillFull(el, on) {
    var W = Math.max(320, Math.round(el.clientWidth)), H = +el.dataset.h;
    el.innerHTML = spectrum({ w: W, h: H, peaks: genPeaks(18, W - 18, 62, +el.dataset.seed), bare: true, fit: true, wide: 1.6, on: on });
  }
  function pageHead(kicker, title, lede) {
    return '<div class="phead"><div class="wrap"><div class="tag">' + kicker + '</div><h1>' + title + '</h1>' +
      (lede ? '<p class="lede">' + lede + '</p>' : '') + '</div>' + fullSpectrum(80, kicker.length * 7 + 3) + '</div>';
  }
  function shead(k, title, linkId, linkText) {
    return '<div class="shead"><div><div class="k">' + k + '</div><h2>' + title + '</h2></div>' +
      (linkId ? '<a href="' + go(linkId) + '">' + linkText + ' →</a>' : '') + '</div>';
  }
  function logos(cls) {
    return '<img class="logo-claro ' + (cls || '') + '" src="assets/emira/emira-animado-claro.svg" alt="EMIRA">' +
      '<img class="logo-oscuro ' + (cls || '') + '" src="assets/emira/emira-animado-oscuro.svg" alt="EMIRA">';
  }
  function linesRows() {
    var illos = [illoDirect(), illoOneHealth(), illoAnalysis()];
    return '<div class="rows lines-rows">' + MT_LINES.map(function (l, i) {
      var d = l[lang];
      return '<article class="anim in"><div class="i">0' + (i + 1) + '</div><div><h3>' + esc(d.t) + '</h3><p>' + esc(d.d) + '</p>' +
        '<div class="chips left">' + d.tags.map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</div></div>' +
        '<div class="illo-wrap">' + illos[i] + '</div></article>';
    }).join('') + '</div>';
  }
  function toolStatus(tool) {
    if (!tool.doi) return '<span class="st r">' + esc(tool[lang].access) + '</span>';
    var open = tool[lang].access === 'Abierta' || tool[lang].access === 'Open';
    return open ? '<span class="st">' + t('abierta', 'open') + ' · ' + esc(tool.license || 'MIT') + '</span>'
      : '<span class="st r">' + t('acceso por solicitud', 'access on request') + '</span>';
  }
  var TAGS_EN = { 'MALDI-TOF': 'MALDI-TOF', 'Carbapenemasas': 'Carbapenemases', 'β-lactamasas': 'β-lactamases', 'Colistina': 'Colistin', 'Epidemiología': 'Epidemiology' };
  function pubItem(p, full) {
    return '<article><div class="y">' + p.year + '</div><div><h3>' + esc(p.title) + '</h3>' +
      (full ? '<div class="au">' + esc(p.authors) + '</div>' : '') +
      '<div class="j"><i>' + esc(p.journal) + '</i>' + (full ? ' · doi:' + esc(p.doi) : '') + '</div></div>' +
      '<div><a class="d" href="https://doi.org/' + esc(p.doi) + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/></svg>DOI</a></div></article>';
  }
  function award() {
    var ev = MT_EVENTS.filter(function (e) { return e.items.some(function (i) { return i.award; }); })[0];
    if (!ev) return '';
    var it = ev.items.filter(function (i) { return i.award; })[0];
    return '<div class="award">' + logos() + '<div><div class="k">' + esc(ev.name) + ' · ' + esc(it.award[lang]) + '</div>' +
      '<h3>' + esc(it.title) + '</h3><p>' + esc(it.authors) + '</p></div></div>';
  }

  // ---------- Inicio: secciones que se animan al aparecer (sin frenar el scroll) ----------
  var MARK_COLORS = ['c1', 'c2', 'c3']; // colores de las señales de interés (definidos en el CSS por tema)
  function toolLogo(key) {
    var k = key;
    return '<img class="logo-claro" src="assets/herramientas/' + k + '/logo.svg" alt="">' +
      '<img class="logo-oscuro" src="assets/herramientas/' + k + '/logo-oscuro.svg" alt="">';
  }
  // Dos espectros con el mismo perfil: el positivo tiene tres picos de interés; el negativo no los tiene.
  function readFigure() {
    var base = genPeaks(30, 570, 34, 21, 0.3);
    var marks = [[178, 0.86, 5.5], [338, 0.7, 5.5], [482, 0.92, 5.5]];
    base = base.filter(function (p) { return marks.every(function (m) { return Math.abs(p[0] - m[0]) > 22; }); });
    function panel(y0, withMarks, label, cls) {
      var peaks = base.concat(withMarks ? marks : []);
      var H = 120, bse = y0, amp = 100;
      var y = function (x) {
        var v = 0.03 + 0.01 * Math.sin(x / 19);
        peaks.forEach(function (p) { var d = x - p[0]; v += p[1] * Math.exp(-(d * d) / (2 * p[2] * p[2])); });
        return bse - amp * Math.min(v, 1.05);
      };
      var d = curvePath(y, 590, 1.5, 10);
      var s = '<g class="panel ' + cls + '"><text class="ptag" x="10" y="' + (y0 - H + 4) + '">' + label + '</text>' +
        '<line class="axis" x1="10" y1="' + bse + '" x2="590" y2="' + bse + '"/>' +
        '<path class="cv" pathLength="1" d="' + d + '"/>';
      base.forEach(function (p, i) { s += '<line class="pk0" style="--d:' + (0.6 + i * 0.03).toFixed(2) + 's" x1="' + p[0].toFixed(1) + '" y1="' + bse + '" x2="' + p[0].toFixed(1) + '" y2="' + (y(p[0]) - 3).toFixed(1) + '"/>'; });
      marks.forEach(function (m, i) {
        if (withMarks) {
          var top = y(m[0]) - 4;
          s += '<line class="pkm ' + MARK_COLORS[i] + '" style="--d:' + (1.3 + i * 0.25) + 's" x1="' + m[0] + '" y1="' + bse + '" x2="' + m[0] + '" y2="' + top.toFixed(1) + '"/>' +
            '<circle class="dotm ' + MARK_COLORS[i] + '" style="--d:' + (1.5 + i * 0.25) + 's" cx="' + m[0] + '" cy="' + top.toFixed(1) + '" r="4.5"/>';
        } else {
          s += '<line class="ghost ' + MARK_COLORS[i] + '" style="--d:' + (1.9 + i * 0.2) + 's" x1="' + m[0] + '" y1="' + bse + '" x2="' + m[0] + '" y2="' + (bse - amp * m[1]).toFixed(1) + '"/>' +
            '<text class="gtag ' + MARK_COLORS[i] + '" style="--d:' + (2 + i * 0.2) + 's" x="' + m[0] + '" y="' + (bse - amp * m[1] - 8).toFixed(1) + '" text-anchor="middle">' + t('ausente', 'absent') + '</text>';
        }
      });
      return s + '</g>';
    }
    return '<svg class="readfig" viewBox="0 0 600 330" role="img" aria-label="' + t('Espectro positivo con tres señales de interés y espectro negativo sin ellas', 'Positive spectrum with three signals of interest and negative spectrum without them') + '">' +
      panel(150, true, t('positivo · tiene las señales de interés', 'positive · has the signals of interest'), 'pos') +
      panel(318, false, t('negativo · no las tiene', 'negative · lacks them'), 'neg') + '</svg>' +
      '<div class="marks-legend">' + MARK_COLORS.map(function (c, i) { return '<span class="' + c + '"><i></i>' + t('señal de interés ', 'signal of interest ') + (i + 1) + '</span>'; }).join('') + '</div>';
  }
  // Barra de novedades de la portada: pasan solas cada 6 s; se detiene con el puntero o el foco y se pueden pasar con ‹ ›.
  function fmtFecha(iso) {
    var d = new Date(iso + 'T12:00:00');
    if (lang === 'en') return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
    return d.getDate() + ' ' + d.toLocaleDateString('es-AR', { month: 'short' }).replace('.', '') + ' ' + d.getFullYear();
  }
  function secTicker() {
    if (!MT_NEWS.length) return '';
    return '<div class="ticker"><div class="wrap">' +
      '<a class="tk-k" href="' + go('news') + '">' + t('Novedades', 'News') + '</a>' +
      '<div class="tk-view">' + MT_NEWS.map(function (n, i) {
        return '<a class="tk-item' + (i ? '' : ' on') + '" href="' + go('news') + '"' + (i ? ' aria-hidden="true" tabindex="-1"' : '') + '>' +
          newsFig(n.tag) +
          '<span class="chip">' + esc(lang === 'en' ? NEWS_TAG_EN[n.tag] || n.tag : n.tag) + '</span>' +
          '<span class="tk-d">' + esc(fmtFecha(n.date)) + '</span><span class="tk-t">' + esc(n[lang].t) + '</span></a>';
      }).join('') + '</div>' +
      '<div class="tk-nav"><span class="tk-n">1/' + MT_NEWS.length + '</span>' +
      '<button type="button" class="tk-b" data-tk="-1" aria-label="' + t('Novedad anterior', 'Previous news') + '">‹</button>' +
      '<button type="button" class="tk-b" data-tk="1" aria-label="' + t('Novedad siguiente', 'Next news') + '">›</button></div>' +
      '</div><div class="tk-prog" aria-hidden="true"><i></i></div></div>';
  }
  function initTicker(main) {
    var tk = main.querySelector('.ticker');
    if (!tk) return;
    // El paso a la siguiente lo marca la línea de progreso: al terminar su animación (5 s) avanza; con el puntero encima se detiene.
    var items = tk.querySelectorAll('.tk-item'), n = items.length, i = 0, bar = tk.querySelector('.tk-prog i');
    function restart() { bar.classList.remove('run'); void bar.offsetWidth; if (n > 1) bar.classList.add('run'); }
    function show(k) {
      items[i].classList.remove('on'); items[i].setAttribute('aria-hidden', 'true'); items[i].tabIndex = -1;
      i = (k + n) % n;
      items[i].classList.add('on'); items[i].removeAttribute('aria-hidden'); items[i].removeAttribute('tabindex');
      tk.querySelector('.tk-n').textContent = (i + 1) + '/' + n;
      restart();
    }
    bar.addEventListener('animationend', function () { show(i + 1); });
    tk.querySelectorAll('[data-tk]').forEach(function (b) {
      b.addEventListener('click', function () { show(i + Number(b.dataset.tk)); });
    });
    tk.addEventListener('mouseenter', function () { tk.classList.add('paused'); });
    tk.addEventListener('mouseleave', function () { tk.classList.remove('paused'); });
    tk.addEventListener('focusin', function () { tk.classList.add('paused'); });
    tk.addEventListener('focusout', function () { tk.classList.remove('paused'); });
    restart();
  }

  function secRead() {
    return '<section class="hsec anim"><div class="wrap">' +
      '<div class="k">' + t('Cómo leemos un espectro', 'How we read a spectrum') + '</div><h2 class="big">' + t('Del espectro al resultado', 'From spectrum to result') + '</h2>' +
      '<div class="read-grid"><div class="read-text"><p>' + t('Detectamos las señales que superan el ruido y buscamos las que indican un mecanismo de resistencia, siempre frente a un control: si están, el aislamiento es positivo; si faltan, negativo.',
        'We detect the signals that rise above the noise and look for those that indicate a resistance mechanism, always against a control: if they are there, the isolate is positive; if they are missing, negative.') + '</p>' +
      moreLink('research', t('Ver el flujo completo', 'See the full workflow')) + '</div>' +
      '<div class="card figcard">' + readFigure() + '</div></div></div></section>';
  }

  // Dibujos propios de cada línea de trabajo
  function illoDirect() {
    var pk = [[40, .3, 6], [80, .5, 6], [120, .25, 5], [205, .35, 6], [245, .55, 6], [270, .2, 5]];
    var y = function (x) { var v = .03; pk.concat([[160, .95, 7]]).forEach(function (p) { var d = x - p[0]; v += p[1] * Math.exp(-d * d / (2 * p[2] * p[2])); }); return 150 - 115 * v; };
    return '<svg viewBox="0 0 300 180" class="illo" aria-hidden="true"><line class="axis" x1="12" y1="150" x2="288" y2="150"/>' +
      '<path class="cv" pathLength="1" d="' + curvePath(y, 288, 1, 12) + '"/>' +
      '<line class="pkm c1" style="--d:1.1s" x1="160" y1="150" x2="160" y2="' + (y(160) - 4).toFixed(1) + '"/><circle class="dotm c1" style="--d:1.3s" cx="160" cy="' + (y(160) - 4).toFixed(1) + '" r="4.5"/>' +
      '<text class="itag c1t" style="--d:1.4s" x="172" y="' + (y(160) + 4).toFixed(1) + '">' + t('señal de la enzima', 'enzyme signal') + '</text></svg>';
  }
  function illoOneHealth() {
    // Diagrama de Venn: los cuatro ámbitos de Una Salud se superponen y en el centro queda la resistencia.
    var items = [
      [112, 64, 'v1', 92, 34, t('clínica', 'clinical'), '<rect x="-9" y="-8" width="18" height="16" rx="2"/><path d="M0 -4v8M-4 0h8"/>'],
      [188, 64, 'v2', 208, 34, t('animales', 'animals'), '<ellipse cx="0" cy="3" rx="6" ry="5"/><circle cx="-7" cy="-5" r="2.3"/><circle cx="-2" cy="-8" r="2.3"/><circle cx="3" cy="-8" r="2.3"/><circle cx="7.5" cy="-4" r="2.3"/>'],
      [112, 116, 'v3', 92, 132, t('alimentos', 'food'), '<circle cx="2" cy="0" r="8"/><path d="M-11 -8v16M-13 -8v5M-9 -8v5"/>'],
      [188, 116, 'v4', 208, 132, t('ambiente', 'environment'), '<path d="M0 -10C4 -3 7 1 7 4a7 7 0 0 1-14 0c0-3 3-7 7-14z"/>'],
    ];
    var s = '<svg viewBox="0 0 300 180" class="illo" aria-hidden="true">';
    items.forEach(function (it, i) { s += '<g class="venn" style="--d:' + (0.2 + i * 0.15) + 's"><circle class="' + it[2] + '" cx="' + it[0] + '" cy="' + it[1] + '" r="50"/></g>'; });
    items.forEach(function (it, i) {
      s += '<g class="vico venn" style="--d:' + (0.5 + i * 0.15) + 's"><g transform="translate(' + it[3] + ' ' + it[4] + ')">' + it[6] + '</g><text x="' + it[3] + '" y="' + (it[4] + 22) + '" text-anchor="middle">' + it[5] + '</text></g>';
    });
    var w = lang === 'es' ? 84 : 76;
    s += '<g class="vcore" style="--d:1.2s"><rect x="' + (150 - w / 2) + '" y="80" width="' + w + '" height="20" rx="10"/><text x="150" y="94" text-anchor="middle">' + t('resistencia', 'resistance') + '</text></g>';
    return s + '</svg>';
  }
  function illoAnalysis() {
    var pk = [[30, .5, 4], [50, .8, 4], [70, .35, 4], [92, .65, 4]];
    var y = function (x) { var v = .03; pk.forEach(function (p) { var d = x - p[0]; v += p[1] * Math.exp(-d * d / (2 * p[2] * p[2])); }); return 130 - 80 * v; };
    var s = '<svg viewBox="0 0 300 180" class="illo" aria-hidden="true"><line class="axis" x1="14" y1="130" x2="110" y2="130"/>' +
      '<path class="cv" pathLength="1" d="' + curvePath(y, 110, 1, 14) + '"/>';
    s += '<path class="arrow" style="--d:.9s" d="M116 92h18m-6 -5l6 5l-6 5"/>';
    for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) s += '<rect class="cell' + ((r + c) % 3 === 0 ? ' on' : '') + '" style="--d:' + (1 + (r * 4 + c) * 0.04).toFixed(2) + 's" x="' + (142 + c * 15) + '" y="' + (62 + r * 15) + '" width="12" height="12" rx="2"/>';
    s += '<path class="arrow" style="--d:1.6s" d="M206 92h16m-6 -5l6 5l-6 5"/>';
    s += '<g class="tree" style="--d:1.8s"><path d="M254 60v18M254 78l-18 22M254 78l18 22"/><circle cx="254" cy="56" r="6"/><circle class="leaf c1f" cx="236" cy="106" r="7"/><circle class="leaf c3f" cx="272" cy="106" r="7"/></g>';
    s += '<text class="itag" x="62" y="152" text-anchor="middle">' + t('espectro', 'spectrum') + '</text><text class="itag" x="170" y="152" text-anchor="middle">' + t('señales', 'signals') + '</text><text class="itag" x="254" y="152" text-anchor="middle">' + t('modelo', 'model') + '</text>';
    return s + '</svg>';
  }
  function secResearch() {
    var illos = [illoDirect(), illoOneHealth(), illoAnalysis()];
    return '<section class="hsec alt" id="sec-investigacion"><div class="wrap">' +
      '<div class="k">' + t('Investigación', 'Research') + '</div><h2 class="big">' + t('Tres líneas de trabajo', 'Three research lines') + '</h2>' +
      '<div class="lines3">' + MT_LINES.map(function (l, i) {
        var d = l[lang];
        return '<article class="card anim"><div class="illo-wrap big">' + illos[i] + '</div><h3>' + esc(d.t) + '</h3><p>' + esc(d.s) + '</p></article>';
      }).join('') + '</div>' + moreLink('research', t('Ver investigación', 'See research')) + '</div></section>';
  }

  function secPubs() {
    var years = MT_PUBS.map(function (p) { return p.year; }), y0 = Math.min.apply(null, years), y1 = Math.max.apply(null, years);
    var colW = 540 / (y1 - y0 + 1), stack = {}, chart = '<svg class="pubfig" viewBox="0 0 600 190" role="img" aria-label="' + t('Artículos por año', 'Papers per year') + '">';
    MT_PUBS.slice().sort(function (a, b) { return a.year - b.year; }).forEach(function (p, i) {
      var n = stack[p.year] = (stack[p.year] || 0) + 1;
      chart += '<rect class="blk" style="--d:' + (0.2 + i * 0.06).toFixed(2) + 's" x="' + (30 + (p.year - y0) * colW + colW * 0.2).toFixed(1) + '" y="' + (150 - n * 34) + '" width="' + (colW * 0.6).toFixed(1) + '" height="30" rx="4"><title>' + esc(p.title) + '</title></rect>';
    });
    for (var y = y0; y <= y1; y++) chart += '<text class="yr" x="' + (30 + (y - y0) * colW + colW / 2).toFixed(1) + '" y="172" text-anchor="middle">' + y + '</text>';
    chart += '<line class="axis" x1="30" y1="151" x2="570" y2="151"/></svg>';
    return '<section class="hsec anim"><div class="wrap">' +
      '<div class="k">' + t('Publicaciones', 'Publications') + '</div><h2 class="big">' + t(MT_PUBS.length + ' artículos desde ' + y0, MT_PUBS.length + ' papers since ' + y0) + '</h2>' +
      '<div class="pub-grid"><div class="card figcard">' + chart + '<p class="hint">' + t('Cada bloque es un artículo verificado en PubMed.', 'Each block is one paper checked against PubMed.') + '</p></div>' +
      '<div class="pubs compact">' + MT_PUBS.slice(0, 3).map(function (p) { return pubItem(p, false); }).join('') + moreLink('pubs', t('Ver los ' + MT_PUBS.length + ' artículos', 'See all ' + MT_PUBS.length + ' papers')) + '</div></div>' +
      '</div></section>';
  }

  function secTools() {
    return '<section class="hsec alt" id="sec-herramientas"><div class="wrap">' +
      '<div class="k">Software</div><h2 class="big">' + t('Herramientas propias', 'Tools of our own') + '</h2>' +
      '<div class="tools5">' + MT_TOOLS.map(function (x, i) {
        return '<article class="card anim" style="--d:' + (i * 0.08) + 's"><div class="tlogo">' + toolLogo(x.key) + '</div><b>' + esc(x.name) + '</b><p>' + esc(x[lang].kind) + '</p>' + toolStatus(x) + '</article>';
      }).join('') + '</div>' + moreLink('tools', t('Ver herramientas', 'See tools')) + '</div></section>';
  }

  function medal(cls) {
    return '<svg class="medal ' + (cls || '') + '" viewBox="0 0 120 150" aria-hidden="true"><path class="rib" d="M38 6l22 52 22-52"/><path class="rib r2" d="M50 6l10 52 10-52"/><circle class="disc" cx="60" cy="96" r="42"/><circle class="disc2" cx="60" cy="96" r="30"/></svg>';
  }
  function secAwards() {
    if (!MT_AWARDS.length) return '';
    return '<section class="hsec anim"><div class="wrap"><div class="k">' + t('Reconocimientos', 'Recognition') + '</div><h2 class="big">' + t('Reconocimientos', 'Awards') + '</h2>' +
      '<div class="awards2">' + MT_AWARDS.map(function (a, i) {
        var d = a[lang];
        return '<article class="card award3">' + medal(i ? 'alt' : '') + '<div><div class="when">' + esc(a.date[lang]) + (i === 0 ? ' · ' + t('el más reciente', 'most recent') : '') + '</div><h3>' + esc(d.t) + '</h3>' +
          '<p class="by">' + esc(d.by) + '</p><p>' + esc(a.work) + '</p><p class="muted small">' + esc(a.people) + '</p>' +
          (a.source ? '<a class="more" href="' + esc(a.source.href) + '" target="_blank" rel="noopener">' + esc(a.source.label) + ' ↗</a>' : '') + '</div></article>';
      }).join('') + '</div></div></section>';
  }

  // ---------- Cierre: el espectro se convierte en el logo de EMIRA ----------
  // Geometría del logo real (emira-animado-*.svg): barras sobre la base y = 56, mira de radio 110, escala 0.85.
  var LOGO_BARS = [[-88, 38], [-80, 34], [-72, 42], [-64, 42], [-56, 45], [-48, -14, 1], [-40, 30], [-32, 48], [-24, 14, 1], [-16, 34], [-8, 38], [0, 0, 2],
    [8, 34], [16, 48], [24, 26, 1], [32, 34], [40, 34], [48, -6, 1], [56, 48], [64, 30], [72, 18, 1], [80, 45], [88, 30]];
  var LG = { cx: 300, cy: 170, s: 1.15 }; // centro y escala de la mira en el escenario (600 × 440)
  function finaleSvg() {
    var s = '<svg class="finfig" viewBox="0 0 600 440" role="img" aria-label="' + t('El espectro se transforma en el logo de EMIRA', 'The spectrum turns into the EMIRA logo') + '">' +
      '<path class="f-base" d=""/><line class="f-inner" x1="0" y1="0" x2="0" y2="0"/>';
    LOGO_BARS.forEach(function (b) { s += '<line class="f-bar' + (b[2] ? ' big' : '') + '" x1="0" y1="0" x2="0" y2="0"/>'; });
    s += '<g class="f-ticks"><line/><line/><line/><line/></g><circle class="f-pulse" r="0"/><circle class="f-core" r="0"/>' +
      '<line class="f-cut" x1="0" y1="0" x2="0" y2="0"/>' +
      '<text class="f-word" x="300" y="404" text-anchor="middle"><tspan class="w1">EM</tspan><tspan class="wi">I</tspan><tspan class="w2">RA</tspan></text></svg>';
    return s;
  }
  function secFinale() {
    return '<section class="finale hsec alt" id="finale"><div class="wrap fin-grid">' +
      '<div class="card finfig-card">' + finaleSvg() + '<button type="button" class="replay" id="fin-replay" hidden>↻ ' + t('Ver de nuevo', 'Play again') + '</button></div>' +
      '<div class="fin-text"><div class="k">EMIRA</div><h2 class="big">' + t('Analicemos tus espectros', 'Let’s analyse your spectra') + '</h2>' +
      '<p>' + t('Asesoramos a laboratorios clínicos y grupos de investigación en el procesamiento y el análisis de espectros MALDI-TOF, y recibimos propuestas de colaboración y de tesis.', 'We advise clinical laboratories and research groups on processing and analysing MALDI-TOF spectra, and welcome collaboration and thesis proposals.') + '</p>' +
      '<div class="btns"><a class="btn p btn-gr" href="#contact">' + t('Contacto', 'Contact') + ' →</a></div></div></div></section>';
  }
  function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
  function seg(p, a, b) { return ease((p - a) / (b - a)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function drawFinale(svg, p) {
    var cx = LG.cx, cy = LG.cy, S = LG.s, R = 110 * S, N = 64, i;
    var k1 = seg(p, 0.0, 0.16),  // el espectro aparece recto
        k2 = seg(p, 0.16, 0.42), // las líneas caen hacia el centro
        k3 = seg(p, 0.36, 0.62), // la base se curva en el círculo
        k4 = seg(p, 0.62, 0.76), // la mira se proyecta y aparece el punto
        k5 = seg(p, 0.76, 0.95); // el punto baja, se corta y forma la I
    // Base: de recta (bajo el espectro) a círculo
    var pts = [];
    for (i = 0; i <= N; i++) {
      var u = i / N;
      var lx = lerp(40, 560, u), ly = 330;
      var ang = Math.PI / 2 - u * 2 * Math.PI; // empieza abajo y da la vuelta
      var qx = cx + R * Math.cos(ang), qy = cy + R * Math.sin(ang);
      pts.push(lerp(lx, qx, k3).toFixed(1) + ',' + lerp(ly, qy, k3).toFixed(1));
    }
    var base = svg.querySelector('.f-base');
    base.setAttribute('d', 'M' + pts.join(' L'));
    base.style.opacity = k1;
    // Barras: del espectro recto ancho a las barras del logo
    var bars = svg.querySelectorAll('.f-bar'), n = LOGO_BARS.length;
    LOGO_BARS.forEach(function (b, j) {
      var sx = lerp(56, 544, j / (n - 1)), h0 = (b[2] ? 150 : 70) + ((j * 37) % 40);
      var tx = cx + b[0] * S * 0.85, tb = cy + 56 * S * 0.85, tt = cy + b[1] * S * 0.85;
      var bx = lerp(sx, tx, k2), by = lerp(330, tb, k2), top = lerp(330 - h0 * k1, tt, k2);
      bars[j].setAttribute('x1', bx.toFixed(1)); bars[j].setAttribute('x2', bx.toFixed(1));
      bars[j].setAttribute('y1', by.toFixed(1)); bars[j].setAttribute('y2', top.toFixed(1));
      bars[j].style.opacity = Math.min(1, k1 * 1.4) * (b[2] === 2 ? 1 - k5 * 0 : 1);
    });
    // Base interna del logo (tenue)
    var inner = svg.querySelector('.f-inner');
    inner.setAttribute('x1', cx - 92 * S * 0.85); inner.setAttribute('x2', cx + 92 * S * 0.85);
    inner.setAttribute('y1', cy + 56 * S * 0.85); inner.setAttribute('y2', cy + 56 * S * 0.85);
    inner.style.opacity = 0.35 * seg(p, 0.5, 0.66);
    // Mira: cuatro marcas que se proyectan desde el círculo
    var ticks = svg.querySelectorAll('.f-ticks line'), out = 14 * S * k4;
    [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(function (d, j) {
      ticks[j].setAttribute('x1', cx + d[0] * (R - 14 * S * k4)); ticks[j].setAttribute('y1', cy + d[1] * (R - 14 * S * k4));
      ticks[j].setAttribute('x2', cx + d[0] * (R + out)); ticks[j].setAttribute('y2', cy + d[1] * (R + out));
      ticks[j].style.opacity = k4;
    });
    // Punto central y pulso
    var core = svg.querySelector('.f-core'), pulse = svg.querySelector('.f-pulse');
    core.setAttribute('cx', cx); core.setAttribute('cy', cy);
    core.setAttribute('r', (9 * S * k4).toFixed(1));
    pulse.setAttribute('cx', cx); pulse.setAttribute('cy', cy);
    pulse.setAttribute('r', (9 * S + 40 * k4).toFixed(1)); pulse.style.opacity = k4 > 0 && k4 < 1 ? 0.6 * (1 - k4) : 0;
    // La proyección sale del punto, baja y se corta a la altura exacta de la I; al final la I real de la fuente toma su lugar.
    var I = svg._I || (svg._I = measureI(svg));
    var cut = svg.querySelector('.f-cut');
    var head = lerp(cy + 12 * S, I.bottom, seg(p, 0.74, 0.86)), tail = lerp(cy + 12 * S, I.top, seg(p, 0.84, 0.95));
    cut.setAttribute('x1', cx); cut.setAttribute('x2', cx);
    cut.setAttribute('y1', tail.toFixed(1)); cut.setAttribute('y2', head.toFixed(1));
    cut.style.strokeWidth = I.w;
    var swap = seg(p, 0.95, 1), word = seg(p, 0.86, 1);
    cut.style.opacity = k5 > 0 ? 1 - swap : 0;
    svg.querySelector('.w1').style.fillOpacity = word;
    svg.querySelector('.w2').style.fillOpacity = word;
    svg.querySelector('.wi').style.fillOpacity = swap;
  }
  // Centra la palabra para que su I quede bajo el punto de la mira y mide la I real (alto y grosor del trazo).
  function measureI(svg) {
    var txt = svg.querySelector('.f-word'), I = { top: 364, bottom: 404, w: 8 };
    try {
      txt.setAttribute('x', 300);
      var ext = txt.getExtentOfChar(2);
      txt.setAttribute('x', (600 - (ext.x + ext.width / 2)).toFixed(1));
      var cs = getComputedStyle(txt), ctx = document.createElement('canvas').getContext('2d');
      ctx.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
      var m = ctx.measureText('I');
      if (m.actualBoundingBoxAscent) {
        I.top = 404 - m.actualBoundingBoxAscent; I.bottom = 404 + (m.actualBoundingBoxDescent || 0);
        I.w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
      }
    } catch (e) { /* se usan los valores por defecto */ }
    return I;
  }
  var finale = null;
  function initFinale(main) {
    if (finale && finale.io) finale.io.disconnect();
    finale = null;
    var sec = main.querySelector('#finale');
    if (!sec) return;
    var svg = sec.querySelector('.finfig'), btn = sec.querySelector('#fin-replay'), f = finale = { raf: 0 };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { svg._I = null; });
    drawFinale(svg, 0);
    function play() {
      cancelAnimationFrame(f.raf); btn.hidden = true;
      if (reduce) { drawFinale(svg, 1); btn.hidden = false; return; }
      var t0 = performance.now();
      (function step(now) { var p = Math.min(1, (now - t0) / 4200); drawFinale(svg, p); if (p < 1) f.raf = requestAnimationFrame(step); else btn.hidden = false; })(t0);
    }
    btn.addEventListener('click', play);
    if (!('IntersectionObserver' in window)) return play();
    f.io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { f.io.disconnect(); play(); } }); }, { threshold: 0.55 });
    f.io.observe(sec);
  }

  // ---------- Páginas ----------
  var render = {};

  render.home = function () {
    return '<div class="hero"><div class="wrap grid"><div>' +
      '<div class="tag"><b>IBaViM · FFyB · UBA</b></div>' +
      '<h1>' + t('MALDI-TOF para detectar, entender y vigilar <span>la resistencia.</span>', 'MALDI-TOF to detect, understand and track <span>resistance.</span>') + '</h1>' +
      '<p class="lede">' + t('Detectamos mecanismos de resistencia antimicrobiana a partir de espectros MALDI-TOF, desarrollamos herramientas abiertas para leerlo y analizarlo, y asesoramos a laboratorios clínicos y grupos de investigación en el procesamiento y el análisis de sus espectros.',
        'We detect antimicrobial-resistance mechanisms from MALDI-TOF spectra, develop open tools to read and analyse it, and advise clinical laboratories and research groups on processing and analysing their spectra.') + '</p>' +
      (SOLO_INICIO
        ? '<div class="btns"><button type="button" class="btn p" data-scroll="sec-investigacion">' + t('Ver investigación', 'See research') + '</button><button type="button" class="btn s" data-scroll="sec-herramientas">' + t('Herramientas', 'Tools') + '</button><a class="btn s" href="#contact">' + t('Contacto', 'Contact') + '</a></div>'
        : '<div class="btns"><a class="btn p" href="#research">' + t('Ver investigación', 'See research') + '</a><a class="btn s" href="#tools">' + t('Herramientas', 'Tools') + '</a><a class="btn s" href="#contact">' + t('Contacto', 'Contact') + '</a></div>') +
      '</div><div class="logo">' + logos() +
      '<p class="logo-cap">' + t('Equipo MALDI-TOF para la Identificación<br>de Resistencia Antimicrobiana', 'MALDI-TOF team for the identification<br>of antimicrobial resistance') + '</p>' +
      '</div></div>' + fullSpectrum(110, 11) + '</div>' +
      secTicker() + secRead() + secResearch() + secPubs() + secTools() + secAwards() + secFinale();
  };

  render.about = function () {
    return pageHead(t('Sobre el grupo', 'About'), 'EMIRA', t('Equipo MALDI-TOF para la Identificación de Resistencia Antimicrobiana.', 'MALDI-TOF team for the identification of antimicrobial resistance.')) +
      '<section><div class="wrap about"><div>' +
      '<h2 class="t" style="margin-bottom:18px">' + t('Qué hacemos', 'What we do') + '</h2>' +
      '<p>' + t('Formamos parte del IBaViM (Instituto de Investigaciones en Bacteriología y Virología Molecular), en la Cátedra de Microbiología de la Facultad de Farmacia y Bioquímica de la Universidad de Buenos Aires.',
        'We are part of IBaViM (Institute of Research in Bacteriology and Molecular Virology), in the Microbiology Chair of the School of Pharmacy and Biochemistry, University of Buenos Aires.') + '</p>' +
      '<p>' + t('Investigamos cómo la espectrometría de masas MALDI-TOF puede acortar el diagnóstico microbiológico, en particular la detección de mecanismos de resistencia a antimicrobianos. Combinamos microbiología clínica, química analítica y análisis bioinformático para que el espectro de rutina dé información útil al laboratorio clínico.',
        'We study how MALDI-TOF mass spectrometry can shorten microbiological diagnosis, particularly the detection of antimicrobial-resistance mechanisms. We combine clinical microbiology, analytical chemistry and bioinformatic analysis so that the routine spectrum gives useful information to the clinical laboratory.') + '</p>' +
      '<p>' + t('Desde 2018 publicamos métodos para detectar β-lactamasas directamente en el espectro (CMY-2 en E. coli; KPC-2 desde hemocultivos positivos y colonias). En paralelo desarrollamos herramientas para leer, ordenar y analizar espectros: pyMALDI, MALDI-ONE, MALDI-TAG y MALDI-ARC.',
        'Since 2018 we have published methods to detect β-lactamases directly in the spectrum (CMY-2 in E. coli; KPC-2 from positive blood cultures and colonies). In parallel we develop tools to read, sort and analyse spectra: pyMALDI, MALDI-ONE, MALDI-TAG and MALDI-ARC.') + '</p>' +
      '</div><div>' +
      '<div class="box"><span class="k">' + t('dónde estamos', 'where we are') + '</span><p><b>IBaViM · FFyB–UBA</b><br>' + t('Cátedra de Microbiología', 'Microbiology Chair') + '<br>Junín 956<br>C1113AAD, Buenos Aires, Argentina</p></div>' +
      '<div class="box"><span class="k">' + t('filiaciones', 'affiliations') + '</span><ul><li>' + t('Facultad de Farmacia y Bioquímica, Universidad de Buenos Aires', 'School of Pharmacy and Biochemistry, University of Buenos Aires') + '</li><li>IBaViM</li><li>CONICET</li></ul></div>' +
      '</div></div></section>' +
      '<section class="alt"><div class="wrap photo"><img src="assets/team-photo.jpg" alt="' + t('Integrantes de EMIRA', 'EMIRA members') + '">' +
      '<div><div class="k">' + t('el equipo', 'the team') + '</div><h2 class="t" style="margin-bottom:14px">' + t('Un grupo multidisciplinario', 'A multidisciplinary group') + '</h2>' +
      '<p class="body">' + t('Microbiólogos, bioquímicos y tesistas que trabajan sobre un mismo objeto: el espectro de masas como fuente de información sobre la resistencia.',
        'Microbiologists, biochemists and PhD students working on a single object: the mass spectrum as a source of information on resistance.') + '</p>' +
      (abierta('people') ? '<div class="btns" style="margin-top:20px"><a class="btn s" href="#people">' + t('Conocé al equipo', 'Meet the team') + ' →</a></div>' : '') + '</div></div></section>';
  };

  // Dibujo interactivo: el mismo espectro en un aislamiento positivo o negativo.
  // Señales de interés: positivo y negativo a la vez.
  var HI_ENZ = 39854; // CMY-2 madura, peso teórico (Da)
  function hiPx(mz) { return 14 + (mz - 17000) / 33000 * 272; }
  function loPx(mz) { return 14 + (mz - 2000) / 18000 * 272; }
  function fmtDa(v) { return Math.round(v).toLocaleString(lang === 'es' ? 'es-AR' : 'en-US') + ' Da'; }
  function demoPanel(pk, mk, base, amp, label, c) {
    function y(x) { var v = .02; pk.concat(mk ? [mk] : []).forEach(function (p) { var d = x - p[0]; v += p[1] * Math.exp(-d * d / (2 * p[2] * p[2])); }); return base - amp * v; }
    var out = '<text class="sd-range" x="14" y="' + (base - amp - 4) + '">' + label + '</text><line class="axis" x1="10" y1="' + base + '" x2="290" y2="' + base + '"/>';
    if (mk) {
      var a = Math.round(mk[0] - 3 * mk[2]), b = Math.round(mk[0] + 3 * mk[2]), f = 'M' + a + ',' + base;
      for (var x = a; x <= b; x++) f += ' L' + x + ',' + y(x).toFixed(1);
      out += '<path class="sd-fill ' + c + '" d="' + f + ' L' + b + ',' + base + ' Z"/>';
    }
    out += '<path class="sd-cv" d="' + curvePath(y, 290, 1, 10) + '"/>';
    pk.forEach(function (p) { out += '<circle class="sd-dot" cx="' + p[0].toFixed(1) + '" cy="' + (y(p[0]) - 5).toFixed(1) + '" r="2.4"/>'; });
    if (mk) out += '<circle class="sd-dot mk ' + c + '" cx="' + mk[0].toFixed(1) + '" cy="' + (y(mk[0]) - 5).toFixed(1) + '" r="3.4"/>';
    return { svg: out, top: mk ? y(mk[0]) : base };
  }
  function loDemo() {
    var mk = [loPx(11109), .72, 2.6];
    var pk = genPeaks(20, 282, 16, 31, 0.3).map(function (p) { return [p[0], p[1] * .8, 2.2]; }).filter(function (p) { return Math.abs(p[0] - mk[0]) > 8; });
    var P = demoPanel(pk, mk, 96, 72, t('positivo', 'positive'), 'c1'), N = demoPanel(pk, null, 196, 72, t('negativo', 'negative'), 'c1');
    var ticks = [5000, 10000, 15000, 20000].map(function (m) { return '<text class="sd-range" x="' + loPx(m) + '" y="212" text-anchor="middle">' + fmtDa(m).replace(' Da', '') + '</text>'; }).join('');
    return '<svg viewBox="0 0 300 220" class="sigdemo-svg" aria-hidden="true">' + P.svg + N.svg + ticks +
      '<text class="sd-lab c1 sd-yes" x="' + mk[0] + '" y="' + (P.top - 12).toFixed(1) + '" text-anchor="middle">' + t('biomarcador', 'biomarker') + '</text>' +
      '<line class="sd-ghost c1" x1="' + mk[0] + '" y1="196" x2="' + mk[0] + '" y2="140"/></svg>';
  }
  function hiDemo() {
    var pk = [[hiPx(21500), .32, 9], [hiPx(26000), .24, 11], [hiPx(31000), .4, 10], [hiPx(45500), .27, 12]], mk = [hiPx(HI_ENZ), .78, 7];
    var P = demoPanel(pk, mk, 96, 72, t('positivo', 'positive'), 'c2'), N = demoPanel(pk, null, 196, 72, t('negativo', 'negative'), 'c2');
    var ticks = [20000, 30000, 40000, 50000].map(function (m) { return '<text class="sd-range" x="' + hiPx(m) + '" y="212" text-anchor="middle">' + fmtDa(m).replace(' Da', '') + '</text>'; }).join('');
    var x0 = hiPx(HI_ENZ).toFixed(1);
    return '<svg viewBox="0 0 300 220" class="sigdemo-svg" aria-hidden="true">' + P.svg + N.svg + ticks +
      '<line class="sd-theo" x1="' + x0 + '" y1="14" x2="' + x0 + '" y2="196"/>' +
      '<text class="sd-lab c2 sd-yes" x="' + (mk[0] + 9) + '" y="' + (P.top + 2).toFixed(1) + '">CMY-2</text>' +
      '<text class="sd-lab c2 sd-yes" x="' + (mk[0] + 9) + '" y="176">' + t('sin señal', 'no signal') + '</text></svg>';
  }
  function sigCards() {
    return '<div class="sig-cards">' +
      '<div class="sigdemo" data-done="0"><div class="sd-head"><b>' + t('Bajo peso · biomarcadores', 'Low mass · biomarkers') + '</b>' +
      '<button type="button" class="sd-btn" data-detect>' + t('Detectar señales', 'Detect signals') + '</button></div>' + loDemo() +
      '<p>' + t('Se detectan las señales de los dos espectros: las que aparecen solo en el positivo son biomarcadores asociados a la resistencia.', 'Signals are detected in both spectra: those that appear only in the positive are resistance-associated biomarkers.') + '</p></div>' +
      '<div class="sigdemo" data-match="0"><div class="sd-head"><b>' + t('Alto peso · proteína madura', 'High mass · mature protein') + '</b>' +
      '<button type="button" class="sd-btn" data-enz>' + t('Buscar CMY-2', 'Find CMY-2') + ' · ' + fmtDa(HI_ENZ) + '</button></div>' + hiDemo() +
      '<p>' + t('Se busca una señal en el peso teórico de la enzima madura (CMY-2, ' + fmtDa(HI_ENZ) + '): si está en el positivo y falta en el negativo, esa señal es la enzima.', 'We look for a signal at the theoretical mass of the mature enzyme (CMY-2, ' + fmtDa(HI_ENZ) + '): if it is in the positive and missing from the negative, that signal is the enzyme.') + '</p></div>' +
      '</div>';
  }
  render.research = function () {
    var steps = [
      [t('El espectro', 'The spectrum'), t('Se obtiene de una colonia, de un hemocultivo positivo o de un extracto de proteínas. En bajo peso es el perfil que identifica la especie; en alto peso, el rango donde aparece la proteína madura de la enzima.', 'It is obtained from a colony, a positive blood culture or a protein extract. In the low-mass range it is the profile that identifies the species; in the high-mass range, the range where the mature enzyme appears.')],
      [t('Detección de señales', 'Signal detection'), t('Línea de base, suavizado y cada señal que supera el ruido.', 'Baseline, smoothing and every signal above the noise.')],
      [t('Señales de interés', 'Signals of interest'), t('Las asociadas a un mecanismo, comparando un aislamiento positivo con uno negativo. En bajo peso, las señales que están solo en el positivo son biomarcadores; en alto peso, se busca la señal que coincide con el peso teórico de la enzima madura.', 'Those linked to a mechanism, comparing a positive isolate with a negative one. In the low-mass range, signals found only in the positive are biomarkers; in the high-mass range, we look for the signal that matches the theoretical mass of the mature enzyme.')],
      [t('Lectura frente a controles', 'Reading against controls'), t('La señal tiene que estar en el control positivo y faltar en el control negativo. Si el aislamiento la tiene, es positivo; si no, negativo. El resultado se confirma con el método de referencia.', 'The signal must be present in the positive control and absent from the negative control. If the isolate has it, it is positive; if not, negative. The result is confirmed with the reference method.')],
      [t('Automatización', 'Automation'), t('El procesamiento y la lectura se automatizan para que el resultado llegue al laboratorio sin pasos manuales.', 'Processing and reading are automated so that the result reaches the laboratory without manual steps.')],
    ];
    return pageHead(t('Investigación', 'Research'), t('Líneas de trabajo', 'Research lines'),
      t('Tres líneas sobre un mismo objeto: el espectro de masas como fuente de información sobre la resistencia.', 'Three lines on a single object: the mass spectrum as a source of information on resistance.')) +
      '<section><div class="wrap">' + linesRows() + '</div></section>' +
      '<section><div class="wrap">' + shead(t('cómo leemos un espectro', 'how we read a spectrum'), t('De la muestra al resultado', 'From sample to result')) +
      '<ol class="flow">' + steps.map(function (st, i) {
        return '<li class="flow-step"><span class="cn sm">' + (i + 1) + '</span><div><b>' + st[0] + '</b><span>' + st[1] + '</span>' +
          (i === 2 ? sigCards() : '') +
          '</div></li>';
      }).join('') + '</ol>' +
      '<div class="platforms"><span class="k">' + t('plataformas', 'platforms') + '</span><b>Bruker</b><span class="sep">·</span><b>bioMérieux</b></div>' +
      '</div></section>' +
      explorable() +
      '<section><div class="wrap"><div class="cta" style="margin-top:0"><div><h3>' + t('¿Querés analizar tus espectros o explorar otra línea de investigación con MALDI-TOF?', 'Want to analyse your spectra or explore another research line with MALDI-TOF?') + '</h3>' +
      '<p>' + t('Escribinos y conversemos sobre cómo trabajar juntos.', 'Write to us and let’s talk about working together.') + '</p></div>' +
      '<a class="btn p" href="#contact">' + t('Escribinos', 'Get in touch') + ' →</a></div></div></section>';
  };

  // ---------- Explicación explorable: detección de picos ----------
  // Espectro simulado con picos conocidos; la detección sigue el criterio de MALDIquant/pyMALDI:
  // ruido = MAD de las intensidades, pico = máximo local que supera S/R × ruido.
  // Dos espectros con los mismos picos de fondo; el positivo tiene además tres picos diferenciadores.
  var EX_BASE = [[45, 9], [92, 3.2], [138, 14], [228, 2.4], [262, 11], [305, 4], [396, 2.8], [438, 16], [531, 3.6], [570, 8.5]];
  var EX_DIFF = [[181, 5.5, 'c1'], [349, 7.5, 'c2'], [486, 6, 'c3']];
  function explorable() {
    return '<section class="alt"><div class="wrap">' + shead(t('explorá', 'explore'), t('Probá la detección de señales', 'Try signal detection')) +
      '<div class="explore"><div class="controls">' +
      '<p class="body">' + t('Una señal se cuenta como detectada si supera cierta cantidad de veces el ruido del espectro (relación señal/ruido, S/R). Arriba, un aislamiento positivo con tres señales diferenciadoras; abajo, uno negativo que no las tiene. Mové los controles y mirá cuándo la lectura es correcta:',
        'A signal counts as detected when it exceeds the spectrum noise by a given factor (signal-to-noise ratio, S/N). Top, a positive isolate with three distinguishing signals; bottom, a negative one without them. Move the controls and see when the reading is right:') + '</p>' +
      '<label for="ex-snr">' + t('Umbral S/R', 'S/N threshold') + ' <output id="ex-snr-v">2.5</output></label><input id="ex-snr" type="range" min="1" max="10" step="0.5" value="2.5">' +
      '<label for="ex-noise">' + t('Ruido del espectro', 'Spectrum noise') + ' <output id="ex-noise-v">1.0</output></label><input id="ex-noise" type="range" min="0.4" max="3" step="0.1" value="1">' +
      '<label class="chk"><input id="ex-smooth" type="checkbox" checked> ' + t('Suavizar el espectro', 'Smooth the spectrum') + '</label>' +
      '<div class="ex-out" aria-live="polite"><div><b id="ex-ok">0</b><span>' + t('señales diferenciadoras detectadas', 'distinguishing signals detected') + '</span></div>' +
      '<div><b id="ex-fp">0</b><span>' + t('señales falsas (ruido)', 'false signals (noise)') + '</span></div>' +
      '<div><b id="ex-read">–</b><span>' + t('lectura', 'reading') + '</span></div></div>' +
      '<p class="hint">' + t('Espectros simulados; el ruido se estima con la mediana de las desviaciones absolutas (MAD). Umbral bajo: el ruido aparece como señales, también en el negativo, y la lectura deja de ser confiable; umbral alto: se pierden las señales diferenciadoras chicas. El suavizado reduce el ruido y deja más clara cada señal.',
        'Simulated spectra; noise is estimated with the median absolute deviation (MAD). Low threshold: noise shows up as signals, in the negative too, and the reading is no longer reliable; high threshold: small distinguishing signals are lost. Smoothing reduces the noise and makes each signal clearer.') + '</p>' +
      '</div><div class="plot"><svg id="ex-plot" viewBox="0 0 600 410" role="img" aria-label="' + t('Espectros simulados positivo y negativo con señales detectadas', 'Simulated positive and negative spectra with detected signals') + '"></svg>' +
      '<div class="legend"><span class="lg dpk">' + t('señal diferenciadora detectada', 'distinguishing signal detected') + '</span><span class="lg ok">' + t('otra señal detectada', 'other signal detected') + '</span><span class="lg fp">' + t('señal falsa', 'false signal') + '</span><span class="lg miss">' + t('señal diferenciadora perdida', 'distinguishing signal missed') + '</span><span class="lg th">' + t('umbral', 'threshold') + '</span></div>' +
      '</div></div></div></section>';
  }
  function initExplorable(main) {
    var svg = main.querySelector('#ex-plot');
    if (!svg) return;
    var snrIn = main.querySelector('#ex-snr'), noiseIn = main.querySelector('#ex-noise'), smIn = main.querySelector('#ex-smooth');
    var N = 600;
    // Savitzky-Golay de 11 puntos y grado 2
    var SG = [-36, 9, 44, 69, 84, 89, 84, 69, 44, 9, -36];
    function smooth(sig) {
      return sig.map(function (_, x) {
        var acc = 0;
        for (var k = -5; k <= 5; k++) acc += SG[k + 5] * sig[Math.min(N - 1, Math.max(0, x + k))];
        return acc / 429;
      });
    }
    function noiseVec(seed) {
      var r = rng(seed), g = [];
      for (var i = 0; i < N; i++) { var u = r() || 1e-9, v = r(); g.push(Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)); }
      return g;
    }
    var gPos = noiseVec(42), gNeg = noiseVec(7);
    function build(peaks, g, nz) {
      var sig = [];
      for (var x = 0; x < N; x++) {
        var v = 0;
        peaks.forEach(function (p) { var d = x - p[0]; v += p[1] * Math.exp(-(d * d) / (2 * 4.5 * 4.5)); });
        sig.push(v + g[x] * nz * 0.9);
      }
      return smIn.checked ? smooth(sig) : sig;
    }
    function detect(sig, snr) {
      var sorted = sig.slice().sort(function (a, b) { return a - b; }), med = sorted[N >> 1];
      var dev = sig.map(function (v) { return Math.abs(v - med); }).sort(function (a, b) { return a - b; });
      var thr = med + snr * 1.4826 * dev[N >> 1], hw = 6, found = [];
      for (var x = hw; x < N - hw; x++) {
        if (sig[x] <= thr) continue;
        var isMax = true;
        for (var k = x - hw; k <= x + hw; k++) if (sig[k] > sig[x]) { isMax = false; break; }
        if (isMax) found.push(x);
      }
      return { med: med, thr: thr, found: found };
    }
    function near(list, x) { return list.findIndex(function (p) { return Math.abs(p[0] - x) <= 5; }); }
    function panel(sig, det, top, base, label, positive, st, paint) {
      var sy = function (v) { return base - Math.max(-1.5, Math.min(v, 18)) * (base - top) / 18; };
      var out = '<text class="ex-lab" x="6" y="' + (top + 4) + '">' + label + '</text>' +
        '<line class="ex-base" x1="0" y1="' + sy(det.med).toFixed(1) + '" x2="600" y2="' + sy(det.med).toFixed(1) + '"/>' +
        '<line class="ex-th" x1="0" y1="' + sy(det.thr).toFixed(1) + '" x2="600" y2="' + sy(det.thr).toFixed(1) + '"/>';
      var fills = '', marks = '';
      det.found.forEach(function (fx) {
        var j = near(EX_DIFF, fx);
        if (positive && j >= 0 && !st.hit[j] && paint) {
          st.hit[j] = true;
          var c = EX_DIFF[j][2], a = Math.max(0, fx - 13), b = Math.min(N - 1, fx + 13), pts = [];
          for (var x = a; x <= b; x++) pts.push(x + ',' + sy(Math.max(sig[x], det.med)).toFixed(1));
          fills += '<path class="ex-fill ' + c + '" d="M' + a + ',' + sy(det.med).toFixed(1) + ' L' + pts.join(' L') + ' L' + b + ',' + sy(det.med).toFixed(1) + ' Z"/>';
          marks += '<line class="ex-dpk ' + c + '" x1="' + fx + '" y1="' + base + '" x2="' + fx + '" y2="' + (sy(sig[fx]) - 4).toFixed(1) + '"/>';
        } else if (near(EX_BASE, fx) >= 0) {
          marks += '<line class="ex-ok" x1="' + fx + '" y1="' + base + '" x2="' + fx + '" y2="' + (sy(sig[fx]) - 4).toFixed(1) + '"/>';
        } else {
          st.fp++;
          if (!positive && j >= 0) st.negDiff = true;
          marks += '<line class="ex-fp" x1="' + fx + '" y1="' + base + '" x2="' + fx + '" y2="' + (sy(sig[fx]) - 4).toFixed(1) + '"/>';
        }
      });
      if (positive && paint) EX_DIFF.forEach(function (p, j) { if (!st.hit[j]) marks += '<path class="ex-miss ' + p[2] + '" d="M' + (p[0] - 5) + ',' + (base + 13) + ' L' + p[0] + ',' + (base + 4) + ' L' + (p[0] + 5) + ',' + (base + 13) + ' Z"/>'; });
      else EX_DIFF.forEach(function (p) { marks += '<line class="ex-ghost ' + p[2] + '" x1="' + p[0] + '" y1="' + base + '" x2="' + p[0] + '" y2="' + (top + 30) + '"/>'; });
      var d = 'M' + sig.map(function (v, xx) { return xx + ',' + sy(v).toFixed(1); }).join(' L');
      return out + fills + '<path class="ex-sig" d="' + d + '"/>' + marks;
    }
    function update() {
      var snr = +snrIn.value, nz = +noiseIn.value;
      main.querySelector('#ex-snr-v').textContent = snr;
      main.querySelector('#ex-noise-v').textContent = nz.toFixed(1);
      var pos = build(EX_BASE.concat(EX_DIFF), gPos, nz), neg = build(EX_BASE, gNeg, nz);
      var dPos = detect(pos, snr), dNeg = detect(neg, snr);
      // Primero se cuenta; si aparece cualquier señal falsa la lectura es confusa y no se pinta nada.
      var probe = { hit: EX_DIFF.map(function () { return false; }), fp: 0, negDiff: false };
      panel(pos, dPos, 14, 182, '', true, probe, true); panel(neg, dNeg, 222, 390, '', false, probe, true);
      var confusa = probe.fp > 0, ok = probe.hit.filter(Boolean).length;
      var st = { hit: EX_DIFF.map(function () { return false; }), fp: 0, negDiff: false };
      svg.innerHTML = panel(pos, dPos, 14, 182, t('positivo', 'positive'), true, st, !confusa) +
        panel(neg, dNeg, 222, 390, t('negativo', 'negative'), false, st, !confusa);
      main.querySelector('#ex-ok').textContent = (confusa ? 0 : ok) + ' / ' + EX_DIFF.length;
      main.querySelector('#ex-fp').textContent = probe.fp;
      main.querySelector('#ex-read').textContent = confusa ? t('confusa', 'confused') : ok === EX_DIFF.length ? t('correcta', 'correct') : t('incompleta', 'incomplete');
    }
    snrIn.addEventListener('input', update);
    noiseIn.addEventListener('input', update);
    smIn.addEventListener('change', update);
    update();
  }

  function personCard(p, lead) {
    return '<div class="person' + (lead ? ' lead' : '') + '"><div class="av" aria-hidden="true">' + esc(p.initials) + '</div><div>' +
      '<b>' + esc(typeof p.name === 'string' ? p.name : p.name[lang]) + '</b><div class="role">' + esc(p.title[lang]) + '</div><div class="af">' + esc(p.affil[lang]) + '</div>' +
      (lead && p.bio ? '<p>' + esc(p.bio[lang]) + '</p>' : '') +
      (p.focus ? '<div class="area">' + esc(p.focus[lang]) + '</div>' : '') + '</div></div>';
  }
  render.people = function () {
    function group(role) { return MT_PEOPLE.filter(function (p) { return p.role === role; }); }
    return pageHead(t('Equipo', 'Team'), t('Integrantes', 'Members'), t('EMIRA es un equipo del IBaViM dirigido por José Alejandro Di Conza.', 'EMIRA is an IBaViM team led by José Alejandro Di Conza.')) +
      '<section><div class="wrap">' +
      '<div class="group-t">' + t('Dirección', 'Director') + '</div><div class="people">' + group('director').map(function (p) { return personCard(p, true); }).join('') + '</div>' +
      '<div class="group-t">' + t('Integrantes', 'Members') + '</div><div class="people">' + group('member').map(function (p) { return personCard(p); }).join('') + '</div>' +
      '<div class="group-t">' + t('Colaboradores', 'Collaborators') + '</div><div class="people">' + group('collab').map(function (p) { return personCard(p); }).join('') + '</div>' +
      '</div></section>';
  };

  var pubYears = null; // [desde, hasta] elegido arrastrando sobre el gráfico
  render.pubs = function () {
    var filters = ['all', 'MALDI-TOF', 'Carbapenemasas', 'β-lactamasas', 'Colistina', 'Epidemiología'];
    return pageHead(t('Publicaciones', 'Publications'), t('Artículos', 'Papers'),
      t('Selección de artículos con integrantes del grupo, verificados en PubMed. Cada DOI abre el artículo en la revista.', 'A selection of papers by group members, checked against PubMed. Each DOI opens the paper at the journal.')) +
      '<section><div class="wrap">' +
      '<div class="brush"><div class="brush-head"><div class="k">' + t('por año', 'by year') + '</div>' +
      '<p class="hint">' + t('Cada bloque es un artículo. Arrastrá sobre el gráfico para elegir un período; pasá el mouse por un artículo para ubicarlo.', 'Each block is one paper. Drag across the chart to pick a period; hover a paper to locate it.') + '</p>' +
      '<button type="button" class="clear" id="brush-clear" hidden>' + t('Quitar período', 'Clear period') + '</button></div>' +
      '<svg id="brush-svg" viewBox="0 0 600 170" role="img" aria-label="' + t('Artículos por año', 'Papers per year') + '"></svg></div>' +
      '<div class="filters" role="group" aria-label="' + t('Filtrar por tema', 'Filter by topic') + '">' +
      filters.map(function (f) {
        var label = f === 'all' ? t('Todas', 'All') : (lang === 'en' ? TAGS_EN[f] : f);
        return '<button type="button" data-filter="' + esc(f) + '" aria-pressed="' + (pubFilter === f) + '">' + esc(label) + '</button>';
      }).join('') + '</div>' +
      '<div class="count" id="pub-count"></div><div class="pubs" id="pub-list"></div></div></section>';
  };
  function initPubs(main) {
    var svg = main.querySelector('#brush-svg');
    if (!svg) return;
    var years = MT_PUBS.map(function (p) { return p.year; }), y0 = Math.min.apply(null, years), y1 = Math.max.apply(null, years);
    var colW = 520 / (y1 - y0 + 1), x0 = 40, base = 140;
    function colX(y) { return x0 + (y - y0) * colW; }
    function visible(p) {
      return (pubFilter === 'all' || p.tags.indexOf(pubFilter) >= 0) && (!pubYears || (p.year >= pubYears[0] && p.year <= pubYears[1]));
    }
    function drawChart() {
      var out = '', stack = {};
      if (pubYears) out += '<rect class="sel" x="' + colX(pubYears[0]) + '" y="4" width="' + (colX(pubYears[1]) - colX(pubYears[0]) + colW) + '" height="' + (base - 4) + '"/>';
      MT_PUBS.forEach(function (p, i) {
        var n = stack[p.year] = (stack[p.year] || 0) + 1;
        out += '<rect class="blk' + (visible(p) ? ' on' : '') + '" data-i="' + i + '" x="' + (colX(p.year) + colW * 0.2).toFixed(1) + '" y="' + (base - n * 30) + '" width="' + (colW * 0.6).toFixed(1) + '" height="26" rx="3"><title>' + esc(p.title) + ' (' + p.year + ')</title></rect>';
      });
      for (var y = y0; y <= y1; y++) out += '<text class="yr" x="' + (colX(y) + colW / 2) + '" y="' + (base + 20) + '" text-anchor="middle">' + y + '</text>';
      out += '<line class="ax" x1="' + x0 + '" y1="' + base + '" x2="' + (x0 + 520) + '" y2="' + base + '"/>';
      svg.innerHTML = out;
      main.querySelector('#brush-clear').hidden = !pubYears;
    }
    function drawList() {
      var html = '', n = 0;
      MT_PUBS.forEach(function (p, i) { if (visible(p)) { n++; html += pubItem(p, true).replace('<article>', '<article data-i="' + i + '">'); } });
      main.querySelector('#pub-list').innerHTML = html || '<p class="muted">' + t('No hay artículos con esos filtros.', 'No papers match these filters.') + '</p>';
      cursivaTaxones(main.querySelector('#pub-list'));
      main.querySelector('#pub-count').textContent = n + ' ' + t('artículos', 'papers') + (pubYears ? ' · ' + pubYears[0] + (pubYears[1] !== pubYears[0] ? '–' + pubYears[1] : '') : '');
    }
    function refresh() { drawChart(); drawList(); }
    function yearAt(ev) {
      var pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
      var loc = pt.matrixTransform(svg.getScreenCTM().inverse());
      return Math.max(y0, Math.min(y1, y0 + Math.floor((loc.x - x0) / colW)));
    }
    var start = null;
    svg.addEventListener('pointerdown', function (e) { start = yearAt(e); pubYears = [start, start]; svg.setPointerCapture(e.pointerId); refresh(); });
    svg.addEventListener('pointermove', function (e) {
      if (start === null) return;
      var y = yearAt(e); pubYears = [Math.min(start, y), Math.max(start, y)]; drawChart(); drawList();
    });
    svg.addEventListener('pointerup', function () { start = null; });
    main.querySelector('#brush-clear').addEventListener('click', function () { pubYears = null; refresh(); });
    // Enlace lista ↔ gráfico
    function mark(i, on) {
      var b = svg.querySelector('.blk[data-i="' + i + '"]'); if (b) b.classList.toggle('hl', on);
      var a = main.querySelector('#pub-list article[data-i="' + i + '"]'); if (a) a.classList.toggle('hl', on);
    }
    main.querySelector('#pub-list').addEventListener('mouseover', function (e) { var a = e.target.closest('article[data-i]'); if (a) mark(a.dataset.i, true); });
    main.querySelector('#pub-list').addEventListener('mouseout', function (e) { var a = e.target.closest('article[data-i]'); if (a) mark(a.dataset.i, false); });
    svg.addEventListener('mouseover', function (e) { var b = e.target.closest('.blk'); if (b) mark(b.dataset.i, true); });
    svg.addEventListener('mouseout', function (e) { var b = e.target.closest('.blk'); if (b) mark(b.dataset.i, false); });
    main.querySelector('.filters').addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]'); if (!b) return;
      e.stopPropagation();
      pubFilter = b.dataset.filter;
      main.querySelectorAll('.filters button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      refresh();
    });
    refresh();
  }

  render.tools = function () {
    return pageHead('Software', t('Herramientas', 'Tools'),
      t('Programas que desarrollamos para leer, ordenar y analizar espectros MALDI-TOF. Cada uno tiene un DOI de Zenodo que reúne todas sus versiones; citalo con ese DOI.',
        'Software we develop to read, sort and analyse MALDI-TOF spectra. Each has a Zenodo DOI covering all its versions; please cite it with that DOI.')) +
      '<section><div class="wrap"><div class="tools">' + MT_TOOLS.map(function (x) {
        var d = x[lang];
        return '<article class="tool"><div class="top"><div class="tlogo sm">' + toolLogo(x.key) + '</div><h3>' + esc(x.name) + '</h3><span class="ver">' + esc(x.version) + '</span></div>' +
          '<div class="kind">' + esc(d.kind) + '</div><p>' + esc(d.d) + '</p>' +
          (d.does ? '<div class="does"><b>' + t('Qué se puede hacer', 'What you can do') + '</b><ul>' + d.does.map(function (z) { return '<li>' + esc(z) + '</li>'; }).join('') + '</ul></div>' : '') +
          '<div class="au">' + esc(x.authors) + '</div>' +
          '<div class="foot">' + toolStatus(x) + (x.doi ? doiLink(x.doi) : '') +
          (x.links && x.links.length ? '<div class="tlinks">' + x.links.map(function (l) {
            var dl = /\/download\//.test(l.href);
            var ico = dl ? '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14"/>' : '<path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/>';
            return '<a class="tbtn" href="' + esc(l.href) + '"' + (dl ? '' : ' target="_blank" rel="noopener"') + '><svg viewBox="0 0 24 24" aria-hidden="true">' + ico + '</svg>' + esc(l.label[lang]) + '</a>';
          }).join('') + '</div>' : '') +
          (x.soon ? '<div class="tlinks"><span class="tbtn tsoon"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2.5"/></svg>' + t('Próximamente', 'Coming soon') + '</span></div>' : '') +
          '</div></article>';
      }).join('') + '</div>' +
      '<p class="note">' + t('Son herramientas de investigación: ninguna reemplaza los métodos de referencia.', 'These are research tools: none replaces reference methods.') + '</p>' +
      // Buzón de sugerencias (abre el correo) y colaboración voluntaria por Cafecito
      '<div class="apoyo">' +
      '<div class="box"><h3>' + t('Buzón de sugerencias', 'Suggestion box') + '</h3>' +
      '<p>' + t('¿Encontraste un error o se te ocurre una mejora para alguna herramienta? Contanos.', 'Found a bug or have an idea to improve one of the tools? Let us know.') + '</p>' +
      '<form id="form-sugerencia">' +
      '<div><label for="s-tool">' + t('Herramienta', 'Tool') + '</label><select id="s-tool" name="tool">' +
      MT_TOOLS.map(function (x) { return '<option>' + esc(x.name) + '</option>'; }).join('') + '<option>' + t('Otra / general', 'Other / general') + '</option></select></div>' +
      '<div><label for="s-msg">' + t('Sugerencia', 'Suggestion') + '</label><textarea id="s-msg" name="message" required></textarea></div>' +
      '<div><label for="s-name">' + t('Nombre e institución (opcional)', 'Name and institution (optional)') + '</label><input id="s-name" name="name"></div>' +
      '<button class="btn p" type="submit">' + t('Enviar sugerencia', 'Send suggestion') + '</button>' +
      '<p class="hint">' + t('Se abre en tu programa de correo, dirigido a ' + MT_CONTACT + '.', 'It opens in your email program, addressed to ' + MT_CONTACT + '.') + '</p>' +
      '</form></div>' +
      '<div class="box cafecito"><h3>' + t('Apoyá las herramientas', 'Support the tools') + '</h3>' +
      '<p>' + t('Las herramientas son gratuitas y de uso libre. Si te resultan útiles, podés colaborar con su mejora y actualización invitándonos un cafecito. Es una colaboración voluntaria.', 'The tools are free to use. If you find them useful, you can support their improvement and updates by buying us a coffee. Contributions are entirely voluntary.') + '</p>' +
      '<a class="btn p" href="https://cafecito.app/equipomaldiffyb" target="_blank" rel="noopener">☕ ' + t('Invitanos un cafecito', 'Buy us a coffee') + '</a>' +
      '</div></div>' +
      '</div></section>';
  };

  render.events = function () {
    return pageHead(t('Congresos', 'Congresses'), t('Congresos y RENAEM', 'Congresses and RENAEM'),
      t('Trabajos presentados por integrantes del grupo, verificados con los certificados y los libros de resúmenes de cada evento.', 'Work presented by group members, checked against each event’s certificates and abstract books.')) +
      '<section><div class="wrap"><div class="renaem"><div class="k">RENAEM</div><p>' + esc(MT_RENAEM[lang]) + '</p></div>' +
      MT_EVENTS.map(function (ev) {
        return '<div class="event"><div><div class="when">' + esc(ev.date[lang]) + '</div><h3>' + esc(ev.name) + '</h3>' + (ev.place ? '<div class="where">' + esc(ev.place) + '</div>' : '') + '<div class="full">' + esc(ev.full[lang]) + '</div></div><div>' +
          ev.items.map(function (it) {
            return '<div class="it"><div class="ty">' + esc(it.type[lang]) + '</div>' + (it.title ? '<div class="ti">' + esc(it.title) + '</div>' : '') +
              (it.authors ? '<div class="au">' + esc(it.authors) + '</div>' : '') + (it.award ? '<div class="prize">' + esc(it.award[lang]) + '</div>' : '') + '</div>';
          }).join('') + '</div></div>';
      }).join('') + '</div></section>';
  };

  var NEWS_TAG_EN = { 'Software': 'Software', 'Publicación': 'Paper', 'Congreso': 'Congress', 'Premio': 'Award', 'Tesis': 'Thesis' };
  // Un dibujo para cada tipo de novedad
  function newsFig(tag) {
    var wave = 'M14 62 L30 62 L36 40 L42 62 L52 62 L58 30 L64 62 L76 62 L82 48 L88 62 L106 62';
    var g = {
      'Publicación': '<rect class="nf-l" x="32" y="10" width="56" height="70" rx="4"/><path class="nf-l" d="M42 24h36M42 32h36M42 40h24"/><path class="nf-a" d="M42 66 L50 66 L54 52 L58 66 L64 66 L68 46 L72 66 L78 66"/>',
      'Software': '<rect class="nf-l" x="12" y="12" width="96" height="66" rx="6"/><path class="nf-l" d="M12 24h96"/><circle class="nf-f" cx="20" cy="18" r="2"/><circle class="nf-f" cx="27" cy="18" r="2"/><circle class="nf-f" cx="34" cy="18" r="2"/><path class="nf-a" d="' + wave + '"/>',
      'Congreso': '<rect class="nf-l" x="22" y="8" width="76" height="52" rx="3"/><path class="nf-l" d="M60 60v10M44 84l16-14 16 14"/><rect class="nf-f" x="34" y="38" width="8" height="14"/><rect class="nf-f" x="48" y="28" width="8" height="24"/><rect class="nf-a2" x="62" y="20" width="8" height="32"/><rect class="nf-f" x="76" y="34" width="8" height="18"/>',
      'Premio': '<path class="nf-r" d="M46 8l14 34 14-34"/><circle class="nf-a2" cx="60" cy="58" r="22"/><circle class="nf-l" cx="60" cy="58" r="14"/>',
      'Tesis': '<path class="nf-a2" d="M60 18 L104 36 L60 54 L16 36 Z"/><path class="nf-l" d="M34 44v18c0 6 12 12 26 12s26-6 26-12V44"/><path class="nf-l" d="M96 40v22"/><circle class="nf-f" cx="96" cy="64" r="3"/>',
    }[tag] || '';
    return '<div class="nfig"><svg viewBox="0 0 120 90" aria-hidden="true">' + g + '</svg></div>';
  }
  render.news = function () {
    return pageHead(t('Novedades', 'News'), t('Últimas noticias', 'Latest news')) +
      '<section><div class="wrap"><div class="news">' + MT_NEWS.map(function (n) {
        return '<article>' + newsFig(n.tag) + '<div><div class="dt">' + esc(n.date) + '</div><h3>' + esc(n[lang].t) + '</h3><p>' + esc(n[lang].d) + '</p></div>' +
          '<span class="chip">' + esc(lang === 'en' ? NEWS_TAG_EN[n.tag] || n.tag : n.tag) + '</span></article>';
      }).join('') + '</div></div></section>';
  };

  render.teaching = function () {
    return pageHead(t('Formación', 'Training'), t('Tesis', 'Theses'), t('Tesis del grupo, en curso y defendidas.', 'Theses in the group, ongoing and completed.')) +
      '<section><div class="wrap"><div class="theses">' + MT_THESES.map(function (th) {
        return '<article><div class="y">' + esc(th.year[lang]) + '</div><div><h3>' + esc(th[lang]) + '</h3><div class="who">' + esc(th.student) + '</div></div><div><span class="chip">' + esc(th.level[lang]) + '</span></div></article>';
      }).join('') + '</div>' +
      '<div class="cta"><div><h3>' + t('¿Querés hacer tu tesis con nosotros?', 'Interested in doing your thesis with us?') + '</h3><p>' + t('Escribinos y conversemos sobre posibles proyectos.', 'Write to us and let’s talk about possible projects.') + '</p></div>' +
      '<a class="btn p" href="#contact">' + t('Escribinos', 'Get in touch') + ' →</a></div></div></section>';
  };

  render.contact = function () {
    return pageHead(t('Contacto', 'Contact'), t('Escribinos', 'Get in touch'), t('Colaboraciones académicas, asesoramiento en análisis de espectros, consultas sobre tesis o sobre nuestras herramientas.', 'Academic collaborations, advice on spectral analysis, thesis enquiries or questions about our tools.')) +
      '<section><div class="wrap contact"><div>' +
      '<div class="box"><span class="k">' + t('laboratorio', 'lab') + '</span><p><b>IBaViM · ' + t('Cátedra de Microbiología', 'Microbiology Chair') + '</b><br>FFyB — UBA<br>Junín 956<br>C1113AAD, Buenos Aires, Argentina</p></div>' +
      '<div class="box"><span class="k">' + t('correo', 'email') + '</span><p>' + correos() + '</p></div>' +
      '</div><form id="form-contacto">' +
      '<div><label for="c-name">' + t('Nombre', 'Name') + '</label><input id="c-name" name="name" required></div>' +
      '<div><label for="c-inst">' + t('Institución', 'Institution') + '</label><input id="c-inst" name="institution"></div>' +
      '<div><label for="c-email">Email</label><input id="c-email" name="email" type="email" required></div>' +
      '<div><label for="c-reason">' + t('Motivo', 'Reason') + '</label><select id="c-reason" name="reason">' +
      [t('Colaboración académica', 'Academic collaboration'), t('Asesoramiento en análisis de espectros', 'Advice on spectral analysis'), t('Tesis / pasantía', 'Thesis / internship'), t('Herramientas', 'Tools'), t('Otro', 'Other')].map(function (o) { return '<option>' + o + '</option>'; }).join('') +
      '</select></div>' +
      '<div><label for="c-msg">' + t('Mensaje', 'Message') + '</label><textarea id="c-msg" name="message" required></textarea></div>' +
      '<button class="btn p" type="submit">' + t('Abrir en mi correo', 'Open in my email') + '</button>' +
      '<p class="hint">' + t('El mensaje se abre en tu programa de correo, dirigido a ' + MT_CONTACT + '. La página no guarda nada.', 'The message opens in your email program, addressed to ' + MT_CONTACT + '. This page stores nothing.') + '</p>' +
      '</form></div></section>';
  };

  // ---------- Armado ----------
  function navLinks(page) {
    return PAGES.map(function (p) {
      var name = lang === 'es' ? p[1] : p[2];
      if (!abierta(p[0])) return '<span class="soon" aria-disabled="true" title="' + t('Próximamente', 'Coming soon') + '">' + name + '<small>' + t('Próximamente', 'Coming soon') + '</small></span>';
      return '<a href="#' + p[0] + '"' + (p[0] === page ? ' class="on" aria-current="page"' : '') + '>' + (lang === 'es' ? p[1] : p[2]) + '</a>';
    }).join('');
  }
  function correos() {
    return MT_EMAILS.map(function (e) {
      return '<span class="mail"><small>' + esc(e.label[lang]) + '</small><a href="mailto:' + esc(e.mail) + '">' + esc(e.mail) + '</a></span>';
    }).join('');
  }
  function footer() {
    return '<div class="wrap"><div class="grid">' +
      '<div><b>EMIRA</b>' + t('Equipo MALDI-TOF para la Identificación de Resistencia Antimicrobiana. IBaViM, Facultad de Farmacia y Bioquímica, Universidad de Buenos Aires.', 'MALDI-TOF team for the identification of antimicrobial resistance. IBaViM, School of Pharmacy and Biochemistry, University of Buenos Aires.') + '</div>' +
      '<div><b>' + t('Dirección', 'Address') + '</b>Junín 956<br>C1113AAD, Buenos Aires</div>' +
      '<div><b>' + t('Contacto', 'Contact') + '</b>' + correos() + '</div>' +
      '</div><div class="legal">© ' + new Date().getFullYear() + ' EMIRA · IBaViM · FFyB–UBA</div></div>';
  }
  function draw(scroll) {
    var page = current();
    if (location.hash && location.hash !== '#' + page) history.replaceState(null, '', location.pathname + location.search);
    root.lang = lang;
    document.getElementById('links').innerHTML = navLinks(page);
    document.getElementById('menu-panel').innerHTML = navLinks(page);
    document.getElementById('lang').innerHTML = lang === 'es' ? '<b>ES</b> / EN' : 'ES / <b>EN</b>';
    document.getElementById('lang').setAttribute('aria-label', lang === 'es' ? 'Switch to English' : 'Cambiar a español');
    document.getElementById('menu').setAttribute('aria-label', t('Menú', 'Menu'));
    var main = document.getElementById('main');
    main.innerHTML = '<div class="page">' + render[page]() + '</div>';
    cursivaTaxones(main);
    document.getElementById('pie').innerHTML = footer();
    var name = PAGES.filter(function (p) { return p[0] === page; })[0];
    document.title = (page === 'home' ? '' : (lang === 'es' ? name[1] : name[2]) + ' · ') + 'EMIRA · IBaViM · FFyB–UBA';
    temaLabel();
    if (scroll) window.scrollTo(0, 0);
    animate(main);
  }

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var observers = [];
  function animate(main) {
    observers.forEach(function (o) { o.disconnect(); });
    observers = [];
    // Espectros a todo el ancho: se dibujan con el ancho real y se animan al cargar.
    main.querySelectorAll('.spec-full').forEach(function (el) {
      fillFull(el, reduce);
      if (!reduce) requestAnimationFrame(function () { requestAnimationFrame(function () { var sv = el.querySelector('.spec'); if (sv) sv.classList.add('on'); }); });
    });
    // Aparición de bloques al bajar.
    var items = main.querySelectorAll('section .shead, .rows article, .pubs article, .award, .person, .tool, .event, .news article, .theses article, .box, .steps div, .renaem, .cta, .photo > *, .about > div, .filters, .contact form, .explore, .brush');
    if (reduce || !('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('in'); }); }
    else {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px' });
      items.forEach(function (el) { el.classList.add('rv'); io.observe(el); });
      observers.push(io);
    }
    main.querySelectorAll('.anim').forEach(function (el) { if (reduce) el.classList.add('in'); });
    if (!reduce && 'IntersectionObserver' in window) {
      var ao = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ao.unobserve(e.target); } }); }, { threshold: 0.25 });
      main.querySelectorAll('.anim').forEach(function (el) { ao.observe(el); });
      observers.push(ao);
    } else main.querySelectorAll('.anim').forEach(function (el) { el.classList.add('in'); });
    initFinale(main);
    initTicker(main);
    initExplorable(main);
    initPubs(main);
  }
  // Al cambiar el ancho de la ventana se redibujan los espectros a todo el ancho (sin repetir la animación).
  var rz;
  window.addEventListener('resize', function () {
    clearTimeout(rz);
    rz = setTimeout(function () { document.querySelectorAll('.spec-full').forEach(function (el) { fillFull(el, true); }); }, 150);
  });

  // Tema sol/luna
  function temaLabel() {
    var b = document.getElementById('tema');
    var dark = root.dataset.tema === 'oscuro';
    b.setAttribute('aria-label', dark ? t('Cambiar a modo claro', 'Switch to light mode') : t('Cambiar a modo oscuro', 'Switch to dark mode'));
    b.title = b.getAttribute('aria-label');
  }
  document.getElementById('tema').addEventListener('click', function () {
    var v = root.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    root.dataset.tema = v;
    localStorage.setItem('emira-tema', v);
    temaLabel();
  });

  // Idioma
  document.getElementById('lang').addEventListener('click', function () {
    lang = lang === 'es' ? 'en' : 'es';
    localStorage.setItem('emira-idioma', lang);
    draw(false);
  });

  // Menú en pantallas angostas
  var menuBtn = document.getElementById('menu');
  var panel = document.getElementById('menu-panel');
  function closeMenu() { panel.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var open = panel.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  // Botones del inicio que bajan a una sección
  document.getElementById('main').addEventListener('click', function (e) {
    var det = e.target.closest('[data-detect]');
    if (det) {
      var card = det.closest('.sigdemo'), on = card.dataset.done !== '1';
      card.dataset.done = on ? '1' : '0';
      det.textContent = on ? t('Reiniciar', 'Reset') : t('Detectar señales', 'Detect signals');
      return;
    }
    var enz = e.target.closest('[data-enz]');
    if (enz) {
      var c2 = enz.closest('.sigdemo'), m = c2.dataset.match !== '1';
      c2.dataset.match = m ? '1' : '0';
      enz.textContent = m ? t('Reiniciar', 'Reset') : t('Buscar CMY-2', 'Find CMY-2') + ' · ' + fmtDa(HI_ENZ);
      return;
    }
    var b = e.target.closest('[data-scroll]');
    if (!b) return;
    var el = document.getElementById(b.dataset.scroll);
    if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });
  // Formulario de contacto
  document.getElementById('main').addEventListener('submit', function (e) {
    if (e.target.id === 'form-sugerencia') {
      e.preventDefault();
      var g = new FormData(e.target);
      var asunto = '[EMIRA] Sugerencia — ' + g.get('tool');
      var cuerpo = g.get('message') + (g.get('name') ? '\n\n' + g.get('name') : '');
      location.href = 'mailto:' + MT_CONTACT + '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
      return;
    }
    if (e.target.id !== 'form-contacto') return;
    e.preventDefault();
    var f = new FormData(e.target);
    var subject = '[EMIRA] ' + f.get('reason') + ' — ' + f.get('name');
    var body = f.get('message') + '\n\n' + f.get('name') + (f.get('institution') ? ' · ' + f.get('institution') : '') + '\n' + f.get('email');
    location.href = 'mailto:' + MT_CONTACT + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });

  window.addEventListener('hashchange', function () { closeMenu(); pubFilter = 'all'; pubYears = null; draw(true); });
  draw(false);
})();
