/* Questions interactives posées aux visiteurs.
   Deux affichages :
   - "carte" : version courte sur la frise
   - "fiche" : version complète dans la fiche détaillée */
(function () {
  "use strict";

  var O = window.FresqueOutils;
  var S = window.FresqueStockage;
  var h = O.h, L = O.L, T = O.T;

  /* Les blocs affichés se mettent à jour quand une réponse change */
  var blocs = [];
  S.surChangement(function () {
    blocs = blocs.filter(function (b) { return b.el.isConnected; });
    blocs.forEach(function (b) { b.maj(); });
  });
  function suivre(el, maj) { blocs.push({ el: el, maj: maj }); maj(); }

  var DOMAINES = ["politique", "sport", "culture"];

  /* Une option de sondage : { id, de, fr } (ou texte simple). Les votes sont
     comptés par id, donc les mêmes dans les deux langues. */
  function idOption(o) { return typeof o === "string" ? o : o.id; }

  /* ---------- Sondage ---------- */
  function sondage(q) {
    var groupe = h("div", { class: "sondage", role: "group", "aria-label": L(q.texte) });
    var total = h("p", { class: "sondage__total", "aria-live": "polite" });
    var boutons = q.options.map(function (opt) {
      var id = idOption(opt);
      var barre = h("span", { class: "sondage__barre", "aria-hidden": "true" });
      var compte = h("span", { class: "sondage__compte" });
      var b = h("button", {
        class: "sondage__option",
        type: "button",
        "aria-pressed": "false",
        onclick: function () { S.voter(q.id, id); }
      }, [barre, h("span", { class: "sondage__coche", "aria-hidden": "true" }, [O.icone("check")]), h("span", { texte: L(opt) }), compte]);
      b._barre = barre; b._compte = compte; b._opt = id;
      groupe.appendChild(b);
      return b;
    });
    var bloc = h("div", null, [groupe, total]);
    suivre(bloc, function () {
      var v = S.votes(q.id);
      var n = 0;
      q.options.forEach(function (o) { n += v[idOption(o)] || 0; });
      var choisi = S.choix(q.id);
      boutons.forEach(function (b) {
        var c = v[b._opt] || 0;
        var p = n ? (100 * c) / n : 0;
        b._barre.style.width = p + "%";
        b._compte.textContent = n ? c + " (" + O.pourcent(p) + ")" : "";
        b.setAttribute("aria-pressed", choisi === b._opt ? "true" : "false");
      });
      var opt = q.options.filter(function (o) { return idOption(o) === choisi; })[0];
      total.textContent = O.typo(opt ? T("sondage.choisi", { o: L(opt) }) : T("sondage.invitation"));
    });
    return bloc;
  }

  /* ---------- Saisie de texte + liste des réponses ---------- */
  function saisie(q, libelle, placeholder) {
    var idChamp = "champ-" + q.id + "-" + Math.random().toString(36).slice(2, 7);
    var champ = h("input", { id: idChamp, type: "text", maxlength: "240", placeholder: placeholder || "", autocomplete: "off" });
    var form = h("form", { class: "saisie" }, [
      h("label", { for: idChamp, texte: libelle }),
      h("div", { class: "saisie__ligne" }, [
        champ,
        h("button", { class: "bouton bouton--plein", type: "submit" }, [O.icone("send"), T("question.ajouter")])
      ])
    ]);
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (S.ajouterTexte(q.id, champ.value)) { champ.value = ""; champ.focus(); }
    });
    return h("div", null, [form, listeTextes(q.id, true)]);
  }

  function listeTextes(id, supprimable, max) {
    var ul = h("ul", { class: "contributions", "aria-live": "polite" });
    suivre(ul, function () {
      ul.innerHTML = "";
      var t = S.textes(id);
      (max ? t.slice(0, max) : t).forEach(function (r, i) {
        var li = h("li", null, [r.t]);
        if (supprimable) {
          li.appendChild(h("button", {
            class: "bouton bouton--discret",
            type: "button",
            style: "padding:0 0.2em;margin-left:0.35em;font-size:0.85em;vertical-align:middle",
            "aria-label": T("question.supprimer"),
            title: T("question.supprimerCourt"),
            onclick: function () {
              S.supprimerTexte(id, i);
              /* garder le focus : bouton suivant, sinon le champ de saisie */
              var reste = ul.querySelectorAll("button");
              var suivant = reste[Math.min(i, reste.length - 1)];
              var repli = ul.closest(".carte-reponse, .fiche__question");
              var champ = repli && repli.querySelector("input, .lien-fiche");
              if (suivant) suivant.focus();
              else if (champ) champ.focus();
            }
          }, [O.icone("x")]));
        }
        ul.appendChild(li);
      });
      ul.hidden = t.length === 0;
    });
    return ul;
  }

  /* ---------- Exemples de couples franco-allemands ---------- */
  function exemples(q) {
    if (!q.exemples || !q.exemples.length) return null;
    var parDomaine = {};
    q.exemples.forEach(function (ex) {
      (parDomaine[ex.domaine] = parDomaine[ex.domaine] || []).push(ex);
    });
    return h("div", { class: "exemples" }, DOMAINES.filter(function (d) { return parDomaine[d]; }).map(function (d) {
      return h("div", { class: "exemples__domaine" }, [
        h("h4", { texte: T("domaine." + d) }),
        h("ul", null, parDomaine[d].map(function (ex) {
          var periode = L(ex.periode);
          return h("li", null, [
            h("span", { class: "noms", texte: L(ex.noms) }), " ",
            periode ? h("span", { class: "periode", texte: "(" + periode + ")" }) : null,
            ex.texte ? h("div", { texte: L(ex.texte) }) : null
          ]);
        }))
      ]);
    }));
  }

  function lienBouton(lien) {
    return h("a", { class: "bouton", href: lien.url, target: "_blank", rel: "noopener" }, [O.icone("external-link"), L(lien.libelle)]);
  }

  /* ---------- Version complète (fiche) ---------- */
  function fiche(evt) {
    /* La fiche précédente vient d’être vidée : on oublie ses blocs détachés */
    blocs = blocs.filter(function (b) { return b.el.isConnected; });
    var q = evt.question;
    var tag = evt.hashtag ? h("span", { class: "hashtag", texte: evt.hashtag }) : null;
    var corps = [];
    var titre = h("p", { class: "question__texte", texte: L(q.texte) });

    switch (q.type) {
      case "reponse-et-saisie":
        corps.push(h("div", { class: "reponse-donnee" }, [h("strong", { texte: T("question.notreReponse") }), L(q.reponse)]));
        corps.push(saisie(q, L(q.invitation), L(q.placeholder)));
        break;
      case "lien":
        corps.push(h("div", { class: "info-question" }, [lienBouton(q.lien)]));
        break;
      case "info":
        corps.push(h("div", { class: "info-question" }, [
          h("p", { texte: L(q.info) }),
          q.lien ? lienBouton(q.lien) : null
        ]));
        break;
      case "sondage":
        corps.push(sondage(q));
        if (q.info) corps.push(h("div", { class: "info-question" }, [h("p", { texte: L(q.info) }), q.lien ? lienBouton(q.lien) : null]));
        break;
      case "idees":
        if (q.suggestions && q.suggestions.length) {
          corps.push(h("p", { class: "question__aide", texte: q.titreSuggestions ? L(q.titreSuggestions) : T("question.idees") }));
          corps.push(h("ul", { class: "suggestions" }, q.suggestions.map(function (s) { return h("li", { texte: L(s) }); })));
        }
        corps.push(saisie(q, T("question.votreIdee"), L(q.placeholder)));
        break;
      case "couples":
        corps.push(exemples(q));
        corps.push(saisie(q, T("question.autres"), L(q.placeholder)));
        break;
    }

    return h("section", { class: "question fiche__question", "aria-label": T("question.aria") }, [
      h("div", { class: "question__entete" }, [tag, titre]),
      corps
    ]);
  }

  /* ---------- Version courte (carte de la frise) ---------- */
  function carte(evt, ouvrirFiche) {
    var q = evt.question;
    var enfants = [h("p", { class: "evt__question-texte" }, [L(q.texte)])];
    if (q.type === "sondage") {
      enfants.push(sondage(q));
    } else if (q.type === "lien") {
      enfants.push(h("div", { style: "margin-top:0.6rem" }, [lienBouton(q.lien)]));
    } else {
      var libelle = T(q.type === "info" ? "question.enSavoirPlus" : (q.type === "reponse-et-saisie" ? "question.voirReponse" : "question.repondre"));
      enfants.push(h("div", { style: "margin-top:0.6rem" }, [
        h("button", { class: "bouton", type: "button", onclick: function () { ouvrirFiche(evt.id, true); } }, [O.icone("message-circle-heart"), libelle])
      ]));
    }
    return h("div", { class: "evt__question question" }, enfants);
  }

  window.FresqueQuestions = {
    fiche: fiche,
    carte: carte,
    sondage: sondage,
    listeTextes: listeTextes,
    suivre: suivre
  };
})();
