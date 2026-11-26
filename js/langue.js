/* Langue du site : allemand (par défaut) ou français.
   - Les textes de contenu sont dans data/fresque.js sous la forme { de: "…", fr: "…" }.
   - Les textes de l’interface (boutons, titres de rubriques…) sont dans TEXTES ci-dessous.
   - La langue choisie est mémorisée (localStorage) ; ?lang=fr ou ?lang=de dans l’adresse
     l’emporte. Sans choix, le site s’affiche en allemand. */
(function () {
  "use strict";

  var LANGUES = ["de", "fr"];
  var DEFAUT = "de";
  var CLE = "fresque-franco-allemande-langue";

  var TEXTES = {
    /* En-tête et navigation */
    "page.titre": { de: "Ein Zeitstrahl der deutsch-französischen Freundschaft", fr: "Une fresque chronologique de l’amitié franco-allemande" },
    "page.description": { de: "Interaktiver Zeitstrahl: von 1870 bis 2026 – wie Frankreich und Deutschland vom Krieg zur Freundschaft fanden. Zweisprachiges Schulprojekt.", fr: "Frise interactive : de 1870 à 2026, comment la France et l’Allemagne sont passées de la guerre à l’amitié. Projet scolaire bilingue." },
    "evitement": { de: "Direkt zum Zeitstrahl", fr: "Aller directement à la frise" },
    "marque": { de: "Deutsch-französische Freundschaft", fr: "L’amitié franco-allemande" },
    "marque.aria": { de: "Deutsch-französische Freundschaft: zurück zum Anfang", fr: "L’amitié franco-allemande : retour au début" },
    "nav.aria": { de: "Hauptnavigation", fr: "Navigation principale" },
    "nav.reponses": { de: "Ihre Antworten", fr: "Vos réponses" },
    "nav.sources": { de: "Quellen", fr: "Sources" },
    "menu": { de: "Menü", fr: "Menu" },
    "langue.aria": { de: "Sprache wählen / Choisir la langue", fr: "Choisir la langue / Sprache wählen" },
    "presenter": { de: "Präsentieren", fr: "Présenter" },
    "presentation.lancer": { de: "Präsentation starten", fr: "Lancer la présentation" },
    "imprimer.long": { de: "Zeitstrahl drucken", fr: "Imprimer la fresque" },
    "imprimer.court": { de: "Drucken", fr: "Imprimer" },

    /* Accueil */
    "accueil.titre1": { de: "Ein Zeitstrahl", fr: "Une fresque chronologique" },
    "accueil.titre2a": { de: "der ", fr: "de l’amitié " },
    "accueil.mot1": { de: "deutsch", fr: "franco" },
    "accueil.mot2": { de: "französischen", fr: "allemande" },
    "accueil.titre2b": { de: " Freundschaft", fr: "" },
    "accueil.commencer": { de: "Rundgang starten", fr: "Commencer la visite" },
    "legende.aria": { de: "Legende", fr: "Légende" },
    "legende.france": { de: "Der Faden Frankreichs", fr: "Le fil de la France" },
    "legende.allemagne": { de: "Der Faden Deutschlands", fr: "Le fil de l’Allemagne" },
    "legende.fort": { de: "Ein Höhepunkt (Vertrag)", fr: "Un moment fort (traité)" },

    /* Frise */
    "lire.fiche": { de: "Mehr lesen", fr: "Lire la fiche" },
    "regle.aria": { de: "Zeitleiste: zu einem Ereignis springen", fr: "Frise du temps : aller à un événement" },

    /* Fiche */
    "fiche.pleinEcran": { de: "Vollbild", fr: "Plein écran" },
    "fiche.quitterPleinEcran": { de: "Vollbild beenden", fr: "Quitter le plein écran" },
    "fiche.fermer": { de: "Schließen", fr: "Fermer la fiche" },
    "fiche.prec": { de: "Zurück", fr: "Précédent" },
    "fiche.suiv": { de: "Weiter", fr: "Suivant" },
    "fiche.aide": { de: "Mit <kbd>←</kbd> <kbd>→</kbd> blättern, mit <kbd>Esc</kbd> schließen", fr: "Touches <kbd>←</kbd> <kbd>→</kbd> pour changer de fiche, <kbd>Échap</kbd> pour fermer" },
    "fiche.passe": { de: "Was geschah", fr: "Ce qui s’est passé" },
    "fiche.pourquoi": { de: "Warum das für die deutsch-französische Freundschaft wichtig ist", fr: "Pourquoi c’est important pour l’amitié franco-allemande" },
    "fiche.savoir": { de: "Gut zu wissen", fr: "À savoir" },
    "fiche.sources": { de: "Quellen", fr: "Sources" },

    /* Questions */
    "question.aria": { de: "Frage an Sie", fr: "Question pour vous" },
    "question.notreReponse": { de: "Unsere Antwort", fr: "Notre réponse" },
    "question.ajouter": { de: "Hinzufügen", fr: "Ajouter" },
    "question.supprimer": { de: "Diese Antwort löschen", fr: "Supprimer cette réponse" },
    "question.supprimerCourt": { de: "Löschen", fr: "Supprimer" },
    "question.idees": { de: "Einige Ideen:", fr: "Quelques idées :" },
    "question.votreIdee": { de: "Was ist Ihre Idee?", fr: "Quelle est votre idée ?" },
    "question.autres": { de: "Kennen Sie weitere?", fr: "Vous en connaissez d’autres ?" },
    "question.enSavoirPlus": { de: "Mehr erfahren", fr: "En savoir plus" },
    "question.voirReponse": { de: "Unsere Antwort ansehen und antworten", fr: "Voir notre réponse et répondre" },
    "question.repondre": { de: "Antworten", fr: "Répondre" },
    "sondage.invitation": { de: "Wählen Sie eine Antwort. Pro Person zählt eine Stimme; Sie können Ihre Wahl später ändern.", fr: "Choisissez une réponse. Une seule voix par personne ; vous pourrez changer d’avis." },
    "sondage.choisi": { de: "Ihre Stimme: „{o}“. Zum Ändern einfach eine andere Antwort wählen.", fr: "Votre vote : « {o} ». Pour changer d’avis, choisissez une autre réponse." },
    "domaine.politique": { de: "Politik", fr: "Politique" },
    "domaine.sport": { de: "Sport", fr: "Sport" },
    "domaine.culture": { de: "Kultur", fr: "Culture" },

    /* Vos réponses */
    "reponses.titre": { de: "Ihre Antworten", fr: "Vos réponses" },
    "reponses.intro": { de: "Hier finden Sie alle Antworten, die während des Rundgangs gegeben wurden: die Abstimmungen, die Ideen und die Beispiele.", fr: "Ici, on retrouve toutes les réponses données pendant la visite : les votes, les idées et les exemples." },
    "reponses.vide": { de: "Noch keine Antwort.", fr: "Pas encore de réponse." },
    "reponses.repondre": { de: "In der Infokarte antworten", fr: "Répondre dans la fiche" },
    "reponses.local": { de: "Die Antworten werden nur in diesem Browser auf diesem Gerät gespeichert. Nichts wird ins Internet gesendet.", fr: "Les réponses restent enregistrées seulement dans ce navigateur, sur cet appareil. Rien n’est envoyé sur Internet." },
    "reponses.effacer": { de: "Alle Antworten löschen", fr: "Effacer toutes les réponses" },
    "reponses.confirmer": { de: "Alle Stimmen und Antworten löschen, die auf diesem Gerät gespeichert sind?", fr: "Effacer tous les votes et toutes les réponses enregistrés sur cet appareil ?" },

    /* Sources */
    "sources.titre": { de: "Quellen", fr: "Sources" },
    "sources.intro": { de: "Alle Informationen des Zeitstrahls stammen aus offiziellen oder anerkannten Quellen. Ein Klick auf einen Link öffnet die Quelle.", fr: "Toutes les informations de la frise viennent de sources officielles ou reconnues. Cliquez sur un lien pour vérifier." },
    "langue.de": { de: "auf Deutsch", fr: "en allemand" },
    "langue.fr": { de: "auf Französisch", fr: "en français" },
    "langue.en": { de: "auf Englisch", fr: "en anglais" },
    "langue.bilingue": { de: "zweisprachig Deutsch/Französisch", fr: "bilingue français/allemand" },

    /* Pied de page */
    "pied.projet": { de: "Schulprojekt im Fach Französisch: „Une fresque chronologique de l’amitié franco-allemande“.", fr: "Projet scolaire de français : « Une fresque chronologique de l’amitié franco-allemande »." },
    "pied.polices": { de: "Schriften: Spectral (Production Type, Paris) und Fira Sans Condensed (Erik Spiekermann und Ralph du Carrois, Berlin) – ebenfalls ein deutsch-französisches Duo. Icons: Lucide.", fr: "Polices : Spectral (Production Type, Paris) et Fira Sans Condensed (Erik Spiekermann et Ralph du Carrois, Berlin), qui forment elles aussi un duo franco-allemand. Icônes : Lucide." },
    "pied.apercu": { de: "Druckvorschau des Plakats ansehen", fr: "Voir l’aperçu de l’affiche à imprimer" },
    "pied.imprimerUnique": { de: "Zum Drucken: oben rechts auf „Drucken“ klicken (Format A3 quer).", fr: "Pour imprimer : bouton « Imprimer » en haut à droite (format A3 paysage)." },

    /* Affiche */
    "affiche.france": { de: "Der Faden Frankreichs", fr: "le fil de la France" },
    "affiche.allemagne": { de: "Der Faden Deutschlands", fr: "le fil de l’Allemagne" },
    "affiche.fort": { de: "Höhepunkt (Vertrag)", fr: "moment fort (traité)" },
    "affiche.pied1": { de: "Schulprojekt im Fach Französisch. Alle Quellen stehen auf der Seite „Quellen“.", fr: "Projet scolaire de français. Toutes les sources sont indiquées sur la page « Sources »." },
    "affiche.pied2": { de: "Rot ist die gemeinsame Farbe der französischen und der deutschen Flagge.", fr: "Le rouge est la couleur commune aux drapeaux français et allemand." },
    "affiche.qr": { de: "Die Website (Deutsch / Français)", fr: "Le site (Deutsch / Français)" },

    /* Aperçu d’impression */
    "apercu.titre": { de: "Druckvorschau des Plakats", fr: "Aperçu de l’affiche" },
    "apercu.format": { de: "Format", fr: "Format" },
    "apercu.a3": { de: "A3 quer (Plakat)", fr: "A3 paysage (affiche)" },
    "apercu.a4": { de: "A4 quer", fr: "A4 paysage" },
    "apercu.sources": { de: "Quellenseite hinzufügen", fr: "Ajouter la page des sources" },
    "apercu.retour": { de: "Zurück zum Zeitstrahl", fr: "Retour à la fresque" },
    "apercu.imprimer": { de: "Drucken oder als PDF speichern", fr: "Imprimer ou enregistrer en PDF" },
    "apercu.astuce": { de: "Tipp: Wählen Sie im Druckdialog dasselbe Papierformat wie hier (A3 oder A4), die Ausrichtung „Querformat“, die Ränder „Keine“ und aktivieren Sie „Hintergrundgrafiken“. Für ein PDF wählen Sie „Als PDF speichern“.", fr: "Astuce : dans la fenêtre d’impression, choisissez le même format de papier qu’ici (A3 ou A4), l’orientation « paysage », les marges « aucune » et cochez « graphiques d’arrière-plan ». Pour un PDF, choisissez « Enregistrer au format PDF »." }
  };

  var MOIS = {
    fr: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
    de: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"]
  };

  function lireStockage() {
    try { return window.localStorage.getItem(CLE); } catch (e) { return null; }
  }
  function ecrireStockage(l) {
    try { window.localStorage.setItem(CLE, l); } catch (e) { /* mémoire seulement */ }
  }

  function initiale() {
    var m = /[?&]lang=(de|fr)\b/.exec(window.location.search || "");
    if (m) return m[1];
    var s = lireStockage();
    return LANGUES.indexOf(s) >= 0 ? s : DEFAUT;
  }

  var courante = initiale();
  var abonnes = [];

  function appliquerHtml() {
    document.documentElement.lang = courante;
  }

  function definir(l) {
    if (LANGUES.indexOf(l) < 0 || l === courante) return;
    courante = l;
    ecrireStockage(l);
    /* Si l’adresse contient ?lang=, elle suit le choix : un rechargement garde la langue choisie */
    try {
      if (/[?&]lang=/.test(window.location.search) && window.history && window.history.replaceState) {
        var u = new URL(window.location.href);
        u.searchParams.set("lang", l);
        window.history.replaceState(window.history.state, "", u.toString());
      }
    } catch (e) { /* file:// ou navigateur ancien : sans importance */ }
    appliquerHtml();
    abonnes.forEach(function (f) { try { f(l); } catch (e) { if (window.console) console.error(e); } });
  }

  /* Valeur dans la langue courante : { de, fr } → texte ; texte simple → inchangé */
  function L(v, langue) {
    if (v && typeof v === "object" && !Array.isArray(v) && ("fr" in v || "de" in v)) {
      var l = langue || courante;
      return v[l] !== undefined ? v[l] : v.fr;
    }
    return v;
  }

  /* Texte de l’interface, avec remplacement de {variables} */
  function T(cle, vars, langue) {
    var t = TEXTES[cle] ? L(TEXTES[cle], langue) : cle;
    if (vars) Object.keys(vars).forEach(function (k) { t = t.split("{" + k + "}").join(String(vars[k])); });
    return t;
  }

  /* Dates à partir de la date ISO (une seule source de vérité) */
  function dateTexte(e, langue) {
    var l = langue || courante;
    if (e.fin) return e.annee + "–" + e.fin;
    var p = String(e.date || e.annee).split("-");
    if (p.length === 1) return p[0];
    var mois = MOIS[l][parseInt(p[1], 10) - 1];
    if (p.length === 2) return (l === "fr" ? mois.charAt(0).toUpperCase() + mois.slice(1) : mois) + " " + p[0];
    var j = parseInt(p[2], 10);
    return l === "fr" ? (j === 1 ? "1er" : j) + " " + mois + " " + p[0] : j + ". " + mois + " " + p[0];
  }
  function jourMois(e, langue) {
    var l = langue || courante;
    if (e.fin) return "";
    var p = String(e.date || e.annee).split("-");
    if (p.length === 1) return "";
    var mois = MOIS[l][parseInt(p[1], 10) - 1];
    if (p.length === 2) return mois;
    var j = parseInt(p[2], 10);
    return l === "fr" ? (j === 1 ? "1er" : j) + " " + mois : j + ". " + mois;
  }

  appliquerHtml();

  window.FresqueLangue = {
    LANGUES: LANGUES,
    TEXTES: TEXTES,
    actuelle: function () { return courante; },
    definir: definir,
    surChangement: function (f) { abonnes.push(f); },
    L: L,
    T: T,
    dateTexte: dateTexte,
    jourMois: jourMois
  };
})();
