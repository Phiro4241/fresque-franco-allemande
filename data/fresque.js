/*
 * ============================================================
 *  DONNÉES DE LA FRESQUE – fichier central (bilingue)
 *  DATEN DES ZEITSTRAHLS – zentrale Datei (zweisprachig)
 * ============================================================
 *  Tout le contenu du site ET de l’affiche vient de ce fichier.
 *  Chaque texte existe en deux langues : { de: "…", fr: "…" }.
 *  Alle Inhalte der Website UND des Plakats stehen hier.
 *  Jeden Text gibt es in zwei Sprachen: { de: "…", fr: "…" }.
 *
 *  Champs d’un événement / Felder eines Ereignisses :
 *    id        identifiant unique / eindeutige Kennung
 *    phase     id de la phase / Abschnitt (siehe „phases“)
 *    annee     année (classement) / Jahr (Sortierung)
 *    fin       année de fin d’une période / Endjahr eines Zeitraums
 *    date      date ISO aussi précise que les sources / ISO-Datum,
 *              so genau wie belegt ("1950", "1963-01-22").
 *              La date affichée est calculée à partir d’elle.
 *    tri       (facultatif) clé de tri plus précise / genauere Sortierung
 *    lieu      lieu / Ort
 *    titre, phrase (« en une phrase »), texte, pourquoi, note
 *    hashtag   (facultatif) mot-clé de la question / Schlagwort der Frage
 *    fort      true = moment fort (traités) → rouge / Höhepunkt → rot
 *    conflit   true = guerre → les fils s’écartent / Krieg → Fäden gehen auseinander
 *    icone     icône (js/icones.js)
 *    question  question interactive / interaktive Frage
 *    sources   ids de la liste « sources » / Quellen-IDs
 *
 *  Après une modification / Nach einer Änderung :
 *    node tests/verifier-donnees.js
 * ============================================================
 */
window.FRESQUE = {
  titre: {
    de: "Ein Zeitstrahl der deutsch-französischen Freundschaft",
    fr: "Une fresque chronologique de l’amitié franco-allemande"
  },
  sousTitre: {
    de: "Von 1870 bis 2026: wie aus zwei verfeindeten Ländern Freunde wurden.",
    fr: "De 1870 à 2026 : comment deux pays ennemis sont devenus amis."
  },
  phases: [
    {
      id: "avant",
      titre: {
        de: "Vor der Freundschaft",
        fr: "Avant l’amitié"
      },
      periode: "1870–1945",
      intro: {
        de: "Innerhalb von 75 Jahren führen Frankreich und Deutschland dreimal Krieg gegeneinander. Man spricht damals von „Erbfeinden“.",
        fr: "En 75 ans, la France et l’Allemagne se font trois fois la guerre. On parle alors d’« ennemis héréditaires »."
      }
    },
    {
      id: "premiers-pas",
      titre: {
        de: "Die ersten Schritte",
        fr: "Les premiers pas"
      },
      periode: "1950–1962",
      intro: {
        de: "Nach dem Krieg wagen Städte, Schulen und politisch Verantwortliche die ersten Schritte hin zur Versöhnung.",
        fr: "Après la guerre, des villes, des écoles et des responsables politiques osent faire les premiers pas vers la réconciliation."
      }
    },
    {
      id: "amitie-signee",
      titre: {
        de: "Eine besiegelte Freundschaft",
        fr: "Une amitié signée"
      },
      periode: "1963–1989",
      intro: {
        de: "Mit dem Élysée-Vertrag wird die Freundschaft offiziell. Junge Menschen stehen im Mittelpunkt des Projekts.",
        fr: "Avec le traité de l’Élysée, l’amitié devient officielle. Les jeunes sont au cœur du projet."
      }
    },
    {
      id: "europe",
      titre: {
        de: "Gemeinsam im Herzen Europas",
        fr: "Ensemble au cœur de l’Europe"
      },
      periode: "1990–2003",
      intro: {
        de: "Deutschland ist wiedervereinigt. Die beiden Länder schaffen gemeinsam einen Fernsehsender, einen Doppelabschluss, eine Hochschule und einen Tag der Freundschaft.",
        fr: "L’Allemagne est réunifiée. Les deux pays créent ensemble une chaîne de télévision, un double diplôme, une université et une journée de l’amitié."
      }
    },
    {
      id: "aujourdhui",
      titre: {
        de: "Eine Freundschaft von heute",
        fr: "Une amitié d’aujourd’hui"
      },
      periode: "2004–2026",
      intro: {
        de: "Die beiden Länder erinnern sich gemeinsam an die Vergangenheit, stellen sich gemeinsam den Krisen und bereiten mit jungen Menschen die Zukunft vor.",
        fr: "Les deux pays se souviennent ensemble du passé, affrontent ensemble les crises et préparent l’avenir avec les jeunes."
      }
    }
  ],
  evenements: [
    {
      id: "1870-guerre",
      phase: "avant",
      annee: 1870,
      fin: 1871,
      date: "1870",
      titre: {
        de: "Der Deutsch-Französische Krieg",
        fr: "La guerre franco-allemande"
      },
      phrase: {
        de: "1870–1871 verliert Frankreich den Krieg gegen Preußen und seine deutschen Verbündeten: Es muss das Elsass und einen Teil Lothringens abtreten.",
        fr: "En 1870–1871, la France perd la guerre contre la Prusse et ses alliés allemands : elle doit céder l’Alsace et une partie de la Lorraine."
      },
      texte: {
        de: "Am 19. Juli 1870 erklärt Frankreich Preußen den Krieg. Am 18. Januar 1871 wird im Spiegelsaal des Schlosses von Versailles das Deutsche Kaiserreich ausgerufen. Mit dem Frieden von Frankfurt (10. Mai 1871) werden das Elsass und ein Teil Lothringens deutsch.",
        fr: "Le 19 juillet 1870, la France déclare la guerre à la Prusse. Le 18 janvier 1871, l’Empire allemand est proclamé dans la galerie des Glaces du château de Versailles. Par le traité de Francfort (10 mai 1871), l’Alsace et une partie de la Lorraine deviennent allemandes."
      },
      pourquoi: {
        de: "Diese Niederlage hinterlässt in Frankreich eine tiefe Wunde. Jahrzehntelang sehen sich Franzosen und Deutsche als „Erbfeinde“, also als Feinde für immer.",
        fr: "Cette défaite laisse une blessure profonde en France. Pendant des décennies, Français et Allemands se voient comme des « ennemis héréditaires », c’est-à-dire des ennemis pour toujours."
      },
      note: {
        de: "In Frankreich spricht man oft vom „Krieg von 1870“ oder vom „Französisch-Preußischen Krieg“. Die Vorstellung von „Erbfeinden“ ist älter, wird aber nach 1871 stärker.",
        fr: "En France, on dit souvent « la guerre de 1870 » ou « la guerre franco-prussienne ». L’idée d’« ennemis héréditaires » est plus ancienne, mais elle se renforce après 1871."
      },
      conflit: true,
      icone: "crown",
      sources: [
        "defense-1870",
        "dhm-1871",
        "bpb-1870"
      ]
    },
    {
      id: "1914-premiere-guerre",
      phase: "avant",
      annee: 1914,
      fin: 1918,
      date: "1914",
      titre: {
        de: "Der Erste Weltkrieg",
        fr: "La Première Guerre mondiale"
      },
      phrase: {
        de: "Am 3. August 1914 erklärt Deutschland Frankreich den Krieg: Für beide Länder beginnt ein schrecklicher Krieg, der bis 1918 dauert.",
        fr: "Le 3 août 1914, l’Allemagne déclare la guerre à la France : pour les deux pays, c’est le début d’une guerre terrible, qui dure jusqu’en 1918."
      },
      texte: {
        de: "Die Soldaten leben in Schützengräben, im Schlamm und unter Beschuss. 1916 kämpfen Franzosen und Deutsche bei Verdun zehn Monate lang. Der Waffenstillstand, also das Ende der Kämpfe, wird am 11. November 1918 unterzeichnet. Der Versailler Vertrag (28. Juni 1919) gibt Elsass-Lothringen an Frankreich zurück.",
        fr: "Les soldats vivent dans des tranchées, dans la boue et sous les bombardements. En 1916, à Verdun, Français et Allemands se battent pendant dix mois. L’armistice, la fin des combats, est signé le 11 novembre 1918. Le traité de Versailles (28 juin 1919) rend l’Alsace-Lorraine à la France."
      },
      pourquoi: {
        de: "Viele Deutsche halten den Versailler Vertrag für ungerecht, und das Misstrauen zwischen den beiden Ländern bleibt groß. Viel später wird Verdun zu einem gemeinsamen Erinnerungsort.",
        fr: "Beaucoup d’Allemands trouvent le traité de Versailles injuste, et la méfiance entre les deux pays reste forte. Bien plus tard, Verdun deviendra un lieu de mémoire commun."
      },
      note: {
        de: "Der Versailler Vertrag wird im Spiegelsaal unterzeichnet, dort, wo 1871 das Deutsche Kaiserreich ausgerufen worden war: ein von Frankreich bewusst gewähltes Symbol.",
        fr: "Le traité de Versailles est signé dans la galerie des Glaces, là où l’Empire allemand avait été proclamé en 1871 : un symbole voulu par la France."
      },
      conflit: true,
      icone: "swords",
      sources: [
        "dhm-1914",
        "defense-verdun",
        "dhm-1918",
        "defense-1918",
        "bpb-1919",
        "ina-versailles"
      ]
    },
    {
      id: "1939-seconde-guerre",
      phase: "avant",
      annee: 1939,
      fin: 1945,
      date: "1939",
      titre: {
        de: "Der Zweite Weltkrieg und die Besatzung",
        fr: "La Seconde Guerre mondiale et l’Occupation"
      },
      phrase: {
        de: "1939 entfesselt das nationalsozialistische Deutschland den Zweiten Weltkrieg; von 1940 bis 1944 hält es Frankreich besetzt.",
        fr: "En 1939, l’Allemagne nazie déclenche la Seconde Guerre mondiale ; de 1940 à 1944, elle occupe la France."
      },
      texte: {
        de: "Im Juni 1940 besiegt die deutsche Armee Frankreich und besetzt den Norden und den Westen des Landes, im November 1942 dann auch den Süden. Das Vichy-Regime kollaboriert mit dem nationalsozialistischen Deutschland. Die Nationalsozialisten verfolgen und ermorden die Jüdinnen und Juden Europas: 76.000 Jüdinnen und Juden werden aus Frankreich deportiert. Der Krieg in Europa endet am 8. Mai 1945.",
        fr: "En juin 1940, l’armée allemande bat la France et occupe le nord et l’ouest du pays, puis le sud en novembre 1942. Le régime de Vichy collabore avec l’Allemagne nazie. Les nazis persécutent et assassinent les Juifs d’Europe : 76 000 Juifs sont déportés de France. La guerre en Europe se termine le 8 mai 1945."
      },
      pourquoi: {
        de: "Dieser Krieg und seine Verbrechen hinterlassen sehr tiefe Wunden. Nach 1945 beschließen Menschen in Frankreich und Deutschland, aufeinander zuzugehen, damit sich so etwas nie wiederholt.",
        fr: "Cette guerre et ses crimes laissent des blessures très profondes. Après 1945, des Français et des Allemands décident de se rapprocher pour que cela ne recommence jamais."
      },
      note: {
        de: "Paris wird am 25. August 1944 befreit, aber einige Städte an der Atlantikküste bleiben bis Mai 1945 besetzt.",
        fr: "Paris est libéré le 25 août 1944, mais quelques villes de la côte atlantique restent occupées jusqu’en mai 1945."
      },
      conflit: true,
      icone: "flame",
      sources: [
        "defense-1939",
        "defense-occupation",
        "defense-france-occupee",
        "elysee-hollande-2012",
        "defense-paris-1944",
        "defense-poches",
        "defense-8mai1945"
      ]
    },
    {
      id: "1945-pionniers",
      phase: "avant",
      annee: 1945,
      fin: 1948,
      date: "1945",
      titre: {
        de: "Die Wegbereiter der Annäherung",
        fr: "Les pionniers du rapprochement"
      },
      phrase: {
        de: "Gleich nach dem Krieg beginnen einige Franzosen und Deutsche, miteinander zu reden und zusammenzuarbeiten, um Frieden zu schaffen.",
        fr: "Juste après la guerre, quelques Français et Allemands commencent à se parler et à travailler ensemble pour construire la paix."
      },
      texte: {
        de: "Im Oktober 1945 schreibt Joseph Rovan, ein ehemaliger Widerstandskämpfer, der nach Dachau deportiert worden war, Frankreich müsse das besiegte Deutschland gerecht behandeln und ihm helfen, eine Demokratie zu werden. 1948 wird in Ludwigsburg das Deutsch-Französische Institut (dfi) gegründet. Im selben Jahr engagiert sich Alfred Grosser im „Comité français d’échanges avec l’Allemagne nouvelle“, dem Französischen Komitee für den Austausch mit dem neuen Deutschland.",
        fr: "En octobre 1945, Joseph Rovan, ancien résistant déporté à Dachau, écrit que la France doit traiter l’Allemagne vaincue avec justice et l’aider à devenir une démocratie. En 1948, l’Institut franco-allemand (dfi) est fondé à Ludwigsburg. La même année, Alfred Grosser s’engage dans le « Comité français d’échanges avec l’Allemagne nouvelle »."
      },
      pourquoi: {
        de: "Die Annäherung beginnt bei den Bürgerinnen und Bürgern, lange vor den Verträgen. Diese Pioniere bereiten den Austausch und die Städtepartnerschaften der 1950er-Jahre vor.",
        fr: "Le rapprochement commence avec des citoyens, bien avant les traités. Ces pionniers préparent les échanges et les jumelages des années 1950."
      },
      icone: "sprout",
      sources: [
        "bpb-zivil",
        "dfi-geschichte",
        "dfi-rovan"
      ]
    },
    {
      id: "1950-jumelage",
      phase: "premiers-pas",
      annee: 1950,
      date: "1950",
      tri: "1950-09",
      lieu: {
        de: "Ludwigsburg und Montbéliard",
        fr: "Ludwigsburg et Montbéliard"
      },
      titre: {
        de: "Die erste Städtepartnerschaft: Ludwigsburg und Montbéliard",
        fr: "Le premier jumelage : Ludwigsburg et Montbéliard"
      },
      phrase: {
        de: "1950 bringen die französische Stadt Montbéliard und die deutsche Stadt Ludwigsburg die erste deutsch-französische Städtepartnerschaft auf den Weg.",
        fr: "En 1950, la ville française de Montbéliard et la ville allemande de Ludwigsburg lancent le premier jumelage franco-allemand."
      },
      texte: {
        de: "Eine Städtepartnerschaft ist eine offizielle Freundschaft zwischen zwei Städten. 1950 startet Lucien Tharradin, der Bürgermeister von Montbéliard, das Projekt. Im September reist eine kleine Gruppe aus Montbéliard nach Ludwigsburg. Heute gibt es etwa 2.200 Partnerschaften zwischen französischen und deutschen Städten.",
        fr: "Un jumelage, c’est une amitié officielle entre deux villes. En 1950, Lucien Tharradin, le maire de Montbéliard, lance le projet. En septembre, un petit groupe de Montbéliard se rend à Ludwigsburg. Aujourd’hui, il existe environ 2 200 jumelages entre des villes françaises et allemandes."
      },
      pourquoi: {
        de: "Lucien Tharradin war im Konzentrationslager Buchenwald inhaftiert gewesen. Trotzdem entscheidet er sich für die Freundschaft: Dank der Städtepartnerschaften begegnen sich Menschen aus beiden Ländern und werden Freunde.",
        fr: "Lucien Tharradin avait été prisonnier dans le camp nazi de Buchenwald. Pourtant, il choisit l’amitié : grâce aux jumelages, des habitants des deux pays se rencontrent et deviennent amis."
      },
      note: {
        de: "1950 bringen die beiden Städte die Partnerschaft auf den Weg, mit Begegnungen und ersten Besuchen. Offiziell wird sie aber erst im Mai 1962, mit der Unterzeichnung der Partnerschaftsurkunde. Heute gibt es mehr als 2.000 deutsch-französische Städtepartnerschaften: Das Deutsch-Französische Institut in Ludwigsburg zählt etwa 2.200.",
        fr: "En 1950, les deux villes lancent le jumelage, avec des rencontres et des premières visites. Mais il ne devient officiel qu’en mai 1962, avec la signature de la charte du jumelage. Aujourd’hui, il existe plus de 2 000 jumelages franco-allemands : l’Institut franco-allemand de Ludwigsburg en compte environ 2 200."
      },
      hashtag: "#jumelage",
      icone: "signpost",
      question: {
        type: "reponse-et-saisie",
        id: "jumelage",
        texte: {
          de: "Hat Ihre Stadt oder Ihre Schule eine Partnerschaft mit Frankreich? Erzählen Sie davon.",
          fr: "Est-ce que votre ville ou votre école a un jumelage avec la France ? Racontez."
        },
        reponse: {
          de: "Die Schule meines Bruders hat zurzeit keine Partnerschule in Frankreich.",
          fr: "L’école de mon frère n’a pas d’école partenaire en France pour le moment."
        },
        invitation: {
          de: "Und bei Ihnen? Hat Ihre Stadt oder Ihre Schule eine Partnerschaft?",
          fr: "Et chez vous ? Votre ville ou votre école a-t-elle un jumelage ?"
        },
        placeholder: {
          de: "Zum Beispiel: Meine Stadt ist Partnerstadt von …",
          fr: "Par exemple : Ma ville est jumelée avec…"
        }
      },
      sources: [
        "dfi-75ans",
        "dfi-debuts",
        "dfi-ma",
        "fa-jumelages"
      ]
    },
    {
      id: "1961-lycee",
      phase: "premiers-pas",
      annee: 1961,
      date: "1961-09-25",
      lieu: {
        de: "Saarbrücken",
        fr: "Sarrebruck"
      },
      titre: {
        de: "Das erste Deutsch-Französische Gymnasium",
        fr: "Le premier lycée franco-allemand"
      },
      phrase: {
        de: "Am 25. September 1961 öffnet das erste Deutsch-Französische Gymnasium in Saarbrücken seine Türen – in Deutschland, ganz nah an der französischen Grenze.",
        fr: "Le 25 septembre 1961, le premier lycée franco-allemand ouvre ses portes à Sarrebruck, en Allemagne, tout près de la frontière française."
      },
      texte: {
        de: "Französische und deutsche Schülerinnen und Schüler lernen dort gemeinsam, in beiden Sprachen. Am Ende ihrer Schulzeit legen sie das deutsch-französische Abitur ab, das in Frankreich als Baccalauréat und in Deutschland als Abitur gilt. Weitere Gymnasien folgen: Freiburg im Breisgau (1972), Buc (1975) bei Versailles, Hamburg (2020) und Straßburg (2021).",
        fr: "Des élèves français et allemands y apprennent ensemble, dans les deux langues. À la fin du lycée, ils passent le baccalauréat franco-allemand, valable comme bac en France et comme Abitur en Allemagne. D’autres lycées suivent : Fribourg-en-Brisgau (1972), Buc (1975), près de Versailles, Hambourg (2020) et Strasbourg (2021)."
      },
      pourquoi: {
        de: "Hier wird die Freundschaft jeden Tag gelebt: Die Schülerinnen und Schüler besuchen dieselbe Schule, lernen die Sprache des Nachbarlandes und bereiten sich auf einen Abschluss vor, der in beiden Ländern anerkannt ist.",
        fr: "Ici, l’amitié se vit chaque jour : les élèves partagent la même école, apprennent la langue du voisin et préparent un diplôme reconnu dans les deux pays."
      },
      note: {
        de: "Für Hamburg liest man manchmal das Jahr 2019. Die offiziellen Quellen nennen 2020: Der erste Schülerjahrgang des Deutsch-Französischen Gymnasiums Hamburg startet im August 2020.",
        fr: "On lit parfois 2019 pour Hambourg. Les sources officielles donnent 2020 : les premiers élèves du lycée franco-allemand de Hambourg font leur rentrée en août 2020."
      },
      hashtag: "#DFGSarrebruck",
      icone: "school",
      question: {
        type: "lien",
        id: "lycee",
        texte: {
          de: "Alles, was Sie wissen möchten, finden Sie auf der Website des Deutsch-Französischen Gymnasiums Saarbrücken.",
          fr: "Tout ce que vous voulez savoir se trouve sur le site du Lycée franco-allemand de Sarrebruck."
        },
        lien: {
          url: "https://dfg-lfa.org/fr/",
          libelle: {
            de: "Website des Gymnasiums besuchen",
            fr: "Visiter le site du lycée"
          }
        }
      },
      sources: [
        "dfg-dates",
        "dfg-reseau-2021",
        "hamburg-2020"
      ]
    },
    {
      id: "1963-elysee",
      phase: "amitie-signee",
      annee: 1963,
      date: "1963-01-22",
      lieu: {
        de: "Paris",
        fr: "Paris"
      },
      titre: {
        de: "Der Élysée-Vertrag",
        fr: "Le traité de l’Élysée"
      },
      phrase: {
        de: "Am 22. Januar 1963 unterzeichnen Charles de Gaulle und Konrad Adenauer im Élysée-Palast in Paris einen Vertrag über Freundschaft und Zusammenarbeit.",
        fr: "Le 22 janvier 1963, au palais de l’Élysée à Paris, Charles de Gaulle et Konrad Adenauer signent un traité d’amitié et de coopération."
      },
      texte: {
        de: "Der französische Präsident und der Bundeskanzler Westdeutschlands (Bundesrepublik) versprechen, zusammenzuarbeiten. Die Staats- und Regierungschefs treffen sich mindestens zweimal im Jahr, die Minister noch öfter. Die beiden Länder arbeiten in den Bereichen Außenpolitik, Verteidigung, Bildung und Jugend zusammen: Mehr Schülerinnen und Schüler sollen die Sprache des Nachbarn lernen.",
        fr: "Le président français et le chancelier de l’Allemagne de l’Ouest promettent de travailler ensemble. Les chefs d’État et de gouvernement se rencontrent au moins deux fois par an, les ministres plus souvent. Les deux pays coopèrent dans la politique étrangère, la défense, l’éducation et la jeunesse : plus d’élèves doivent apprendre la langue du voisin."
      },
      pourquoi: {
        de: "Achtzehn Jahre nach Kriegsende werden die ehemaligen Feinde zu offiziellen Partnern. Der Vertrag kündigt auch die Gründung des Deutsch-Französischen Jugendwerks (DFJW) an. Bis heute ist dieser Vertrag das große Symbol der deutsch-französischen Freundschaft.",
        fr: "Dix-huit ans après la fin de la guerre, les anciens ennemis deviennent des partenaires officiels. Le traité annonce aussi la création de l’OFAJ. Aujourd’hui encore, ce traité est le grand symbole de l’amitié franco-allemande."
      },
      note: {
        de: "Der Vertrag ist nicht der Beginn der Versöhnung: Er besiegelt sie, bestätigt sie also offiziell. Sie hatte schon in den 1950er-Jahren begonnen, zum Beispiel mit den Städtepartnerschaften.",
        fr: "Le traité n’est pas le début de la réconciliation : il la scelle, c’est-à-dire qu’il la confirme officiellement. Elle avait déjà commencé dans les années 1950, par exemple avec les jumelages."
      },
      hashtag: "#Amispourtoujours",
      fort: true,
      icone: "signature",
      sources: [
        "fa-elysee",
        "elysee-1963",
        "ina-1963"
      ]
    },
    {
      id: "1963-ofaj",
      phase: "amitie-signee",
      annee: 1963,
      date: "1963-07-05",
      lieu: {
        de: "Bonn",
        fr: "Bonn"
      },
      titre: {
        de: "Die Gründung des DFJW",
        fr: "La naissance de l’OFAJ"
      },
      phrase: {
        de: "Am 5. Juli 1963 gründen Frankreich und Deutschland in Bonn das Deutsch-Französische Jugendwerk (DFJW).",
        fr: "Le 5 juillet 1963, à Bonn, la France et l’Allemagne créent l’Office franco-allemand pour la Jeunesse (OFAJ)."
      },
      texte: {
        de: "Der Élysée-Vertrag hatte dieses Jugendwerk angekündigt. Das DFJW hilft jungen Menschen aus Frankreich und Deutschland, sich zu begegnen: mit Schüleraustausch, Aufenthalten, Praktika und gemeinsamen Projekten. Sein Sitz ist in Paris, außerdem gibt es Büros in Berlin und Saarbrücken. Seit 1963 haben mehr als 10 Millionen junge Menschen an seinen Programmen teilgenommen.",
        fr: "Le traité de l’Élysée avait annoncé cet office. L’OFAJ aide les jeunes Français et Allemands à se rencontrer : échanges scolaires, séjours, stages et projets communs. Son siège est à Paris, avec des bureaux à Berlin et à Sarrebruck. Depuis 1963, plus de 10 millions de jeunes ont participé à ses programmes."
      },
      pourquoi: {
        de: "Freundschaft zwischen zwei Ländern baut man auch mit jungen Menschen auf. Dank des DFJW haben Millionen Jugendliche das Nachbarland, seine Sprache und seine Menschen kennengelernt.",
        fr: "L’amitié entre deux pays se construit aussi avec les jeunes. Grâce à l’OFAJ, des millions de jeunes ont découvert le pays voisin, sa langue et ses habitants."
      },
      hashtag: "#ofaj",
      icone: "users",
      question: {
        type: "info",
        id: "ofaj",
        texte: {
          de: "Werden Sie Juniorbotschafterin oder Juniorbotschafter!",
          fr: "Devenez jeune ambassadrice ou ambassadeur !"
        },
        info: {
          de: "Sie sind zwischen 18 und 30 Jahre alt? Dann können Sie DFJW-Juniorbotschafterin oder -botschafter werden. Ein Jahr lang machen Sie die Programme des DFJW bei jungen Menschen in Ihrer Region bekannt, zum Beispiel in Schulen, und entwickeln eigene deutsch-französische Projekte.",
          fr: "Vous avez entre 18 et 30 ans ? Vous pouvez devenir Jeune Ambassadrice ou Jeune Ambassadeur de l’OFAJ. Pendant un an, vous faites connaître les programmes de l’OFAJ aux jeunes de votre région, par exemple dans les écoles, et vous créez vos propres projets franco-allemands."
        },
        lien: {
          url: "https://www.ofaj.org/programmes-formations/jeunes-ambassadrices-et-ambassadeurs-ofaj",
          libelle: {
            de: "Das Programm auf der Website des DFJW",
            fr: "Le programme sur le site de l’OFAJ"
          }
        }
      },
      sources: [
        "ofaj-histoire",
        "ofaj-institution",
        "ofaj-50ans",
        "ofaj-portrait",
        "ofaj-jao"
      ]
    },
    {
      id: "1991-arte",
      phase: "europe",
      annee: 1991,
      date: "1991-04-30",
      lieu: {
        de: "Straßburg",
        fr: "Strasbourg"
      },
      titre: {
        de: "ARTE, ein deutsch-französischer Fernsehsender",
        fr: "ARTE, une chaîne de télé franco-allemande"
      },
      phrase: {
        de: "Am 30. April 1991 gründen Frankreich und Deutschland in Straßburg ARTE, einen gemeinsamen Fernsehsender für Kultur.",
        fr: "Le 30 avril 1991, la France et l’Allemagne créent à Strasbourg ARTE, une chaîne de télévision culturelle commune."
      },
      texte: {
        de: "Ein Vertrag, der am 2. Oktober 1990 unterzeichnet wird, bereitet den Sender vor. Am 30. April 1991 wird ARTE in Straßburg offiziell gegründet, sendet aber noch keine Programme. Die ersten Sendungen laufen am 30. Mai 1992 im Fernsehen. ARTE zeigt Filme und Dokumentationen aus Frankreich, Deutschland und anderen europäischen Ländern, auf Französisch und auf Deutsch.",
        fr: "Un traité signé le 2 octobre 1990 prépare la chaîne. Le 30 avril 1991, ARTE est créée officiellement à Strasbourg, mais elle ne diffuse pas encore d’émissions. Les premières émissions passent à la télévision le 30 mai 1992. ARTE montre des films et des documentaires de France, d’Allemagne et d’autres pays européens, en français et en allemand."
      },
      pourquoi: {
        de: "Menschen in Frankreich und Deutschland sehen dieselben Sendungen, jeweils in ihrer eigenen Sprache, und lernen die Kultur des Nachbarn besser kennen.",
        fr: "Français et Allemands regardent les mêmes émissions, chacun dans sa langue, et découvrent mieux la culture du voisin."
      },
      note: {
        de: "Einen Sender gründen und mit dem Senden beginnen ist nicht dasselbe: 1991 wird das Unternehmen ARTE gegründet, 1992 laufen seine Programme zum ersten Mal im Fernsehen. Manchmal liest man „Straßburg, 30. Mai 1991“: Dabei werden die beiden Daten vermischt.",
        fr: "Créer une chaîne et commencer à émettre, ce n’est pas la même chose : en 1991, on fonde l’entreprise ARTE ; en 1992, ses programmes passent pour la première fois à la télévision. On lit parfois « Strasbourg, 30 mai 1991 » : c’est un mélange des deux dates."
      },
      hashtag: "#arte",
      icone: "tv",
      question: {
        type: "sondage",
        id: "arte",
        texte: {
          de: "Haben Sie schon einmal ARTE gesehen?",
          fr: "Avez-vous déjà regardé ARTE ?"
        },
        options: [
          {
            id: "oui",
            de: "Ja",
            fr: "Oui"
          },
          {
            id: "non",
            de: "Nein",
            fr: "Non"
          }
        ]
      },
      sources: [
        "bpb-arte",
        "fa-chrono-1986",
        "fa-chrono-1991",
        "fa-arte-geie"
      ]
    },
    {
      id: "1994-abibac",
      phase: "europe",
      annee: 1994,
      date: "1994-05-31",
      lieu: {
        de: "Mulhouse",
        fr: "Mulhouse"
      },
      titre: {
        de: "Das AbiBac: zwei Abschlüsse in einem",
        fr: "L’Abibac, deux diplômes en un"
      },
      phrase: {
        de: "Am 31. Mai 1994 unterzeichnen Frankreich und Deutschland in Mulhouse das Abkommen über das AbiBac, einen Doppelabschluss für Schülerinnen und Schüler der Oberstufe.",
        fr: "Le 31 mai 1994, à Mulhouse, la France et l’Allemagne signent l’accord sur l’Abibac, un double diplôme pour les lycéens."
      },
      texte: {
        de: "Mit dem AbiBac erwirbt man gleichzeitig das deutsche Abitur und das französische Baccalauréat. Die Schülerinnen und Schüler haben Unterricht in Geschichte und Erdkunde in der Sprache des Nachbarn und beschäftigen sich mit der Literatur des Nachbarlandes. Mit diesem Abschluss kann man in beiden Ländern studieren. Heute bieten mehr als 180 Gymnasien und Lycées in Frankreich und Deutschland das AbiBac an.",
        fr: "Avec l’Abibac, on obtient en même temps l’Abitur allemand et le baccalauréat français. Les élèves ont des cours d’histoire-géographie dans la langue du voisin et étudient la littérature du pays voisin. Ce diplôme permet d’étudier dans les deux pays. Aujourd’hui, plus de 180 lycées en France et en Allemagne proposent l’Abibac."
      },
      pourquoi: {
        de: "Das AbiBac bildet junge Menschen aus, die die Sprache des Nachbarn sehr gut sprechen und seine Kultur kennen. Später können sie leicht auf der anderen Seite der Grenze studieren oder arbeiten.",
        fr: "L’Abibac forme des jeunes qui parlent très bien la langue du voisin et connaissent sa culture. Plus tard, ils peuvent étudier ou travailler facilement de l’autre côté de la frontière."
      },
      note: {
        de: "Das offizielle Abkommen wird 1994 unterzeichnet. Das AbiBac gab es aber schon vorher, dank einer gemeinsamen Erklärung Ende der 1980er-Jahre. Das Abkommen von 1994 macht daraus ein offizielles und dauerhaftes Angebot in beiden Ländern.",
        fr: "L’accord officiel est signé en 1994. Mais l’Abibac existait déjà avant, grâce à une déclaration commune de la fin des années 1980 ; l’accord de 1994 le transforme en une offre officielle et durable dans les deux pays."
      },
      hashtag: "#abibac",
      icone: "graduation-cap",
      question: {
        type: "sondage",
        id: "abibac",
        texte: {
          de: "Haben Sie Lust, das AbiBac zu machen?",
          fr: "Envie de passer l’Abibac ?"
        },
        info: {
          de: "Dafür muss man eine Schule mit AbiBac-Zweig besuchen. In Deutschland sind das Gymnasien mit einem bilingualen deutsch-französischen Zweig. In der Oberstufe hat man Geschichte auf Französisch und Unterricht in französischer Literatur. Am Ende legt man das Abitur mit einem französischen Teil ab: Mit mindestens 10 von 20 Punkten in diesem Teil erhält man auch das französische Baccalauréat!",
          fr: "Pour cela, il faut aller dans un lycée qui a une section Abibac. En Allemagne, ce sont des Gymnasien avec une filière bilingue franco-allemande. Au lycée, on a l’histoire en français et des cours de littérature française. À la fin, on passe l’Abitur avec une partie en français : avec au moins 10 sur 20 dans cette partie, on obtient aussi le bac !"
        },
        options: [
          {
            id: "oui",
            de: "Ja",
            fr: "Oui"
          },
          {
            id: "peut-etre",
            de: "Vielleicht",
            fr: "Peut-être"
          },
          {
            id: "non",
            de: "Nein",
            fr: "Non"
          }
        ],
        lien: {
          url: "https://france-allemagne.fr/de/kultur-bildung-wissenschaft/bildung-wissenschaft/bildung/abibac",
          libelle: {
            de: "Das AbiBac erklärt (auf Deutsch)",
            fr: "L’Abibac expliqué (en allemand)"
          }
        }
      },
      sources: [
        "fa-abibac",
        "education-abibac",
        "education-dispositifs"
      ]
    },
    {
      id: "2003-journee",
      phase: "europe",
      annee: 2003,
      date: "2003-01-22",
      lieu: {
        de: "Paris und Versailles",
        fr: "Paris et Versailles"
      },
      titre: {
        de: "Der Deutsch-Französische Tag",
        fr: "La Journée franco-allemande"
      },
      phrase: {
        de: "Am 22. Januar 2003, zum 40. Jahrestag des Élysée-Vertrags, erklären Frankreich und Deutschland den 22. Januar zum Deutsch-Französischen Tag.",
        fr: "Le 22 janvier 2003, pour les 40 ans du traité de l’Élysée, la France et l’Allemagne font du 22 janvier la Journée franco-allemande."
      },
      texte: {
        de: "An diesem Tag treffen sich die Minister beider Länder in Paris und beschließen, das künftig regelmäßig zu tun: Das ist der Deutsch-Französische Ministerrat. Die französischen und deutschen Abgeordneten kommen im Schloss Versailles zusammen. Die Idee zu diesem Tag stammt von jungen Menschen aus Frankreich und Deutschland, die sich in Berlin beim Deutsch-Französischen Jugendparlament getroffen haben.",
        fr: "Ce jour-là, les ministres des deux pays se réunissent à Paris et décident de le faire désormais régulièrement : c’est le Conseil des ministres franco-allemand. Les députés français et allemands se retrouvent au château de Versailles. L’idée de la journée vient de jeunes Français et Allemands, réunis à Berlin au Parlement franco-allemand des jeunes."
      },
      pourquoi: {
        de: "Seit 2004 feiern die Schulen beider Länder jedes Jahr am 22. Januar die deutsch-französische Freundschaft. Dieser Tag macht Lust, die Sprache des Nachbarn zu lernen und an Austauschprogrammen teilzunehmen.",
        fr: "Depuis 2004, les écoles des deux pays fêtent chaque 22 janvier l’amitié franco-allemande. Cette journée donne envie d’apprendre la langue du voisin et de participer à des échanges."
      },
      note: {
        de: "Die Entscheidung fällt am 22. Januar 2003; der erste Deutsch-Französische Tag an den Schulen findet am 22. Januar 2004 statt.",
        fr: "La décision est prise le 22 janvier 2003 ; la première Journée franco-allemande dans les écoles a lieu le 22 janvier 2004."
      },
      hashtag: "#22janvier",
      icone: "calendar-heart",
      question: {
        type: "idees",
        id: "idees",
        texte: {
          de: "Und Sie? Was tun Sie für die deutsch-französische Freundschaft?",
          fr: "Et vous, vous faites quoi pour l’amitié franco-allemande ?"
        },
        titreSuggestions: {
          de: "Ideen für den 22. Januar:",
          fr: "Des idées pour le 22 janvier :"
        },
        suggestions: [
          {
            de: "Ein Quiz über die deutschsprachigen Länder in der Schulbibliothek",
            fr: "Un quiz sur les pays germanophones au CDI"
          },
          {
            de: "Ein Konzert in der Eingangshalle und Spezialitäten in der Mensa",
            fr: "Un concert dans le hall et des spécialités à la cantine"
          },
          {
            de: "Der Besuch eines Unternehmens, das mit dem Nachbarland zusammenarbeitet (der „Entdeckungstag“ des DFJW)",
            fr: "La visite d’une entreprise qui travaille avec le pays voisin (la « Journée découverte » de l’OFAJ)"
          },
          {
            de: "Eine Vorstellung der Schüleraustauschprogramme, zum Beispiel des Brigitte-Sauzay- oder des Voltaire-Programms",
            fr: "Une présentation des échanges scolaires, comme les programmes Brigitte Sauzay ou Voltaire"
          },
          {
            de: "Ein Klassenprojekt: eine Ausstellung, eine Debatte, ein Theaterstück oder ein Podcast",
            fr: "Un projet de classe : une exposition, un débat, une pièce de théâtre ou un podcast"
          }
        ],
        placeholder: {
          de: "Meine Idee: …",
          fr: "Mon idée : …"
        }
      },
      sources: [
        "fa-decl-2003",
        "bundestag-2003",
        "elysee-2004",
        "dfjw-22jan",
        "ofaj-decouverte"
      ]
    },
    {
      id: "2019-aix",
      phase: "aujourdhui",
      annee: 2019,
      date: "2019-01-22",
      lieu: {
        de: "Aachen",
        fr: "Aix-la-Chapelle (Aachen)"
      },
      titre: {
        de: "Der Aachener Vertrag",
        fr: "Le traité d’Aix-la-Chapelle"
      },
      phrase: {
        de: "Am 22. Januar 2019 unterzeichnen Angela Merkel und Emmanuel Macron in Aachen einen neuen Kooperationsvertrag.",
        fr: "Le 22 janvier 2019, Angela Merkel et Emmanuel Macron signent à Aix-la-Chapelle (Aachen) un nouveau traité de coopération."
      },
      texte: {
        de: "Dieser Vertrag ergänzt den Élysée-Vertrag; er ersetzt ihn nicht. Beide Länder wollen, dass mehr junge Menschen die Sprache des Nachbarn lernen. Außerdem wollen sie in den Bereichen Klima, Sicherheit, Europa und Grenzregionen zusammenarbeiten. Der Vertrag ist seit dem 22. Januar 2020 in Kraft.",
        fr: "Ce traité complète le traité de l’Élysée ; il ne le remplace pas. Les deux pays veulent que plus de jeunes apprennent la langue du voisin. Ils veulent aussi coopérer pour le climat, la sécurité, l’Europe et les régions frontalières. Le traité est en vigueur depuis le 22 janvier 2020."
      },
      pourquoi: {
        de: "Sechsundfünfzig Jahre nach dem Élysée-Vertrag passen die beiden Länder ihre Freundschaft an die Herausforderungen von heute an, zum Beispiel beim Klima.",
        fr: "Cinquante-six ans après le traité de l’Élysée, les deux pays adaptent leur amitié aux défis d’aujourd’hui, comme le climat."
      },
      note: {
        de: "Im Vertrag geht es nicht nur um Kultur, Ökologie und die Sprache des Nachbarn, sondern auch um Europa, die Verteidigung, die Wirtschaft und die Grenzregionen.",
        fr: "Le traité ne parle pas seulement de culture, d’écologie et de la langue du voisin : il parle aussi de l’Europe, de la défense, de l’économie et des régions frontalières."
      },
      hashtag: "#MacronMerkel",
      fort: true,
      icone: "handshake",
      question: {
        type: "couples",
        id: "couples",
        texte: {
          de: "Kennen Sie weitere deutsch-französische Paare? (Politik, Sport, Kultur …)",
          fr: "Connaissez-vous d’autres couples franco-allemands ? (politique, sport, culture, …)"
        },
        exemples: [
          {
            domaine: "politique",
            noms: {
              de: "Charles de Gaulle und Konrad Adenauer",
              fr: "Charles de Gaulle et Konrad Adenauer"
            },
            periode: {
              de: "1958–1963",
              fr: "1958–1963"
            },
            texte: {
              de: "Nach ihrem ersten Treffen 1958 besuchen sie gemeinsam eine Messe für den Frieden in Reims (1962) und unterzeichnen den Élysée-Vertrag (1963).",
              fr: "Après leur première rencontre en 1958, ils assistent ensemble à une messe pour la paix à Reims (1962) et signent le traité de l’Élysée (1963)."
            }
          },
          {
            domaine: "politique",
            noms: {
              de: "Valéry Giscard d’Estaing und Helmut Schmidt",
              fr: "Valéry Giscard d’Estaing et Helmut Schmidt"
            },
            periode: {
              de: "1974–1981",
              fr: "1974–1981"
            },
            texte: {
              de: "Zwei Freunde: Gemeinsam gründen sie das Europäische Währungssystem (1979), einen ersten Schritt auf dem Weg zum Euro.",
              fr: "Deux amis : ensemble, ils créent le Système monétaire européen (1979), une première étape vers l’euro."
            }
          },
          {
            domaine: "politique",
            noms: {
              de: "François Mitterrand und Helmut Kohl",
              fr: "François Mitterrand et Helmut Kohl"
            },
            periode: {
              de: "1982–1995",
              fr: "1982–1995"
            },
            texte: {
              de: "1984 halten sie sich bei Verdun an den Händen.",
              fr: "Ils se tiennent la main près de Verdun, en 1984."
            }
          },
          {
            domaine: "politique",
            noms: {
              de: "Jacques Chirac und Gerhard Schröder",
              fr: "Jacques Chirac et Gerhard Schröder"
            },
            periode: {
              de: "1998–2005",
              fr: "1998–2005"
            },
            texte: {
              de: "Sie machen den 22. Januar zum Deutsch-Französischen Tag (2003). 2004 wird Schröder in die Normandie eingeladen.",
              fr: "Ils font du 22 janvier la Journée franco-allemande (2003). En 2004, Schröder est invité en Normandie."
            }
          },
          {
            domaine: "politique",
            noms: {
              de: "Nicolas Sarkozy und Angela Merkel",
              fr: "Nicolas Sarkozy et Angela Merkel"
            },
            periode: {
              de: "2007–2012",
              fr: "2007–2012"
            },
            texte: {
              de: "Am 11. November 2009 entzünden sie gemeinsam die Flamme am Grab des Unbekannten Soldaten unter dem Arc de Triomphe in Paris.",
              fr: "Le 11 novembre 2009, ils allument ensemble la flamme sur la tombe du Soldat inconnu, sous l’Arc de Triomphe, à Paris."
            }
          },
          {
            domaine: "politique",
            noms: {
              de: "François Hollande und Angela Merkel",
              fr: "François Hollande et Angela Merkel"
            },
            periode: {
              de: "2012–2017",
              fr: "2012–2017"
            },
            texte: {
              de: "2016 treffen sie sich in Verdun, 100 Jahre nach der Schlacht.",
              fr: "En 2016, ils se retrouvent à Verdun, 100 ans après la bataille."
            }
          },
          {
            domaine: "politique",
            noms: {
              de: "Emmanuel Macron und Angela Merkel",
              fr: "Emmanuel Macron et Angela Merkel"
            },
            periode: {
              de: "2017–2021",
              fr: "2017–2021"
            },
            texte: {
              de: "Sie unterzeichnen den Aachener Vertrag (2019).",
              fr: "Ils signent le traité d’Aix-la-Chapelle (2019)."
            }
          },
          {
            domaine: "politique",
            noms: {
              de: "Emmanuel Macron und Olaf Scholz",
              fr: "Emmanuel Macron et Olaf Scholz"
            },
            periode: {
              de: "2021–2025",
              fr: "2021–2025"
            },
            texte: {
              de: "Sie feiern an der Sorbonne den 60. Jahrestag des Élysée-Vertrags (2023).",
              fr: "Ils fêtent les 60 ans du traité de l’Élysée à la Sorbonne (2023)."
            }
          },
          {
            domaine: "politique",
            noms: {
              de: "Emmanuel Macron und Friedrich Merz",
              fr: "Emmanuel Macron et Friedrich Merz"
            },
            periode: {
              de: "seit 2025",
              fr: "depuis 2025"
            },
            texte: {
              de: "Seine erste offizielle Auslandsreise führt Bundeskanzler Merz nach Paris (Mai 2025).",
              fr: "Pour son premier voyage officiel à l’étranger, le chancelier Merz va à Paris (mai 2025)."
            }
          },
          {
            domaine: "sport",
            noms: {
              de: "Laura Siegemund (Deutschland) und Édouard Roger-Vasselin (Frankreich)",
              fr: "Laura Siegemund (Allemagne) et Édouard Roger-Vasselin (France)"
            },
            periode: {
              de: "2024",
              fr: "2024"
            },
            texte: {
              de: "Gemeinsam gewinnen sie am 6. Juni 2024 das gemischte Doppel beim Tennisturnier von Roland-Garros.",
              fr: "Ensemble, ils gagnent le double mixte du tournoi de tennis de Roland-Garros, le 6 juin 2024."
            }
          },
          {
            domaine: "sport",
            noms: {
              de: "Patrick Battiston (Frankreich) und Harald Schumacher (Westdeutschland)",
              fr: "Patrick Battiston (France) et Harald Schumacher (Allemagne de l’Ouest)"
            },
            periode: {
              de: "1982",
              fr: "1982"
            },
            texte: {
              de: "Im Halbfinale der Weltmeisterschaft in Sevilla verletzt der deutsche Torwart den französischen Spieler schwer. Eine Woche später treffen sich die beiden Spieler vor den Kameras, und Battiston verzeiht ihm.",
              fr: "Pendant la demi-finale de la Coupe du monde à Séville, le gardien allemand blesse gravement le joueur français. Une semaine plus tard, les deux joueurs se rencontrent devant les caméras et Battiston lui pardonne."
            }
          },
          {
            domaine: "culture",
            noms: {
              de: "Romy Schneider und Alain Delon",
              fr: "Romy Schneider et Alain Delon"
            },
            periode: {
              de: "1958–1963",
              fr: "1958–1963"
            },
            texte: {
              de: "Romy Schneider, in Wien geboren und Star des deutschsprachigen Films („Sissi“), und der französische Schauspieler Alain Delon sind ein berühmtes Paar. Später spielen sie noch einmal zusammen in „Der Swimmingpool“ (1969).",
              fr: "Romy Schneider, née à Vienne, star du cinéma de langue allemande (« Sissi »), et l’acteur français Alain Delon forment un couple célèbre. Plus tard, ils jouent de nouveau ensemble dans « La Piscine » (1969)."
            }
          },
          {
            domaine: "culture",
            noms: {
              de: "Marlene Dietrich und Jean Gabin",
              fr: "Marlene Dietrich et Jean Gabin"
            },
            periode: "",
            texte: {
              de: "Der in Berlin geborene Filmstar und der französische Schauspieler erlebten eine große Liebesgeschichte.",
              fr: "La star de cinéma née à Berlin et l’acteur français ont vécu une grande histoire d’amour."
            }
          }
        ],
        placeholder: {
          de: "Ein weiteres deutsch-französisches Paar: …",
          fr: "Un autre couple franco-allemand : …"
        }
      },
      sources: [
        "fa-aix",
        "elysee-2019",
        "diplo-aix",
        "fa-chrono-1948",
        "ina-giscard-schmidt",
        "ina-verdun",
        "fa-decl-2003",
        "deutschland-dday",
        "breg-merkel-2009",
        "fa-chrono-2012",
        "elysee-sorbonne-2023",
        "breg-merz-2025",
        "elysee-presidents",
        "rg-siegemund",
        "ina-battiston",
        "ina-delon-schneider",
        "deutschland-dietrich"
      ]
    },
    {
      id: "1950-schuman",
      phase: "premiers-pas",
      annee: 1950,
      date: "1950-05-09",
      lieu: {
        de: "Paris",
        fr: "Paris"
      },
      titre: {
        de: "Die Schuman-Erklärung",
        fr: "La déclaration Schuman"
      },
      phrase: {
        de: "Am 9. Mai 1950 schlägt der französische Minister Robert Schuman vor, die Kohle und den Stahl Frankreichs und Deutschlands zusammenzulegen.",
        fr: "Le 9 mai 1950, le ministre français Robert Schuman propose de mettre en commun le charbon et l’acier de la France et de l’Allemagne."
      },
      texte: {
        de: "Robert Schuman schlägt vor, Kohle und Stahl einer gemeinsamen Behörde zu unterstellen. Beide sind unverzichtbar für die Industrie und für die Herstellung von Waffen. So wird ein Krieg zwischen Frankreich und Deutschland „materiell unmöglich“. Am 18. April 1951 gründen sechs Länder die EGKS, die Europäische Gemeinschaft für Kohle und Stahl.",
        fr: "Robert Schuman propose qu’une autorité commune gère le charbon et l’acier, indispensables pour l’industrie et pour fabriquer des armes. Ainsi, une guerre entre la France et l’Allemagne devient « matériellement impossible ». Le 18 avril 1951, six pays créent la CECA, la Communauté européenne du charbon et de l’acier."
      },
      pourquoi: {
        de: "Nur fünf Jahre nach dem Krieg schlägt Frankreich Deutschland eine Zusammenarbeit vor. Die Versöhnung wird zum Ausgangspunkt des vereinten Europas.",
        fr: "Cinq ans seulement après la guerre, la France propose à l’Allemagne de travailler ensemble. La réconciliation devient le point de départ de l’Europe unie."
      },
      note: {
        de: "Heute ist der 9. Mai der „Europatag“.",
        fr: "Aujourd’hui, le 9 mai est la « Journée de l’Europe »."
      },
      icone: "factory",
      sources: [
        "eu-schuman",
        "fa-chrono-1948",
        "eu-journee-europe"
      ]
    },
    {
      id: "1962-reims",
      phase: "premiers-pas",
      annee: 1962,
      date: "1962-07-08",
      lieu: {
        de: "Reims",
        fr: "Reims"
      },
      titre: {
        de: "Seite an Seite in der Kathedrale von Reims",
        fr: "Côte à côte dans la cathédrale de Reims"
      },
      phrase: {
        de: "Am 8. Juli 1962 nehmen Charles de Gaulle und Konrad Adenauer gemeinsam an einer Messe für den Frieden in der Kathedrale von Reims teil.",
        fr: "Le 8 juillet 1962, Charles de Gaulle et Konrad Adenauer assistent ensemble à une messe pour la paix dans la cathédrale de Reims."
      },
      texte: {
        de: "Bundeskanzler Adenauer ist zu einem offiziellen Besuch in Frankreich. Gemeinsam mit General de Gaulle nimmt er an einer Messe für Frieden und Versöhnung teil. Die beiden Männer kennen sich seit 1958 und sind Freunde geworden.",
        fr: "Le chancelier Adenauer est en visite officielle en France. Avec le général de Gaulle, il participe à une messe pour la paix et la réconciliation. Les deux hommes se connaissent depuis 1958 et sont devenus amis."
      },
      pourquoi: {
        de: "Für die Bundesregierung ist das der Beginn der Versöhnung: Die Spitzen der beiden früheren Feinde beten gemeinsam, in aller Öffentlichkeit. Sechs Monate später unterzeichnen sie den Élysée-Vertrag.",
        fr: "Pour le gouvernement allemand, c’est le début de la réconciliation : les chefs des deux anciens ennemis prient ensemble, en public. Six mois plus tard, ils signent le traité de l’Élysée."
      },
      icone: "church",
      sources: [
        "breg-reims",
        "fa-chrono-1961",
        "fa-chrono-1948"
      ]
    },
    {
      id: "1962-ludwigsburg",
      phase: "premiers-pas",
      annee: 1962,
      date: "1962-09-09",
      lieu: {
        de: "Ludwigsburg",
        fr: "Ludwigsburg"
      },
      titre: {
        de: "De Gaulle spricht zur deutschen Jugend",
        fr: "De Gaulle parle à la jeunesse allemande"
      },
      phrase: {
        de: "Am 9. September 1962 hält Charles de Gaulle am Schloss Ludwigsburg vor mehr als 10.000 Menschen eine Rede auf Deutsch an die deutsche Jugend.",
        fr: "Le 9 septembre 1962, au château de Ludwigsburg, Charles de Gaulle fait un discours en allemand pour la jeunesse allemande, devant plus de 10 000 personnes."
      },
      texte: {
        de: "Es ist der Höhepunkt seines offiziellen Besuchs in Westdeutschland (Bundesrepublik). Der französische Präsident hat seine Rede auf Deutsch auswendig gelernt. Er sagt zu den jungen Menschen: „Ich beglückwünsche Sie ferner, junge Deutsche zu sein, das heißt Kinder eines großen Volkes.“",
        fr: "C’est le moment fort de sa visite officielle en Allemagne de l’Ouest. Le président français a appris son discours par cœur, en allemand. Il dit aux jeunes : « Ich beglückwünsche Sie ferner, junge Deutsche zu sein, das heißt Kinder eines großen Volkes. » En français : « Je vous félicite d’être de jeunes Allemands, c’est-à-dire les enfants d’un grand peuple. »"
      },
      pourquoi: {
        de: "De Gaulle zeigt, dass die Jugend im Mittelpunkt der deutsch-französischen Freundschaft steht. Wenige Monate später gründen die beiden Länder das Deutsch-Französische Jugendwerk (DFJW).",
        fr: "De Gaulle montre que les jeunes sont au cœur de l’amitié franco-allemande. Quelques mois plus tard, les deux pays créent l’Office franco-allemand pour la Jeunesse (OFAJ)."
      },
      note: {
        de: "Ludwigsburg ist auch die Stadt der ersten deutsch-französischen Städtepartnerschaft (1950): ein wichtiger Ort der Freundschaft.",
        fr: "Ludwigsburg est aussi la ville du premier jumelage franco-allemand (1950) : un lieu important de l’amitié."
      },
      icone: "mic",
      sources: [
        "ofaj-histoire",
        "dfi-compact-2",
        "fa-chrono-1961"
      ]
    },
    {
      id: "1984-verdun",
      phase: "amitie-signee",
      annee: 1984,
      date: "1984-09-22",
      lieu: {
        de: "Douaumont bei Verdun",
        fr: "Douaumont, près de Verdun"
      },
      titre: {
        de: "Hand in Hand in Verdun",
        fr: "Main dans la main à Verdun"
      },
      phrase: {
        de: "Am 22. September 1984 halten sich François Mitterrand und Helmut Kohl am Beinhaus von Douaumont bei Verdun an den Händen.",
        fr: "Le 22 septembre 1984, François Mitterrand et Helmut Kohl se tiennent la main à l’ossuaire de Douaumont, près de Verdun."
      },
      texte: {
        de: "1916 kämpften in Verdun Franzosen und Deutsche in einer schrecklichen Schlacht gegeneinander. Im Beinhaus von Douaumont liegen die sterblichen Überreste von etwa 130.000 unbekannten französischen und deutschen Soldaten. Während der Zeremonie halten sich der französische Präsident und der deutsche Bundeskanzler lange schweigend an den Händen. Diese schlichte Geste, ganz ohne Worte, berührt viele Menschen.",
        fr: "En 1916, à Verdun, une terrible bataille a opposé Français et Allemands. L’ossuaire de Douaumont garde les restes d’environ 130 000 soldats inconnus, français et allemands. Pendant la cérémonie, le président français et le chancelier allemand se tiennent longuement la main, en silence. Ce geste simple, sans discours, touche beaucoup de gens."
      },
      pourquoi: {
        de: "Dieses Bild wird zum Symbol der deutsch-französischen Versöhnung: Die beiden Völker ehren gemeinsam ihre Toten.",
        fr: "Cette image devient le symbole de la réconciliation franco-allemande : les deux peuples honorent ensemble leurs morts."
      },
      icone: "heart-handshake",
      sources: [
        "breg-verdun",
        "diplo-douaumont",
        "ina-verdun"
      ]
    },
    {
      id: "1988-defense",
      phase: "amitie-signee",
      annee: 1988,
      date: "1988-01-22",
      lieu: {
        de: "Paris",
        fr: "Paris"
      },
      titre: {
        de: "Zusammenarbeit auch bei der Verteidigung",
        fr: "Coopérer aussi pour la défense"
      },
      phrase: {
        de: "Am 22. Januar 1988, zum 25. Jahrestag des Élysée-Vertrags, gründen Frankreich und Deutschland einen Deutsch-Französischen Verteidigungs- und Sicherheitsrat.",
        fr: "Le 22 janvier 1988, pour les 25 ans du traité de l’Élysée, la France et l’Allemagne créent un Conseil franco-allemand de défense et de sécurité."
      },
      texte: {
        de: "Im Élysée-Palast unterzeichnen die beiden Länder im Beisein von François Mitterrand und Helmut Kohl zwei Abkommen, die den Vertrag von 1963 ergänzen: eines zu Verteidigung und Sicherheit, das andere zu Wirtschaft und Finanzen. 1989 wird die Deutsch-Französische Brigade gegründet: Soldaten beider Länder dienen in derselben Einheit.",
        fr: "Au palais de l’Élysée, en présence de François Mitterrand et d’Helmut Kohl, les deux pays signent deux accords qui complètent le traité de 1963 : l’un pour la défense et la sécurité, l’autre pour l’économie et les finances. En 1989, la brigade franco-allemande est créée : des soldats des deux pays servent dans la même unité."
      },
      pourquoi: {
        de: "Die beiden Länder arbeiten sogar bei ihrer Verteidigung zusammen, einem sehr heiklen Bereich. Aus den ehemaligen Feinden sind Verbündete geworden.",
        fr: "Les deux pays coopèrent même pour leur défense, un domaine très sensible. Les anciens ennemis sont devenus des alliés."
      },
      note: {
        de: "Die Brigade wird am 2. Oktober 1989 offiziell gegründet; offiziell in Dienst gestellt wird sie am 17. Oktober 1990.",
        fr: "La brigade est officiellement créée le 2 octobre 1989 ; sa mise en service officielle a lieu le 17 octobre 1990."
      },
      icone: "shield",
      sources: [
        "fa-chrono-1986",
        "breg-1988",
        "bt-brigade"
      ]
    },
    {
      id: "1990-unite",
      phase: "europe",
      annee: 1990,
      date: "1990-10-03",
      titre: {
        de: "Das wiedervereinigte Deutschland",
        fr: "L’Allemagne réunifiée"
      },
      phrase: {
        de: "Am 3. Oktober 1990 werden die Bundesrepublik Deutschland (BRD) und die DDR zu einem einzigen Land: Deutschland ist wiedervereinigt.",
        fr: "Le 3 octobre 1990, la RFA et la RDA ne forment plus qu’un seul pays : l’Allemagne est réunifiée."
      },
      texte: {
        de: "Während des Kalten Krieges war Deutschland in zwei Staaten geteilt: die BRD im Westen und die DDR im Osten. Am 12. September 1990 unterzeichnen die beiden deutschen Staaten und die vier Siegermächte von 1945, darunter Frankreich, in Moskau den Zwei-plus-Vier-Vertrag. Das vereinte Deutschland kann wieder allein über sich entscheiden. Anfangs hatte Frankreich Angst vor einem zu starken Deutschland.",
        fr: "Pendant la guerre froide, l’Allemagne était coupée en deux États : la RFA à l’ouest et la RDA à l’est. Le 12 septembre 1990, à Moscou, les deux Allemagnes et les quatre vainqueurs de 1945, dont la France, signent le traité « 2 + 4 ». L’Allemagne unie peut de nouveau décider seule. Au début, la France avait peur d’une Allemagne trop forte."
      },
      pourquoi: {
        de: "Frankreich akzeptiert die deutsche Einheit, möchte aber zugleich ein stärker geeintes Europa. Bundeskanzler Kohl sagt, Deutschland verdanke diese Einheit der Hilfe seiner Verbündeten und Freunde und vor allem seiner französischen Freunde.",
        fr: "La France accepte l’unité allemande, mais veut en même temps une Europe plus unie. Le chancelier Kohl dit que l’Allemagne a eu cette unité « grâce à l’aide de nos alliés et amis et surtout de nos amis français »."
      },
      icone: "flag",
      sources: [
        "bpb-2plus4",
        "elysee-1990",
        "fa-chrono-1986"
      ]
    },
    {
      id: "1997-ufa",
      phase: "europe",
      annee: 1997,
      date: "1997-09-19",
      lieu: {
        de: "Weimar",
        fr: "Weimar"
      },
      titre: {
        de: "Eine Hochschule für zwei Länder",
        fr: "Une université pour deux pays"
      },
      phrase: {
        de: "Am 19. September 1997 unterzeichnen Frankreich und Deutschland in Weimar das Abkommen zur Gründung der Deutsch-Französischen Hochschule (DFH).",
        fr: "Le 19 septembre 1997, à Weimar, la France et l’Allemagne signent l’accord qui crée l’Université franco-allemande (UFA)."
      },
      texte: {
        de: "Die DFH hat keinen eigenen Campus: Sie ist ein Netzwerk aus etwa 210 Universitäten und Hochschulen und hat ihren Sitz in Saarbrücken. Die Studierenden absolvieren ihr Studium in beiden Ländern und erhalten zwei Abschlüsse. Heute nutzen jedes Jahr etwa 6.000 Studierende dieses Angebot.",
        fr: "L’UFA n’a pas de campus à elle : c’est un réseau d’environ 210 universités et écoles, avec son siège à Sarrebruck. Les étudiants font leurs études dans les deux pays et obtiennent deux diplômes. Aujourd’hui, environ 6 000 étudiants en profitent chaque année."
      },
      pourquoi: {
        de: "Nach dem AbiBac am Gymnasium kann man mit der DFH sein Studium auf beiden Seiten des Rheins fortsetzen. Sie bildet junge Menschen aus, die die Sprache und Kultur des Nachbarn gut kennen.",
        fr: "Après l’Abibac au lycée, l’UFA permet de continuer ses études des deux côtés du Rhin. Elle forme des jeunes qui connaissent bien la langue et la culture du voisin."
      },
      icone: "university",
      sources: [
        "ofaj-ufa",
        "fa-chrono-1996",
        "diplo-ufa"
      ]
    },
    {
      id: "2004-normandie",
      phase: "aujourdhui",
      annee: 2004,
      date: "2004-06-06",
      lieu: {
        de: "Caen",
        fr: "Caen"
      },
      titre: {
        de: "Ein deutscher Kanzler in der Normandie",
        fr: "Un chancelier allemand en Normandie"
      },
      phrase: {
        de: "Am 6. Juni 2004 nimmt Gerhard Schröder als erster deutscher Bundeskanzler an den Gedenkfeiern zur Landung der Alliierten in der Normandie (D-Day) teil.",
        fr: "Le 6 juin 2004, Gerhard Schröder est le premier chancelier allemand à participer aux cérémonies du Débarquement en Normandie."
      },
      texte: {
        de: "Am 6. Juni 1944 landeten die Alliierten in der Normandie, um das besetzte Frankreich zu befreien. Sechzig Jahre später empfängt Präsident Jacques Chirac Gerhard Schröder in Caen. Er sagt zu ihm: „Sie sind heute hier. Sie vertreten Deutschland und das deutsche Volk“ (übersetzt).",
        fr: "Le 6 juin 1944, les Alliés ont débarqué en Normandie pour libérer la France occupée. Soixante ans plus tard, le président Jacques Chirac accueille Gerhard Schröder à Caen. Il lui dit : « Vous êtes là aujourd’hui. Vous représentez l’Allemagne et le peuple allemand. »"
      },
      pourquoi: {
        de: "Der frühere Feind wird als Freund eingeladen. Für Jacques Chirac ist das „ein äußerst bewegender Moment“ (übersetzt).",
        fr: "L’ancien ennemi est invité comme un ami. Pour Jacques Chirac, c’est « un moment de très grande émotion »."
      },
      note: {
        de: "Laut der Website deutschland.de, die im Auftrag des Auswärtigen Amts veröffentlicht wird, war Helmut Kohl bereits 1994 eingeladen worden, war aber nicht gekommen. Deshalb gilt Schröder als erster Kanzler, der teilgenommen hat.",
        fr: "Selon le site deutschland.de, publié pour le ministère allemand des Affaires étrangères, Helmut Kohl avait déjà été invité en 1994, mais il n’était pas venu. On dit donc que Schröder est le premier chancelier à participer."
      },
      icone: "flower",
      sources: [
        "elysee-caen-2004",
        "deutschland-dday",
        "fa-chrono-2001"
      ]
    },
    {
      id: "2006-manuel-histoire",
      phase: "aujourdhui",
      annee: 2006,
      date: "2006-07-10",
      lieu: {
        de: "Saarbrücken",
        fr: "Sarrebruck"
      },
      titre: {
        de: "Dasselbe Geschichtsbuch auf beiden Seiten",
        fr: "Le même livre d’histoire des deux côtés"
      },
      phrase: {
        de: "Am 10. Juli 2006 wird in Saarbrücken das erste deutsch-französische Geschichtsbuch vorgestellt: dasselbe Buch für Schülerinnen und Schüler der Oberstufe in beiden Ländern.",
        fr: "Le 10 juillet 2006, le premier manuel d’histoire franco-allemand est présenté à Sarrebruck : le même livre pour les lycéens des deux pays."
      },
      texte: {
        de: "Das Buch heißt „Histoire/Geschichte“. Der zuerst erschienene Band behandelt Europa und die Welt seit 1945. Es gibt das Buch auf Französisch und auf Deutsch, mit demselben Inhalt. Die Idee stammt von jungen Menschen: Das Deutsch-Französische Jugendparlament hat sie 2003 vorgeschlagen.",
        fr: "Ce livre s’appelle « Histoire/Geschichte ». Le premier volume publié parle de l’Europe et du monde depuis 1945. Il existe en français et en allemand, avec le même contenu. L’idée vient des jeunes : le Parlement franco-allemand des jeunes l’a proposée en 2003."
      },
      pourquoi: {
        de: "Frühere Feinde erzählen ihre Geschichte gemeinsam. Schülerinnen und Schüler beider Länder können mit demselben Buch etwas über die Vergangenheit lernen.",
        fr: "D’anciens ennemis racontent ensemble leur histoire. Les élèves des deux pays peuvent étudier le passé avec le même livre."
      },
      icone: "book-open-text",
      sources: [
        "fa-chrono-2006",
        "aa-geschichtsbuch"
      ]
    },
    {
      id: "2013-oradour",
      phase: "aujourdhui",
      annee: 2013,
      date: "2013-09-04",
      lieu: {
        de: "Oradour-sur-Glane",
        fr: "Oradour-sur-Glane"
      },
      titre: {
        de: "Zwei Präsidenten in Oradour-sur-Glane",
        fr: "Deux présidents à Oradour-sur-Glane"
      },
      phrase: {
        de: "Am 4. September 2013 besucht Joachim Gauck als erster deutscher Bundespräsident Oradour-sur-Glane, gemeinsam mit François Hollande.",
        fr: "Le 4 septembre 2013, Joachim Gauck est le premier président allemand à se rendre à Oradour-sur-Glane, avec François Hollande."
      },
      texte: {
        de: "Am 10. Juni 1944 töteten Soldaten der SS-Division „Das Reich“ in diesem Dorf im Limousin 642 Menschen, darunter viele Frauen und Kinder. Die Ruinen des Dorfes wurden erhalten: Heute ist dies ein Ort der Erinnerung. 2013 ehren die beiden Präsidenten zusammen mit Überlebenden des Massakers die Opfer.",
        fr: "Le 10 juin 1944, des soldats de la division SS « Das Reich » ont tué 642 personnes dans ce village du Limousin, dont beaucoup de femmes et d’enfants. Les ruines du village ont été conservées : c’est aujourd’hui un lieu de mémoire. En 2013, les deux présidents rendent hommage aux victimes avec des survivants du massacre."
      },
      pourquoi: {
        de: "Der deutsche Bundespräsident erkennt das Verbrechen an, das Deutsche begangen haben. Für François Hollande ist die Freundschaft zwischen den beiden Ländern „ein Vorbild für die ganze Welt“ (übersetzt).",
        fr: "Le président allemand reconnaît le crime commis par des Allemands. Pour François Hollande, l’amitié entre les deux pays est « un exemple pour le monde entier »."
      },
      note: {
        de: "Die meisten Täter wurden nie bestraft. Joachim Gauck sagt, er teile die Bitterkeit der Überlebenden.",
        fr: "La plupart des coupables n’ont jamais été punis. Joachim Gauck dit qu’il partage l’amertume des survivants."
      },
      icone: "flower-2",
      sources: [
        "bpb-oradour",
        "elysee-oradour",
        "breg-gauck-oradour",
        "fa-chrono-2012"
      ]
    },
    {
      id: "2020-relance",
      phase: "aujourdhui",
      annee: 2020,
      date: "2020-05-18",
      titre: {
        de: "Gemeinsam gegen die Covid-19-Krise",
        fr: "Ensemble face à la crise du Covid-19"
      },
      phrase: {
        de: "Am 18. Mai 2020 schlagen Angela Merkel und Emmanuel Macron gemeinsam einen europäischen Fonds in Höhe von 500 Milliarden Euro gegen die Covid-19-Krise vor.",
        fr: "Le 18 mai 2020, Angela Merkel et Emmanuel Macron proposent ensemble un fonds européen de 500 milliards d’euros contre la crise du Covid-19."
      },
      texte: {
        de: "Die Pandemie trifft die europäische Wirtschaft hart. Frankreich und Deutschland schlagen vor, dass sich die Europäische Union Geld leiht, um den am stärksten betroffenen Regionen und Branchen zu helfen. Im Juli 2020 einigen sich die 27 EU-Länder auf einen noch größeren Plan: 750 Milliarden Euro.",
        fr: "La pandémie frappe durement l’économie européenne. La France et l’Allemagne proposent que l’Union européenne emprunte de l’argent pour aider les régions et les secteurs les plus touchés. En juillet 2020, les 27 pays de l’UE se mettent d’accord sur un plan encore plus grand : 750 milliards d’euros."
      },
      pourquoi: {
        de: "Paris und Berlin sind beim Thema Geld nicht immer einer Meinung. Hier finden sie einen Kompromiss und zeigen, dass Europa in einer Krise solidarisch sein kann.",
        fr: "Paris et Berlin n’ont pas toujours le même avis sur l’argent. Ici, ils trouvent un compromis et montrent que l’Europe peut être solidaire pendant une crise."
      },
      icone: "hand-heart",
      sources: [
        "elysee-2020",
        "breg-2020-conseil"
      ]
    },
    {
      id: "2023-60-ans",
      phase: "aujourdhui",
      annee: 2023,
      date: "2023-01-22",
      lieu: {
        de: "Paris",
        fr: "Paris"
      },
      titre: {
        de: "60 Jahre Élysée-Vertrag",
        fr: "Les 60 ans du traité de l’Élysée"
      },
      phrase: {
        de: "Am 22. Januar 2023 feiern Frankreich und Deutschland an der Sorbonne in Paris den 60. Jahrestag des Élysée-Vertrags.",
        fr: "Le 22 janvier 2023, la France et l’Allemagne fêtent à la Sorbonne, à Paris, les 60 ans du traité de l’Élysée."
      },
      texte: {
        de: "Emmanuel Macron und Bundeskanzler Olaf Scholz halten jeweils eine Rede vor Abgeordneten und jungen Menschen aus beiden Ländern. Danach kommen die beiden Regierungen im Élysée-Palast zusammen. Sie kündigen Projekte für junge Menschen an, zum Beispiel eine Bahnfahrkarte, die im Sommer 2023 in beiden Ländern gilt, und das Programm „Génération Europe“ des Deutsch-Französischen Jugendwerks (DFJW).",
        fr: "Emmanuel Macron et le chancelier Olaf Scholz font chacun un discours devant des parlementaires et des jeunes des deux pays. Ensuite, les deux gouvernements se réunissent au palais de l’Élysée. Ils annoncent des projets pour les jeunes, par exemple un billet de train valable dans les deux pays pour l’été 2023 et le programme « Génération Europe » de l’OFAJ."
      },
      pourquoi: {
        de: "Die 1963 besiegelte Freundschaft ist immer noch lebendig. Wie 1963 richten sich die neuen Projekte vor allem an junge Menschen.",
        fr: "L’amitié signée en 1963 est toujours vivante. Comme en 1963, les nouveaux projets s’adressent surtout aux jeunes."
      },
      icone: "heart",
      sources: [
        "elysee-sorbonne-2023",
        "elysee-decl-2023",
        "elysee-cmfa-2023"
      ]
    },
    {
      id: "2026-bruhl",
      phase: "aujourdhui",
      annee: 2026,
      date: "2026-07-17",
      lieu: {
        de: "Brühl",
        fr: "Brühl"
      },
      titre: {
        de: "Ein Deutsch-Französischer Ministerrat in Brühl",
        fr: "Un Conseil des ministres franco-allemand à Brühl"
      },
      phrase: {
        de: "Am 17. Juli 2026 kommen die französische und die deutsche Regierung im Schloss Augustusburg in Brühl zusammen, wo sich Adenauer und de Gaulle bereits 1962 getroffen hatten.",
        fr: "Le 17 juillet 2026, les gouvernements français et allemand se réunissent au château d’Augustusburg, à Brühl, où Adenauer et de Gaulle s’étaient déjà rencontrés en 1962."
      },
      texte: {
        de: "Emmanuel Macron und Bundeskanzler Friedrich Merz sprechen mit ihren Ministerinnen und Ministern über Sicherheit, Wirtschaft und Europa. Außerdem wollen sie junge Menschen im Internet besser schützen, mit einer „digitalen Volljährigkeit“: einem Mindestalter für die Nutzung sozialer Netzwerke. Sie erinnern daran, dass sich dank des Deutsch-Französischen Jugendwerks (DFJW) bereits mehr als 10 Millionen junge Menschen begegnet sind.",
        fr: "Emmanuel Macron et le chancelier Friedrich Merz parlent de sécurité, d’économie et d’Europe avec leurs ministres. Ils veulent aussi mieux protéger les jeunes sur Internet, avec une « majorité numérique » : un âge minimum pour utiliser les réseaux sociaux. Ils rappellent que plus de 10 millions de jeunes se sont déjà rencontrés grâce à l’OFAJ."
      },
      pourquoi: {
        de: "Vierundsechzig Jahre nach dem Treffen von 1962 am selben Ort entscheiden Paris und Berlin weiterhin gemeinsam, auch bei neuen Themen wie dem Internet.",
        fr: "Soixante-quatre ans après la rencontre de 1962 au même endroit, Paris et Berlin continuent à décider ensemble, même sur des sujets nouveaux comme Internet."
      },
      icone: "building-2",
      sources: [
        "elysee-2026-concl",
        "breg-2026-fr",
        "elysee-2026-visit"
      ]
    }
  ],
  sources: [
    {
      id: "dfi-75ans",
      titre: "75 ans jumelage Montbéliard Ludwigsburg",
      editeur: {
        de: "Deutsch-Französisches Institut (dfi), Ludwigsburg",
        fr: "Institut franco-allemand dfi, Ludwigsburg"
      },
      url: "https://www.dfi.de/fr/projets/75-ans-jumelage-montbeliard-ludwigsburg"
    },
    {
      id: "dfi-debuts",
      titre: "Die Anfänge der Partnerschaft Ludwigsburg – Montbéliard",
      editeur: {
        de: "Deutsch-Französisches Institut (dfi), Ludwigsburg",
        fr: "Institut franco-allemand dfi, Ludwigsburg"
      },
      langue: "de",
      url: "https://www.dfi.de/dossiers/die-anfaenge-der-partnerschaft-ludwigsburg-montbeliard"
    },
    {
      id: "fa-jumelages",
      titre: "Jumelages et partenariats locaux",
      editeur: {
        de: "France-Allemagne.fr, offizielle Website beider Regierungen",
        fr: "France-Allemagne.fr, site officiel des deux gouvernements"
      },
      url: "https://france-allemagne.fr/fr/politique-economie-developpement-durable/les-politiques-de-cooperation/jumelages-et-partenariats"
    },
    {
      id: "dfg-dates",
      titre: "Dates de l’histoire du lycée",
      editeur: {
        de: "Deutsch-Französisches Gymnasium Saarbrücken",
        fr: "Lycée franco-allemand de Sarrebruck"
      },
      url: "https://dfg-lfa.org/fr/unsere-schule/schulgeschichte/daten-der-schulgeschichte/"
    },
    {
      id: "dfg-reseau-2021",
      titre: "Le réseau des LFA fête deux naissances et se réunit pour la première fois à cinq !",
      editeur: {
        de: "Deutsch-Französisches Gymnasium Saarbrücken",
        fr: "Lycée franco-allemand de Sarrebruck"
      },
      url: "https://dfg-lfa.org/fr/2021/11/as-netzwerk-der-dfg-feiert-zwei-neuzugaenge-und-trifft-sich-zum-ersten-mal-zu-fuenft/"
    },
    {
      id: "hamburg-2020",
      titre: {
        de: "Parlez-vous Français? Gründung des Deutsch-Französischen Gymnasiums (21. September 2020)",
        fr: "Parlez-vous Français? Gründung des Deutsch-Französischen Gymnasiums (21 septembre 2020)"
      },
      editeur: {
        de: "Freie und Hansestadt Hamburg, Senatskanzlei",
        fr: "Ville de Hambourg, chancellerie du Sénat"
      },
      langue: "de",
      url: "https://www.hamburg.de/politik-und-verwaltung/behoerden/senatskanzlei/aktuelles/pressemeldungen/2020-09-21-pr-gruendung-deutsch-franzoesisches-gymnasium-517778"
    },
    {
      id: "fa-elysee",
      titre: "Traité de l’Élysée (22 janvier 1963), texte du traité",
      editeur: {
        de: "France-Allemagne.fr, offizielle Website beider Regierungen",
        fr: "France-Allemagne.fr, site officiel des deux gouvernements"
      },
      url: "https://france-allemagne.fr/fr/le-couple-franco-allemand/historique/traites/traite-de-lelysee-22-janvier-1963"
    },
    {
      id: "elysee-1963",
      titre: "Signature du traité de l’Élysée (22 janvier 1963)",
      editeur: {
        de: "Präsidialamt der Französischen Republik (Élysée)",
        fr: "Présidence de la République française"
      },
      url: "https://www.elysee.fr/charles-de-gaulle/1963/01/22/signature-du-traite-de-lelysee-22-janvier-1963"
    },
    {
      id: "ina-1963",
      titre: "Le 22 janvier 1963, le jour de la réconciliation entre la France et l’Allemagne",
      editeur: {
        de: "INA, Institut national de l’audiovisuel (französisches Archiv für Radio und Fernsehen)",
        fr: "INA, Institut national de l’audiovisuel"
      },
      url: "https://www.ina.fr/ina-eclaire-actu/traite-elysee-france-allemagne-de-gaulle-adenauer"
    },
    {
      id: "ofaj-histoire",
      titre: "L’OFAJ : une histoire franco-allemande",
      editeur: {
        de: "Deutsch-Französisches Jugendwerk (DFJW)",
        fr: "Office franco-allemand pour la Jeunesse, OFAJ"
      },
      url: "https://www.ofaj.org/institution/lhistoire-de-loffice-franco-allemand-pour-la-jeunesse"
    },
    {
      id: "ofaj-50ans",
      titre: "L’Office franco-allemand pour la Jeunesse a 50 ans (PDF)",
      editeur: {
        de: "Deutsch-Französisches Jugendwerk (DFJW)",
        fr: "Office franco-allemand pour la Jeunesse, OFAJ"
      },
      url: "https://www.ofaj.org/sites/default/files/media/l-office-franco-allemand-pour-la-jeunesse-a-50-ans.pdf"
    },
    {
      id: "ofaj-portrait",
      titre: "Portrait de l’OFAJ (PDF)",
      editeur: {
        de: "Deutsch-Französisches Jugendwerk (DFJW)",
        fr: "Office franco-allemand pour la Jeunesse, OFAJ"
      },
      url: "https://www.ofaj.org/sites/default/files/2025-10/ofaj_portrait_1_page_2025.pdf"
    },
    {
      id: "ofaj-jao",
      titre: "Jeunes Ambassadrices et Ambassadeurs OFAJ",
      editeur: {
        de: "Deutsch-Französisches Jugendwerk (DFJW)",
        fr: "Office franco-allemand pour la Jeunesse, OFAJ"
      },
      url: "https://www.ofaj.org/programmes-formations/jeunes-ambassadrices-et-ambassadeurs-ofaj"
    },
    {
      id: "bpb-arte",
      titre: "ARTE (Das Europalexikon)",
      editeur: {
        de: "Bundeszentrale für politische Bildung (bpb)",
        fr: "Bundeszentrale für politische Bildung, bpb"
      },
      langue: "de",
      url: "https://www.bpb.de/kurz-knapp/lexika/das-europalexikon/176681/arte/"
    },
    {
      id: "fa-chrono-1991",
      titre: "Chronologie 1991–1995 (30 mai 1992 : premières émissions d’ARTE)",
      editeur: {
        de: "France-Allemagne.fr, offizielle Website beider Regierungen",
        fr: "France-Allemagne.fr, site officiel des deux gouvernements"
      },
      url: "https://france-allemagne.fr/fr/le-couple-franco-allemand/historique/chronologie/1995-1991"
    },
    {
      id: "fa-arte-geie",
      titre: "ARTE G.E.I.E.",
      editeur: {
        de: "France-Allemagne.fr, offizielle Website beider Regierungen",
        fr: "France-Allemagne.fr, site officiel des deux gouvernements"
      },
      langue: "de",
      url: "https://france-allemagne.fr/de/kultur-bildung-wissenschaft/bildung-wissenschaft/kultur-medien/arte-geie"
    },
    {
      id: "fa-abibac",
      titre: "AbiBac",
      editeur: {
        de: "France-Allemagne.fr, offizielle Website beider Regierungen",
        fr: "France-Allemagne.fr, site officiel des deux gouvernements"
      },
      langue: "de",
      url: "https://france-allemagne.fr/de/kultur-bildung-wissenschaft/bildung-wissenschaft/bildung/abibac"
    },
    {
      id: "education-abibac",
      titre: "L’Abibac",
      editeur: {
        de: "Französisches Bildungsministerium",
        fr: "Ministère de l’Éducation nationale"
      },
      url: "https://www.education.gouv.fr/reussir-au-lycee/l-abibac-6638"
    },
    {
      id: "education-dispositifs",
      titre: "Les dispositifs franco-allemands",
      editeur: {
        de: "Französisches Bildungsministerium",
        fr: "Ministère de l’Éducation nationale"
      },
      url: "https://www.education.gouv.fr/les-dispositifs-franco-allemands-2030"
    },
    {
      id: "fa-decl-2003",
      titre: "Déclaration commune franco-allemande à l’occasion du 40e anniversaire du traité de l’Élysée (Paris, 22 janvier 2003)",
      editeur: {
        de: "France-Allemagne.fr, offizielle Website beider Regierungen",
        fr: "France-Allemagne.fr, site officiel des deux gouvernements"
      },
      url: "https://france-allemagne.fr/fr/le-couple-franco-allemand/historique/traites/declaration-commune-franco-allemande-loccasion-du"
    },
    {
      id: "bundestag-2003",
      titre: "22. Januar 2003: Erste gemeinsame Sitzung des deutschen und französischen Parlaments",
      editeur: {
        de: "Deutscher Bundestag",
        fr: "Bundestag, Parlement allemand"
      },
      langue: "de",
      url: "https://www.bundestag.de/dokumente/textarchiv/2023/kw03-kalenderblatt-gemeinsame-sitzung-929244"
    },
    {
      id: "elysee-2004",
      titre: "Déclaration commune de Jacques Chirac et Gerhard Schröder sur la journée franco-allemande (21 janvier 2004)",
      editeur: {
        de: "Präsidialamt der Französischen Republik (Élysée)",
        fr: "Présidence de la République française"
      },
      url: "https://www.elysee.fr/jacques-chirac/2004/01/21/declaration-commune-de-jacques-chirac-president-de-la-republique-et-gerhard-schroder-chancelier-allemand-sur-la-journee-de-commemoration-de-la-signature-du-traite-de-lelysee-et-lincitation-a-lapprentissage-du-francais-en-allemagne-et-de-lallemand"
    },
    {
      id: "dfjw-22jan",
      titre: "Der Deutsch-Französische Tag am 22. Januar",
      editeur: {
        de: "Deutsch-Französisches Jugendwerk (DFJW / OFAJ)",
        fr: "Office franco-allemand pour la Jeunesse, OFAJ / DFJW"
      },
      langue: "de",
      url: "https://www.dfjw.org/institution/die-geschichte-des-deutsch-franzoesischen-jugendwerks/der-deutsch-franzoesische-tag-am-22-januar"
    },
    {
      id: "ofaj-decouverte",
      titre: "La Journée découverte franco-allemande pour les écoles (PDF)",
      editeur: {
        de: "Deutsch-Französisches Jugendwerk (DFJW)",
        fr: "Office franco-allemand pour la Jeunesse, OFAJ"
      },
      url: "https://www.ofaj.org/sites/default/files/media/journee-decouverte-pour-ecoles.pdf"
    },
    {
      id: "fa-aix",
      titre: "Traité de coopération franco-allemand d’Aix-la-Chapelle (22 janvier 2019)",
      editeur: {
        de: "France-Allemagne.fr, offizielle Website beider Regierungen",
        fr: "France-Allemagne.fr, site officiel des deux gouvernements"
      },
      url: "https://france-allemagne.fr/fr/le-couple-franco-allemand/historique/traites/traite-de-cooperation-franco-allemand-daix-la-chapelle"
    },
    {
      id: "elysee-2019",
      titre: "Signature du traité franco-allemand d’Aix-la-Chapelle",
      editeur: {
        de: "Präsidialamt der Französischen Republik (Élysée)",
        fr: "Présidence de la République française"
      },
      url: "https://www.elysee.fr/emmanuel-macron/2019/01/22/signature-du-traite-franco-allemand-d-aix-la-chapelle"
    },
    {
      id: "diplo-aix",
      titre: "Le traité d’Aix-la-Chapelle sur la coopération et l’intégration franco-allemandes",
      editeur: {
        de: "Französisches Ministerium für Europa und auswärtige Angelegenheiten",
        fr: "Ministère de l’Europe et des Affaires étrangères"
      },
      url: "https://www.diplomatie.gouv.fr/fr/le-ministere-en-action/promouvoir-une-europe-souveraine/la-cooperation-franco-allemande/le-traite-d-aix-la-chapelle-sur-la-cooperation-et-l-integration-franco-allemandes"
    },
    {
      id: "defense-1870",
      titre: "La guerre franco-prussienne de 1870",
      editeur: {
        de: "Französisches Verteidigungsministerium, „Chemins de mémoire“ (Wege der Erinnerung)",
        fr: "Ministère des Armées, Chemins de mémoire"
      },
      url: "https://www.defense.gouv.fr/chemins-memoire/histoire-memoires/ressources-historiques/1870-1871-guerre-franco-prussienne/guerre-franco-0"
    },
    {
      id: "bpb-1870",
      titre: "Versailles und der Deutsch-Französische Krieg von 1870/71",
      editeur: {
        de: "Bundeszentrale für politische Bildung (bpb)",
        fr: "Bundeszentrale für politische Bildung, bpb"
      },
      langue: "de",
      url: "https://www.bpb.de/shop/zeitschriften/apuz/reichsgruendung-2021/325047/versailles-und-der-deutsch-franzoesische-krieg-von-1870-71/"
    },
    {
      id: "dhm-1914",
      titre: "Erster Weltkrieg: Kriegserklärungen",
      editeur: {
        de: "Deutsches Historisches Museum, LeMO",
        fr: "Deutsches Historisches Museum, LeMO"
      },
      langue: "de",
      url: "https://www.dhm.de/lemo/kapitel/erster-weltkrieg/kriegsverlauf/kriegserklaerungen"
    },
    {
      id: "defense-verdun",
      titre: "1916-2026. Les 110 ans de la bataille de Verdun",
      editeur: {
        de: "Französisches Verteidigungsministerium",
        fr: "Ministère des Armées"
      },
      url: "https://www.defense.gouv.fr/actualites/1916-2026-110-ans-bataille-verdun"
    },
    {
      id: "defense-1918",
      titre: "8 novembre 1918 - 11 novembre 1918 : ces négociations qui mirent fin à la Grande Guerre",
      editeur: {
        de: "Französisches Verteidigungsministerium",
        fr: "Ministère des Armées"
      },
      url: "https://www.defense.gouv.fr/actualites/8-novembre-1918-11-novembre-1918-ces-negociations-qui-mirent-fin-grande-guerre"
    },
    {
      id: "bpb-1919",
      titre: "1919: Pariser Friedenskonferenz",
      editeur: {
        de: "Bundeszentrale für politische Bildung (bpb)",
        fr: "Bundeszentrale für politische Bildung, bpb"
      },
      langue: "de",
      url: "https://www.bpb.de/kurz-knapp/hintergrund-aktuell/283961/1919-pariser-friedenskonferenz/"
    },
    {
      id: "ina-versailles",
      titre: "Le traité de Versailles de 1919 : traité de paix ou diktat contre l’Allemagne ?",
      editeur: {
        de: "INA, Institut national de l’audiovisuel (französisches Archiv für Radio und Fernsehen)",
        fr: "INA, Institut national de l’audiovisuel"
      },
      url: "https://www.ina.fr/ina-eclaire-actu/le-traite-de-versailles-de-1919-traite-de-paix-ou-diktat-contre-l-allemagne"
    },
    {
      id: "defense-1939",
      titre: "France 1939. La drôle de guerre",
      editeur: {
        de: "Französisches Verteidigungsministerium, „Chemins de mémoire“ (Wege der Erinnerung)",
        fr: "Ministère des Armées, Chemins de mémoire"
      },
      url: "https://www.defense.gouv.fr/chemins-memoire/histoire-memoires/ressources-historiques/seconde-guerre-mondiale/operations-militaires/1939-1940-6"
    },
    {
      id: "elysee-hollande-2012",
      titre: "Discours de François Hollande sur la déportation des Juifs pendant la Seconde Guerre mondiale (22 juillet 2012)",
      editeur: {
        de: "Präsidialamt der Französischen Republik (Élysée)",
        fr: "Présidence de la République française"
      },
      url: "https://www.elysee.fr/francois-hollande/2012/07/22/declaration-de-m-francois-hollande-president-de-la-republique-sur-la-deportation-des-juifs-pendant-la-deuxieme-guerre-mondiale-et-sur-la-lutte-contre-lantisemitisme-a-paris-le-22-juillet-2012"
    },
    {
      id: "defense-8mai1945",
      titre: "8 mai 1945 : la seconde capitulation de l’Allemagne nazie",
      editeur: {
        de: "Französisches Verteidigungsministerium",
        fr: "Ministère des Armées"
      },
      url: "https://www.defense.gouv.fr/actualites/8-mai-1945-seconde-capitulation-lallemagne-nazie"
    },
    {
      id: "bpb-zivil",
      titre: "Die Rolle der Zivilgesellschaft in der deutsch-französischen Annäherung",
      editeur: {
        de: "Bundeszentrale für politische Bildung (bpb)",
        fr: "Bundeszentrale für politische Bildung, bpb"
      },
      langue: "de",
      url: "https://www.bpb.de/themen/europa/frankreich/152429/die-rolle-der-zivilgesellschaft-in-der-deutsch-franzoesischen-annaeherung/"
    },
    {
      id: "dfi-geschichte",
      titre: "Geschichte des Deutsch-Französischen Instituts",
      editeur: {
        de: "Deutsch-Französisches Institut (dfi), Ludwigsburg",
        fr: "Institut franco-allemand dfi, Ludwigsburg"
      },
      langue: "de",
      url: "https://www.dfi.de/ueber-uns/geschichte"
    },
    {
      id: "dfi-rovan",
      titre: "Podcast « Qui était Joseph Rovan ? Résistant, déporté et artisan de l’amitié entre la France et l’Allemagne »",
      editeur: {
        de: "Deutsch-Französisches Institut (dfi), Ludwigsburg",
        fr: "Institut franco-allemand dfi, Ludwigsburg"
      },
      url: "https://www.dfi.de/fr/actualites/informations/vue-detaillee/podcast-qui-etait-joseph-rovan-resistant-deporte-et-artisan-de-lamitie-entre-la-france-et-lallemagne"
    },
    {
      id: "eu-schuman",
      titre: "Déclaration Schuman, mai 1950",
      editeur: {
        de: "Europäische Union",
        fr: "Union européenne"
      },
      url: "https://european-union.europa.eu/principles-countries-history/history-eu/1945-59/schuman-declaration-may-1950_fr"
    },
    {
      id: "fa-chrono-1948",
      titre: "Chronologie 1948–1960",
      editeur: {
        de: "France-Allemagne.fr, offizielle Website beider Regierungen",
        fr: "France-Allemagne.fr, site officiel des deux gouvernements"
      },
      url: "https://france-allemagne.fr/fr/le-couple-franco-allemand/historique/chronologie/1960-1948"
    },
    {
      id: "breg-reims",
      titre: "8. Juli 1962: Mit einer Friedensmesse in Reims beginnt die Aussöhnung Deutschlands mit Frankreich",
      editeur: {
        de: "Bundesregierung",
        fr: "Gouvernement fédéral allemand, Bundesregierung"
      },
      langue: "de",
      url: "https://www.bundesregierung.de/breg-de/service/archiv-bundesregierung/8-juli-1962-mit-einer-friedensmesse-in-reims-beginnt-die-aussoehnung-deutschlands-mit-frankreich--1570642"
    },
    {
      id: "fa-chrono-1961",
      titre: "Chronologie 1961–1970",
      editeur: {
        de: "France-Allemagne.fr, offizielle Website beider Regierungen",
        fr: "France-Allemagne.fr, site officiel des deux gouvernements"
      },
      url: "https://france-allemagne.fr/fr/le-couple-franco-allemand/historique/chronologie/1970-1961"
    },
    {
      id: "dfi-compact-2",
      titre: {
        de: "Deutschland, Frankreich, und die Zukunft Europas – De Gaulles Rede an die deutsche Jugend nach 40 Jahren (dfi compact Nr. 2, PDF)",
        fr: "L’Allemagne, la France et l’avenir de l’Europe – Le discours du général de Gaulle à la jeunesse allemande, 40 ans après (dfi compact n° 2, PDF)"
      },
      editeur: {
        de: "Deutsch-Französisches Institut (dfi), Ludwigsburg",
        fr: "Institut franco-allemand dfi, Ludwigsburg"
      },
      langue: "bilingue",
      url: "https://www.dfi.de/fileadmin/dfi/pdf/veroeffentlichungen/dfi-compact/dfi-compact-nr-2.pdf"
    },
    {
      id: "breg-verdun",
      titre: "Un signe de rapprochement sur un ancien champ de bataille : le 22 septembre 1984 à Verdun",
      editeur: {
        de: "Bundesregierung",
        fr: "Gouvernement fédéral allemand, Bundesregierung"
      },
      url: "https://www.bundesregierung.de/breg-fr/service/archives/un-signe-de-rapprochement-sur-un-ancien-champ-de-bataille-le-22-septembre-1984-le-chancelier-f%C3%A9d%C3%A9ral-helmut-kohl-%C3%A0-dr-et-le-pr%C3%A9sident-fran%C3%A7ais-fran%C3%A7ois-mitterrand-rendent-hommage-%C3%A0-verdun-aux-morts-des-deux-guerres-mondiales-2159332"
    },
    {
      id: "diplo-douaumont",
      titre: "Ossuaire de Douaumont : la poignée de main Mitterrand-Kohl, 1984 (PDF)",
      editeur: {
        de: "Französisches Ministerium für Europa und auswärtige Angelegenheiten",
        fr: "Ministère de l’Europe et des Affaires étrangères"
      },
      url: "https://www.diplomatie.gouv.fr/files/files/le-ministere/lieux-emblematiques/5_notice_douaumont_ossuaire-new.pdf"
    },
    {
      id: "ina-verdun",
      titre: "Mitterrand et Kohl main dans la main, les 40 ans du « geste de Verdun »",
      editeur: {
        de: "INA, Institut national de l’audiovisuel (französisches Archiv für Radio und Fernsehen)",
        fr: "INA, Institut national de l’audiovisuel"
      },
      url: "https://www.ina.fr/ina-eclaire-actu/francois-mitterrand-helmut-kohl-allemagne-france-verdun-main"
    },
    {
      id: "fa-chrono-1986",
      titre: "Chronologie 1986–1990",
      editeur: {
        de: "France-Allemagne.fr, offizielle Website beider Regierungen",
        fr: "France-Allemagne.fr, site officiel des deux gouvernements"
      },
      url: "https://france-allemagne.fr/fr/le-couple-franco-allemand/historique/chronologie/1990-1986"
    },
    {
      id: "breg-1988",
      titre: {
        de: "Fünfundzwanzig Jahre Deutsch-Französischer Freundschaftsvertrag (22. Januar 1988)",
        fr: "Fünfundzwanzig Jahre Deutsch-Französischer Freundschaftsvertrag (22 janvier 1988)"
      },
      editeur: {
        de: "Bundesregierung, Bulletin",
        fr: "Gouvernement fédéral allemand, Bundesregierung, Bulletin"
      },
      langue: "de",
      url: "https://www.bundesregierung.de/breg-de/service/bulletin/fuenfundzwanzig-jahre-deutsch-franzoesischer-freundschaftsvertrag-jubilaeumsfeierlichkeiten-in-paris-am-22-januar-1988-807562"
    },
    {
      id: "bt-brigade",
      titre: "Aktueller Begriff: Die Deutsch-Französische Brigade (PDF)",
      editeur: {
        de: "Deutscher Bundestag, Wissenschaftliche Dienste",
        fr: "Bundestag, service scientifique"
      },
      langue: "de",
      url: "https://www.bundestag.de/resource/blob/194810/54f9e9e842640bd4574f51a31c7799d3/Die_Deutsch-Franzoesische_Brigade.pdf"
    },
    {
      id: "dhm-1871",
      titre: "1871: Reichsgründung im Krieg",
      editeur: {
        de: "Deutsches Historisches Museum, LeMO",
        fr: "Deutsches Historisches Museum, LeMO"
      },
      langue: "de",
      url: "https://www.dhm.de/lemo/rueckblick/lemo-rueckblick-1871-reichsgruendung-im-krieg"
    },
    {
      id: "dhm-1918",
      titre: "Erster Weltkrieg: Waffenstillstand 1918",
      editeur: {
        de: "Deutsches Historisches Museum, LeMO",
        fr: "Deutsches Historisches Museum, LeMO"
      },
      langue: "de",
      url: "https://www.dhm.de/lemo/kapitel/erster-weltkrieg/kriegsverlauf/waffenstillstand-1918"
    },
    {
      id: "defense-occupation",
      titre: "L’Occupation et la collaboration",
      editeur: {
        de: "Französisches Verteidigungsministerium, „Chemins de mémoire“ (Wege der Erinnerung)",
        fr: "Ministère des Armées, Chemins de mémoire"
      },
      url: "https://www.defense.gouv.fr/chemins-memoire/histoire-memoires/ressources-historiques/seconde-guerre-mondiale/loccupation-collaboration"
    },
    {
      id: "defense-france-occupee",
      titre: "La France occupée",
      editeur: {
        de: "Französisches Verteidigungsministerium, „Chemins de mémoire“ (Wege der Erinnerung)",
        fr: "Ministère des Armées, Chemins de mémoire"
      },
      url: "https://www.defense.gouv.fr/chemins-memoire/histoire-memoires/ressources-historiques/seconde-guerre-mondiale/loccupation-collaboration-0"
    },
    {
      id: "defense-paris-1944",
      titre: "25 août 1944 : Paris libéré",
      editeur: {
        de: "Französisches Verteidigungsministerium",
        fr: "Ministère des Armées"
      },
      url: "https://www.defense.gouv.fr/actualites/25-aout-1944-paris-libere"
    },
    {
      id: "defense-poches",
      titre: "Libération des poches de l’Atlantique",
      editeur: {
        de: "Französisches Verteidigungsministerium, französisches Heer (Armée de Terre)",
        fr: "Ministère des Armées, Armée de Terre"
      },
      url: "https://www.defense.gouv.fr/terre/mieux-nous-connaitre/histoire-larmee-terre/lengagement-larmee-terre-seconde-guerre-mondiale/liberation-3"
    },
    {
      id: "bpb-2plus4",
      titre: "Vor 30 Jahren: Abschluss des Zwei-plus-Vier-Vertrags",
      editeur: {
        de: "Bundeszentrale für politische Bildung (bpb)",
        fr: "Bundeszentrale für politische Bildung, bpb"
      },
      langue: "de",
      url: "https://www.bpb.de/kurz-knapp/hintergrund-aktuell/211841/vor-30-jahren-abschluss-des-zwei-plus-vier-vertrags/"
    },
    {
      id: "elysee-1990",
      titre: "Conférence de presse de François Mitterrand et Helmut Kohl sur la réunification de l’Allemagne (Munich, 18 septembre 1990)",
      editeur: {
        de: "Präsidialamt der Französischen Republik (Élysée)",
        fr: "Présidence de la République française"
      },
      url: "https://www.elysee.fr/francois-mitterrand/1990/09/18/conference-de-presse-conjointe-de-mm-francois-mitterrand-president-de-la-republique-et-helmut-kohl-chancelier-de-rfa-notamment-sur-la-reunification-de-lallemagne-et-ses-consequences-sur-les-relations-franco-allemandes-et-la-poursuite-de-la-construc"
    },
    {
      id: "ofaj-ufa",
      titre: "Université franco-allemande (1997) : accord de Weimar",
      editeur: {
        de: "Deutsch-Französisches Jugendwerk (DFJW)",
        fr: "Office franco-allemand pour la Jeunesse, OFAJ"
      },
      url: "https://www.ofaj.org/ressources/universite-franco-allemande-1997"
    },
    {
      id: "fa-chrono-1996",
      titre: "Chronologie 1996–2000",
      editeur: {
        de: "France-Allemagne.fr, offizielle Website beider Regierungen",
        fr: "France-Allemagne.fr, site officiel des deux gouvernements"
      },
      url: "https://france-allemagne.fr/fr/le-couple-franco-allemand/historique/chronologie/2000-1996"
    },
    {
      id: "diplo-ufa",
      titre: "L’Université franco-allemande (UFA)",
      editeur: {
        de: "Französisches Ministerium für Europa und auswärtige Angelegenheiten",
        fr: "Ministère de l’Europe et des Affaires étrangères"
      },
      url: "https://www.diplomatie.gouv.fr/fr/le-ministere-en-action/promouvoir-une-europe-souveraine/la-cooperation-franco-allemande/l-universite-franco-allemande-ufa"
    },
    {
      id: "elysee-caen-2004",
      titre: "Discours de Jacques Chirac sur la réconciliation franco-allemande, Caen, 6 juin 2004 (PDF)",
      editeur: {
        de: "Präsidialamt der Französischen Republik (Élysée)",
        fr: "Présidence de la République française"
      },
      url: "https://www.elysee.fr/front/pdf/elysee-module-10482-fr.pdf"
    },
    {
      id: "deutschland-dday",
      titre: "Historical commemoration on D-Day",
      editeur: {
        de: "deutschland.de",
        fr: "deutschland.de"
      },
      langue: "en",
      url: "https://www.deutschland.de/en/topic/politics/historical-commemoration-on-d-day"
    },
    {
      id: "fa-chrono-2001",
      titre: "Chronologie 2001–2005",
      editeur: {
        de: "France-Allemagne.fr, offizielle Website beider Regierungen",
        fr: "France-Allemagne.fr, site officiel des deux gouvernements"
      },
      url: "https://france-allemagne.fr/fr/le-couple-franco-allemand/historique/chronologie/2005-2001"
    },
    {
      id: "fa-chrono-2006",
      titre: "Chronologie 2006–2011",
      editeur: {
        de: "France-Allemagne.fr, offizielle Website beider Regierungen",
        fr: "France-Allemagne.fr, site officiel des deux gouvernements"
      },
      url: "https://france-allemagne.fr/fr/le-couple-franco-allemand/historique/chronologie/2011-2006"
    },
    {
      id: "aa-geschichtsbuch",
      titre: {
        de: "Staatsminister Gloser zum deutsch-französischen Geschichtsbuch (28. Juni 2006)",
        fr: "Staatsminister Gloser zum deutsch-französischen Geschichtsbuch (28 juin 2006)"
      },
      editeur: {
        de: "Auswärtiges Amt",
        fr: "Auswärtiges Amt, ministère allemand des Affaires étrangères"
      },
      langue: "de",
      url: "https://www.auswaertiges-amt.de/de/newsroom/060628-gloserdtfranzgeschichtsbuch/224440"
    },
    {
      id: "bpb-oradour",
      titre: "Das Massaker von Oradour-sur-Glane",
      editeur: {
        de: "Bundeszentrale für politische Bildung (bpb)",
        fr: "Bundeszentrale für politische Bildung, bpb"
      },
      langue: "de",
      url: "https://www.bpb.de/kurz-knapp/hintergrund-aktuell/292407/das-massaker-von-oradour-sur-glane/"
    },
    {
      id: "elysee-oradour",
      titre: "Déclaration de François Hollande en hommage aux victimes du massacre d’Oradour-sur-Glane (4 septembre 2013)",
      editeur: {
        de: "Präsidialamt der Französischen Republik (Élysée)",
        fr: "Présidence de la République française"
      },
      url: "https://www.elysee.fr/francois-hollande/2013/09/04/declaration-de-m-francois-hollande-president-de-la-republique-en-hommage-aux-victimes-du-massacre-douradour-sur-glane-en-juin-1944-a-ouradour-sur-glane-le-4-septembre-2013"
    },
    {
      id: "breg-gauck-oradour",
      titre: "Ansprache von Bundespräsident Joachim Gauck in Oradour-sur-Glane (2013)",
      editeur: {
        de: "Bundesregierung, Bulletin",
        fr: "Gouvernement fédéral allemand, Bundesregierung, Bulletin"
      },
      langue: "de",
      url: "https://www.bundesregierung.de/breg-de/service/newsletter-und-abos/bulletin/staatsbesuch-in-der-franzoesischen-republik-vom-3-bis-5-september-2013-ansprache-von-bundespraesident-dr-h-c-joachim-gauck-788444"
    },
    {
      id: "fa-chrono-2012",
      titre: "Chronologie 2012–2016",
      editeur: {
        de: "France-Allemagne.fr, offizielle Website beider Regierungen",
        fr: "France-Allemagne.fr, site officiel des deux gouvernements"
      },
      url: "https://france-allemagne.fr/fr/le-couple-franco-allemand/historique/chronologie/2016-2012"
    },
    {
      id: "elysee-2020",
      titre: "Initiative franco-allemande pour la relance européenne face à la crise du coronavirus (18 mai 2020)",
      editeur: {
        de: "Präsidialamt der Französischen Republik (Élysée)",
        fr: "Présidence de la République française"
      },
      url: "https://www.elysee.fr/emmanuel-macron/2020/05/18/initiative-franco-allemande-pour-la-relance-europeenne-face-a-la-crise-du-coronavirus"
    },
    {
      id: "breg-2020-conseil",
      titre: {
        de: "Europäischer Rat beschließt Budget und Aufbauhilfen (Juli 2020)",
        fr: "Europäischer Rat beschließt Budget und Aufbauhilfen (juillet 2020)"
      },
      editeur: {
        de: "Bundesregierung",
        fr: "Gouvernement fédéral allemand, Bundesregierung"
      },
      langue: "de",
      url: "https://www.bundesregierung.de/breg-de/service/archiv-bundesregierung/europaeischer-rat-1769398"
    },
    {
      id: "elysee-sorbonne-2023",
      titre: "Célébration du 60e anniversaire du traité de l’Élysée à la Sorbonne",
      editeur: {
        de: "Präsidialamt der Französischen Republik (Élysée)",
        fr: "Présidence de la République française"
      },
      url: "https://www.elysee.fr/emmanuel-macron/2023/01/22/celebration-du-60eme-anniversaire-du-traite-de-lelysee-a-la-sorbonne"
    },
    {
      id: "elysee-decl-2023",
      titre: "Déclaration conjointe du Conseil des ministres franco-allemand (22 janvier 2023)",
      editeur: {
        de: "Präsidialamt der Französischen Republik (Élysée)",
        fr: "Présidence de la République française"
      },
      url: "https://www.elysee.fr/emmanuel-macron/2023/01/22/declaration-conjointe-conseil-des-ministres-franco-allemand"
    },
    {
      id: "elysee-2026-concl",
      titre: "Conclusions du 26e Conseil des ministres franco-allemand (17 juillet 2026)",
      editeur: {
        de: "Präsidialamt der Französischen Republik (Élysée)",
        fr: "Présidence de la République française"
      },
      url: "https://www.elysee.fr/emmanuel-macron/2026/07/17/conclusions-du-26e-conseil-des-ministres-franco-allemand"
    },
    {
      id: "breg-2026-fr",
      titre: "Œuvrer ensemble pour une Europe sûre (Conseil des ministres franco-allemand, juillet 2026)",
      editeur: {
        de: "Bundesregierung",
        fr: "Gouvernement fédéral allemand, Bundesregierung"
      },
      url: "https://www.bundesregierung.de/breg-fr/actualites/conseil-franco-allemand-2447610"
    },
    {
      id: "elysee-2026-visit",
      titre: "Visit on the 26th Franco-German Ministerial Council",
      editeur: {
        de: "Präsidialamt der Französischen Republik (Élysée)",
        fr: "Présidence de la République française"
      },
      langue: "en",
      url: "https://www.elysee.fr/en/emmanuel-macron/2026/07/17/visit-on-the-26th-franco-german-ministerial-council"
    },
    {
      id: "ina-giscard-schmidt",
      titre: "Giscard d’Estaing - Schmidt, le couple européen",
      editeur: {
        de: "INA, Institut national de l’audiovisuel (französisches Archiv für Radio und Fernsehen)",
        fr: "INA, Institut national de l’audiovisuel"
      },
      url: "https://www.ina.fr/ina-eclaire-actu/giscard-d-estaing-schmidt-le-couple-europeen"
    },
    {
      id: "breg-merkel-2009",
      titre: "La chancelière fédérale Angela Merkel en France en 2009",
      editeur: {
        de: "Bundesregierung",
        fr: "Gouvernement fédéral allemand, Bundesregierung"
      },
      url: "https://www.bundesregierung.de/breg-fr/service/archives/mediatheque/la-chanceli%C3%A8re-f%C3%A9d%C3%A9rale-angela-merkel-en-france-en-2009-1572820"
    },
    {
      id: "breg-merz-2025",
      titre: "Relever ensemble les grands défis de l’Europe (première visite de Friedrich Merz à Paris)",
      editeur: {
        de: "Bundesregierung",
        fr: "Gouvernement fédéral allemand, Bundesregierung"
      },
      url: "https://www.bundesregierung.de/breg-fr/actualites/merz-macron-2345872"
    },
    {
      id: "rg-siegemund",
      titre: "Double mixte : Edouard Roger-Vasselin et Laura Siegemund victorieux",
      editeur: {
        de: "Roland-Garros, Französischer Tennisverband",
        fr: "Roland-Garros, Fédération française de tennis"
      },
      url: "https://www.rolandgarros.com/fr-fr/article/double-mixte-finale-edouard-roger-vasselin-laura-siegemund-victoire-francais"
    },
    {
      id: "ina-battiston",
      titre: "1982 : le jour où Patrick Battiston a pardonné à Harald Schumacher",
      editeur: {
        de: "INA, Institut national de l’audiovisuel (französisches Archiv für Radio und Fernsehen)",
        fr: "INA, Institut national de l’audiovisuel"
      },
      url: "https://www.ina.fr/ina-eclaire-actu/football-mondial-1982-france-rfa-agression-schumacher-battiston"
    },
    {
      id: "ina-delon-schneider",
      titre: "L’album photo : le couple mythique Delon-Schneider",
      editeur: {
        de: "INA, Institut national de l’audiovisuel (französisches Archiv für Radio und Fernsehen)",
        fr: "INA, Institut national de l’audiovisuel"
      },
      url: "https://www.ina.fr/actualites-ina/l-album-photo/l-album-photo-le-couple-mythique-delon-schneider"
    },
    {
      id: "deutschland-dietrich",
      titre: "Marlene Dietrich : de Berlin à Hollywood, une star mondiale",
      editeur: {
        de: "deutschland.de",
        fr: "deutschland.de"
      },
      url: "https://www.deutschland.de/fr/topic/culture/marlene-dietrich-hollywood-berlin-star-mondiale"
    },
    {
      id: "eu-journee-europe",
      titre: "Journée de l’Europe, 9 mai",
      editeur: {
        de: "Europäische Union",
        fr: "Union européenne"
      },
      url: "https://european-union.europa.eu/principles-countries-history/symbols/europe-day_fr"
    },
    {
      id: "elysee-cmfa-2023",
      titre: "Conférence de presse à l’issue du Conseil des ministres franco-allemand (22 janvier 2023)",
      editeur: {
        de: "Präsidialamt der Französischen Republik (Élysée)",
        fr: "Présidence de la République française"
      },
      url: "https://www.elysee.fr/emmanuel-macron/2023/01/22/conference-de-presse-a-lissue-du-conseil-des-ministres-franco-allemand"
    },
    {
      id: "elysee-presidents",
      titre: "Les présidents de la République",
      editeur: {
        de: "Präsidialamt der Französischen Republik (Élysée)",
        fr: "Présidence de la République française"
      },
      url: "https://www.elysee.fr/la-presidence/les-presidents-de-la-republique"
    },
    {
      id: "ofaj-institution",
      titre: "L’OFAJ, une organisation internationale",
      editeur: {
        de: "Deutsch-Französisches Jugendwerk (DFJW)",
        fr: "Office franco-allemand pour la Jeunesse, OFAJ"
      },
      url: "https://www.ofaj.org/institution"
    },
    {
      id: "dfi-ma",
      titre: {
        de: "Ludwigsburg und Montbéliard: die Entwicklung der ersten deutsch-französischen Städtepartnerschaft (Masterarbeit, PDF)",
        fr: "Ludwigsburg und Montbéliard: die Entwicklung der ersten deutsch-französischen Städtepartnerschaft (mémoire de master, PDF)"
      },
      editeur: {
        de: "Deutsch-Französisches Institut (dfi), Ludwigsburg, Bibliothek",
        fr: "Institut franco-allemand dfi, Ludwigsburg, bibliothèque"
      },
      langue: "de",
      url: "https://www.dfi.de/fileadmin/dfi/pdf/bibliothek/abschlussarbeiten/MA-Kronsfoth.pdf"
    }
  ]
};
