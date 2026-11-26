/* Petits outils partagés (création d’éléments, icônes, dates, sources). */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var D = window.FRESQUE;
  var ICONES = window.FRESQUE_ICONES || {};

  /* Crée une icône SVG (Lucide) */
  function icone(nom, classe) {
    var svg = document.createElementNS(NS, "svg");
    preparerIcone(svg, nom);
    if (classe) svg.setAttribute("class", "icone " + classe);
    return svg;
  }

  function preparerIcone(svg, nom) {
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    if (!svg.getAttribute("class")) svg.setAttribute("class", "icone");
    svg.innerHTML = ICONES[nom] || "";
  }

  /* Remplit tous les <svg data-icone="…"> présents dans le HTML */
  function remplirIcones(racine) {
    (racine || document).querySelectorAll("svg[data-icone]").forEach(function (svg) {
      preparerIcone(svg, svg.getAttribute("data-icone"));
    });
  }

  /* Typographie : en français, espaces insécables avant : ; ? ! et dans « » ;
     dans les deux langues, les nombres « 76 000 » ne sont jamais coupés. */
  var NBSP = "\u00a0", FINE = "\u202f";
  var LG = window.FresqueLangue;
  /* « langue » : langue du texte (par défaut celle de la page) – un titre français
     garde sa typographie française même quand la page est en allemand. */
  function typo(t, langue) {
    t = String(t).replace(/(\d) (?=\d{3}(?!\d))/g, "$1" + FINE);
    var l = langue || (LG ? LG.actuelle() : "fr");
    if (l !== "fr") return t;
    return t
      .replace(/«\s*/g, "«" + NBSP)
      .replace(/\s*»/g, NBSP + "»")
      .replace(/\s+:(?=\s|$)/g, NBSP + ":")
      .replace(/\s+([;?!])/g, FINE + "$1");
  }
  /* Raccourcis de langue */
  function L(v) { return LG ? LG.L(v) : (v && typeof v === "object" && "fr" in v ? v.fr : v); }
  function T(cle, vars) { return LG ? LG.T(cle, vars) : cle; }

  /* h("p", {class: "x"}, ["texte", autreElement]) */
  function h(balise, attributs, enfants) {
    var el = document.createElement(balise);
    var lg = attributs && attributs.lang;
    if (attributs) {
      Object.keys(attributs).forEach(function (cle) {
        var v = attributs[cle];
        if (v === null || v === undefined || v === false) return;
        if (cle === "class") el.className = v;
        else if (cle === "texte") el.textContent = typo(v, lg);
        else if (cle.slice(0, 2) === "on" && typeof v === "function") el.addEventListener(cle.slice(2), v);
        else if (v === true) el.setAttribute(cle, "");
        else el.setAttribute(cle, v);
      });
    }
    ajouter(el, enfants, lg);
    return el;
  }

  function ajouter(el, enfants, lg) {
    if (enfants === null || enfants === undefined || enfants === false) return;
    if (!Array.isArray(enfants)) enfants = [enfants];
    enfants.forEach(function (e) {
      if (e === null || e === undefined || e === false) return;
      if (Array.isArray(e)) ajouter(el, e, lg);
      else if (typeof e === "string" || typeof e === "number") el.appendChild(document.createTextNode(typo(e, lg)));
      else el.appendChild(e);
    });
  }

  /* Événements triés dans l’ordre chronologique */
  function evenementsTries() {
    return D.evenements
      .map(function (e, i) { return { e: e, i: i }; })
      .sort(function (a, b) {
        /* « tri » permet de placer un événement daté seulement par l’année
           au bon endroit dans l’année, sans afficher de date inventée */
        var da = (a.e.tri || a.e.date || String(a.e.annee));
        var db = (b.e.tri || b.e.date || String(b.e.annee));
        if (a.e.annee !== b.e.annee) return a.e.annee - b.e.annee;
        if (da !== db) return da < db ? -1 : 1;
        return a.i - b.i;
      })
      .map(function (x) { return x.e; });
  }

  function phaseParId(id) {
    for (var i = 0; i < D.phases.length; i++) if (D.phases[i].id === id) return D.phases[i];
    return null;
  }

  function sourceParId(id) {
    for (var i = 0; i < D.sources.length; i++) if (D.sources[i].id === id) return D.sources[i];
    return null;
  }

  /* Dates dans la langue courante (calculées à partir de la date ISO) */
  function dateTexte(evt) { return LG.dateTexte(evt); }
  function jourMois(evt) { return LG.jourMois(evt); }
  /* « 22 janvier 1963 : » (fr) / « 22. Januar 1963: » (de) */
  function datePrefixe(evt) { return dateTexte(evt) + (LG.actuelle() === "fr" ? " : " : ": "); }

  /* Nombre au format français : 1 234 ; pourcentage : 67 % */
  var ESPACE_FINE = " ";
  function pourcent(n) { return Math.round(n) + ESPACE_FINE + "%"; }

  function formatDateConsultation(iso) {
    if (!iso) return "";
    var mois = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
    var p = iso.split("-");
    if (p.length !== 3) return iso;
    return parseInt(p[2], 10) + " " + mois[parseInt(p[1], 10) - 1] + " " + p[0];
  }

  window.FresqueOutils = {
    NS: NS,
    icone: icone,
    remplirIcones: remplirIcones,
    h: h,
    typo: typo,
    evenementsTries: evenementsTries,
    phaseParId: phaseParId,
    sourceParId: sourceParId,
    jourMois: jourMois,
    dateTexte: dateTexte,
    datePrefixe: datePrefixe,
    L: L,
    T: T,
    pourcent: pourcent,
    formatDateConsultation: formatDateConsultation
  };
})();
