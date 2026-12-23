// Alle Website-Texte auf Deutsch (Struktur = en.ts, wird vom Typsystem geprüft).
import type { Content } from './en';

export const de: Content = {
  meta: {
    skip: 'Zum Inhalt springen',
    title: 'AIMZU – Smarter trainieren. Besser spielen.',
    privacyTitle: 'Datenschutz – AIMZU',
    heroAlt: 'Neue AIMZU-Startseite als Mindmap mit KI Coach, Valorant, Aim, Dashboard, Wochenrückblick und Fortschritt',
    navLabel: 'Hauptnavigation',
    footerLabel: 'Fußzeile',
    homeLabel: 'AIMZU – Startseite',
    logoLabel: 'AIMZU-Logo'
  },
  nav: {
    home: 'Start',
    features: 'Funktionen',
    how: 'So funktioniert’s',
    ai: 'KI-Coach',
    changelog: 'Changelog',
    faq: 'FAQ',
    discord: 'Discord',
    download: 'Download',
    menu: 'Menü öffnen',
    close: 'Menü schließen',
    soon: 'Bald verfügbar',
    language: 'Sprache'
  },
  hero: {
    pillSoon: 'Windows-Desktop-App · Bald verfügbar',
    pillAvailable: (v: string) => `Version ${v} ist verfügbar`,
    pillNext: 'Bald: AIMZU 2.0 mit deinem eigenen KI-Coach',
    pillAi: (v: string) => `AIMZU ${v} · Komplett neue Oberfläche`,
    title1: 'SMARTER TRAINIEREN.',
    title2: 'BESSER SPIELEN.',
    subtitle: 'Deine Competitive-Performance an einem Ort.',
    text: 'Verfolge deine Valorant-Leistung, analysiere dein Aim-Training und hol dir einen KI-Coach, der jede Runde erklärt – direkt auf deinem PC.',
    download: 'AIMZU herunterladen',
    explore: 'Funktionen ansehen',
    note: 'Gemacht für Competitive-Spieler.'
  },
  preview: {
    eyebrow: 'Die App',
    title: 'Dein Performance-Hub.',
    text: 'Match-Stats, Ranked-Fortschritt, Aim-Training und Tagestraining – in einer fokussierten Desktop-App.',
    caption: 'Echter Screenshot der AIMZU-Desktop-App mit Beispieldaten. Die App gibt es auf Deutsch, Englisch und Französisch.',
    badge: 'Echte App · Beispieldaten'
  },
  features: {
    eyebrow: 'Funktionen',
    title: 'Alles, was du zum Besserwerden brauchst.',
    text: 'AIMZU verbindet dein Spiel, dein Aim-Training und deine Routine – und macht daraus klare nächste Schritte.',
    items: [
      {
        key: 'stats',
        title: 'Verstehe deine Leistung.',
        label: 'Valorant-Stats',
        text: 'Ein klarer Überblick über deine Valorant-Leistung mit detaillierten Statistiken und Match-Analyse.',
        points: ['K/D', 'ACS', 'Winrate', 'ADR', 'Headshot %', 'Match-Verlauf', 'Agent-Statistiken', 'Map-Statistiken', 'Leistungstrends']
      },
      {
        key: 'rr',
        title: 'Jeder RR zählt.',
        label: 'RR-Tracking',
        text: 'Verfolge deinen Ranked-Weg und sieh, wie sich deine Wertung entwickelt – mit Rank-Prognose.',
        points: ['Rank-Übersicht', 'RR-Verlauf', 'Gewonnene und verlorene RR', 'Rank-Prognose', 'Rank-Verlaufsdiagramm']
      },
      {
        key: 'kovaaks',
        title: 'Analysiere dein Aim.',
        label: "KovaaK's-Analyse",
        text: 'Verfolge dein Aim-Training und deinen Fortschritt über Szenarien und Playlists hinweg.',
        points: ['Playlist-Statistiken', 'Szenario-Statistiken', 'Highscores', 'Genauigkeit', 'Fortschrittsdiagramme', 'Sensi-Rechner']
      },
      {
        key: 'training',
        title: 'Trainiere jeden Tag.',
        label: 'Tagestraining',
        text: 'Jeden Tag ein neuer KovaaK’s-Plan aus über 4.000 Szenarien – passend zu deinen Valorant-Schwächen und dem Schwerpunkt deines KI-Coachs. Wird beim Spielen automatisch abgehakt, mit Streak zum Dranbleiben.',
        points: ['Über 4.000 Szenarien', 'Beginner bis Master', 'Runs automatisch erkannt', 'Tägliche Streak']
      },
      {
        key: 'agents',
        title: 'Spiel deine besten Agents.',
        label: 'Agents für Ranked',
        text: 'Sieh, mit welchen Agents du in Ranked wirklich gewinnst – und welche KovaaK’s-Szenarien genau das trainieren, was jeder Agent braucht.',
        points: ['Beste Agents für Ranked', 'Beste Wahl je Rolle', 'Bester Agent je Map', 'Flicking · Tracking · Switching']
      },
      {
        key: 'coach',
        title: 'Wisse, woran du arbeiten musst.',
        label: 'KI Coach',
        text: 'Deine größten Fehler aus echten Matches – wie viele Runden sie dich kosten und was du stattdessen machst. Dazu Entscheidungen, Maps, Gegner, Economy, Duelle und ein Wochenbericht.',
        points: ['Größte Fehler', 'Entscheidungen & Economy', 'Maps & Gegner', 'Duelle & Crouch', 'Rotationen', 'Wochenbericht']
      },
      {
        key: 'achievements',
        title: 'Steig im Level auf.',
        label: 'Erfolge & Level',
        text: 'Sammle XP und Erfolge aus echten Matches, Trainingstagen und Highscores – und vergleiche deine Streak mit Freunden.',
        points: ['47 Erfolge', 'XP & Level', 'Freundes-Rangliste', 'Monatsrückblick']
      }
    ],
    moreTitle: 'Außerdem in AIMZU',
    more: [
      { key: 'replay', title: 'Match-Analyse', text: 'Jede Runde auf der offiziellen Minimap nachspielen – Positionen aus echten Kill-, Plant- und Defuse-Momenten, dazu eine Todes-Heatmap pro Map.' },
      { key: 'recap', title: 'Monatsrückblick & Share-Karten', text: 'Dein Monat in Zahlen – bester Agent, bestes Match, RR und Training – als Seite und als Bilder für TikTok, Instagram und Discord.' },
      { key: 'discord', title: 'Discord-Status', text: 'Freunde sehen „Spielt AIMZU“ mit deiner Trainings-Streak, deinem Rank und Level.' },
      { key: 'tools', title: 'Sensi, Prognose, Session-Coach', text: 'cm/360 und eDPI mit Abgleich deiner KovaaK’s-Sensi, eine Rank-Prognose und ein Coach, der in langen Sessions Pausen empfiehlt.' },
      { key: 'cloud', title: 'Kostenloses Online-Konto', text: 'Einmal mit Discord oder E-Mail anmelden – danach zwischen PCs synchronisieren, Freunde hinzufügen und sehen, wer gerade online ist. Deine Daten bleiben lokal, was synchronisiert wird, wählst du selbst.' },
      { key: 'goals', title: 'Ziele', text: 'Rank- und Leistungsziele mit automatischer Fortschrittsanzeige.' },
      { key: 'tilt', title: 'Tilt-Ampel & beste Spielzeit', text: 'Eine Ampel aus deinen letzten Matches zeigt, wann eine Pause besser ist als das nächste Ranked-Spiel – mit Gründen. Dazu, zu welcher Tageszeit und an welchen Tagen du messbar besser spielst.' }
    ]
  },
  ai: {
    eyebrow: 'KI Coach',
    title: 'DEIN KI-COACH. AUF DEINEM PC.',
    text: 'Der KI-Coach findet deine größten Fehler in echten Matches, zeigt, wie viele Runden sie kosten und was du stattdessen machst – dazu Entscheidungen, Maps, Gegner, Economy, Duelle und Rotationen. Er erklärt jede Runde und beantwortet deine Fragen – komplett auf deinem eigenen Computer. Keine Cloud-KI, kein API-Schlüssel.',
    pillars: [
      { key: 'rounds', title: 'Jede Runde erklärt', text: 'Warum hast du gewonnen oder verloren? Der Coach geht die Runde durch – First Blood, Trades, Kauf, der entscheidende Moment – und gibt dir einen konkreten Tipp.' },
      { key: 'match', title: 'Deine größten Fehler', text: 'Aus all deinen Matches: welche Fehler am häufigsten passieren, wie viele Runden sie dich kosten und was du stattdessen machst – dazu Fortschritt, Sessions und ein Wochenbericht.' },
      { key: 'chat', title: 'Frag deinen Coach alles', text: '„Welche Agents soll ich in Ranked spielen?“ „Wie komme ich zum nächsten Rank?“ Vorschlagsfrage anklicken oder selbst fragen – zu einer Runde oder deinem ganzen Profil. Dazu ein 7-Tage-Plan per Knopfdruck.' },
      { key: 'honest', title: 'Ehrlich von Grund auf', text: 'Jede Aussage ist gekennzeichnet. Eine automatische Prüfung stuft alles herab, was deine Daten nicht belegen – auch Zahlen, Agents oder Maps, die im Match gar nicht vorkommen.' },
      { key: 'private', title: 'Privat & offline', text: 'Das Modell läuft auf deiner Grafikkarte oder deinem Prozessor. Deine Matches verlassen deinen PC nie.' },
      { key: 'game', title: 'Kein Einfluss beim Spielen', text: 'Der Spielmodus entlädt die KI, sobald Valorant startet, und gibt den gesamten Grafikspeicher frei. Ein Schalter schaltet sie komplett ab.' }
    ],
    labels: { confirmed: 'Bestätigt', strong: 'Starke Einschätzung', guess: 'Vermutung', insufficient: 'Zu wenig Daten' },
    example: {
      title: 'Runden-Erklärung',
      badge: 'Echte Ausgabe',
      round: 'Bind · Runde 4 · Angriff · verloren',
      caption:
        'Echte, unbearbeitete Ausgabe des lokalen Modells (Qwen3.5 9B auf einer RTX 4060, 15 Sekunden) für eine verlorene Runde aus einem echten Match – hier ins Deutsche übertragen. Labels und Quellen (E = Ereignis, F = Rundenanalyse, M = Match-Muster) wurden automatisch geprüft.',
      lines: [
        { kind: 'heading', text: 'Was passiert ist' },
        { kind: 'item', text: 'Der Gegner startete stark und tötete deinen Mitspieler am A-Teleporter – du warst auf A Short allein.', label: 'confirmed', sources: ['E1', 'F2'] },
        { kind: 'item', text: 'Du hast den Spike auf B gelegt und eine 1-gegen-3-Situation lange überlebt, bevor du allein gestorben bist.', label: 'confirmed', sources: ['E4', 'E7', 'E8', 'E9', 'F13'] },
        { kind: 'item', text: 'Nach deinem Kill bist du an derselben Stelle geblieben und 1,2 Sekunden später gestorben.', label: 'strong', sources: ['E8', 'E9', 'F6', 'M3'] },
        { kind: 'item', text: 'Dein Team konnte keine Kills traden – nach dem Defuse stand es 0 gegen 2.', label: 'confirmed', sources: ['E10', 'F8', 'F12'] },
        { kind: 'heading', text: 'Was du besser machen kannst' },
        { kind: 'item', text: 'Wechsle nach einem Kill sofort die Position, damit du nicht berechenbar bist.', label: 'strong', sources: ['F6', 'M3'] },
        { kind: 'item', text: 'Bei Force-Buys gegen volle Gegner-Ausrüstung lieber sparen und mit besserer Utility oder Rüstung kommen.', label: 'strong', sources: ['F1', 'M4'] },
        { kind: 'item', text: 'Spiel mit deinem Team zusammen, damit Kills getradet werden, statt allein in 1-gegen-3 zu sterben.', label: 'strong', sources: ['F8', 'M1'] },
        { kind: 'heading', text: 'Nächste ähnliche Runde' },
        { kind: 'item', text: 'Achte darauf, dass der Gegner wieder auf A steht – diese Position hielt er in früheren Runden oft.', label: 'guess', sources: ['F10'] }
      ]
    },
    finder: {
      eyebrow: 'Modell-Finder',
      title: 'Welches Modell passt zu meinem PC?',
      text: 'AIMZU bietet drei Modellgrößen. Nach der Installation misst die App deine Hardware und empfiehlt automatisch eins – hier eine schnelle Schätzung.',
      detecting: 'Suche deine Grafikkarte …',
      detected: (name: string, gb: number) => `Erkannt: ${name} – typischerweise ${gb} GB VRAM.`,
      detectedUnknown: (name: string) => `Erkannt: ${name}. Wähle unten deinen Grafikspeicher.`,
      integrated: (name: string) => `Erkannt: ${name} (integrierte Grafik) – die KI würde auf deinem Prozessor laufen.`,
      notDetected: 'Dein Browser verrät die Grafikkarte nicht. Wähle unten deinen Grafikspeicher.',
      vram: 'Grafikspeicher (VRAM)',
      ram: 'Arbeitsspeicher (RAM)',
      noGpu: 'Keine eigene Grafikkarte',
      recommended: 'Empfohlen für dich',
      onGpu: 'auf deiner Grafikkarte',
      onCpu: 'auf deinem Prozessor',
      reason: {
        small: 'Schnell und leicht – passt zu Grafikkarten mit 4–6 GB.',
        medium: 'Die beste Balance aus Qualität und Tempo für Grafikkarten ab 8 GB.',
        large: 'Das stärkste Modell. Nutzt Grafikspeicher und RAM zusammen – braucht 12 GB VRAM und 32 GB RAM oder mehr.',
        cpu: 'Ohne passende Grafikkarte läuft das kleine Modell auf deinem Prozessor – funktioniert, nur langsamer.'
      },
      tier: { small: 'Klein', medium: 'Mittel', large: 'Groß' },
      fit: { gpu: 'Läuft auf der GPU', partial: 'GPU + RAM', cpu: 'Nur CPU · langsam', no: 'Zu wenig Speicher' },
      note: 'Schätzung anhand typischer Speichergrößen. Die Grafikkarte liest nur dein Browser auf diesem Gerät aus – es wird nichts gesendet.',
      active: (n: string) => `${n} aktiv`,
      runtime: (name: string, version: string, license: string) =>
        `Läuft mit ${name} ${version} (${license}) und Qwen-Modellen (Apache 2.0). Downloads sind auf feste Versionen festgelegt und werden per SHA-256 geprüft.`
    }
  },
  how: {
    eyebrow: 'So funktioniert’s',
    title: 'In drei Schritten von Daten zu Fortschritt.',
    steps: [
      {
        n: '01',
        title: 'Verbinden',
        text: 'Verbinde deine Spiel- und Trainingsdaten.',
        detail: "KovaaK's wird automatisch gefunden und lokal gelesen. Valorant-Matches, Rank und RR kommen automatisch über deine Riot-ID und einen kostenlosen HenrikDev-API-Schlüssel – nichts eintippen. AIMZU fragt nie nach deinem Riot-Passwort."
      },
      {
        n: '02',
        title: 'Analysieren',
        text: 'Verstehe deine Leistung mit detaillierten Statistiken.',
        detail: 'Stats, RR-Verlauf, Runden-Replays und Aim-Diagramme aktualisieren sich, sobald neue Daten da sind.'
      },
      {
        n: '03',
        title: 'Verbessern',
        text: 'Nutze deine Erkenntnisse für besseres Training.',
        detail: 'Du bekommst einen Tagesplan, der sich selbst abhakt, Agent-Empfehlungen für Ranked und Coach-Aufgaben mit messbaren Zielen.'
      }
    ]
  },
  showcase: {
    eyebrow: 'Einblick in die App',
    title: 'Gebaut dafür, wie du wirklich besser wirst.',
    items: [
      {
        key: 'home',
        label: 'Neue Oberfläche',
        title: 'Ein Klick, und du bist da.',
        text: 'Die neue Startseite ist eine Mindmap: Klick auf einen Bereich, und seine Unterpunkte öffnen sich mit einer kurzen Animation. Jeder Bereich hat seine eigene Farbe, und die Karten zeigen deine aktuellen Werte.',
        points: ['Start-Animation mit 3D-Logo', 'Eigene Farbe je Bereich', 'Strg+K sucht alles, Esc geht zurück'],
        image: 'valorant',
        alt: 'Valorant-Bereich in AIMZU mit Statistiken, Matches, Agents, Rank & RR und Crosshair'
      },
      {
        key: 'coach',
        label: 'KI Coach',
        title: '13 Auswertungen an einem Ort.',
        text: 'Überblick deiner größten Fehler, Wochenbericht, Fortschritt, Sessions und Coach-Chat – dazu Matches & Runden, Entscheidungen, Maps, Gegner, Economy, Duelle und dein Trainingsplan.',
        points: ['Fehler aus echten Matches', 'Wochenbericht & Fortschritt', 'Trainingsplan aus deinen Fehlern'],
        image: 'coach',
        alt: 'KI-Coach-Bereich in AIMZU mit Überblick, Wochenbericht, Fortschritt, Coach-Chat, Analyse und Trainingsplan'
      },
      {
        key: 'stats',
        label: 'Valorant-Statistiken',
        title: 'Zahlen, die deine Spiele erklären.',
        text: 'Kernwerte, Eröffnungsduelle, Clutches und Multi-Kills, dazu deine stärksten und schwächsten Agents und Maps – nach Zeitraum filterbar.',
        points: ['KAST & First Bloods', 'Maps, Waffen, Runden, Mitspieler', 'Beste Matches & ganzer Verlauf'],
        image: 'stats',
        alt: 'Valorant-Statistikseite mit K/D, Winrate, ACS, ADR und Headshot-Quote'
      },
      {
        key: 'agents',
        label: 'Agents für Ranked',
        title: 'Spiel, was wirklich gewinnt.',
        text: 'Deine besten Agents aus echten Competitive-Matches – Winrate, ACS und RR-Bilanz – und die KovaaK’s-Szenarien, die genau das trainieren, was jeder Agent braucht.',
        points: ['Main, solide oder meiden', 'Beste Wahl je Rolle & Map', 'Szenarien pro Agent'],
        image: 'agents',
        alt: 'AIMZU-Agents-Seite mit den besten Ranked-Agents und passenden KovaaK’s-Szenarien'
      },
      {
        key: 'rr',
        label: 'RR-Tracking',
        title: 'Sieh, wohin deine RR gehen.',
        text: 'Ein Rank-Verlaufsdiagramm, RR pro Match, gewonnene gegen verlorene RR und die Winrate, die du zum Halten brauchst.',
        points: ['Rank-Up und Rank-Schutz berücksichtigt', 'Ø RR pro Sieg und Niederlage', 'Break-even-Winrate'],
        image: 'rr',
        alt: 'RR-Tracking mit aktuellem Rank, RR-Verlauf und RR pro Match'
      },
      {
        key: 'kovaaks',
        label: "KovaaK's-Analyse",
        title: 'Jeder Run, automatisch.',
        text: 'Neue Runs erscheinen, sobald du sie beendest. Tägliche Kerzendiagramme, persönliche Rekorde und der nächste Meilenstein für jedes Szenario.',
        points: ['Automatische Run-Erkennung', 'Kerzen- und Run-Diagramme', 'Playlists & Meilensteine'],
        image: 'scenario',
        alt: "KovaaK's-Szenarioseite mit Highscore, Genauigkeit und Kerzendiagramm"
      },
      {
        key: 'training',
        label: 'Tagestraining',
        title: 'Vorbereitet in jedes Match.',
        text: 'Wähle deine Stufe von Beginner bis Master und bekomm jeden Tag einen frischen KovaaK’s-Plan aus über 4.000 Szenarien – ausgerichtet auf deinen Schwerpunkt, mit Bestenlisten-Vergleich. Runs werden automatisch erkannt – schaffst du den Plan, wächst deine Streak.',
        points: ['4 Stufen', 'Über 4.000 Szenarien', 'Automatisch abgehakt', 'Streak & Rückblick'],
        image: 'training',
        alt: 'AIMZU-Trainingsseite mit Schwerpunkt, Plan und Trainingsbalance'
      },
      {
        key: 'achievements',
        label: 'Erfolge & Level',
        title: 'Fortschritt, den du siehst.',
        text: 'Sammle XP und 47 Erfolge aus Matches, Trainingstagen und Highscores und vergleiche deine Streak mit Freunden.',
        points: ['XP & Level', '47 Erfolge', 'Freundes-Rangliste'],
        image: 'achievements',
        alt: 'AIMZU-Erfolgsseite mit Level, XP-Quellen und freigeschalteten Erfolgen'
      }
    ]
  },
  download: {
    eyebrow: 'Download',
    title: 'BEREIT, BESSER ZU WERDEN?',
    text: 'Übernimm die Kontrolle über deine Competitive-Performance.',
    button: 'FÜR WINDOWS HERUNTERLADEN',
    soonButton: 'BALD VERFÜGBAR',
    soonNote: 'AIMZU wird aktiv entwickelt. Die erste öffentliche Version erscheint hier und auf GitHub Releases.',
    checking: 'Suche nach der neuesten Version …',
    labels: { platform: 'Plattform', version: 'Version', size: 'Dateigröße', date: 'Veröffentlicht' },
    platform: 'Windows 10 / 11 · 64-Bit',
    notYet: 'Noch nicht veröffentlicht',
    count: (n: string) => `${n} Downloads`,
    countHint: 'Jede Person zählt einmal (ein AIMZU-Konto pro Person) – Updates und Neuinstallationen zählen nicht.',
    requirementsTitle: 'Systemanforderungen',
    requirements: [
      'Windows 10 oder Windows 11 (64-Bit)',
      'Internet für die erste Anmeldung (Discord oder E-Mail), Valorant-Sync und offizielle Spiel-Icons – danach auch offline nutzbar',
      "KovaaK's FPS Aim Trainer (optional, für die Aim-Analyse)",
      'KI-Coach (optional): 8 GB RAM und je nach Modell 3–21 GB Speicherplatz. Empfohlen: eine Grafikkarte mit 8 GB VRAM oder mehr (NVIDIA, AMD oder Intel über Vulkan) – ohne läuft die KI auf dem Prozessor.'
    ],
    unsigned: 'Der Installer ist noch nicht signiert – Windows SmartScreen zeigt eventuell „Unbekannter Herausgeber“.'
  },
  changelog: {
    eyebrow: 'Changelog',
    title: 'Was ist neu in AIMZU?',
    upcoming: 'In Entwicklung – noch nicht veröffentlicht',
    added: 'Neu',
    improved: 'Verbessert',
    fixed: 'Behoben'
  },
  community: {
    eyebrow: 'Community',
    title: 'WERDE TEIL DER COMMUNITY.',
    text: 'Vernetze dich mit anderen Competitive-Spielern, gib Feedback und bleib auf dem Laufenden.',
    button: 'DISCORD BEITRETEN',
    soonButton: 'DISCORD BALD VERFÜGBAR',
    planned: 'Kanäle auf dem Server',
    channels: [
      { key: 'announcements', title: 'Ankündigungen', text: 'Release-News und wichtige Infos.' },
      { key: 'updates', title: 'Updates', text: 'Changelogs und Vorschau auf neue Funktionen.' },
      { key: 'support', title: 'Support', text: 'Hilfe bei Einrichtung und Datenquellen.' },
      { key: 'bugs', title: 'Fehlermeldungen', text: 'Problem gefunden? Melde es mit den Schritten zum Nachstellen.' },
      { key: 'ideas', title: 'Vorschläge', text: 'Ideen für neue Funktionen und Verbesserungen.' }
    ]
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Fragen & Antworten.',
    items: [
      {
        q: 'Was ist AIMZU?',
        a: "AIMZU ist eine Windows-Desktop-App für Competitive-Valorant-Spieler. Sie vereint deine Valorant-Statistiken, RR-Tracking, Agent-Empfehlungen, Runde-für-Runde-Match-Analyse, KovaaK's-Aim-Analyse, einen Tagestrainingsplan mit Streaks, Erfolge und einen lokalen KI-Coach. Deine Daten bleiben lokal auf deinem PC."
      },
      {
        q: 'Ist AIMZU kostenlos?',
        a: 'AIMZU ist noch nicht öffentlich erschienen. Infos zu Verfügbarkeit und Preis gibt es mit der ersten Version auf dieser Website.',
        aReleased: 'Ja – AIMZU kann aktuell kostenlos heruntergeladen und genutzt werden.'
      },
      {
        q: 'Was kann der KI-Coach?',
        a: 'Er erklärt jede Runde deiner Matches (was passiert ist, was du besser machen kannst, worauf du nächstes Mal achtest), schreibt eine Match-Zusammenfassung, beantwortet Fragen zu einer Runde oder zu deinem ganzen Profil (z. B. „Welche Agents soll ich in Ranked spielen?“) und erstellt einen 7-Tage-Plan. Er nutzt nur deine Daten und kennzeichnet jede Aussage als Bestätigt, Starke Einschätzung, Vermutung oder Zu wenig Daten.'
      },
      {
        q: 'Läuft die KI auf meinem PC?',
        a: 'Ja. AIMZU lädt einmalig ein offenes Modell (Qwen, Apache 2.0) und die Laufzeit llama.cpp herunter und führt beides lokal auf deiner Grafikkarte oder deinem Prozessor aus. Deine Matchdaten gehen an keinen KI-Dienst. Positionen zwischen Kills, Utility und Voice-Chat sind nicht in den Daten – dazu behauptet der Coach nie etwas.'
      },
      {
        q: 'Welche Grafikkarte brauche ich für die KI?',
        a: 'Keine ist Pflicht – das kleine Modell läuft auch auf dem Prozessor. Für schnelle Antworten: 4–6 GB VRAM → kleines Modell, 8 GB VRAM (z. B. RTX 4060 / RX 7600) → mittleres Modell, 12 GB VRAM und 32 GB RAM oder mehr → großes Modell. Der Modell-Finder oben schätzt; AIMZU empfiehlt nach der Messung deines PCs automatisch ein Modell. Gemessen auf einer RTX 4060 (8 GB): etwa 10–15 Sekunden pro Runden-Erklärung, auf einem modernen Prozessor ohne Grafikkarte etwa eine Minute.'
      },
      {
        q: 'Beeinflusst die KI meine Spielleistung?',
        a: 'Nein. Mit dem Spielmodus (standardmäßig an) wird das Modell entladen, sobald Valorant startet – Grafikspeicher und RAM werden frei, und während du spielst laufen keine KI-Berechnungen oder Downloads. Automatische Match-Zusammenfassungen starten erst nach dem Spiel. Das Modell lädt nur bei Bedarf, läuft mit niedriger Priorität und entlädt sich nach ein paar Minuten Leerlauf. Im Konto-Menü oben rechts schaltest du die KI mit einem Schalter ganz ab.'
      },
      {
        q: 'Welche Spiele werden unterstützt?',
        a: "Valorant (Statistiken, RR-Tracking, Agents und Match-Analyse) und KovaaK's FPS Aim Trainer (Aim-Analyse und Tagestraining). Andere Spiele werden derzeit nicht unterstützt."
      },
      {
        q: "Unterstützt AIMZU KovaaK's?",
        a: "Ja. AIMZU findet deine KovaaK's-Installation über Steam und liest deine lokalen Stats-Dateien (nur lesend). Neue Runs erscheinen automatisch und haken dein Tagestraining ab. Du bekommst Diagramme pro Szenario, Highscores, Genauigkeit, Rekorde, Meilensteine, Playlist-Statistiken und einen Sensi-Abgleich mit Valorant."
      },
      {
        q: 'Läuft AIMZU unter Windows?',
        a: 'Ja – AIMZU ist für Windows 10 und Windows 11 (64-Bit) gebaut. macOS und Linux werden nicht unterstützt.'
      },
      {
        q: 'Wie kommen meine Valorant-Stats in AIMZU?',
        a: 'Automatisch über deine Riot-ID und einen kostenlosen persönlichen API-Schlüssel von HenrikDev (ein Community-Dienst, nicht mit Riot Games verbunden) – Matches, Rank und RR kommen von selbst. Ein CSV-Import ist in den Einstellungen verfügbar. AIMZU fragt nie nach deinem Riot-Passwort und liest keine Tracker-Websites aus.'
      },
      {
        q: 'Brauche ich ein Konto?',
        a: 'Ja, ein kostenloses Online-Konto (Discord oder E-Mail) – die Anmeldung dauert wenige Sekunden. Deine Spieldaten bleiben lokal auf deinem PC; das Konto synchronisiert deine Daten zwischen PCs und schaltet die Freundes-Rangliste frei. Du kannst es jederzeit exportieren oder löschen.'
      },
      {
        q: 'In welcher Sprache ist die App?',
        a: 'Deutsch, Englisch und Französisch – inklusive der Antworten des KI-Coachs. AIMZU startet auf Englisch; umstellen kannst du die Sprache im Anmeldefenster oder in den Einstellungen.'
      },
      {
        q: 'Wie lade ich AIMZU herunter?',
        a: 'AIMZU ist noch nicht zum Download verfügbar. Sobald die erste Version erscheint, findest du den Windows-Installer im Download-Bereich dieser Website.',
        aReleased:
          'Klick auf dieser Website auf „Download“ – der Windows-Installer (AIMZU-Setup-….exe) lädt direkt von GitHub Releases. Starte ihn und folge der Einrichtung. Da der Installer noch nicht signiert ist, zeigt Windows SmartScreen eventuell „Unbekannter Herausgeber“ → „Weitere Informationen“ → „Trotzdem ausführen“.'
      },
      {
        q: 'Wie oft wird AIMZU aktualisiert?',
        a: 'Es gibt keinen festen Zeitplan. Jedes veröffentlichte Update steht im Changelog auf dieser Seite.'
      },
      {
        q: 'Wo bekomme ich Hilfe?',
        a: 'Auf dem AIMZU-Discord-Server (Link oben unter „Discord“) – mit Kanälen für Support, Fehlermeldungen und Vorschläge.'
      }
    ]
  },
  footer: {
    description: 'Performance-Hub für Competitive-Valorant-Spieler. Stats, RR-Tracking, Agents, tägliches Aim-Training und ein lokaler KI-Coach – für Windows.',
    product: 'Produkt',
    resources: 'Ressourcen',
    privacy: 'Datenschutz',
    github: 'GitHub',
    copyright: '© 2026 AIMZU. Alle Rechte vorbehalten.',
    riot:
      "AIMZU isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.",
    riotTranslation: 'Übersetzung: AIMZU wird nicht von Riot Games unterstützt und gibt nicht die Ansichten oder Meinungen von Riot Games oder einer offiziell an der Produktion oder Verwaltung von Riot-Games-Eigentum beteiligten Person wieder. Riot Games und alle zugehörigen Eigentümer sind Marken oder eingetragene Marken von Riot Games, Inc.',
    kovaaks: "KovaaK's ist eine Marke des jeweiligen Inhabers. AIMZU ist ein unabhängiges Projekt und nicht mit KovaaK's verbunden."
  }
};
