/* Dessin des deux fils (France = bleu, Allemagne = or).
   - Prologue (avant 1945) : fils séparés, tendus ; ils s’écartent à chaque guerre.
   - Aube (1945–1950) : les fils se rapprochent.
   - À partir de 1950 : ils se tressent ; la tresse se resserre avec le temps.
   Le fil se « déroule » au fil du défilement (sauf si l’utilisateur
   préfère réduire les animations). */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var C = {
    bleu: "#2445a6",
    or: "#e3ac12",
    bleuNuit: "#6074a3",
    orNuit: "#9a8550",
    papier: "#eef1f5"
  };

  var frise, svg, accueil, accueilSvg;
  var clipRect = null;
  var geo = null;
  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rafPrevu = false;

  function mobile() { return window.matchMedia("(max-width: 899px)").matches; }
  function rem() { return parseFloat(getComputedStyle(document.documentElement).fontSize) || 16; }
  function lisse(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function el(nom, attrs) {
    var e = document.createElementNS(NS, nom);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function relY(noeud) {
    return noeud.getBoundingClientRect().top - frise.getBoundingClientRect().top;
  }

  /* Centre horizontal du fil : on le mesure sur une perle réelle */
  function centreX() {
    var perle = frise.querySelector(".phase:not(.phase--avant) .evt__perle") || frise.querySelector(".evt__perle");
    if (!perle) return frise.clientWidth / 2;
    var r = perle.getBoundingClientRect();
    return r.left + r.width / 2 - frise.getBoundingClientRect().left;
  }

  function mesurer() {
    var W = frise.clientWidth;
    var H = frise.clientHeight; /* scrollHeight compterait l’ancien SVG (position absolue) */
    var m = mobile();
    var R = rem();
    var cx = centreX();

    var D = m ? 0.55 * R : Math.min(19.5 * R, W / 2 - 1.5 * R);

    var avant = frise.querySelector(".phase--avant");
    var tetePremiere = frise.querySelector(".phase:not(.phase--avant) .phase__tete");
    var finAvant = avant ? avant.offsetTop + avant.offsetHeight : 0;

    var yNoeud = tetePremiere ? relY(tetePremiere) + tetePremiere.offsetHeight * 0.5 : finAvant;
    /* Seules les guerres écartent les fils ; les fils se rapprochent après le dernier
       événement du prologue (pour ne pas traverser son texte) */
    var evtsAvant = avant ? avant.querySelectorAll(".evt--conflit") : [];
    var tousAvant = avant ? avant.querySelectorAll(".evt") : [];
    var dernier = tousAvant.length ? tousAvant[tousAvant.length - 1] : null;
    var yAube = dernier ? relY(dernier) + dernier.offsetHeight + 2 * R : Math.max(0, yNoeud - 16 * R);
    if (yAube > yNoeud - 6 * R) yAube = yNoeud - 6 * R;

    var guerres = [];
    Array.prototype.forEach.call(evtsAvant, function (e) {
      var p = e.querySelector(".evt__perle") || e;
      guerres.push(relY(p) + p.offsetHeight / 2);
    });

    return {
      W: W, H: H, m: m, R: R, cx: cx, D: D,
      yAube: yAube, yNoeud: yNoeud, guerres: guerres,
      sombreDebut: avant ? avant.offsetTop + 7 * R : 0
    };
  }

  /* Position des deux fils à la hauteur y (zone avant le nœud) */
  function ecart(y, g) {
    var bosse = 0;
    var amp = g.m ? 0.35 * g.R : 2.6 * g.R;
    var sigma = g.m ? 3 * g.R : 5 * g.R;
    g.guerres.forEach(function (yg) {
      var d = (y - yg) / sigma;
      bosse += amp * Math.exp(-d * d);
    });
    return bosse;
  }
  function tremble(y, k, g) {
    var a = g.m ? 0.6 : 1.8;
    return a * (0.6 * Math.sin(y / 19 + k) + 0.4 * Math.sin(y / 7.3 + 2 * k));
  }

  function chemin(points) {
    if (!points.length) return "";
    var d = "M" + points[0][0].toFixed(1) + " " + points[0][1].toFixed(1);
    for (var i = 1; i < points.length; i++) d += "L" + points[i][0].toFixed(1) + " " + points[i][1].toFixed(1);
    return d;
  }

  function dessiner() {
    if (!frise || !svg) return;
    geo = mesurer();
    var g = geo;
    var pas = 5;
    var epaisseur = g.m ? 3 : 4;

    svg.setAttribute("width", g.W);
    svg.setAttribute("height", g.H);
    svg.setAttribute("viewBox", "0 0 " + g.W + " " + g.H);
    svg.style.height = g.H + "px";
    svg.innerHTML = "";

    var defs = el("defs", {});
    // Dégradés : couleurs vives → atténuées dans la nuit → vives à l’aube
    [["grad-bleu", C.bleu, C.bleuNuit], ["grad-or", C.or, C.orNuit]].forEach(function (x) {
      var lg = el("linearGradient", { id: x[0], gradientUnits: "userSpaceOnUse", x1: 0, y1: 0, x2: 0, y2: g.yNoeud });
      var y1 = g.sombreDebut / Math.max(1, g.yNoeud);
      var y2 = g.yAube / Math.max(1, g.yNoeud);
      [[0, x[1]], [Math.min(0.99, y1), x[2]], [Math.min(0.995, y2), x[2]], [1, x[1]]].forEach(function (s) {
        lg.appendChild(el("stop", { offset: s[0], "stop-color": s[1] }));
      });
      defs.appendChild(lg);
    });
    var clip = el("clipPath", { id: "fil-revele" });
    clipRect = el("rect", { x: -50, y: 0, width: g.W + 100, height: reduit ? g.H : 0 });
    clip.appendChild(clipRect);
    defs.appendChild(clip);
    svg.appendChild(defs);

    var groupe = el("g", { "clip-path": "url(#fil-revele)" });
    svg.appendChild(groupe);

    /* 1) Avant le nœud : fils séparés puis rapprochement */
    var avB = [], avO = [];
    for (var y = 0; y <= g.yNoeud; y += pas) {
      var t = g.yNoeud > g.yAube ? lisse((y - g.yAube) / (g.yNoeud - g.yAube)) : 1;
      var s = (g.D + ecart(y, g)) * (1 - t);
      avB.push([g.cx - s + tremble(y, 0, g) * (1 - t), y]);
      avO.push([g.cx + s + tremble(y, 1.7, g) * (1 - t), y]);
    }
    groupe.appendChild(el("path", { d: chemin(avB), stroke: "url(#grad-bleu)", "stroke-width": epaisseur }));
    groupe.appendChild(el("path", { d: chemin(avO), stroke: "url(#grad-or)", "stroke-width": epaisseur }));

    /* 2) La tresse : x = cx ± A·sin(φ), période qui raccourcit avec le temps */
    var A0 = g.m ? 5 : 11;
    var P0 = g.m ? 150 : 260;
    var P1 = g.m ? 80 : 120;
    var phi = 0;
    var dessousB = [], dessousO = [], dessusB = [], dessusO = [];
    var segB = [], segO = [];
    var segActuel = 0;

    function finirSegment(j) {
      // j pair : le bleu passe dessus ; j impair : l’or passe dessus
      if (segB.length > 1) {
        if (j % 2 === 0) { dessusB.push(segB); dessousO.push(segO); }
        else { dessusO.push(segO); dessousB.push(segB); }
      }
    }

    for (var yy = g.yNoeud; yy <= g.H + pas; yy += pas) {
      var u = (yy - g.yNoeud) / Math.max(1, g.H - g.yNoeud);
      var P = P0 + (P1 - P0) * u;
      var A = A0 * lisse((yy - g.yNoeud) / (12 * g.R));
      var j = Math.floor((phi + Math.PI / 2) / Math.PI);
      var pb = [g.cx + A * Math.sin(phi), yy];
      var po = [g.cx - A * Math.sin(phi), yy];
      if (j !== segActuel) {
        segB.push(pb); segO.push(po);
        finirSegment(segActuel);
        segB = [pb]; segO = [po];
        segActuel = j;
      } else {
        segB.push(pb); segO.push(po);
      }
      phi += (2 * Math.PI * pas) / P;
    }
    finirSegment(segActuel);

    function multi(liste) { return liste.map(chemin).join(""); }
    var halo = dessusB.concat(dessusO);
    groupe.appendChild(el("path", { d: multi(dessousB), stroke: C.bleu, "stroke-width": epaisseur }));
    groupe.appendChild(el("path", { d: multi(dessousO), stroke: C.or, "stroke-width": epaisseur }));
    groupe.appendChild(el("path", { d: multi(halo), stroke: C.papier, "stroke-width": epaisseur + 5 }));
    groupe.appendChild(el("path", { d: multi(dessusB), stroke: C.bleu, "stroke-width": epaisseur }));
    groupe.appendChild(el("path", { d: multi(dessusO), stroke: C.or, "stroke-width": epaisseur }));

    dessinerAccueil();
    majDefilement();
  }

  /* Les deux fils arrivent de l’ouest (France) et de l’est (Allemagne) */
  function dessinerAccueil() {
    if (!accueil || !accueilSvg || !geo) return;
    var W = accueil.clientWidth;
    var H = accueil.clientHeight;
    var g = geo;
    var yLigne = H - (g.m ? 3.2 : 4.5) * g.R;
    var xb = g.cx - g.D;
    var xo = g.cx + g.D;
    var e = g.m ? 3 : 4;
    var cle = [W, H, Math.round(g.cx), Math.round(g.D), g.R].join(",");
    if (accueilSvg.dataset.cle === cle) return; /* rien n’a changé : ne pas couper l’animation d’entrée */
    accueilSvg.dataset.cle = cle;
    accueilSvg.setAttribute("viewBox", "0 0 " + W + " " + H);
    accueilSvg.innerHTML = "";
    var rayon = Math.min(5 * g.R, H - yLigne);
    var db = "M-20 " + yLigne + " L" + (xb - rayon) + " " + yLigne + " Q" + xb + " " + yLigne + " " + xb + " " + (yLigne + rayon) + " L" + xb + " " + (H + 2);
    var dor = "M" + (W + 20) + " " + yLigne + " L" + (xo + rayon) + " " + yLigne + " Q" + xo + " " + yLigne + " " + xo + " " + (yLigne + rayon) + " L" + xo + " " + (H + 2);
    [[db, C.bleu], [dor, C.or]].forEach(function (x, i) {
      var p = el("path", { d: x[0], stroke: x[1], "stroke-width": e });
      accueilSvg.appendChild(p);
      if (!reduit && !accueilSvg.dataset.anime) {
        var L = p.getTotalLength();
        p.style.strokeDasharray = L;
        p.style.strokeDashoffset = L;
        p.getBoundingClientRect();
        p.style.transition = "stroke-dashoffset 1.6s cubic-bezier(.45,0,.2,1) " + (0.15 + i * 0.12) + "s";
        p.style.strokeDashoffset = 0;
      }
    });
    accueilSvg.dataset.anime = "1";
  }

  /* Le fil se déroule jusqu’aux deux tiers de l’écran */
  function majDefilement() {
    rafPrevu = false;
    if (!geo || !clipRect) return;
    var haut = frise.getBoundingClientRect().top;
    var bas = reduit ? geo.H : Math.max(0, Math.min(geo.H, window.innerHeight * 0.68 - haut));
    clipRect.setAttribute("height", bas);
    var perles = frise.querySelectorAll(".evt__perle");
    for (var i = 0; i < perles.length; i++) {
      var p = perles[i];
      var y = p.getBoundingClientRect().top - haut + p.offsetHeight / 2;
      p.classList.toggle("evt__perle--atteinte", reduit || y <= bas + 4);
    }
  }

  function planifier() {
    if (rafPrevu) return;
    rafPrevu = true;
    window.requestAnimationFrame(majDefilement);
  }

  var minuterie = null;
  function redessinerBientot() {
    clearTimeout(minuterie);
    minuterie = setTimeout(dessiner, 120);
  }

  function init(opts) {
    frise = opts.frise;
    svg = opts.svg;
    accueil = opts.accueil;
    accueilSvg = opts.accueilSvg;
    document.documentElement.classList.add("fil-actif");
    dessiner();
    window.addEventListener("scroll", planifier, { passive: true });
    window.addEventListener("resize", redessinerBientot);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(dessiner);
    if (window.ResizeObserver) new ResizeObserver(redessinerBientot).observe(frise);
  }

  window.FresqueFil = { init: init, redessiner: dessiner };
})();
