/* Affiche imprimable (vue d’ensemble), générée depuis les mêmes
   données que le site. Format A3 paysage (option A4), une colonne
   par période, lecture de gauche à droite puis de haut en bas. */
(function () {
  "use strict";

  var O = window.FresqueOutils;
  var D = window.FRESQUE;
  var h = O.h, L = O.L, T = O.T;
  var LG = window.FresqueLangue;
  var NS = O.NS;

  function el(nom, attrs) {
    var e = document.createElementNS(NS, nom);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  /* Les deux fils, en bandeau horizontal au-dessus des colonnes */
  function bandeauFils(partAvant) {
    var W = 1000, Hh = 36, mid = Hh / 2;
    var svg = el("svg", { class: "affiche__fils", viewBox: "0 0 " + W + " " + Hh, preserveAspectRatio: "none", "aria-hidden": "true" });
    var xNoeud = W * partAvant;
    var b = [], o = [];
    var phi = 0;
    for (var x = 0; x <= W; x += 2) {
      var yb, yo;
      if (x < xNoeud) {
        var t = Math.max(0, (x - (xNoeud - 60)) / 60);
        t = t * t * (3 - 2 * t);
        var s = 11 * (1 - t);
        var tr = (1 - t) * 0.9 * Math.sin(x / 4.3);
        yb = mid - s + tr; yo = mid + s - tr;
      } else {
        var u = (x - xNoeud) / (W - xNoeud);
        var P = 70 - 30 * u;
        var A = 7 * Math.min(1, (x - xNoeud) / 30);
        yb = mid + A * Math.sin(phi); yo = mid - A * Math.sin(phi);
        phi += (2 * Math.PI * 2) / P;
      }
      b.push(x + " " + yb.toFixed(2));
      o.push(x + " " + yo.toFixed(2));
    }
    svg.appendChild(el("path", { d: "M" + o.join("L"), stroke: "#e3ac12", "stroke-width": 2.2, fill: "none", "vector-effect": "non-scaling-stroke" }));
    svg.appendChild(el("path", { d: "M" + b.join("L"), stroke: "#2445a6", "stroke-width": 2.2, fill: "none", "vector-effect": "non-scaling-stroke" }));
    return svg;
  }

  function evenementsParPhase() {
    var tries = O.evenementsTries();
    return D.phases.map(function (p) {
      return { phase: p, evts: tries.filter(function (e) { return e.phase === p.id; }) };
    }).filter(function (g) { return g.evts.length; });
  }

  function pageFresque() {
    var groupes = evenementsParPhase();
    var poids = groupes.map(function (g) { return g.phase.id === "avant" ? 3.1 : Math.max(3, g.evts.length * 0.42 + 1.7); });
    var total = poids.reduce(function (a, b) { return a + b; }, 0);

    var colonnes = h("div", { class: "affiche__colonnes", style: "grid-template-columns:" + poids.map(function (p) { return p + "fr"; }).join(" ") });
    groupes.forEach(function (g) {
      colonnes.appendChild(h("section", { class: "affiche__phase" + (g.phase.id === "avant" ? " affiche__phase--avant" : "") }, [
        h("h2", { class: "affiche__phase-titre" }, [
          h("span", { class: "affiche__periode", texte: g.phase.periode }),
          h("span", { texte: L(g.phase.titre) })
        ]),
        h("ol", { class: "affiche__evts" }, g.evts.map(function (e) {
          var cl = "affiche__evt" + (e.fort ? " affiche__evt--fort" : "");
          return h("li", { class: cl }, [
            h("p", { class: "affiche__date", texte: O.dateTexte(e) }),
            h("h3", { class: "affiche__evt-titre", texte: L(e.titre) }),
            h("p", { class: "affiche__phrase", texte: L(e.phrase) })
          ]);
        }))
      ]));
    });

    var partAvant = groupes.length && groupes[0].phase.id === "avant" ? poids[0] / total : 0.15;

    return h("div", { class: "affiche__page" }, [
      h("header", { class: "affiche__tete" }, [
        h("div", null, [
          h("h1", { class: "affiche__titre", texte: L(D.titre) }),
          h("p", { class: "affiche__sous-titre", texte: L(D.sousTitre) })
        ]),
        h("div", { class: "affiche__tete-droite" }, [
          h("ul", { class: "affiche__legende" }, [
            h("li", null, [h("i", { class: "affiche__trait affiche__trait--bleu" }), T("affiche.france")]),
            h("li", null, [h("i", { class: "affiche__trait affiche__trait--or" }), T("affiche.allemagne")]),
            h("li", null, [h("i", { class: "affiche__point affiche__point--fort" }), T("affiche.fort")])
          ]),
          blocQr()
        ])
      ]),
      bandeauFils(partAvant),
      colonnes,
      h("footer", { class: "affiche__pied" }, [
        h("span", { texte: T("affiche.pied1") }),
        h("span", { texte: T("affiche.pied2") })
      ])
    ]);
  }

  function pageSources() {
    var tries = O.evenementsTries();
    var utilisees = {};
    var groupes = [];
    tries.forEach(function (e) {
      var srcs = (e.sources || []).map(O.sourceParId).filter(Boolean);
      if (!srcs.length) return;
      groupes.push({ e: e, srcs: srcs });
      srcs.forEach(function (s) { utilisees[s.id] = true; });
    });
    return h("div", { class: "affiche__page affiche__page--sources" }, [
      h("header", { class: "affiche__tete affiche__tete--sources" }, [
        h("h1", { class: "affiche__titre", texte: T("sources.titre") }),
        h("p", { class: "affiche__sous-titre", texte: L(D.titre) })
      ]),
      h("div", { class: "affiche__sources" }, [
        groupes.map(function (g) {
          return h("div", { class: "affiche__source-groupe" }, [
            h("h3", null, [h("span", { class: "affiche__source-annee", texte: String(g.e.annee) + " " }), L(g.e.titre)]),
            h("ul", null, g.srcs.map(function (s) {
              return h("li", null, [citation(s), " ", h("span", { class: "affiche__url", texte: s.url })]);
            }))
          ]);
        })
      ])
    ]);
  }

  /* « Éditeur : « Titre » (en allemand). » / „Herausgeber: „Titel“ (auf Französisch).“ */
  function citation(s) {
    var fr = LG.actuelle() === "fr";
    var langue = s.langue || "fr";
    var mention = langue === LG.actuelle() ? "" : " (" + T("langue." + langue) + ")";
    /* le titre garde sa langue d’origine (lecteurs d’écran, typographie) */
    var titre = h("span", { lang: langue === "bilingue" ? LG.actuelle() : langue }, [L(s.titre)]);
    return fr
      ? [L(s.editeur) + " : « ", titre, " »" + mention + "."]
      : [L(s.editeur) + ": „", titre, "“" + mention + "."];
  }

  /* QR code vers le site (si data/qrcode.js existe, après la mise en ligne) */
  function blocQr() {
    var Q = window.FRESQUE_QR;
    if (!Q || !Q.svg || !Q.url) return null;
    var boite = h("div", { class: "affiche__qr" }, [
      h("div", { class: "affiche__qr-code" }),
      h("p", { class: "affiche__qr-texte" }, [h("strong", { texte: T("affiche.qr") })])
    ]);
    boite.firstChild.innerHTML = Q.svg;
    return boite;
  }

  /* format : "A3" ou "A4" ; avecSources : booléen */
  function rendre(conteneur, opts) {
    opts = opts || {};
    var format = opts.format || "A3";
    conteneur.innerHTML = "";
    var affiche = h("div", { class: "affiche", "data-format": format });
    affiche.appendChild(pageFresque());
    if (opts.avecSources !== false) affiche.appendChild(pageSources());
    conteneur.appendChild(affiche);

    var style = document.getElementById("taille-page");
    if (!style) {
      style = document.createElement("style");
      style.id = "taille-page";
      document.head.appendChild(style);
    }
    style.textContent = "@page { size: " + format + " landscape; margin: 0; }";
    return affiche;
  }

  window.FresqueAffiche = { rendre: rendre };
})();
