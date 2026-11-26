/* Enregistrement des réponses des visiteurs.
   Tout reste dans le navigateur (localStorage) : rien n’est envoyé
   sur Internet. Si le stockage est bloqué (navigation privée…),
   les réponses restent en mémoire pendant la visite. */
(function () {
  "use strict";

  var CLE = "fresque-franco-allemande-v1";
  var donnees = lire();
  var abonnes = [];

  function lire() {
    try {
      var brut = window.localStorage.getItem(CLE);
      var d = brut ? JSON.parse(brut) : null;
      if (d && typeof d === "object") return normaliser(d);
    } catch (e) { /* stockage indisponible */ }
    return normaliser({});
  }

  function normaliser(d) {
    if (!d.choix || typeof d.choix !== "object") d.choix = {};
    /* Anciennes données (un clic = une voix) : on ne garde qu’une seule voix
       par question, la dernière choisie (sinon la plus fréquente). */
    if (d.votes && typeof d.votes === "object") {
      Object.keys(d.votes).forEach(function (id) {
        if (d.choix[id]) return;
        var dernier = d.dernierVote && d.dernierVote[id];
        if (dernier) { d.choix[id] = dernier; return; }
        var max = 0;
        Object.keys(d.votes[id] || {}).forEach(function (o) { if (d.votes[id][o] > max) { max = d.votes[id][o]; d.choix[id] = o; } });
      });
    }
    delete d.votes;
    delete d.dernierVote;
    if (!d.textes || typeof d.textes !== "object") d.textes = {};
    return d;
  }

  function sauver() {
    try { window.localStorage.setItem(CLE, JSON.stringify(donnees)); } catch (e) { /* mémoire seulement */ }
    abonnes.forEach(function (f) { try { f(); } catch (e) { /* ignorer */ } });
  }

  /* Sondages : une seule voix par visiteur et par question.
     Recliquer sur la même réponse ne change rien ; choisir une autre réponse
     remplace la voix précédente (elle est retirée, la nouvelle est ajoutée). */
  function voter(id, option) {
    if (donnees.choix[id] === option) return false;
    donnees.choix[id] = option;
    sauver();
    return true;
  }
  function choix(id) { return donnees.choix[id] || null; }
  /* Nombre de voix par réponse (sur cet appareil : 1 pour la réponse choisie) */
  function votes(id) {
    var v = {};
    if (donnees.choix[id]) v[donnees.choix[id]] = 1;
    return v;
  }

  /* Réponses écrites */
  function ajouterTexte(id, texte) {
    texte = String(texte || "").replace(/\s+/g, " ").trim().slice(0, 240);
    if (!texte) return false;
    if (!donnees.textes[id]) donnees.textes[id] = [];
    donnees.textes[id].unshift({ t: texte, d: new Date().toISOString() });
    sauver();
    return true;
  }
  function supprimerTexte(id, index) {
    if (!donnees.textes[id]) return;
    donnees.textes[id].splice(index, 1);
    sauver();
  }
  function textes(id) { return donnees.textes[id] || []; }

  function toutEffacer() {
    donnees = normaliser({});
    try { window.localStorage.removeItem(CLE); } catch (e) { /* rien */ }
    abonnes.forEach(function (f) { try { f(); } catch (e) { /* ignorer */ } });
  }

  function surChangement(f) { abonnes.push(f); }

  /* Synchronisation si la page est ouverte dans deux onglets */
  window.addEventListener("storage", function (ev) {
    if (ev.key !== CLE) return;
    donnees = lire();
    abonnes.forEach(function (f) { try { f(); } catch (e) { /* ignorer */ } });
  });

  window.FresqueStockage = {
    voter: voter,
    votes: votes,
    choix: choix,
    ajouterTexte: ajouterTexte,
    supprimerTexte: supprimerTexte,
    textes: textes,
    toutEffacer: toutEffacer,
    surChangement: surChangement
  };
})();
