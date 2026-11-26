/* Application principale : construit la frise à partir de data/fresque.js,
   gère la fiche détaillée (et le mode présentation), la règle du temps,
   la navigation, la section « Vos réponses », les sources, l’impression
   et le changement de langue (allemand / français). */
(function () {
  "use strict";

  var D = window.FRESQUE;
  var O = window.FresqueOutils;
  var LG = window.FresqueLangue;
  var Qs = window.FresqueQuestions;
  var S = window.FresqueStockage;
  var h = O.h, L = O.L, T = O.T;

  var tries = O.evenementsTries();
  var indexParId = {};
  tries.forEach(function (e, i) { indexParId[e.id] = i; });

  var fiche = document.getElementById("fiche");
  var ficheContenu = document.getElementById("fiche-contenu");
  var indexCourant = 0;
  var indexOuverture = -1;
  var declencheur = null;
  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function vider(el) { while (el.firstChild) el.removeChild(el.firstChild); }

  /* ============ Textes fixes de la page (attributs data-i18n) ============ */
  function traduirePage() {
    document.title = T("page.titre");
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", T("page.description"));
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = O.typo(T(el.getAttribute("data-i18n"))); });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) { el.innerHTML = T(el.getAttribute("data-i18n-html")); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", T(el.getAttribute("data-i18n-aria"))); });
    document.getElementById("sous-titre").textContent = O.typo(L(D.sousTitre));
    document.querySelectorAll("[data-langue]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-langue") === LG.actuelle() ? "true" : "false");
    });
    var apercu = document.getElementById("lien-apercu");
    if (apercu) apercu.setAttribute("href", "imprimer.html?lang=" + LG.actuelle());
    majBoutonPleinEcran();
  }

  /* ============ Navigation ============ */
  function construireNav() {
    var nav = document.getElementById("nav-principale");
    vider(nav);
    D.phases.forEach(function (p) {
      nav.appendChild(h("a", { class: "nav-phase", href: "#phase-" + p.id, title: L(p.titre), "data-cible": "phase-" + p.id }, [p.periode]));
    });
    nav.appendChild(h("span", { class: "nav-sep", "aria-hidden": "true" }));
    [["reponses", "nav.reponses"], ["sources", "nav.sources"]].forEach(function (x) {
      nav.appendChild(h("a", { href: "#" + x[0], "data-cible": x[0] }, [T(x[1])]));
    });

    var menu = document.getElementById("menu-mobile");
    vider(menu);
    D.phases.forEach(function (p) {
      menu.appendChild(h("a", { href: "#phase-" + p.id }, [h("span", { texte: L(p.titre) }), h("span", { texte: p.periode })]));
    });
    menu.appendChild(h("a", { href: "#reponses" }, [h("span", { texte: T("nav.reponses") }), h("span")]));
    menu.appendChild(h("a", { href: "#sources" }, [h("span", { texte: T("nav.sources") }), h("span")]));
    menu.appendChild(h("button", { class: "bouton", type: "button", "data-action": "presenter" }, [O.icone("presentation"), T("presentation.lancer")]));
  }

  function basculerMenu(ouvrir) {
    var menu = document.getElementById("menu-mobile");
    var btn = document.querySelector(".btn-menu");
    if (ouvrir === undefined) ouvrir = menu.hidden;
    menu.hidden = !ouvrir;
    btn.setAttribute("aria-expanded", ouvrir ? "true" : "false");
  }

  /* ============ Frise ============ */
  function construireFrise() {
    var frise = document.getElementById("frise");
    frise.querySelectorAll(".phase").forEach(function (s) { s.remove(); });
    var alterne = 0;
    D.phases.forEach(function (p) {
      var evts = tries.filter(function (e) { return e.phase === p.id; });
      if (!evts.length) return;
      var avant = p.id === "avant";
      var section = h("section", { class: "phase phase--" + p.id, id: "phase-" + p.id, "aria-labelledby": "titre-" + p.id });
      section.appendChild(h("header", { class: "phase__tete" }, [
        h("span", { class: "phase__periode", texte: p.periode }),
        h("h2", { class: "phase__titre", id: "titre-" + p.id, texte: L(p.titre) }),
        h("p", { class: "phase__intro", texte: L(p.intro) })
      ]));
      var ol = h("ol", { class: "evts" });
      evts.forEach(function (e) {
        ol.appendChild(carteEvenement(e, avant ? "avant" : (alterne++ % 2 ? "droite" : "gauche")));
      });
      section.appendChild(ol);
      frise.appendChild(section);
    });
  }

  function blocAnnee(e, classe) {
    var jm = O.jourMois(e);
    return h("div", { class: classe, "aria-hidden": "true" }, [
      jm ? h("span", { class: "evt__jour", texte: jm }) : null,
      h("span", { class: "evt__annee" }, [String(e.annee), e.fin ? h("span", { class: "evt__fin", texte: "–" + e.fin }) : null])
    ]);
  }

  function carteEvenement(e, cote) {
    var meta = [];
    if (e.hashtag) meta.push(h("span", { class: "hashtag", texte: e.hashtag }));

    var corps = h("div", { class: "evt__corps" }, [
      h("h3", { class: "evt__titre" }, [
        h("button", { class: "evt__ouvrir", type: "button", "data-ouvrir": e.id }, [
          h("span", { class: "visuellement-cache", texte: O.datePrefixe(e) }),
          L(e.titre)
        ])
      ]),
      h("p", { class: "evt__phrase", texte: L(e.phrase) }),
      meta.length ? h("div", { class: "evt__meta" }, meta) : null,
      e.question ? Qs.carte(e, ouvrirFiche) : null,
      h("div", { class: "evt__lire" }, [
        h("button", { class: "bouton", type: "button", "data-ouvrir": e.id }, [O.icone("book-marked"), T("lire.fiche")])
      ])
    ]);

    var cl = "evt evt--" + cote + (e.fort ? " evt--fort" : "") + (e.conflit ? " evt--conflit" : "");
    return h("li", { class: cl, id: "evt-" + e.id, "data-id": e.id }, [
      blocAnnee(e, "evt__date"),
      h("span", { class: "evt__perle", "aria-hidden": "true" }, [O.icone(e.icone || "map-pin")]),
      corps
    ]);
  }

  /* ============ Règle du temps (bas de l’écran) ============ */
  var points = [];
  var xs = [];
  var pisteRegle = document.getElementById("regle-piste");

  /* Zones cliquables : jamais plus larges que l’écart avec les voisins */
  function ajusterCibles() {
    var Lg = pisteRegle.getBoundingClientRect().width;
    points.forEach(function (b, i) {
      var g = Math.min(i ? (xs[i] - xs[i - 1]) * Lg : 99, i < xs.length - 1 ? (xs[i + 1] - xs[i]) * Lg : 99);
      var w = Math.max(8, Math.min(24, g));
      b.style.width = w + "px";
      b.style.marginLeft = (-w / 2) + "px";
    });
  }
  window.addEventListener("resize", ajusterCibles);

  function construireRegle() {
    var piste = pisteRegle;
    piste.querySelectorAll(".regle__point, .regle__annee, .regle__bulle").forEach(function (n) { n.remove(); });
    points = [];
    var COUPE = 0.14;
    var debut = tries[0].annee, fin = Math.max(2026, tries[tries.length - 1].annee);
    function pos(a) {
      if (a < 1950) return COUPE * (a - debut) / (1950 - debut);
      return COUPE + (1 - COUPE) * (a - 1950) / (fin - 1950);
    }
    piste.style.setProperty("--coupe", (COUPE * 100) + "%");

    xs = tries.map(function (e) { return pos(e.annee); });
    var MIN = 0.011;
    for (var i = 1; i < xs.length; i++) if (xs[i] - xs[i - 1] < MIN) xs[i] = xs[i - 1] + MIN;
    var depasse = xs[xs.length - 1] - 1;
    if (depasse > 0) xs = xs.map(function (x, j) { return x - depasse * (j / (xs.length - 1)); });

    var bulle = h("span", { class: "regle__bulle", "aria-hidden": "true" });
    piste.appendChild(bulle);

    tries.forEach(function (e, i) {
      var etiquette = O.datePrefixe(e) + L(e.titre);
      var cl = "regle__point" + (e.phase === "avant" ? " regle__point--avant" : "") + (e.fort ? " regle__point--fort" : "");
      var b = h("button", { class: cl, type: "button", style: "left:" + (xs[i] * 100).toFixed(2) + "%", "aria-label": etiquette });
      function montrer() {
        bulle.textContent = etiquette;
        bulle.style.left = (xs[i] * 100) + "%";
        var r = piste.getBoundingClientRect();
        var largeur = bulle.offsetWidth;
        var x = xs[i] * r.width;
        var decal = Math.min(0, r.width - (x + largeur / 2)) + Math.max(0, largeur / 2 - x);
        bulle.style.transform = "translateX(calc(-50% + " + decal + "px))";
        bulle.classList.add("regle__bulle--visible");
      }
      function cacher() { bulle.classList.remove("regle__bulle--visible"); }
      b.addEventListener("mouseenter", montrer);
      b.addEventListener("focus", montrer);
      b.addEventListener("mouseleave", cacher);
      b.addEventListener("blur", cacher);
      b.addEventListener("click", function () { allerA(e.id); });
      piste.appendChild(b);
      points.push(b);
    });
    ajusterCibles();

    var annees = D.phases.map(function (p) { return parseInt(p.periode, 10); }).concat([fin]);
    annees.forEach(function (a) {
      piste.appendChild(h("span", { class: "regle__annee", style: "left:" + (pos(a) * 100).toFixed(2) + "%", texte: String(a) }));
    });
  }

  function allerA(id) {
    var cible = document.getElementById("evt-" + id);
    if (!cible) return;
    cible.scrollIntoView({ behavior: reduit ? "auto" : "smooth", block: "center" });
    var titre = cible.querySelector(".evt__ouvrir");
    if (titre) setTimeout(function () { titre.focus({ preventScroll: true }); }, 450);
  }

  /* ============ Suivi du défilement (règle + menu) ============ */
  var evtElements = [];
  var navLiens = [];
  var raf = false;
  function suivreDefilement() {
    raf = false;
    var milieu = window.innerHeight / 2;
    var meilleur = -1, distance = Infinity;
    for (var i = 0; i < evtElements.length; i++) {
      var r = evtElements[i].getBoundingClientRect();
      var c = r.top + Math.min(r.height, 200) / 2;
      var d = Math.abs(c - milieu);
      if (d < distance) { distance = d; meilleur = i; }
    }
    points.forEach(function (p, i) { p.setAttribute("aria-current", i === meilleur && distance < window.innerHeight ? "true" : "false"); });

    var accueil = document.querySelector(".accueil");
    var regle = document.getElementById("regle");
    regle.classList.toggle("regle--cachee", accueil.getBoundingClientRect().bottom > window.innerHeight * 0.55);

    navLiens.forEach(function (a) {
      var t = document.getElementById(a.getAttribute("data-cible"));
      if (!t) return;
      var r = t.getBoundingClientRect();
      a.setAttribute("aria-current", r.top <= milieu && r.bottom > milieu ? "true" : "false");
    });
  }
  function planifierSuivi() { if (!raf) { raf = true; requestAnimationFrame(suivreDefilement); } }

  /* ============ Sources ============ */
  /* Langue d’une source, indiquée seulement si elle diffère de la langue du site */
  function mentionLangue(s) {
    var l = s.langue || "fr";
    return l === LG.actuelle() ? "" : ", " + T("langue." + l);
  }
  function lienSource(s) {
    var langue = s.langue === "bilingue" ? LG.actuelle() : (s.langue || "fr");
    var titre = L(s.titre);
    return h("span", null, [
      s.url ? h("a", { href: s.url, target: "_blank", rel: "noopener", lang: langue }, [titre]) : h("span", { lang: langue }, [titre]),
      " ", h("span", { class: "editeur", texte: "– " + L(s.editeur) + mentionLangue(s) })
    ]);
  }

  function sourcesDe(e) {
    var items = (e.sources || []).map(O.sourceParId).filter(Boolean).map(function (s) {
      return h("li", null, [lienSource(s)]);
    });
    if (!items.length) return null;
    return h("section", { class: "fiche__bloc fiche__sources" }, [h("h3", { texte: T("fiche.sources") }), h("ul", null, items)]);
  }

  function construireSources() {
    var zone = document.getElementById("sources-liste");
    vider(zone);
    tries.forEach(function (e) {
      var srcs = (e.sources || []).map(O.sourceParId).filter(Boolean);
      if (!srcs.length) return;
      zone.appendChild(h("div", { class: "sources__groupe" }, [
        h("h3", null, [h("span", { class: "annee", texte: O.dateTexte(e) }), L(e.titre)]),
        h("ul", null, srcs.map(function (s) { return h("li", null, [lienSource(s)]); }))
      ]));
    });
  }

  /* ============ Fiche détaillée / présentation ============ */
  function rendreFiche() {
    var e = tries[indexCourant];
    var p = O.phaseParId(e.phase);
    fiche.classList.toggle("fiche--fort", !!e.fort);
    document.getElementById("fiche-phase").textContent = L(p.titre) + " (" + p.periode + ")";
    document.getElementById("fiche-position").textContent = (indexCourant + 1) + " / " + tries.length;

    var jm = O.jourMois(e);
    vider(ficheContenu);
    ficheContenu.appendChild(h("div", { class: "fiche__cote" }, [
      h("div", { class: "fiche__perle", "aria-hidden": "true" }, [O.icone(e.icone || "map-pin")]),
      h("div", null, [
        jm ? h("span", { class: "fiche__jour", texte: jm }) : null,
        h("span", { class: "fiche__annee" }, [String(e.annee), e.fin ? h("span", { class: "evt__fin", texte: "–" + e.fin }) : null]),
        e.lieu ? h("span", { class: "fiche__lieu", texte: L(e.lieu) }) : null
      ])
    ]));
    ficheContenu.appendChild(h("div", { class: "fiche__principal" }, [
      h("h2", { class: "fiche__titre", id: "fiche-titre" }, [h("span", { class: "visuellement-cache", texte: O.datePrefixe(e) }), L(e.titre)]),
      h("p", { class: "fiche__phrase", texte: L(e.phrase) }),
      h("section", { class: "fiche__bloc" }, [h("h3", { texte: T("fiche.passe") }), h("p", { texte: L(e.texte) })]),
      h("section", { class: "fiche__bloc" }, [h("h3", { texte: T("fiche.pourquoi") }), h("p", { texte: L(e.pourquoi) })]),
      e.note ? h("aside", { class: "fiche__note" }, [h("h3", null, [O.icone("info"), T("fiche.savoir")]), h("p", { texte: L(e.note) })]) : null,
      e.question ? Qs.fiche(e) : null,
      sourcesDe(e)
    ]));

    document.getElementById("fiche-defile").scrollTop = 0;
    var prec = fiche.querySelector('[data-fiche="prec"]');
    var suiv = fiche.querySelector('[data-fiche="suiv"]');
    var actif = document.activeElement;
    prec.disabled = indexCourant === 0;
    suiv.disabled = indexCourant === tries.length - 1;
    /* Le bouton désactivé perdrait le focus : on le donne à l’autre bouton */
    if (actif === prec && prec.disabled) suiv.focus();
    else if (actif === suiv && suiv.disabled) prec.focus();
  }

  function ouvrirFiche(id, versQuestion) {
    if (indexParId[id] === undefined) return;
    indexCourant = indexParId[id];
    if (!fiche.open) {
      declencheur = document.activeElement;
      indexOuverture = indexCourant;
      fiche.showModal();
    }
    rendreFiche();
    if (versQuestion) {
      var q = ficheContenu.querySelector(".fiche__question");
      if (q) {
        q.scrollIntoView({ block: "start" });
        var champ = q.querySelector("input, .sondage__option, a");
        if (champ) champ.focus({ preventScroll: true });
      }
    } else {
      fiche.querySelector('[data-fiche="fermer"]').focus({ preventScroll: true });
    }
  }

  function deplacer(sens) {
    var n = indexCourant + sens;
    if (n < 0 || n >= tries.length) return;
    indexCourant = n;
    rendreFiche();
  }

  /* Un <dialog> ne peut pas passer lui-même en plein écran : c’est la page entière qui y passe */
  var racinePE = document.documentElement;
  function pleinEcranActif() { return document.fullscreenElement === racinePE; }
  function basculerPleinEcran(force) {
    var vouloir = force === undefined ? !pleinEcranActif() : force;
    if (vouloir && !pleinEcranActif() && racinePE.requestFullscreen) racinePE.requestFullscreen().catch(function () {});
    if (!vouloir && document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
  }
  function majBoutonPleinEcran() {
    var b = fiche.querySelector('[data-fiche="plein-ecran"]');
    b.querySelector("span").textContent = T(pleinEcranActif() ? "fiche.quitterPleinEcran" : "fiche.pleinEcran");
    b.querySelector("svg").innerHTML = (window.FRESQUE_ICONES || {})[pleinEcranActif() ? "minimize" : "maximize"];
  }
  document.addEventListener("fullscreenchange", majBoutonPleinEcran);

  function initFiche() {
    if (!document.fullscreenEnabled) fiche.querySelector('[data-fiche="plein-ecran"]').hidden = true;
    fiche.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-fiche]");
      if (ev.target === fiche) { fiche.close(); return; } // clic sur le fond
      if (!b) return;
      var a = b.getAttribute("data-fiche");
      if (a === "fermer") fiche.close();
      else if (a === "prec") deplacer(-1);
      else if (a === "suiv") deplacer(1);
      else if (a === "plein-ecran") basculerPleinEcran();
    });
    document.addEventListener("keydown", function (ev) {
      if (!fiche.open) return;
      if (ev.target.closest && ev.target.closest("input, textarea, select")) return;
      if (ev.key === "ArrowRight" || ev.key === "PageDown") { ev.preventDefault(); deplacer(1); }
      else if (ev.key === "ArrowLeft" || ev.key === "PageUp") { ev.preventDefault(); deplacer(-1); }
    });
    fiche.addEventListener("close", function () {
      basculerPleinEcran(false);
      /* Fiche fermée sans changer d’événement : retour au bouton qui l’a ouverte */
      if (indexCourant === indexOuverture && declencheur && declencheur.isConnected && declencheur.focus) {
        declencheur.focus();
        return;
      }
      var e = tries[indexCourant];
      var cible = document.getElementById("evt-" + e.id);
      if (cible) {
        cible.scrollIntoView({ block: "center" });
        var t = cible.querySelector(".evt__ouvrir");
        if (t) t.focus({ preventScroll: true });
      } else if (declencheur && declencheur.focus) {
        declencheur.focus({ preventScroll: true });
      }
    });
  }

  function presenter() {
    basculerMenu(false);
    ouvrirFiche(tries[0].id);
    basculerPleinEcran(true);
  }

  /* ============ Vos réponses ============ */
  function construireReponses() {
    var grille = document.getElementById("reponses-grille");
    vider(grille);
    tries.forEach(function (e) {
      var q = e.question;
      if (!q || ["sondage", "reponse-et-saisie", "idees", "couples"].indexOf(q.type) < 0) return;
      var contenu;
      if (q.type === "sondage") {
        contenu = Qs.sondage(q);
      } else {
        var vide = h("p", { class: "vide", texte: T("reponses.vide") });
        var liste = Qs.listeTextes(q.id, true);
        Qs.suivre(vide, function () { vide.hidden = S.textes(q.id).length > 0; });
        contenu = h("div", null, [vide, liste]);
      }
      grille.appendChild(h("article", { class: "carte-reponse" }, [
        h("h3", { texte: L(q.texte) }),
        h("p", { class: "question__aide", texte: O.datePrefixe(e) + L(e.titre) }),
        contenu,
        h("button", { class: "bouton lien-fiche", type: "button", "data-ouvrir": e.id, "data-question": "1" }, [O.icone("message-circle-heart"), T("reponses.repondre")])
      ]));
    });
  }

  /* ============ Impression ============ */
  var conteneurAffiche = document.getElementById("affiche-conteneur");
  function preparerAffiche() { window.FresqueAffiche.rendre(conteneurAffiche, { format: "A3", avecSources: true }); }
  function imprimer() {
    basculerMenu(false);
    preparerAffiche();
    var pret = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    pret.then(function () { window.print(); });
  }
  window.addEventListener("beforeprint", preparerAffiche);

  /* ============ Construction (et reconstruction au changement de langue) ============ */
  function rendreTout() {
    traduirePage();
    construireNav();
    construireFrise();
    construireRegle();
    construireReponses();
    construireSources();
    preparerAffiche();
    O.remplirIcones(document);
    evtElements = Array.prototype.slice.call(document.querySelectorAll(".evt"));
    navLiens = Array.prototype.slice.call(document.querySelectorAll(".nav-principale a[data-cible]"));
    suivreDefilement();
  }

  /* Repère visible avant le changement de langue, pour garder la même position */
  function repereVisible() {
    var haut = (document.querySelector(".entete") || { offsetHeight: 0 }).offsetHeight;
    var candidats = document.querySelectorAll(".evt, .phase__tete, .section, .accueil");
    for (var i = 0; i < candidats.length; i++) {
      var r = candidats[i].getBoundingClientRect();
      if (r.bottom > haut + 10) {
        var id = candidats[i].id || (candidats[i].closest("[id]") || {}).id;
        if (id) return { id: id, haut: r.top };
      }
    }
    return null;
  }

  function changerLangue(l) {
    if (l === LG.actuelle()) return;
    var repere = repereVisible();
    /* Fiche ouverte : garder le texte déjà tapé et la position de lecture */
    var defile = document.getElementById("fiche-defile");
    var brouillons = fiche.open ? [].map.call(defile.querySelectorAll(".saisie input, .saisie textarea"), function (c) { return c.value; }) : [];
    var hautFiche = defile.scrollTop;
    LG.definir(l);
    rendreTout();
    if (fiche.open) {
      rendreFiche();
      [].forEach.call(defile.querySelectorAll(".saisie input, .saisie textarea"), function (c, i) { if (brouillons[i]) c.value = brouillons[i]; });
      defile.scrollTop = hautFiche;
    }
    if (window.FresqueFil) window.FresqueFil.redessiner();
    if (repere) {
      var el = document.getElementById(repere.id);
      if (el) window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top - repere.haut);
    }
  }

  /* ============ Actions globales ============ */
  document.getElementById("menu-mobile").addEventListener("click", function (ev) { if (ev.target.closest("a")) basculerMenu(false); });
  document.addEventListener("click", function (ev) {
    if (!ev.target.closest("#menu-mobile, .btn-menu")) basculerMenu(false);
    var langue = ev.target.closest("[data-langue]");
    if (langue) { changerLangue(langue.getAttribute("data-langue")); return; }
    var ouvrir = ev.target.closest("[data-ouvrir]");
    if (ouvrir) { ouvrirFiche(ouvrir.getAttribute("data-ouvrir"), ouvrir.hasAttribute("data-question")); return; }
    var b = ev.target.closest("[data-action]");
    if (!b) return;
    var a = b.getAttribute("data-action");
    if (a === "presenter") presenter();
    else if (a === "imprimer") imprimer();
    else if (a === "menu") basculerMenu();
    else if (a === "effacer-reponses") {
      if (window.confirm(T("reponses.confirmer"))) S.toutEffacer();
    }
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") {
      var menu = document.getElementById("menu-mobile");
      if (!menu.hidden) {
        if (menu.contains(document.activeElement)) document.querySelector(".btn-menu").focus();
        basculerMenu(false);
      }
    }
  });

  /* ============ Démarrage ============ */
  initFiche();
  rendreTout();
  window.addEventListener("scroll", planifierSuivi, { passive: true });
  window.addEventListener("resize", planifierSuivi);

  window.FresqueFil.init({
    frise: document.getElementById("frise"),
    svg: document.getElementById("fil"),
    accueil: document.querySelector(".accueil"),
    accueilSvg: document.getElementById("accueil-fils")
  });

  if (location.hash.length > 1) {
    var cible = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (cible) cible.scrollIntoView();
  }
})();
