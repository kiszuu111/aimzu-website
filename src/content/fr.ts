// Tous les textes du site en français (structure = en.ts, vérifiée par le typage).
import type { Content } from './en';

export const fr: Content = {
  meta: {
    skip: 'Aller au contenu',
    title: 'AIMZU – Entraîne-toi mieux. Joue mieux.',
    privacyTitle: 'Confidentialité – AIMZU',
    heroAlt: 'Nouvel accueil AIMZU en carte mentale avec Coach IA, Valorant, Aim, tableau de bord, bilan hebdo et progression',
    navLabel: 'Navigation principale',
    footerLabel: 'Pied de page',
    homeLabel: 'AIMZU – Accueil',
    logoLabel: 'Logo AIMZU'
  },
  nav: {
    home: 'Accueil',
    features: 'Fonctionnalités',
    how: 'Fonctionnement',
    ai: 'Coach IA',
    changelog: 'Nouveautés',
    faq: 'FAQ',
    discord: 'Discord',
    download: 'Télécharger',
    menu: 'Ouvrir le menu',
    close: 'Fermer le menu',
    soon: 'Bientôt',
    language: 'Langue'
  },
  hero: {
    pillSoon: 'Application Windows · Bientôt disponible',
    pillAvailable: (v: string) => `La version ${v} est disponible`,
    pillNext: 'Bientôt : AIMZU 2.0 avec ton propre coach IA',
    pillAi: (v: string) => `AIMZU ${v} · Une interface entièrement nouvelle`,
    title1: 'ENTRAÎNE-TOI MIEUX.',
    title2: 'JOUE MIEUX.',
    subtitle: 'Toute ta performance compétitive au même endroit.',
    text: 'Suis tes performances sur Valorant, analyse ton entraînement de visée et profite d’un coach IA qui explique chaque manche – directement sur ton PC.',
    download: 'Télécharger AIMZU',
    explore: 'Voir les fonctionnalités',
    note: 'Conçu pour les joueurs compétitifs.'
  },
  preview: {
    eyebrow: 'L’application',
    title: 'Ton hub de performance.',
    text: 'Stats de match, progression en classé, entraînement de visée et entraînement du jour – dans une seule application.',
    caption: 'Capture réelle de l’application AIMZU avec des données d’exemple. L’application existe en français, anglais et allemand.',
    badge: 'Vraie app · données d’exemple'
  },
  features: {
    eyebrow: 'Fonctionnalités',
    title: 'Tout ce qu’il faut pour progresser.',
    text: 'AIMZU relie ton jeu, ton entraînement de visée et ta routine – et en tire des prochaines étapes claires.',
    items: [
      {
        key: 'stats',
        title: 'Comprends ta performance.',
        label: 'Stats Valorant',
        text: 'Une vue claire de ta performance sur Valorant avec des statistiques détaillées et l’analyse de tes matchs.',
        points: ['K/D', 'ACS', 'Taux de victoire', 'ADR', 'Headshot %', 'Historique', 'Stats par agent', 'Stats par carte', 'Tendances']
      },
      {
        key: 'rr',
        title: 'Chaque RR compte.',
        label: 'Suivi des RR',
        text: 'Suis ton parcours en classé et l’évolution de ton rang – avec une prévision de rang.',
        points: ['Aperçu du rang', 'Historique des RR', 'RR gagnés et perdus', 'Prévision de rang', 'Graphique de progression']
      },
      {
        key: 'kovaaks',
        title: 'Analyse ta visée.',
        label: "Analyse KovaaK's",
        text: 'Suis ton entraînement de visée et ta progression sur tes scénarios et playlists.',
        points: ['Stats des playlists', 'Stats des scénarios', 'Records', 'Précision', 'Graphiques de progression', 'Calculateur de sensibilité']
      },
      {
        key: 'training',
        title: 'Entraîne-toi chaque jour.',
        label: 'Entraînement du jour',
        text: 'Un nouveau plan KovaaK’s chaque jour parmi plus de 4 000 scénarios – adapté à tes faiblesses sur Valorant et à la priorité de ton coach IA. Coché automatiquement pendant que tu joues, avec une série pour tenir le rythme.',
        points: ['4 000+ scénarios', 'Débutant à Maître', 'Runs détectés automatiquement', 'Série quotidienne']
      },
      {
        key: 'agents',
        title: 'Joue tes meilleurs agents.',
        label: 'Agents pour le classé',
        text: 'Découvre avec quels agents tu gagnes vraiment en classé – et quels scénarios KovaaK’s entraînent exactement ce dont chaque agent a besoin.',
        points: ['Meilleurs agents en classé', 'Meilleur choix par rôle', 'Meilleur agent par carte', 'Flicking · Tracking · Switching']
      },
      {
        key: 'coach',
        title: 'Sache quoi améliorer.',
        label: 'Coach IA',
        text: 'Tes plus grosses erreurs tirées de vrais matchs – combien de manches elles te coûtent et quoi faire à la place. Plus décisions, maps, adversaires, économie, duels et un rapport hebdomadaire.',
        points: ['Plus grosses erreurs', 'Décisions & économie', 'Maps & adversaires', 'Duels & accroupi', 'Rotations', 'Rapport hebdo']
      },
      {
        key: 'achievements',
        title: 'Monte en niveau.',
        label: 'Succès & niveau',
        text: 'Gagne de l’XP et des succès grâce à tes vrais matchs, jours d’entraînement et records – et compare ta série avec tes amis.',
        points: ['47 succès', 'XP & niveau', 'Classement entre amis', 'Bilan mensuel']
      }
    ],
    moreTitle: 'Aussi dans AIMZU',
    more: [
      { key: 'replay', title: 'Analyse de match', text: 'Revois chaque manche sur la minimap officielle – positions issues de vrais moments d’élimination, de pose et de désamorçage, plus une carte de chaleur des morts par carte.' },
      { key: 'recap', title: 'Bilan mensuel & cartes à partager', text: 'Ton mois en chiffres – meilleur agent, meilleur match, RR et entraînement – en page et en images pour TikTok, Instagram et Discord.' },
      { key: 'discord', title: 'Statut Discord', text: 'Tes amis voient « Joue à AIMZU » avec ta série d’entraînement, ton rang et ton niveau.' },
      { key: 'tools', title: 'Sensibilité, prévision, coach de session', text: 'cm/360 et eDPI avec vérification de ta sensibilité KovaaK’s, une prévision de rang et un coach qui conseille des pauses pendant les longues sessions.' },
      { key: 'cloud', title: 'Compte en ligne gratuit', text: 'Connecte-toi une fois avec Discord ou par e-mail – puis synchronise plusieurs PC, ajoute des amis et vois qui est en ligne. Tes données restent en local et tu choisis ce qui est synchronisé.' },
      { key: 'goals', title: 'Objectifs', text: 'Objectifs de rang et de performance avec suivi automatique.' },
      { key: 'tilt', title: 'Feu anti-tilt & meilleur moment pour jouer', text: 'Un feu tricolore basé sur tes derniers matchs montre quand une pause vaut mieux que la prochaine ranked – avec les raisons. Et à quelle heure et quels jours tu joues mesurablement mieux.' }
    ]
  },
  ai: {
    eyebrow: 'Coach IA',
    title: 'TON COACH IA. SUR TON PC.',
    text: 'Le coach IA trouve tes plus grosses erreurs dans de vrais matchs, montre combien de manches elles coûtent et quoi faire à la place – plus décisions, maps, adversaires, économie, duels et rotations. Il explique chaque manche et répond à tes questions – entièrement sur ton ordinateur. Pas d’IA dans le cloud, pas de clé API.',
    pillars: [
      { key: 'rounds', title: 'Chaque manche expliquée', text: 'Pourquoi as-tu gagné ou perdu ? Le coach reprend la manche – first blood, trades, achats, le moment décisif – et te donne un conseil concret.' },
      { key: 'match', title: 'Tes plus grosses erreurs', text: 'Sur tous tes matchs : quelles erreurs reviennent le plus, combien de manches elles te coûtent et quoi faire à la place – plus progression, sessions et rapport hebdomadaire.' },
      { key: 'chat', title: 'Demande tout à ton coach', text: '« Quels agents jouer en classé ? » « Comment atteindre le rang suivant ? » Clique sur une question suggérée ou pose la tienne – sur une manche ou sur tout ton profil. Plus un plan sur 7 jours en un clic.' },
      { key: 'honest', title: 'Honnête par conception', text: 'Chaque affirmation est étiquetée. Une vérification automatique déclasse tout ce que tes données ne prouvent pas – y compris des chiffres, agents ou cartes absents du match.' },
      { key: 'private', title: 'Privé & hors ligne', text: 'Le modèle tourne sur ta carte graphique ou ton processeur. Tes matchs ne quittent jamais ton PC.' },
      { key: 'game', title: 'Aucun impact en jeu', text: 'Le mode jeu décharge l’IA dès que Valorant démarre et libère toute la mémoire graphique. Un seul interrupteur la désactive complètement.' }
    ],
    labels: { confirmed: 'Confirmé', strong: 'Estimation solide', guess: 'Supposition', insufficient: 'Données insuffisantes' },
    example: {
      title: 'Explication de manche',
      badge: 'Sortie réelle',
      round: 'Bind · Manche 4 · Attaque · perdue',
      caption:
        'Sortie réelle et non retouchée du modèle local (Qwen3.5 9B sur une RTX 4060, 15 secondes) pour une manche perdue d’un vrai match – traduite ici en français. Labels et sources (E = événement, F = analyse de la manche, M = tendance du match) vérifiés automatiquement.',
      lines: [
        { kind: 'heading', text: 'Ce qui s’est passé' },
        { kind: 'item', text: 'L’adversaire a ouvert fort en éliminant ton coéquipier au téléporteur A, te laissant seul à A Short.', label: 'confirmed', sources: ['E1', 'F2'] },
        { kind: 'item', text: 'Tu as posé le spike sur B et tenu longtemps en 1 contre 3 avant de mourir seul.', label: 'confirmed', sources: ['E4', 'E7', 'E8', 'E9', 'F13'] },
        { kind: 'item', text: 'Après ton élimination, tu es resté au même endroit et tu es mort 1,2 seconde plus tard.', label: 'strong', sources: ['E8', 'E9', 'F6', 'M3'] },
        { kind: 'item', text: 'Ton équipe n’a pas pu trade les éliminations – 0 contre 2 après le désamorçage.', label: 'confirmed', sources: ['E10', 'F8', 'F12'] },
        { kind: 'heading', text: 'Ce que tu peux améliorer' },
        { kind: 'item', text: 'Change immédiatement de position après une élimination pour ne pas être prévisible.', label: 'strong', sources: ['F6', 'M3'] },
        { kind: 'item', text: 'En force-buy contre une équipe bien équipée, économise plutôt pour revenir avec plus d’utilitaires ou d’armure.', label: 'strong', sources: ['F1', 'M4'] },
        { kind: 'item', text: 'Joue avec ton équipe pour que les éliminations soient tradées au lieu de mourir seul en 1 contre 3.', label: 'strong', sources: ['F8', 'M1'] },
        { kind: 'heading', text: 'Prochaine manche similaire' },
        { kind: 'item', text: 'Attends-toi à ce que l’adversaire revienne sur A – il a souvent tenu cette position dans les manches précédentes.', label: 'guess', sources: ['F10'] }
      ]
    },
    finder: {
      eyebrow: 'Sélecteur de modèle',
      title: 'Quel modèle pour mon PC ?',
      text: 'AIMZU propose trois tailles de modèle. Après l’installation, l’application mesure ton matériel et en recommande un automatiquement – voici une estimation rapide.',
      detecting: 'Recherche de ta carte graphique …',
      detected: (name: string, gb: number) => `Détectée : ${name} – généralement ${gb} Go de VRAM.`,
      detectedUnknown: (name: string) => `Détectée : ${name}. Choisis ta mémoire graphique ci-dessous.`,
      integrated: (name: string) => `Détectée : ${name} (graphique intégré) – l’IA tournerait sur ton processeur.`,
      notDetected: 'Ton navigateur ne révèle pas la carte graphique. Choisis ta mémoire graphique ci-dessous.',
      vram: 'Mémoire graphique (VRAM)',
      ram: 'Mémoire vive (RAM)',
      noGpu: 'Pas de carte graphique dédiée',
      recommended: 'Recommandé pour toi',
      onGpu: 'sur ta carte graphique',
      onCpu: 'sur ton processeur',
      reason: {
        small: 'Rapide et léger – convient aux cartes de 4 à 6 Go.',
        medium: 'Le meilleur équilibre qualité/vitesse pour les cartes de 8 Go et plus.',
        large: 'Le modèle le plus performant. Utilise mémoire graphique et RAM ensemble – nécessite 12 Go de VRAM et 32 Go de RAM ou plus.',
        cpu: 'Sans carte graphique adaptée, le petit modèle tourne sur ton processeur – ça marche, juste plus lentement.'
      },
      tier: { small: 'Petit', medium: 'Moyen', large: 'Grand' },
      fit: { gpu: 'Tourne sur le GPU', partial: 'GPU + RAM', cpu: 'CPU seul · lent', no: 'Mémoire insuffisante' },
      note: 'Estimation basée sur des tailles de mémoire typiques. La carte graphique est lue uniquement par ton navigateur sur cet appareil – rien n’est envoyé.',
      active: (n: string) => `${n} actifs`,
      runtime: (name: string, version: string, license: string) =>
        `Fonctionne avec ${name} ${version} (${license}) et les modèles Qwen (Apache 2.0). Les téléchargements sont figés sur des versions précises et vérifiés par SHA-256.`
    }
  },
  how: {
    eyebrow: 'Fonctionnement',
    title: 'Des données au progrès en trois étapes.',
    steps: [
      {
        n: '01',
        title: 'Connecter',
        text: 'Connecte tes sources de données de jeu et d’entraînement.',
        detail: "KovaaK's est détecté automatiquement et lu en local. Matchs, rang et RR Valorant se synchronisent automatiquement via ton Riot ID et une clé API HenrikDev gratuite – rien à saisir. AIMZU ne demande jamais ton mot de passe Riot."
      },
      {
        n: '02',
        title: 'Analyser',
        text: 'Comprends ta performance grâce à des statistiques détaillées.',
        detail: 'Stats, historique des RR, replays des manches et graphiques de visée se mettent à jour dès qu’il y a de nouvelles données.'
      },
      {
        n: '03',
        title: 'Progresser',
        text: 'Utilise tes analyses pour mieux t’entraîner.',
        detail: 'Tu reçois un plan quotidien qui se coche tout seul, des recommandations d’agents pour le classé et des tâches de coach avec des objectifs mesurables.'
      }
    ]
  },
  showcase: {
    eyebrow: 'Dans l’application',
    title: 'Pensé pour ta vraie progression.',
    items: [
      {
        key: 'home',
        label: 'Nouvelle interface',
        title: 'Un clic et tu y es.',
        text: 'Le nouvel accueil est une carte mentale : clique sur un espace et ses rubriques s’ouvrent avec une courte animation. Chaque espace a sa propre couleur, et les cartes affichent tes valeurs actuelles.',
        points: ['Animation de démarrage avec logo 3D', 'Une couleur par espace', 'Ctrl+K cherche partout, Échap revient'],
        image: 'valorant',
        alt: 'Espace Valorant dans AIMZU avec statistiques, matchs, agents, rang & RR et viseur'
      },
      {
        key: 'coach',
        label: 'Coach IA',
        title: '13 analyses au même endroit.',
        text: 'Un aperçu de tes plus grosses erreurs, le rapport hebdo, ta progression, tes sessions et le chat du coach – plus matchs et rounds, décisions, maps, adversaires, économie, duels et ton plan d’entraînement.',
        points: ['Erreurs tirées de vrais matchs', 'Rapport hebdo & progression', 'Plan basé sur tes erreurs'],
        image: 'coach',
        alt: 'Espace Coach IA dans AIMZU avec aperçu, rapport hebdo, progression, chat, analyse et plan d’entraînement'
      },
      {
        key: 'stats',
        label: 'Statistiques Valorant',
        title: 'Des chiffres qui expliquent tes parties.',
        text: 'Stats clés, duels d’ouverture, clutchs et multi-kills, plus tes agents et cartes les plus forts et les plus faibles – filtrables par période.',
        points: ['KAST & first bloods', 'Cartes, armes, manches, coéquipiers', 'Meilleurs matchs & historique'],
        image: 'stats',
        alt: 'Page de statistiques Valorant avec K/D, taux de victoire, ACS, ADR et pourcentage de headshots'
      },
      {
        key: 'agents',
        label: 'Agents pour le classé',
        title: 'Joue ce qui gagne vraiment.',
        text: 'Tes meilleurs agents d’après tes vrais matchs compétitifs – victoires, ACS et bilan RR – et les scénarios KovaaK’s qui entraînent exactement ce dont chaque agent a besoin.',
        points: ['Main, solide ou à éviter', 'Meilleur choix par rôle & carte', 'Scénarios par agent'],
        image: 'agents',
        alt: 'Page agents d’AIMZU avec les meilleurs agents en classé et les scénarios KovaaK’s adaptés'
      },
      {
        key: 'rr',
        label: 'Suivi des RR',
        title: 'Vois où partent tes RR.',
        text: 'Un graphique de progression, les RR par match, les RR gagnés contre perdus et le taux de victoire nécessaire pour garder ton rang.',
        points: ['Montées et protection de rang prises en compte', 'RR moyens par victoire et défaite', 'Taux d’équilibre'],
        image: 'rr',
        alt: 'Suivi des RR avec rang actuel, historique et RR par match'
      },
      {
        key: 'kovaaks',
        label: "Analyse KovaaK's",
        title: 'Chaque run, automatiquement.',
        text: 'Les nouveaux runs apparaissent dès que tu les termines. Graphiques en chandeliers quotidiens, records personnels et prochain palier pour chaque scénario.',
        points: ['Détection automatique', 'Graphiques chandeliers & runs', 'Playlists & paliers'],
        image: 'scenario',
        alt: "Page de scénario KovaaK's avec record, précision et graphique en chandeliers"
      },
      {
        key: 'training',
        label: 'Entraînement du jour',
        title: 'Arrive préparé.',
        text: 'Choisis ton niveau de Débutant à Maître et reçois chaque jour un nouveau plan KovaaK’s parmi plus de 4 000 scénarios – aligné sur ta priorité, avec comparaison aux classements. Les runs sont détectés automatiquement – termine le plan et ta série grandit.',
        points: ['4 niveaux', '4 000+ scénarios', 'Coché automatiquement', 'Série & bilan'],
        image: 'training',
        alt: 'Page d’entraînement AIMZU avec priorité, plan et équilibre d’entraînement'
      },
      {
        key: 'achievements',
        label: 'Succès & niveau',
        title: 'Une progression visible.',
        text: 'Gagne de l’XP et 47 succès grâce aux matchs, jours d’entraînement et records, et compare ta série avec tes amis.',
        points: ['XP & niveau', '47 succès', 'Classement entre amis'],
        image: 'achievements',
        alt: 'Page des succès d’AIMZU avec niveau, sources d’XP et succès débloqués'
      }
    ]
  },
  download: {
    eyebrow: 'Téléchargement',
    title: 'PRÊT À PROGRESSER ?',
    text: 'Prends le contrôle de ta performance compétitive.',
    button: 'TÉLÉCHARGER POUR WINDOWS',
    soonButton: 'BIENTÔT DISPONIBLE',
    soonNote: 'AIMZU est en développement actif. La première version publique sera publiée ici et sur GitHub Releases.',
    checking: 'Recherche de la dernière version …',
    labels: { platform: 'Plateforme', version: 'Version', size: 'Taille', date: 'Publiée le' },
    platform: 'Windows 10 / 11 · 64 bits',
    notYet: 'Pas encore publiée',
    count: (n: string) => `${n} téléchargements`,
    countHint: 'Chaque personne compte une fois (un compte AIMZU par personne) – les mises à jour et réinstallations ne comptent pas.',
    requirementsTitle: 'Configuration requise',
    requirements: [
      'Windows 10 ou Windows 11 (64 bits)',
      'Internet pour la première connexion (Discord ou e-mail), la synchro Valorant et les icônes officielles – utilisable hors ligne ensuite',
      "KovaaK's FPS Aim Trainer (optionnel, pour l’analyse de visée)",
      'Coach IA (optionnel) : 8 Go de RAM et 3 à 21 Go d’espace disque selon le modèle. Recommandé : une carte graphique avec 8 Go de VRAM ou plus (NVIDIA, AMD ou Intel via Vulkan) – sinon l’IA tourne sur le processeur.'
    ],
    unsigned: 'L’installateur n’est pas encore signé – Windows SmartScreen peut afficher « Éditeur inconnu ».'
  },
  changelog: {
    eyebrow: 'Nouveautés',
    title: 'Quoi de neuf dans AIMZU ?',
    upcoming: 'En développement – pas encore publié',
    added: 'Nouveau',
    improved: 'Amélioré',
    fixed: 'Corrigé'
  },
  community: {
    eyebrow: 'Communauté',
    title: 'REJOINS LA COMMUNAUTÉ.',
    text: 'Échange avec d’autres joueurs compétitifs, donne ton avis et reste informé.',
    button: 'REJOINDRE NOTRE DISCORD',
    soonButton: 'DISCORD BIENTÔT',
    planned: 'Salons du serveur',
    channels: [
      { key: 'announcements', title: 'Annonces', text: 'Sorties et informations importantes.' },
      { key: 'updates', title: 'Mises à jour', text: 'Notes de version et aperçus des prochaines fonctionnalités.' },
      { key: 'support', title: 'Support', text: 'Aide à l’installation et aux sources de données.' },
      { key: 'bugs', title: 'Bugs', text: 'Un problème ? Signale-le avec les étapes pour le reproduire.' },
      { key: 'ideas', title: 'Suggestions', text: 'Idées de nouvelles fonctionnalités et d’améliorations.' }
    ]
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions & réponses.',
    items: [
      {
        q: 'Qu’est-ce qu’AIMZU ?',
        a: "AIMZU est une application Windows pour les joueurs compétitifs de Valorant. Elle réunit tes statistiques Valorant, le suivi des RR, des recommandations d’agents, l’analyse manche par manche, l’analyse KovaaK's, un plan d’entraînement quotidien avec séries, des succès et un coach IA local. Tes données restent sur ton PC."
      },
      {
        q: 'AIMZU est-il gratuit ?',
        a: 'AIMZU n’est pas encore sorti publiquement. Les informations sur la disponibilité et le prix seront publiées sur ce site avec la première version.',
        aReleased: 'Oui – AIMZU est actuellement gratuit à télécharger et à utiliser.'
      },
      {
        q: 'Que peut faire le coach IA ?',
        a: 'Il explique chaque manche de tes matchs (ce qui s’est passé, ce que tu peux améliorer, à quoi faire attention), rédige un résumé de match, répond à tes questions sur une manche ou sur ton profil complet (par ex. « Quels agents jouer en classé ? ») et crée un plan sur 7 jours. Il n’utilise que tes données et étiquette chaque affirmation : Confirmé, Estimation solide, Supposition ou Données insuffisantes.'
      },
      {
        q: 'L’IA tourne-t-elle sur mon PC ?',
        a: 'Oui. AIMZU télécharge une seule fois un modèle ouvert (Qwen, Apache 2.0) et le moteur llama.cpp, puis les exécute en local sur ta carte graphique ou ton processeur. Tes données de match ne sont envoyées à aucun service d’IA. Les positions entre les éliminations, les utilitaires et le chat vocal ne figurent pas dans les données – le coach n’affirme jamais rien à leur sujet.'
      },
      {
        q: 'Quelle carte graphique faut-il pour l’IA ?',
        a: 'Aucune n’est obligatoire – le petit modèle tourne aussi sur le processeur. Pour des réponses rapides : 4–6 Go de VRAM → petit modèle, 8 Go (par ex. RTX 4060 / RX 7600) → modèle moyen, 12 Go de VRAM et 32 Go de RAM ou plus → grand modèle. Le sélecteur ci-dessus donne une estimation ; AIMZU recommande un modèle après avoir mesuré ton PC. Mesuré sur une RTX 4060 (8 Go) : environ 10 à 15 secondes par explication de manche ; sur un processeur récent sans carte graphique, environ une minute.'
      },
      {
        q: 'L’IA affecte-t-elle mes performances en jeu ?',
        a: 'Non. Avec le mode jeu (activé par défaut), le modèle est déchargé dès que Valorant démarre – mémoire graphique et RAM sont libérées et aucun calcul ni téléchargement ne tourne pendant que tu joues. Les résumés automatiques de match ne démarrent qu’après la partie. Le modèle ne se charge qu’à la demande, tourne en priorité basse et se décharge après quelques minutes d’inactivité. Tu peux aussi désactiver complètement l’IA dans le menu du compte en haut à droite.'
      },
      {
        q: 'Quels jeux sont pris en charge ?',
        a: "Valorant (statistiques, suivi des RR, agents et analyse de match) et KovaaK's FPS Aim Trainer (analyse de visée et entraînement du jour). Les autres jeux ne sont pas pris en charge pour le moment."
      },
      {
        q: "AIMZU prend-il en charge KovaaK's ?",
        a: "Oui. AIMZU trouve ton installation KovaaK's via Steam et lit tes fichiers de stats locaux (en lecture seule). Les nouveaux runs apparaissent automatiquement et cochent ton entraînement du jour. Tu obtiens des graphiques par scénario, records, précision, paliers, stats de playlists et une vérification de ta sensibilité avec Valorant."
      },
      {
        q: 'AIMZU fonctionne-t-il sous Windows ?',
        a: 'Oui – AIMZU est conçu pour Windows 10 et Windows 11 (64 bits). macOS et Linux ne sont pas pris en charge.'
      },
      {
        q: 'Comment mes stats Valorant arrivent-elles dans AIMZU ?',
        a: 'Automatiquement via ton Riot ID et une clé API personnelle gratuite de HenrikDev (un service communautaire, non affilié à Riot Games) – matchs, rang et RR arrivent tout seuls. Un import CSV est disponible dans les paramètres. AIMZU ne demande jamais ton mot de passe Riot et ne récupère pas de données de sites de tracking.'
      },
      {
        q: 'Ai-je besoin d’un compte ?',
        a: 'Oui, un compte en ligne gratuit (Discord ou e-mail) – l’inscription prend quelques secondes. Tes données de jeu restent en local sur ton PC ; le compte synchronise tes données entre plusieurs PC et active le classement entre amis. Tu peux l’exporter ou le supprimer à tout moment.'
      },
      {
        q: 'En quelle langue est l’application ?',
        a: 'Français, anglais et allemand – y compris les réponses du coach IA. AIMZU démarre en anglais ; tu peux changer la langue sur l’écran de connexion ou dans les paramètres.'
      },
      {
        q: 'Comment télécharger AIMZU ?',
        a: 'AIMZU n’est pas encore disponible. Dès la sortie de la première version, tu trouveras l’installateur Windows dans la section téléchargement de ce site.',
        aReleased:
          'Clique sur « Télécharger » sur ce site – l’installateur Windows (AIMZU-Setup-….exe) se télécharge directement depuis GitHub Releases. Lance-le et suis l’installation. L’installateur n’étant pas encore signé, Windows SmartScreen peut afficher « Éditeur inconnu » → « Informations complémentaires » → « Exécuter quand même ».'
      },
      {
        q: 'À quelle fréquence AIMZU est-il mis à jour ?',
        a: 'Il n’y a pas de calendrier fixe. Chaque mise à jour publiée figure dans les nouveautés de cette page.'
      },
      {
        q: 'Où obtenir de l’aide ?',
        a: 'Sur le serveur Discord d’AIMZU (lien en haut sous « Discord ») – avec des salons pour le support, les bugs et les suggestions.'
      }
    ]
  },
  footer: {
    description: 'Hub de performance pour les joueurs compétitifs de Valorant. Stats, suivi des RR, agents, entraînement de visée quotidien et coach IA local – sous Windows.',
    product: 'Produit',
    resources: 'Ressources',
    privacy: 'Confidentialité',
    github: 'GitHub',
    copyright: '© 2026 AIMZU. Tous droits réservés.',
    riot:
      "AIMZU isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.",
    riotTranslation: 'Traduction : AIMZU n’est pas approuvé par Riot Games et ne reflète pas les points de vue ou opinions de Riot Games ni de quiconque officiellement impliqué dans la production ou la gestion des propriétés de Riot Games. Riot Games et toutes les propriétés associées sont des marques commerciales ou des marques déposées de Riot Games, Inc.',
    kovaaks: "KovaaK's est une marque de son propriétaire respectif. AIMZU est un projet indépendant, non affilié à KovaaK's."
  }
};
