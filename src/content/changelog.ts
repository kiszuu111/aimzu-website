// Changelog entries – newest first, every text in English, German and French (the page shows the selected language).
// To add an update: copy the template below, fill it in and put it at the top of the list.
// Only list versions that are actually published (status "released") with their real date.
//
//   {
//     version: '1.7.0',
//     status: 'released',
//     date: '2027-02-01',
//     text: {
//       en: { title: 'Short headline', added: ['…'], improved: ['…'], fixed: [] },
//       de: { title: 'Kurze Überschrift', added: ['…'], improved: ['…'], fixed: [] },
//       fr: { title: 'Titre court', added: ['…'], improved: ['…'], fixed: [] }
//     }
//   },

import type { Lang } from './index';

export interface ChangelogText {
  title: string;
  added: string[];
  improved: string[];
  fixed: string[];
}

export interface ChangelogEntry {
  version: string;
  /** "website" = fix of this website only (shown as "Website Fix <version>", no app version, no app update) */
  kind?: 'app' | 'website';
  /** "upcoming" = in development, not published yet */
  status: 'released' | 'upcoming';
  /** ISO date – required for released versions, null for upcoming ones */
  date: string | null;
  text: Record<Lang, ChangelogText>;
}

export const changelog: ChangelogEntry[] = [
  {
    version: '2.7.4',
    status: 'released',
    date: '2026-12-30',
    text: {
      en: {
        title: 'Goals and training targets are correct again',
        added: [],
        improved: [],
        fixed: [
          'Rank goals from Immortal 2 up only count as reached once you actually have the rank. Wrong check marks are removed automatically.',
          'Daily training: the target for your best 3 runs is never above your own high score anymore.',
          'Streak achievements now unlock even if streak protection covered a missed day.',
          'Recap and achievements now recognize rank-ups within Immortal and up to Radiant.'
        ]
      },
      de: {
        title: 'Ziele und Trainingsvorgaben stimmen wieder',
        added: [],
        improved: [],
        fixed: [
          'Rank-Ziele ab Immortal 2 gelten erst als erreicht, wenn du den Rank wirklich hast. Falsche Haken werden automatisch entfernt.',
          'Tagestraining: Die Vorgabe für deine besten 3 Runs liegt nie mehr über deinem eigenen Highscore.',
          'Streak-Erfolge werden auch freigeschaltet, wenn der Streak-Schutz einen Tag überbrückt hat.',
          'Rückblick und Erfolge erkennen Aufstiege innerhalb von Immortal und bis Radiant.'
        ]
      },
      fr: {
        title: 'Objectifs et cibles d’entraînement à nouveau corrects',
        added: [],
        improved: [],
        fixed: [
          'Les objectifs de rang à partir d’Immortal 2 ne sont validés que lorsque tu as vraiment le rang. Les validations erronées sont retirées automatiquement.',
          'Entraînement du jour : la cible de tes 3 meilleures sessions ne dépasse plus ton propre record.',
          'Les succès de série se débloquent aussi quand la protection a couvert un jour manqué.',
          'Le récap et les succès reconnaissent les montées au sein d’Immortal et jusqu’à Radiant.'
        ]
      }
    }
  },
  {
    version: '2.7.3',
    status: 'released',
    date: '2026-12-23',
    text: {
      en: {
        title: 'A completely new interface',
        added: [
          'New mind-map home instead of the sidebar: click an area such as AI Coach, Valorant, Aim or Progress and go straight to its sections. Cards show your live values like rank, biggest mistake and today’s runs.',
          'New start animation with a 3D logo (click to skip).',
          'Every area has its own color and its own 3D symbol, and pages grow out of the card you clicked.',
          'New top bar: click the page name to switch between related pages, Esc goes back one level, Ctrl+K searches everything.'
        ],
        improved: ['The previous home page with all its tiles is now under “Dashboard”.', '“Reduce motion” in the settings turns off the start animation and transitions.'],
        fixed: []
      },
      de: {
        title: 'Komplett neue Oberfläche',
        added: [
          'Neue Startseite als Mindmap statt Seitenleiste: Klick auf einen Bereich wie KI Coach, Valorant, Aim oder Fortschritt und du landest direkt bei seinen Unterpunkten. Die Karten zeigen deine aktuellen Werte, zum Beispiel Rank, größten Fehler und heutige Runs.',
          'Neue Start-Animation mit 3D-Logo (Klick überspringt sie).',
          'Jeder Bereich hat seine eigene Farbe und sein eigenes 3D-Zeichen, und Seiten wachsen aus der angeklickten Karte auf.',
          'Neue Kopfleiste: Klick auf den Seitennamen wechselt zu verwandten Seiten, Esc geht eine Ebene zurück, Strg+K sucht alles.'
        ],
        improved: ['Die bisherige Startseite mit allen Kacheln findest du unter „Dashboard“.', '„Bewegung reduzieren“ in den Einstellungen schaltet Start-Animation und Übergänge ab.'],
        fixed: []
      },
      fr: {
        title: 'Une interface entièrement nouvelle',
        added: [
          'Nouvel accueil en carte mentale à la place de la barre latérale : clique sur un espace comme Coach IA, Valorant, Aim ou Progression et accède directement à ses rubriques. Les cartes affichent tes valeurs actuelles, comme ton rang, ta plus grosse erreur et tes runs du jour.',
          'Nouvelle animation de démarrage avec logo 3D (un clic pour la passer).',
          'Chaque espace a sa propre couleur et son propre symbole 3D, et les pages s’ouvrent depuis la carte cliquée.',
          'Nouvelle barre supérieure : clique sur le nom de la page pour passer à une page liée, Échap revient d’un niveau, Ctrl+K cherche partout.'
        ],
        improved: ['L’ancien accueil avec toutes ses tuiles se trouve sous « Tableau de bord ».', '« Réduire les animations » dans les réglages désactive l’animation de démarrage et les transitions.'],
        fixed: []
      }
    }
  },
  {
    version: '2.7.2',
    status: 'released',
    date: '2026-12-17',
    text: {
      en: {
        title: 'Stay signed in, and English by default',
        added: [
          '“Stay signed in” is now a choice right on the sign-in screen, for Discord and email. Turn it off on a shared PC and AIMZU asks you to sign in again after closing. You can change it any time in the settings.',
          'Switch between English, German and French right on the sign-in screen.'
        ],
        improved: ['New installs and the website now start in English. If you already use AIMZU, the app keeps your current language.', 'The sign-in screen now fits small windows.'],
        fixed: ['A few texts that were still German in the English app, for example the buttons when restoring a backup.']
      },
      de: {
        title: 'Angemeldet bleiben und Englisch als Standard',
        added: [
          '„Angemeldet bleiben“ kannst du jetzt direkt im Anmeldefenster wählen, für Discord und E-Mail. An fremden PCs einfach ausschalten: Dann fragt AIMZU nach dem Schließen wieder nach der Anmeldung. Jederzeit änderbar in den Einstellungen.',
          'Sprache schon im Anmeldefenster umschalten: Englisch, Deutsch oder Französisch.'
        ],
        improved: ['Neue Installationen und die Website starten jetzt auf Englisch. Nutzt du AIMZU schon, behält die App deine bisherige Sprache.', 'Das Anmeldefenster passt jetzt auch in kleine Fenster.'],
        fixed: ['Einige Texte, die in der englischen App noch deutsch waren, z. B. die Knöpfe beim Wiederherstellen einer Sicherung.']
      },
      fr: {
        title: 'Rester connecté et anglais par défaut',
        added: [
          '« Rester connecté » se choisit maintenant directement sur l’écran de connexion, avec Discord ou par e-mail. Sur un PC partagé, désactive l’option : AIMZU redemandera la connexion après la fermeture. Modifiable à tout moment dans les paramètres.',
          'Change de langue dès l’écran de connexion : anglais, allemand ou français.'
        ],
        improved: ['Les nouvelles installations et le site démarrent maintenant en anglais. Si tu utilises déjà AIMZU, l’application garde ta langue actuelle.', 'L’écran de connexion s’adapte maintenant aux petites fenêtres.'],
        fixed: ['Quelques textes encore en allemand dans l’application en anglais ou en français, par exemple les boutons de restauration d’une sauvegarde.']
      }
    }
  },
  {
    version: '2.7.1',
    status: 'released',
    date: '2026-12-13',
    text: {
      en: {
        title: 'Notice when your API key expires',
        added: [
          'If your HenrikDev key expires, AIMZU shows a notice at the top and sends a Windows notification. Just copy a new key from the dashboard – AIMZU picks it up automatically and keeps loading your matches.',
          'A short notice when Valorant is not connected yet (can be hidden for 7 days).'
        ],
        improved: [],
        fixed: []
      },
      de: {
        title: 'Hinweis bei abgelaufenem API-Schlüssel',
        added: [
          'Läuft dein HenrikDev-Schlüssel ab, zeigt AIMZU oben einen Hinweis und meldet sich per Windows-Benachrichtigung. Neuen Schlüssel im Dashboard einfach kopieren – AIMZU übernimmt ihn automatisch und lädt deine Matches weiter.',
          'Kurzer Hinweis, wenn Valorant noch nicht verbunden ist (für 7 Tage ausblendbar).'
        ],
        improved: [],
        fixed: []
      },
      fr: {
        title: 'Alerte quand ta clé API expire',
        added: [
          'Si ta clé HenrikDev expire, AIMZU affiche une alerte en haut et envoie une notification Windows. Copie simplement une nouvelle clé depuis le tableau de bord – AIMZU la reprend automatiquement et continue de charger tes matchs.',
          "Une courte alerte quand Valorant n'est pas encore connecté (masquable pendant 7 jours)."
        ],
        improved: [],
        fixed: []
      }
    }
  },
  {
    version: '2.7.0',
    status: 'released',
    date: '2026-12-13',
    text: {
      en: {
        title: 'Weekly review and a new look',
        added: [
          'Weekly review: a new button on the home screen opens your week on one page – overview with charts, improvement in %, strengths & weaknesses, maps & agents, training and your plan for next week. Browse back to earlier weeks.',
          'Top X % in your rank: AIMZU compares your games with the players of the same rank from your own lobbies (marked as an estimate).',
          'Agent stats per act: pick an act on the Agents page (e.g. “V26 · Act VI”) and see your agents, recommendations and stats for just that act.'
        ],
        improved: [
          'New look across the app: every page builds itself up with a short animation when you open it or switch tabs, numbers count up, bars and charts fill smoothly; new page headers and sliding highlights in the sidebar and tabs.',
          '“Reduce motion” now turns off all of these effects (charts still fill calmly).'
        ],
        fixed: [
          "The Play button started KovaaK's but did not load the scenario – it now opens the scenario directly.",
          'The name of the local match source is now translated.'
        ]
      },
      de: {
        title: 'Wochenrückblick und neues Design',
        added: [
          'Wochenrückblick: ein neuer Knopf auf der Startseite öffnet deine Woche auf einer Seite – Überblick mit Diagrammen, Verbesserung in %, Stärken & Schwächen, Maps & Agents, Training und dein Plan für nächste Woche. Frühere Wochen lassen sich durchblättern.',
          'Top X % in deinem Rank: AIMZU vergleicht deine Partien mit den Spielern im selben Rank aus deinen eigenen Lobbys (als Schätzung gekennzeichnet).',
          'Agent-Stats je Act: auf der Agents-Seite einen Act wählen (z. B. „V26 · Akt VI“) und deine Agents, Empfehlungen und Werte nur für diesen Act sehen.'
        ],
        improved: [
          'Neues Design in der ganzen App: jede Seite baut sich beim Öffnen und beim Tab-Wechsel kurz animiert auf, Zahlen zählen hoch, Balken und Diagramme füllen sich ruhig; neue Seitenköpfe und gleitende Markierungen in Seitenleiste und Tabs.',
          '„Bewegung reduzieren“ schaltet all diese Effekte ab (Diagramme füllen sich weiter ruhig).'
        ],
        fixed: [
          "Der Spielen-Knopf hat KovaaK's gestartet, aber das Szenario nicht geladen – jetzt öffnet er das Szenario direkt.",
          'Der Name der lokalen Match-Quelle wird jetzt übersetzt.'
        ]
      },
      fr: {
        title: 'Bilan hebdo et nouveau design',
        added: [
          "Bilan hebdo : un nouveau bouton sur l'accueil ouvre ta semaine sur une page – vue d'ensemble avec graphiques, progression en %, forces et faiblesses, maps et agents, entraînement et ton plan pour la semaine suivante. Tu peux revenir aux semaines précédentes.",
          'Top X % dans ton rang : AIMZU compare tes parties aux joueurs du même rang de tes propres lobbys (indiqué comme estimation).',
          'Stats des agents par acte : choisis un acte sur la page Agents (p. ex. « V26 · Acte VI ») et vois tes agents, recommandations et stats pour cet acte uniquement.'
        ],
        improved: [
          "Nouveau design dans toute l'application : chaque page se construit avec une courte animation à l'ouverture et au changement d'onglet, les chiffres défilent, barres et graphiques se remplissent en douceur ; nouveaux en-têtes de page et repères glissants dans la barre latérale et les onglets.",
          '« Réduire les animations » désactive tous ces effets (les graphiques se remplissent toujours en douceur).'
        ],
        fixed: [
          "Le bouton Jouer lançait KovaaK's sans charger le scénario – il ouvre maintenant le scénario directement.",
          'Le nom de la source locale des matchs est maintenant traduit.'
        ]
      }
    }
  },
  {
    version: '2.6.0',
    status: 'released',
    date: '2026-12-10',
    text: {
      en: {
        title: "Daily training from over 4,000 KovaaK's scenarios",
        added: [
          "Daily training now picks from over 4,000 KovaaK's scenarios (every scenario with at least 3,000 players, exact names) plus the scenarios installed on your PC – instead of a fixed list of 23.",
          'Eight aim skills instead of four groups: wide flicks, reactive flicks, micro-adjustments, head height & timing, fast switching, switching on moving targets, strafe tracking and smooth tracking. Your Valorant weaknesses decide which ones you train.',
          "Real KovaaK's leaderboards: for the scenarios you play regularly AIMZU shows how many players your high score beats – and your weakest skill gets priority.",
          'Tilt light: during a session AIMZU warns you when your data points to tilt (losing streak, RR loss, ACS drop, early deaths, late at night). Plus your best time to play by time of day and weekday.',
          'Duels & crouch in the AI coach: duels by distance and weapon, 1v1 vs. several enemies, death after a kill – with clear advice on when crouch spraying helps and when it does not.',
          'Deathmatch duels: your last deathmatches are analysed separately (never mixed into stats, RR or the mistake analysis).',
          'Optional key analysis per duel (off by default): a small helper reads only left mouse, your crouch key and W/A/S/D while Valorant is in the foreground and matches it to your kills – crouched, moving while shooting, tap/burst/spray, standing still after the kill.'
        ],
        improved: [
          'Much more variety: at most one familiar scenario per category (to measure progress), the rest is new; scenarios from the last three days take a break.',
          'Every scenario in the plan shows the skill it trains; the focus card shows what you train today.'
        ],
        fixed: ['Some scenario names in the old base list did not exist in KovaaK\'s under that exact name.']
      },
      de: {
        title: "Tagestraining aus über 4.000 KovaaK's-Szenarien",
        added: [
          "Das Tagestraining wählt jetzt aus über 4.000 KovaaK's-Szenarien (alle mit mindestens 3.000 Spielern, exakte Namen) plus den Szenarien, die auf deinem PC installiert sind – statt aus einer festen Liste mit 23.",
          'Acht Aim-Fähigkeiten statt vier Gruppen: weite Flicks, Reaktions-Flicks, Mikro-Korrekturen, Kopfhöhe & Timing, schneller Zielwechsel, Zielwechsel in Bewegung, Strafe-Tracking und ruhiges Tracking. Deine Valorant-Schwächen bestimmen, was du trainierst.',
          "Echte KovaaK's-Bestenlisten: Für deine regelmäßig gespielten Szenarien zeigt AIMZU, wie viele Spieler dein Highscore schlägt – und deine schwächste Fähigkeit bekommt Vorrang.",
          'Tilt-Ampel: AIMZU warnt dich während der Session, wenn deine Daten auf Tilt hindeuten (Niederlagen in Folge, RR-Verlust, ACS-Einbruch, frühe Tode, spät nachts). Dazu deine beste Spielzeit nach Tageszeit und Wochentag.',
          'Duelle & Crouch im KI Coach: Duelle nach Entfernung und Waffe, 1 gegen 1 vs. mehrere Gegner, Tod nach dem Kill – mit klaren Hinweisen, wann Crouch-Spray hilft und wann nicht.',
          'Deathmatch-Duelle: deine letzten Deathmatches werden getrennt ausgewertet (nie in Stats, RR oder Fehleranalyse gemischt).',
          'Optionale Tasten-Auswertung je Duell (standardmäßig aus): Ein kleines Hilfsprogramm liest nur linke Maustaste, deine Crouch-Taste und W/A/S/D, solange Valorant im Vordergrund ist, und gleicht sie mit deinen Kills ab – geduckt, beim Schießen gelaufen, Tap/Burst/Spray, nach dem Kill stehen geblieben.'
        ],
        improved: [
          'Viel mehr Abwechslung: höchstens ein vertrautes Szenario je Kategorie (damit Fortschritt messbar bleibt), der Rest ist neu; Szenarien der letzten drei Tage setzen aus.',
          'Jedes Szenario im Plan zeigt, welche Fähigkeit es trainiert; die Schwerpunkt-Karte zeigt, was du heute gezielt trainierst.'
        ],
        fixed: ["Einige Szenarionamen der alten Grundliste gab es in KovaaK's nicht unter genau diesem Namen."]
      },
      fr: {
        title: "Entraînement quotidien parmi plus de 4 000 scénarios KovaaK's",
        added: [
          "L'entraînement quotidien choisit désormais parmi plus de 4 000 scénarios KovaaK's (tous ceux avec au moins 3 000 joueurs, noms exacts) plus les scénarios installés sur ton PC – au lieu d'une liste fixe de 23.",
          "Huit compétences d'aim au lieu de quatre groupes : flicks larges, flicks réactifs, micro-ajustements, hauteur de tête & timing, changement de cible rapide, changement de cible en mouvement, tracking de strafe et tracking fluide. Tes faiblesses sur Valorant décident de ce que tu travailles.",
          "Vrais classements KovaaK's : pour les scénarios que tu joues régulièrement, AIMZU montre combien de joueurs ton meilleur score bat – et ta compétence la plus faible passe en priorité.",
          'Feu anti-tilt : pendant la session, AIMZU te prévient quand tes données indiquent un tilt (défaites d’affilée, perte de RR, chute d’ACS, morts rapides, tard la nuit). En plus, ton meilleur moment pour jouer selon l’heure et le jour.',
          'Duels & crouch dans le coach IA : duels par distance et par arme, 1 contre 1 vs plusieurs ennemis, mort après un kill – avec des conseils clairs sur quand le crouch spray aide et quand non.',
          'Duels de deathmatch : tes derniers deathmatchs sont analysés à part (jamais mélangés aux stats, au RR ou à l’analyse des erreurs).',
          'Analyse optionnelle des touches par duel (désactivée par défaut) : un petit programme lit seulement le clic gauche, ta touche d’accroupissement et W/A/S/D quand Valorant est au premier plan, et les associe à tes kills – accroupi, en mouvement en tirant, tap/burst/spray, immobile après le kill.'
        ],
        improved: [
          'Beaucoup plus de variété : au plus un scénario connu par catégorie (pour mesurer les progrès), le reste est nouveau ; les scénarios des trois derniers jours font une pause.',
          "Chaque scénario du plan indique la compétence qu'il entraîne ; la carte de l'objectif montre ce que tu travailles aujourd'hui."
        ],
        fixed: ["Certains noms de scénarios de l'ancienne liste de base n'existaient pas sous ce nom exact dans KovaaK's."]
      }
    }
  },
  {
    version: '2.5.0',
    status: 'released',
    date: '2026-12-08',
    text: {
      en: {
        title: 'The new AI coach',
        added: [
          'AI coach section: one place for overview, weekly report, coach chat, matches & rounds, decisions, maps, opponents, economy, training plan and local AI – with 7/30/90 days or all time.',
          'Mistake analysis across all your matches: biggest weaknesses, what really costs you rounds, trends with a significance test, map profiles and combined insights. Only computed from your real match data.',
          'Decision analyzer: decisions are judged only with what was known at that moment (score, round time, spike), with a better alternative and a jump to the round.',
          'Your training follows your matches: the coach focus points steer daily training and warm-up, and after every match a match check shows whether you hit your goals.',
          'Progress over the last 10, 25 and 50 matches, long-term coaching over 12 weeks and a sessions tab that compares good and bad sessions.',
          'Match analysis: rotations and enemy tendencies, likely paths on the minimap and animated movement between snapshots (marked as calculated, not measured).',
          'Economy estimate: buy duels, force-buy cost and predicted credits for both teams.'
        ],
        improved: ['Valorant terms like in the game (plant, entry, rotates).', 'The AI runs only locally – the old cloud AI option was removed, saved keys are deleted.'],
        fixed: ['Attack/defence was often wrong because HenrikDev does not always send the side. Sides are now derived from plant/defuse and the half-time rule, saved matches are repaired once.']
      },
      de: {
        title: 'Der neue KI Coach',
        added: [
          'Abteilung „KI Coach“: Überblick, Wochenbericht, Coach-Chat, Matches & Runden, Entscheidungen, Maps, Gegner, Economy, Trainingsplan und lokale KI an einem Ort – für 7/30/90 Tage oder gesamt.',
          'Fehleranalyse über alle deine Matches: größte Schwächen, was dich wirklich Runden kostet, Trends mit Signifikanztest, Map-Profile und kombinierte Erkenntnisse. Nur aus deinen echten Matchdaten berechnet.',
          'Decision Analyzer: Entscheidungen werden nur mit dem Wissen im jeweiligen Moment bewertet (Spielstand, Rundenzeit, Spike) – mit besserer Alternative und Sprung in die Runde.',
          'Dein Training folgt deinen Matches: Die Coach-Schwerpunkte steuern Tagestraining und Warm-up, und nach jedem Match zeigt ein Match-Check, ob du deine Ziele erreicht hast.',
          'Fortschritt über die letzten 10, 25 und 50 Matches, Langzeit-Coaching über 12 Wochen und ein Sessions-Reiter, der gute und schlechte Sessions vergleicht.',
          'Match-Analyse: Rotationen und Gegner-Tendenzen, wahrscheinliche Laufwege auf der Minimap und animierte Bewegung zwischen den Momentaufnahmen (als berechnet, nicht gemessen gekennzeichnet).',
          'Economy-Schätzung: Kauf-Duelle, Kosten von Force-Buys und vorhergesagte Credits beider Teams.'
        ],
        improved: ['Valorant-Begriffe wie im Spiel (planten, Entry, Rotates).', 'Die KI läuft nur noch lokal – die alte Cloud-KI-Option wurde entfernt, gespeicherte Schlüssel werden gelöscht.'],
        fixed: ['Angriff/Verteidigung war oft falsch, weil HenrikDev die Seite nicht immer mitschickt. Die Seite wird jetzt aus Plant/Defuse und der Halbzeit-Regel bestimmt, gespeicherte Matches werden einmalig repariert.']
      },
      fr: {
        title: 'Le nouveau coach IA',
        added: [
          "Section « Coach IA » : vue d'ensemble, bilan hebdo, chat du coach, matchs & manches, décisions, maps, adversaires, économie, plan d'entraînement et IA locale au même endroit – sur 7/30/90 jours ou au total.",
          "Analyse des erreurs sur tous tes matchs : plus grosses faiblesses, ce qui te coûte vraiment des manches, tendances avec test de significativité, profils de maps et enseignements combinés. Calculé uniquement à partir de tes vraies données de match.",
          "Analyseur de décisions : chaque décision est jugée uniquement avec ce qu'on savait à ce moment-là (score, temps de manche, spike), avec une meilleure alternative et un saut vers la manche.",
          "Ton entraînement suit tes matchs : les axes du coach pilotent l'entraînement du jour et l'échauffement, et après chaque match un check montre si tu as atteint tes objectifs.",
          'Progrès sur les 10, 25 et 50 derniers matchs, coaching à long terme sur 12 semaines et un onglet Sessions qui compare les bonnes et les mauvaises sessions.',
          'Analyse de match : rotations et tendances adverses, trajets probables sur la minimap et mouvement animé entre les instantanés (indiqué comme calculé, pas mesuré).',
          "Estimation de l'économie : duels d'achat, coût des force-buys et crédits prévus pour les deux équipes."
        ],
        improved: ['Termes Valorant comme dans le jeu (plant, entry, rotates).', "L'IA tourne uniquement en local – l'ancienne option d'IA dans le cloud a été retirée, les clés enregistrées sont supprimées."],
        fixed: ["Attaque/défense était souvent faux car HenrikDev n'envoie pas toujours le camp. Il est maintenant déduit du plant/defuse et de la règle de mi-temps, les matchs enregistrés sont réparés une fois."]
      }
    }
  },
  {
    version: '2.4.4',
    status: 'released',
    date: '2026-12-08',
    text: {
      en: { title: 'News in the app', added: ['News button on the home page: every AIMZU update at a glance, a preview of what is coming next and the latest official Valorant news right in the app (via HenrikDev, opens in your browser). Also available with Ctrl+K → "Open news".'], improved: [], fixed: [] },
      de: { title: 'News in der App', added: ['News-Knopf auf der Startseite: alle AIMZU-Updates auf einen Blick, eine Vorschau auf die nächsten Updates und die aktuellen offiziellen Valorant-News direkt in der App (über HenrikDev, öffnet im Browser). Auch über Strg+K → „News öffnen“.'], improved: [], fixed: [] },
      fr: { title: "Les actus dans l'appli", added: ["Bouton Actus sur l'accueil : toutes les mises à jour d'AIMZU en un coup d'œil, un aperçu des prochaines mises à jour et les dernières actus officielles de Valorant directement dans l'appli (via HenrikDev, s'ouvre dans le navigateur). Aussi avec Ctrl+K → « Ouvrir les actus »."], improved: [], fixed: [] }
    }
  },
  {
    version: '1.1',
    kind: 'website',
    status: 'released',
    date: '2026-12-06',
    text: {
      en: { title: '', added: [], improved: [], fixed: [] },
      de: { title: '', added: [], improved: [], fixed: [] },
      fr: { title: '', added: [], improved: [], fixed: [] }
    }
  },
  {
    version: '2.4.3',
    status: 'released',
    date: '2026-12-05',
    text: {
      en: { title: 'Sync keeps going when HenrikDev hiccups', added: [], improved: [], fixed: ['"HenrikDev is currently unavailable (HTTP 500)" when connecting or updating: AIMZU now retries server errors automatically, uses a second route for the account check and keeps your saved account data when you press Update. A single failed request (rank, newest match) no longer stops the whole sync.'] },
      de: { title: 'Sync läuft weiter, wenn HenrikDev hakt', added: [], improved: [], fixed: ['„HenrikDev ist gerade nicht verfügbar (HTTP 500)“ beim Verbinden oder Aktualisieren: AIMZU versucht es bei Serverfehlern jetzt automatisch erneut, nutzt für die Kontoprüfung einen zweiten Weg und behält beim Aktualisieren deine gespeicherten Kontodaten. Ein einzelner Ausfall (Rank, neuestes Match) bricht den Sync nicht mehr ab.'] },
      fr: { title: 'La synchro continue quand HenrikDev flanche', added: [], improved: [], fixed: ['« HenrikDev est actuellement indisponible (HTTP 500) » lors de la connexion ou de la mise à jour : AIMZU réessaie désormais automatiquement en cas d’erreur serveur, utilise une deuxième voie pour vérifier le compte et garde tes données de compte enregistrées quand tu cliques sur Mettre à jour. Un échec isolé (rang, dernier match) n’interrompt plus toute la synchro.'] }
    }
  },
  {
    version: '2.4.2',
    status: 'released',
    date: '2026-12-04',
    text: {
      en: { title: 'Every Riot ID works', added: [], improved: [], fixed: ['Riot IDs with umlauts or other alphabets in the tag (e.g. #Döner) were rejected. Invisible characters that come along when copying from Discord or tracker sites are now removed automatically.'] },
      de: { title: 'Jede Riot-ID klappt', added: [], improved: [], fixed: ['Riot-IDs mit Umlauten oder anderen Schriftzeichen im Tag (z. B. #Döner) wurden abgelehnt. Unsichtbare Zeichen, die beim Kopieren aus Discord oder von Tracker-Seiten mitkommen, werden jetzt automatisch entfernt.'] },
      fr: { title: 'Chaque Riot ID fonctionne', added: [], improved: [], fixed: ['Les Riot ID avec des trémas ou d’autres alphabets dans le tag (p. ex. #Döner) étaient refusés. Les caractères invisibles copiés depuis Discord ou des sites de stats sont maintenant supprimés automatiquement.'] }
    }
  },
  {
    version: '2.4.1',
    status: 'released',
    date: '2026-12-04',
    text: {
      en: { title: 'Get your key faster', added: [], improved: ['Easier first setup: a direct link to the HenrikDev dashboard and a short step-by-step guide (sign in with Discord → “Get API Key” → “Generate” → paste). The guide is open until you are connected.'], fixed: [] },
      de: { title: 'Schneller zum Schlüssel', added: [], improved: ['Einfachere Ersteinrichtung: direkter Link zum HenrikDev-Dashboard und eine kurze Schritt-für-Schritt-Anleitung (mit Discord anmelden → „Get API Key“ → „Generate“ → einfügen). Die Anleitung ist aufgeklappt, bis du verbunden bist.'], fixed: [] },
      fr: { title: 'Ta clé plus vite', added: [], improved: ['Première configuration plus simple : lien direct vers le tableau de bord HenrikDev et un court guide pas à pas (connexion avec Discord → « Get API Key » → « Generate » → coller). Le guide reste ouvert tant que tu n’es pas connecté.'], fixed: [] }
    }
  },
  {
    version: '2.4.0',
    status: 'released',
    date: '2026-12-04',
    text: {
      en: {
        title: 'Your recordings, your crosshair, your year',
        added: [
          'VOD jump: AIMZU finds your own recordings (NVIDIA, Xbox Game Bar, OBS, AMD, Medal …) for a match and jumps straight to round starts, your kills, deaths and spike plays.',
          'Crosshair studio: paste a Valorant code, preview it, edit colour, outline, lines and errors, copy the code back – up to 30 profiles of your own.',
          'Year in review: your year in numbers, highest rank, longest win streak, best month and the comparison to last year – with a share card.',
          '19 new achievements (41 in total) and badges on your share cards.',
          'Goal suggestions based on your own data – one click to add.'
        ],
        improved: ['Measurable coach tasks now tick themselves off once your next matches or runs reach the target.'],
        fixed: ['RR history was missing new games even though your rank and RR were correct.']
      },
      de: {
        title: 'Deine Aufnahmen, dein Crosshair, dein Jahr',
        added: [
          'VOD-Sprung: AIMZU findet deine eigenen Aufnahmen (NVIDIA, Xbox Game Bar, OBS, AMD, Medal …) zu einem Match und springt direkt zu Rundenbeginn, deinen Kills, Toden und Spike-Aktionen.',
          'Crosshair-Studio: Valorant-Code einfügen, Vorschau ansehen, Farbe, Umrandung, Linien und Fehler bearbeiten, Code zurückkopieren – bis zu 30 eigene Profile.',
          'Jahresrückblick: dein Jahr in Zahlen, höchster Rank, längste Siegesserie, bester Monat und der Vergleich zum Vorjahr – mit Share-Karte.',
          '19 neue Erfolge (jetzt 41) und Abzeichen auf deinen Share-Karten.',
          'Zielvorschläge aus deinen eigenen Daten – mit einem Klick übernehmen.'
        ],
        improved: ['Messbare Coach-Aufgaben haken sich jetzt selbst ab, sobald deine nächsten Matches oder Runs das Ziel erreichen.'],
        fixed: ['Im RR-Verlauf fehlten neue Spiele, obwohl Rank und RR stimmten.']
      },
      fr: {
        title: 'Tes enregistrements, ton viseur, ton année',
        added: [
          'Saut VOD : AIMZU trouve tes propres enregistrements (NVIDIA, Xbox Game Bar, OBS, AMD, Medal …) d’un match et saute directement aux débuts de manche, à tes kills, morts et actions avec le spike.',
          'Studio de viseur : colle un code Valorant, prévisualise-le, modifie couleur, contour, lignes et erreurs, recopie le code – jusqu’à 30 profils personnels.',
          'Bilan de l’année : ton année en chiffres, rang le plus haut, plus longue série de victoires, meilleur mois et comparaison avec l’année précédente – avec carte à partager.',
          '19 nouveaux succès (41 au total) et des badges sur tes cartes à partager.',
          'Objectifs suggérés à partir de tes propres données – à ajouter en un clic.'
        ],
        improved: ['Les tâches mesurables du coach se cochent désormais toutes seules dès que tes prochains matchs ou runs atteignent l’objectif.'],
        fixed: ['L’historique RR n’affichait pas les nouvelles parties alors que ton rang et tes RR étaient corrects.']
      }
    }
  },
  {
    version: '2.3.0',
    status: 'released',
    date: '2026-12-03',
    text: {
      en: {
        title: 'Faster, more comfortable, more yours',
        added: [
          'Command palette (Ctrl+K): find pages, actions, scenarios and matches instantly.',
          'Customize home: show or hide tiles and change their order.',
          'Rank-up and record celebrations, 4 new accent colours and a compact mode for small screens (e.g. 1366×768).',
          'Tray icon, a daily training reminder at your chosen time and a notification after every match.'
        ],
        improved: ['Updates install automatically when you quit.', 'Faster start, loading placeholders instead of spinners, better keyboard navigation (Alt+← back, Ctrl+, settings).'],
        fixed: []
      },
      de: {
        title: 'Schneller, bequemer, mehr deins',
        added: [
          'Befehlspalette (Strg+K): Seiten, Aktionen, Szenarien und Matches sofort finden.',
          'Startseite anpassen: Kacheln ein- oder ausblenden und die Reihenfolge ändern.',
          'Rank-Up- und Rekord-Feier, 4 neue Akzentfarben und ein Kompaktmodus für kleine Bildschirme (z. B. 1366×768).',
          'Tray-Symbol, tägliche Trainings-Erinnerung zur Wunschzeit und Benachrichtigung nach jedem Match.'
        ],
        improved: ['Updates werden beim Beenden automatisch installiert.', 'Schnellerer Start, Lade-Platzhalter statt Ladekreisel, bessere Tastaturbedienung (Alt+← zurück, Strg+, Einstellungen).'],
        fixed: []
      },
      fr: {
        title: 'Plus rapide, plus confortable, plus à toi',
        added: [
          'Palette de commandes (Ctrl+K) : trouve pages, actions, scénarios et matchs instantanément.',
          'Accueil personnalisable : affiche ou masque les tuiles et change leur ordre.',
          'Célébration des rank-ups et records, 4 nouvelles couleurs d’accent et un mode compact pour petits écrans (p. ex. 1366×768).',
          'Icône dans la zone de notification, rappel d’entraînement quotidien à l’heure choisie et notification après chaque match.'
        ],
        improved: ['Les mises à jour s’installent automatiquement à la fermeture.', 'Démarrage plus rapide, espaces réservés pendant le chargement, meilleure navigation au clavier (Alt+← retour, Ctrl+, paramètres).'],
        fixed: []
      }
    }
  },
  {
    version: '2.2.0',
    status: 'released',
    date: '2026-12-03',
    text: {
      en: {
        title: 'Smarter analysis, smarter training',
        added: [
          'Daily training: swap a scenario, streak shield (one missed day per week is forgiven), a 10-minute warm-up before ranked as a KovaaK’s playlist and a break hint when your scores drop.',
          'Stats: trend of your last 10 matches, compare two matches side by side and your personal tilt profile with stop rules.',
          'Rounds: your impact on the round, entry success and clutches.',
          'Match analysis: your top 3 mistakes of the match with a jump to the round.',
          'Agents: how you develop on each agent over time.',
          'Rank & RR: rank goal planner – an estimate from your real matches, clearly labelled.'
        ],
        improved: ['Card subtitles wrap instead of being cut off; all new texts in English, German and French.'],
        fixed: ['A few texts (play patterns, KovaaK’s folder messages) stayed German in English/French.']
      },
      de: {
        title: 'Klügere Analyse, klügeres Training',
        added: [
          'Tagestraining: Szenario tauschen, Streak-Schutz (ein verpasster Tag pro Woche zählt nicht), 10-Minuten-Warm-up vor Ranked als KovaaK’s-Playlist und Pausenhinweis, wenn deine Scores fallen.',
          'Stats: Trend deiner letzten 10 Matches, zwei Matches nebeneinander vergleichen und dein persönliches Tilt-Profil mit Stopp-Regeln.',
          'Runden: dein Einfluss auf die Runde, Entry-Quote und Clutches.',
          'Match-Analyse: deine Top-3-Fehler im Match mit Sprung zur Runde.',
          'Agents: wie du dich auf jedem Agent über die Zeit entwickelst.',
          'Rank & RR: Rank-Ziel-Planer – eine Schätzung aus deinen echten Matches, klar gekennzeichnet.'
        ],
        improved: ['Karten-Untertitel brechen um statt abgeschnitten zu werden; alle neuen Texte auf Deutsch, Englisch und Französisch.'],
        fixed: ['Einige Texte (Spielverhalten, KovaaK’s-Ordnermeldungen) blieben in Englisch/Französisch deutsch.']
      },
      fr: {
        title: 'Analyse plus fine, entraînement plus malin',
        added: [
          'Entraînement du jour : échanger un scénario, protection de série (un jour manqué par semaine est pardonné), échauffement de 10 minutes avant le classé en playlist KovaaK’s et conseil de pause quand tes scores baissent.',
          'Stats : tendance de tes 10 derniers matchs, comparaison de deux matchs côte à côte et ton profil de tilt personnel avec règles d’arrêt.',
          'Manches : ton influence sur la manche, réussite en entry et clutchs.',
          'Analyse de match : tes 3 principales erreurs du match avec saut vers la manche.',
          'Agents : ta progression sur chaque agent au fil du temps.',
          'Rang & RR : planificateur d’objectif de rang – une estimation à partir de tes vrais matchs, clairement indiquée.'
        ],
        improved: ['Les sous-titres des cartes passent à la ligne au lieu d’être coupés ; tous les nouveaux textes en anglais, allemand et français.'],
        fixed: ['Quelques textes (habitudes de jeu, messages du dossier KovaaK’s) restaient en allemand en anglais/français.']
      }
    }
  },
  {
    version: '2.1.2',
    status: 'released',
    date: '2026-12-03',
    text: {
      en: {
        title: 'Everything in your language',
        added: [],
        improved: ['After switching the language, the daily training plan now shows its reasons and goals in the new language too.'],
        fixed: ['Long scenario names on the Agents page no longer break letter by letter.', 'Player counter uses the singular for one player.']
      },
      de: {
        title: 'Alles in deiner Sprache',
        added: [],
        improved: ['Nach einem Sprachwechsel zeigt der Tagesplan Begründungen und Ziele jetzt auch in der neuen Sprache.'],
        fixed: ['Lange Szenario-Namen auf der Agents-Seite brechen nicht mehr buchstabenweise um.', 'Die Spielerzahl steht bei einem Spieler im Singular.']
      },
      fr: {
        title: 'Tout dans ta langue',
        added: [],
        improved: ['Après un changement de langue, le plan du jour affiche désormais aussi ses raisons et objectifs dans la nouvelle langue.'],
        fixed: ['Les noms de scénarios longs sur la page Agents ne se coupent plus lettre par lettre.', 'Le compteur de joueurs utilise le singulier pour un seul joueur.']
      }
    }
  },
  {
    version: '2.1.1',
    status: 'released',
    date: '2026-12-03',
    text: {
      en: {
        title: 'Sign in with Discord or e-mail',
        added: [
          'Free online account on first start: sign in with Discord or e-mail (replaces the local password login).',
          'Stays signed in without internet – the app keeps working offline and reconnects later.'
        ],
        improved: ['Your existing local data is kept and synced automatically after signing in.', 'Online and total player counters now include every installation.'],
        fixed: []
      },
      de: {
        title: 'Anmeldung mit Discord oder E-Mail',
        added: [
          'Kostenloses Online-Konto beim ersten Start: Anmeldung mit Discord oder E-Mail (ersetzt das lokale Passwort-Konto).',
          'Ohne Internet bleibst du angemeldet – die App funktioniert offline weiter und verbindet sich später neu.'
        ],
        improved: ['Deine vorhandenen lokalen Daten bleiben erhalten und werden nach der Anmeldung automatisch synchronisiert.', 'Online-Anzeige und Gesamtzahl der Spieler zählen jetzt jede Installation.'],
        fixed: []
      },
      fr: {
        title: 'Connexion avec Discord ou par e-mail',
        added: [
          'Compte en ligne gratuit au premier démarrage : connexion avec Discord ou par e-mail (remplace le compte local avec mot de passe).',
          'Tu restes connecté sans internet – l’application continue de fonctionner hors ligne et se reconnecte plus tard.'
        ],
        improved: ['Tes données locales existantes sont conservées et synchronisées automatiquement après la connexion.', 'Le compteur en ligne et le nombre total de joueurs incluent désormais chaque installation.'],
        fixed: []
      }
    }
  },
  {
    version: '2.1.0',
    status: 'released',
    date: '2026-12-03',
    text: {
      en: {
        title: 'Setup assistant, demo mode, live AI answers and agent pool',
        added: [
          'Setup assistant on first start: language, Valorant, KovaaK’s folder, local AI and training level – every step optional.',
          'Demo mode: explore AIMZU with clearly marked sample data; it is replaced automatically as soon as your own data arrives and is never synced.',
          'Share cards in portrait 9:16 (1080×1920) for TikTok and stories.',
          'Save today’s training plan as a KovaaK’s playlist – all scenarios with the right number of runs.',
          '“Explain this page” for Stats, Rank & RR and Agents – your local AI coach explains the numbers in simple words, every statement checked.',
          'Agent pool planner: three agents with different roles plus a backup for the fourth, based on your own matches.'
        ],
        improved: [
          'Training level adapts: AIMZU suggests moving up or down based on completed days and your score trend.',
          'AI answers now appear word by word while they are written; the checked version replaces the preview.'
        ],
        fixed: []
      },
      de: {
        title: 'Einrichtungs-Assistent, Demo-Modus, KI-Antworten live und Agent-Pool',
        added: [
          'Einrichtungs-Assistent beim ersten Start: Sprache, Valorant, KovaaK’s-Ordner, lokale KI und Trainingsstufe – jeder Schritt optional.',
          'Demo-Modus: AIMZU mit klar gekennzeichneten Beispieldaten ausprobieren; sie werden automatisch ersetzt, sobald deine eigenen Daten da sind, und nie synchronisiert.',
          'Share-Karten im Hochformat 9:16 (1080×1920) für TikTok und Storys.',
          'Heutigen Trainingsplan als KovaaK’s-Playlist speichern – alle Szenarien mit der richtigen Anzahl Runs.',
          '„Erklär mir diese Seite“ für Stats, Rank & RR und Agents – dein lokaler KI-Coach erklärt die Zahlen in einfachen Worten, jede Aussage geprüft.',
          'Agent-Pool-Planer: drei Agents mit verschiedenen Rollen plus Ersatz für die vierte, auf Basis deiner eigenen Matches.'
        ],
        improved: [
          'Die Trainingsstufe passt sich an: AIMZU schlägt anhand geschaffter Tage und deiner Score-Entwicklung vor, hoch- oder runterzugehen.',
          'KI-Antworten erscheinen jetzt Wort für Wort, während sie geschrieben werden; die geprüfte Fassung ersetzt die Vorschau.'
        ],
        fixed: []
      },
      fr: {
        title: 'Assistant de configuration, mode démo, réponses IA en direct et pool d’agents',
        added: [
          'Assistant de configuration au premier démarrage : langue, Valorant, dossier KovaaK’s, IA locale et niveau d’entraînement – chaque étape est facultative.',
          'Mode démo : découvre AIMZU avec des données d’exemple clairement signalées ; elles sont remplacées automatiquement dès que tes propres données arrivent et ne sont jamais synchronisées.',
          'Cartes de partage en portrait 9:16 (1080×1920) pour TikTok et les stories.',
          'Enregistre le plan d’entraînement du jour comme playlist KovaaK’s – tous les scénarios avec le bon nombre de sessions.',
          '« Explique-moi cette page » pour Stats, Rang & RR et Agents – ton coach IA local explique les chiffres simplement, chaque affirmation est vérifiée.',
          'Planificateur de pool d’agents : trois agents de rôles différents plus un remplaçant pour le quatrième, basé sur tes propres matchs.'
        ],
        improved: [
          'Le niveau d’entraînement s’adapte : AIMZU propose de monter ou de descendre selon les jours réussis et l’évolution de tes scores.',
          'Les réponses de l’IA s’affichent désormais mot par mot pendant leur rédaction ; la version vérifiée remplace l’aperçu.'
        ],
        fixed: []
      }
    }
  },
  {
    version: '2.0.0',
    status: 'released',
    date: '2026-12-02',
    text: {
      en: {
        title: 'Your own AI coach, daily training, agents and online features',
        added: [
          'Agents page: your best agents for ranked (from your own competitive matches, with RR balance), best pick per role and per map – plus matching KovaaK’s scenarios for every agent (Flicking, Tracking, Target Switching).',
          'Daily training: a new KovaaK’s plan every day in four levels (Beginner, Intermediate, Advanced, Master) – ticked off automatically from your runs, with a daily streak.',
          'Ask your coach: questions about your whole profile with clickable suggestions, plus a 7-day plan at the push of a button and an automatic match summary after every game.',
          'Achievements and levels: 22 achievements and XP calculated from your real data; friends leaderboard via friend code.',
          'Monthly recap and share cards for TikTok, Instagram and Discord.',
          'Discord status (“Playing AIMZU” with streak, rank and level).',
          'Sensitivity calculator (eDPI, cm/360, check against your KovaaK’s sensitivity), rank forecast and a live session coach that suggests breaks.',
          'Optional free online account (e-mail or Discord): sync between PCs, online counter, export and deletion at any time.',
          'Automatic updates: new versions download in the background and install with one click.',
          'Local AI coach: explains every round (what happened, what to do better, what to watch next time) – directly in the match analysis.',
          'Match summary: a short verdict, the three most important points and one measurable focus for your next match.',
          'Follow-up questions per round in a chat, with suggested questions and saved history.',
          'Honest labels on every statement (Confirmed, Strong estimate, Guess, Insufficient data) plus an automatic check that downgrades claims the data does not support.',
          'Three model sizes (Qwen3.5 4B, Qwen3.5 9B, Qwen3.6 35B-A3B; Apache 2.0) with llama.cpp – hardware detection with a recommendation for your graphics card, resumable downloads verified by SHA-256.',
          'Game mode: the AI unloads the moment Valorant starts and pauses downloads – no impact on FPS or ping. On/off switch in the sidebar.',
          'New round-analysis engine: buy phase, first blood, trades, decisive moment, enemy buy and site forecasts with hit rate, match patterns.'
        ],
        improved: [
          'Simpler navigation and no more manual input: rank, RR and matches arrive automatically, weapons and play patterns are tabs in Stats.',
          'The whole app is available in English, German and French – the website too.',
          'The optional Claude analysis is now only shown once it is set up – the local AI is the default.',
          'App messages follow the selected language.'
        ],
        fixed: []
      },
      de: {
        title: 'Dein eigener KI-Coach, Tagestraining, Agents und Online-Funktionen',
        added: [
          'Agents-Seite: deine besten Agents für Ranked (aus deinen eigenen Competitive-Matches, mit RR-Bilanz), beste Wahl je Rolle und je Map – plus passende KovaaK’s-Szenarien für jeden Agent (Flicking, Tracking, Target Switching).',
          'Tagestraining: jeden Tag ein neuer KovaaK’s-Plan in vier Stufen (Beginner, Intermediate, Advanced, Master) – automatisch abgehakt anhand deiner Runs, mit Tages-Streak.',
          'Frag deinen Coach: Fragen zu deinem ganzen Profil mit anklickbaren Vorschlägen, dazu ein 7-Tage-Plan auf Knopfdruck und eine automatische Match-Zusammenfassung nach jedem Spiel.',
          'Erfolge und Level: 22 Erfolge und XP, berechnet aus deinen echten Daten; Freundes-Rangliste per Freundescode.',
          'Monatsrückblick und Share-Karten für TikTok, Instagram und Discord.',
          'Discord-Status („Spielt AIMZU“ mit Streak, Rank und Level).',
          'Sensi-Rechner (eDPI, cm/360, Abgleich mit deiner KovaaK’s-Sensitivity), Rank-Prognose und ein Live-Session-Coach, der Pausen vorschlägt.',
          'Optionales kostenloses Online-Konto (E-Mail oder Discord): Sync zwischen PCs, Online-Anzeige, Export und Löschen jederzeit.',
          'Automatische Updates: neue Versionen laden im Hintergrund und werden mit einem Klick installiert.',
          'Lokaler KI-Coach: erklärt jede Runde (was passiert ist, was du besser machen kannst, worauf du nächstes Mal achtest) – direkt in der Match-Analyse.',
          'Match-Zusammenfassung: ein kurzes Fazit, die drei wichtigsten Punkte und ein messbarer Fokus für dein nächstes Match.',
          'Rückfragen pro Runde im Chat, mit Fragevorschlägen und gespeichertem Verlauf.',
          'Ehrliche Kennzeichnung jeder Aussage (Bestätigt, Starke Einschätzung, Vermutung, Zu wenig Daten) plus automatische Prüfung, die Aussagen ohne Datenbasis herabstuft.',
          'Drei Modellgrößen (Qwen3.5 4B, Qwen3.5 9B, Qwen3.6 35B-A3B; Apache 2.0) mit llama.cpp – Hardware-Erkennung mit Empfehlung für deine Grafikkarte, fortsetzbare Downloads mit SHA-256-Prüfung.',
          'Spielmodus: Die KI wird entladen, sobald Valorant startet, und Downloads pausieren – kein Einfluss auf FPS oder Ping. Ein/Aus-Schalter in der Seitenleiste.',
          'Neue Rundenanalyse: Kaufphase, First Blood, Trades, entscheidender Moment, gegnerischer Kauf und Site-Prognosen mit Trefferquote, Match-Muster.'
        ],
        improved: [
          'Einfachere Navigation und keine manuelle Eingabe mehr: Rank, RR und Matches kommen automatisch, Waffen und Spielverhalten sind Tabs in Stats.',
          'Die ganze App gibt es auf Englisch, Deutsch und Französisch – die Website auch.',
          'Die optionale Claude-Analyse erscheint nur noch, wenn sie eingerichtet ist – Standard ist die lokale KI.',
          'App-Meldungen folgen der gewählten Sprache.'
        ],
        fixed: []
      },
      fr: {
        title: 'Ton propre coach IA, entraînement du jour, agents et fonctions en ligne',
        added: [
          'Page Agents : tes meilleurs agents pour le classé (d’après tes propres matchs compétitifs, avec bilan RR), meilleur choix par rôle et par carte – plus des scénarios KovaaK’s adaptés à chaque agent (Flicking, Tracking, Target Switching).',
          'Entraînement du jour : un nouveau plan KovaaK’s chaque jour sur quatre niveaux (Débutant, Intermédiaire, Avancé, Maître) – coché automatiquement d’après tes sessions, avec une série quotidienne.',
          'Demande à ton coach : des questions sur tout ton profil avec des suggestions cliquables, un plan sur 7 jours en un clic et un résumé de match automatique après chaque partie.',
          'Succès et niveaux : 22 succès et de l’XP calculés à partir de tes vraies données ; classement entre amis via code ami.',
          'Bilan mensuel et cartes de partage pour TikTok, Instagram et Discord.',
          'Statut Discord (« Joue à AIMZU » avec série, rang et niveau).',
          'Calculateur de sensibilité (eDPI, cm/360, comparaison avec ta sensibilité KovaaK’s), prévision de rang et coach de session en direct qui propose des pauses.',
          'Compte en ligne gratuit et facultatif (e-mail ou Discord) : synchronisation entre PC, compteur en ligne, export et suppression à tout moment.',
          'Mises à jour automatiques : les nouvelles versions se téléchargent en arrière-plan et s’installent en un clic.',
          'Coach IA local : explique chaque manche (ce qui s’est passé, ce que tu peux améliorer, à quoi faire attention la prochaine fois) – directement dans l’analyse de match.',
          'Résumé de match : un verdict court, les trois points les plus importants et un objectif mesurable pour ton prochain match.',
          'Questions de suivi par manche dans un chat, avec questions suggérées et historique enregistré.',
          'Étiquettes honnêtes sur chaque affirmation (Confirmé, Estimation solide, Supposition, Données insuffisantes) plus une vérification automatique qui rétrograde ce que les données ne justifient pas.',
          'Trois tailles de modèle (Qwen3.5 4B, Qwen3.5 9B, Qwen3.6 35B-A3B ; Apache 2.0) avec llama.cpp – détection du matériel avec recommandation pour ta carte graphique, téléchargements reprenables vérifiés par SHA-256.',
          'Mode jeu : l’IA se décharge dès que Valorant démarre et met les téléchargements en pause – aucun impact sur les FPS ou le ping. Interrupteur dans la barre latérale.',
          'Nouveau moteur d’analyse des manches : phase d’achat, first blood, trades, moment décisif, achat adverse et prévisions de site avec taux de réussite, tendances de match.'
        ],
        improved: [
          'Navigation simplifiée et plus aucune saisie manuelle : rang, RR et matchs arrivent automatiquement, armes et habitudes de jeu sont des onglets dans Stats.',
          'Toute l’application est disponible en anglais, allemand et français – le site aussi.',
          'L’analyse Claude facultative n’apparaît plus qu’une fois configurée – l’IA locale est l’option par défaut.',
          'Les messages de l’application suivent la langue choisie.'
        ],
        fixed: []
      }
    }
  },
  {
    version: '1.6.0',
    status: 'released',
    date: '2026-12-01',
    text: {
      en: {
        title: 'First public release',
        added: [
          'Valorant statistics: K/D, ACS, ADR, headshot %, KAST, opening duels, clutches, multi-kills, agent and map analysis, rounds by side and buy type, weapons and teammates.',
          'Automatic Valorant match sync via your Riot ID and a free HenrikDev API key – or manual entry and CSV import.',
          'RR tracking with rank progression chart, RR per match, rank-up/-down detection and break-even win rate.',
          'Match analysis: replay each round on the official minimap with player positions from real kill, plant and defuse snapshots, round hints and a death heatmap per map.',
          "KovaaK's analytics: automatic detection of new runs, playlist codes, daily candlestick charts, personal records and milestones.",
          'Training plan with KovaaK’s scenarios matched to your Valorant weaknesses.',
          'Warm-up routines with timed steps, goals, a rule-based local coach and to-do list.',
          'Optional AI analysis (Anthropic Claude, your own API key) – only after explicit consent, with a preview before anything is sent.',
          'Local account with password, optional auto-login, local backups.'
        ],
        improved: [],
        fixed: []
      },
      de: {
        title: 'Erste öffentliche Version',
        added: [
          'Valorant-Statistiken: K/D, ACS, ADR, Headshot-%, KAST, Eröffnungsduelle, Clutches, Multi-Kills, Agent- und Map-Analyse, Runden nach Seite und Kauftyp, Waffen und Mitspieler.',
          'Automatischer Valorant-Match-Sync über deine Riot-ID und einen kostenlosen HenrikDev-API-Schlüssel – oder manuelle Eingabe und CSV-Import.',
          'RR-Tracking mit Rank-Verlauf, RR pro Match, Erkennung von Auf- und Abstieg und Break-even-Winrate.',
          'Match-Analyse: jede Runde auf der offiziellen Minimap nachspielen, mit Spielerpositionen aus echten Kill-, Plant- und Defuse-Momenten, Rundenhinweisen und einer Todes-Heatmap pro Map.',
          "KovaaK's-Analyse: automatische Erkennung neuer Runs, Playlist-Codes, tägliche Candlestick-Charts, persönliche Rekorde und Meilensteine.",
          'Trainingsplan mit KovaaK’s-Szenarien passend zu deinen Valorant-Schwächen.',
          'Warm-up-Routinen mit getimten Schritten, Zielen, einem regelbasierten lokalen Coach und Aufgabenliste.',
          'Optionale KI-Analyse (Anthropic Claude, eigener API-Schlüssel) – nur nach ausdrücklicher Zustimmung, mit Vorschau vor jedem Senden.',
          'Lokales Konto mit Passwort, optionaler automatischer Anmeldung und lokalen Backups.'
        ],
        improved: [],
        fixed: []
      },
      fr: {
        title: 'Première version publique',
        added: [
          'Statistiques Valorant : K/D, ACS, ADR, % de headshots, KAST, duels d’ouverture, clutchs, multi-kills, analyse par agent et par carte, manches par camp et type d’achat, armes et coéquipiers.',
          'Synchronisation automatique des matchs Valorant via ton Riot ID et une clé API HenrikDev gratuite – ou saisie manuelle et import CSV.',
          'Suivi des RR avec courbe de progression du rang, RR par match, détection des montées/descentes et taux de victoire d’équilibre.',
          'Analyse de match : rejoue chaque manche sur la minimap officielle avec les positions des joueurs issues des vrais kills, plants et désamorçages, des conseils par manche et une carte de chaleur des morts par carte.',
          "Analyse KovaaK's : détection automatique des nouvelles sessions, codes de playlist, graphiques en chandeliers quotidiens, records personnels et paliers.",
          'Plan d’entraînement avec des scénarios KovaaK’s adaptés à tes faiblesses sur Valorant.',
          'Routines d’échauffement avec étapes chronométrées, objectifs, coach local basé sur des règles et liste de tâches.',
          'Analyse IA facultative (Anthropic Claude, ta propre clé API) – uniquement avec ton accord explicite, avec aperçu avant tout envoi.',
          'Compte local avec mot de passe, connexion automatique facultative, sauvegardes locales.'
        ],
        improved: [],
        fixed: []
      }
    }
  }
];
