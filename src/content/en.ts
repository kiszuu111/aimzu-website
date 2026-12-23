// All website texts (English = reference). de.ts and fr.ts have the same structure (type-checked against Content).

export const en = {
  meta: {
    skip: 'Skip to content',
    title: 'AIMZU – Train smarter. Play better.',
    privacyTitle: 'Privacy – AIMZU',
    heroAlt: 'New AIMZU mind-map home with AI Coach, Valorant, Aim, Dashboard, Weekly review and Progress',
    navLabel: 'Main',
    footerLabel: 'Footer',
    homeLabel: 'AIMZU – Home',
    logoLabel: 'AIMZU logo'
  },
  nav: {
    home: 'Home',
    features: 'Features',
    how: 'How it works',
    ai: 'AI Coach',
    changelog: 'Changelog',
    faq: 'FAQ',
    discord: 'Discord',
    download: 'Download',
    menu: 'Open menu',
    close: 'Close menu',
    soon: 'Coming soon',
    language: 'Language'
  },
  hero: {
    pillSoon: 'Windows desktop app · Coming soon',
    pillAvailable: (v: string) => `Version ${v} is available`,
    /** shown while the newest published release is older than 2.0 */
    pillNext: 'Coming soon: AIMZU 2.0 with your own AI coach',
    /** shown once 2.x is published */
    pillAi: (v: string) => `AIMZU ${v} · A completely new interface`,
    title1: 'TRAIN SMARTER.',
    title2: 'PLAY BETTER.',
    subtitle: 'Your competitive performance, all in one place.',
    text: 'Track your Valorant performance, analyze your aim training and get an AI coach that explains every round – running right on your PC.',
    download: 'Download AIMZU',
    explore: 'Explore Features',
    note: 'Built for competitive players.'
  },
  preview: {
    eyebrow: 'The app',
    title: 'Your performance hub.',
    text: 'Match stats, ranked progress, aim training and routines – in one focused desktop app.',
    caption: 'Real screenshot of the AIMZU desktop app with sample data. The app is available in English, German and French.',
    badge: 'Real app · sample data'
  },
  features: {
    eyebrow: 'Features',
    title: 'Everything you need to improve.',
    text: 'AIMZU connects your games, your aim training and your routines – and turns them into clear next steps.',
    items: [
      {
        key: 'stats',
        title: 'Understand Your Performance.',
        label: 'Valorant Stats',
        text: 'Get a clear overview of your Valorant performance with detailed statistics and match analysis.',
        points: ['K/D', 'ACS', 'Winrate', 'ADR', 'Headshot %', 'Match History', 'Agent Statistics', 'Map Statistics', 'Performance Trends']
      },
      {
        key: 'rr',
        title: 'Every RR Counts.',
        label: 'RR Tracking',
        text: 'Follow your ranked journey and understand how your rating changes over time.',
        points: ['Rank Overview', 'RR History', 'RR Gained and Lost', 'Performance Progress', 'Rank Progression Chart']
      },
      {
        key: 'kovaaks',
        title: 'Analyze Your Aim.',
        label: "KovaaK's Analytics",
        text: 'Track your aim training and understand your progress across different scenarios and playlists.',
        points: ['Playlist Statistics', 'Scenario Statistics', 'Highscores', 'Accuracy', 'Progress Charts', 'Personal Records']
      },
      {
        key: 'training',
        title: 'Train Every Day.',
        label: 'Daily Training',
        text: 'A fresh KovaaK’s plan every day from more than 4,000 scenarios – matched to your Valorant weaknesses and your AI coach’s focus. Ticked off automatically while you play, with a streak to keep you going.',
        points: ['4,000+ scenarios', 'Beginner to Master', 'Runs detected automatically', 'Daily streak']
      },
      {
        key: 'agents',
        title: 'Pick Your Best Agents.',
        label: 'Agents for Ranked',
        text: 'See which agents actually win you ranked games – and the KovaaK’s scenarios that train exactly what each agent needs.',
        points: ['Best agents for ranked', 'Best pick per role', 'Best agent per map', 'Flicking · Tracking · Switching']
      },
      {
        key: 'coach',
        title: 'Know What to Improve.',
        label: 'AI Coach',
        text: 'Your biggest mistakes from real matches – how many rounds they cost you and what to do instead. Plus decisions, maps, opponents, economy, duels and a weekly report.',
        points: ['Biggest mistakes', 'Decisions & economy', 'Maps & opponents', 'Duels & crouch', 'Rotations', 'Weekly report']
      },
      {
        key: 'achievements',
        title: 'Level Up.',
        label: 'Achievements & Level',
        text: 'Earn XP and achievements from real matches, training days and highscores – and compare streaks with your friends.',
        points: ['47 achievements', 'XP & level', 'Friends leaderboard', 'Monthly recap']
      }
    ],
    moreTitle: 'Also inside AIMZU',
    more: [
      { key: 'replay', title: 'Match analysis', text: 'Replay every round on the official minimap – positions from real kill, plant and defuse snapshots, plus a death heatmap per map.' },
      { key: 'recap', title: 'Monthly recap & share cards', text: 'Your month in numbers – best agent, best match, RR and training – as a page and as images for TikTok, Instagram and Discord.' },
      { key: 'discord', title: 'Discord status', text: 'Friends see “Playing AIMZU” with your daily training streak, rank and level.' },
      { key: 'tools', title: 'Sensitivity, forecast, session coach', text: 'cm/360 and eDPI with a check against your KovaaK’s sensitivity, a rank forecast and a coach that suggests breaks during long sessions.' },
      { key: 'cloud', title: 'Free online account', text: 'Sign in once with Discord or e-mail – then sync between PCs, add friends and see who is online. Your data stays local and you choose what gets synced.' },
      { key: 'goals', title: 'Goals', text: 'Rank and performance goals with automatic progress tracking.' },
      { key: 'tilt', title: 'Tilt light & best time to play', text: 'A traffic light built from your recent matches shows when a break beats the next ranked game – with reasons. Plus the time of day and days of the week you measurably play best.' }
    ]
  },
  ai: {
    eyebrow: 'AI Coach',
    title: 'YOUR AI COACH. ON YOUR PC.',
    text: 'The AI coach finds your biggest mistakes in real matches, shows how many rounds they cost and what to do instead – plus decisions, maps, opponents, economy, duels and rotations. It explains every round and answers your questions – running completely on your own computer. No cloud AI, no API key.',
    pillars: [
      { key: 'rounds', title: 'Every round explained', text: 'Why did you win or lose? The coach walks through the round – first blood, trades, buys, the decisive moment – and gives you a concrete tip.' },
      { key: 'match', title: 'Your biggest mistakes', text: 'Across all your matches: which mistakes happen most, how many rounds they cost you and what to do instead – plus progress, sessions and a weekly report.' },
      { key: 'chat', title: 'Ask your coach anything', text: '“Which agents should I play in ranked?” “How do I reach the next rank?” Click a suggested question or ask your own – about a round or your whole profile. Plus a 7-day plan at the push of a button.' },
      { key: 'honest', title: 'Honest by design', text: 'Every statement is labelled. An automatic check downgrades anything your data doesn’t support – including numbers that appear nowhere in the match.' },
      { key: 'private', title: 'Private & offline', text: 'The model runs on your graphics card or processor. Your matches never leave your PC.' },
      { key: 'game', title: 'Zero impact while you play', text: 'Game mode unloads the AI the moment Valorant starts and frees all graphics memory. One switch turns it off completely.' }
    ],
    labels: { confirmed: 'Confirmed', strong: 'Strong estimate', guess: 'Guess', insufficient: 'Insufficient data' } as Record<string, string>,
    example: {
      title: 'Round explanation',
      badge: 'Real output',
      round: 'Bind · Round 4 · Attack · lost',
      caption:
        'Real, unedited output of the local model (Qwen3.5 9B on an RTX 4060, 15 seconds) for a lost round from a real match. Labels and sources (E = event, F = round analysis, M = match pattern) were checked automatically.',
      lines: [
        { kind: 'heading', text: 'What happened' },
        { kind: 'item', text: 'The enemy started strong by killing your teammate at A Teleporter, leaving you isolated at A Short.', label: 'confirmed', sources: ['E1','F2'] },
        { kind: 'item', text: 'You planted the spike at B Site and survived a 1v3 clutch attempt before dying alone.', label: 'confirmed', sources: ['E4','E7','E8','E9','F13'] },
        { kind: 'item', text: 'After killing an enemy, you stayed in the same spot and died 1.2 seconds later.', label: 'strong', sources: ['E8','E9','F6','M3'] },
        { kind: 'item', text: 'Your team failed to trade kills, resulting in a final score of 0v2 after the defuse.', label: 'confirmed', sources: ['E10','F8','F12'] },
        { kind: 'heading', text: 'What you can do better' },
        { kind: 'item', text: 'After securing a kill, immediately change your position to avoid being predictable.', label: 'strong', sources: ['F6','M3'] },
        { kind: 'item', text: 'In Force buys against full enemy teams, consider saving credits for better utility or armor.', label: 'strong', sources: ['F1','M4'] },
        { kind: 'item', text: 'Coordinate with teammates to trade kills instead of dying alone in 1v3 situations.', label: 'strong', sources: ['F8','M1'] },
        { kind: 'heading', text: 'Next similar round' },
        { kind: 'item', text: 'Watch for the enemy to return to A Site, as they frequently held that position in previous rounds.', label: 'guess', sources: ['F10'] }
      ] as { kind: 'heading' | 'item'; text: string; label?: 'confirmed' | 'strong' | 'guess' | 'insufficient'; sources?: string[] }[]
    },
    finder: {
      eyebrow: 'Model finder',
      title: 'Which model fits my PC?',
      text: 'AIMZU offers three model sizes. After installation it measures your hardware and recommends one automatically – here is a quick estimate.',
      detecting: 'Looking for your graphics card …',
      detected: (name: string, gb: number) => `Detected: ${name} – typically ${gb} GB VRAM.`,
      detectedUnknown: (name: string) => `Detected: ${name}. Select your graphics memory below.`,
      integrated: (name: string) => `Detected: ${name} (integrated graphics) – the AI would run on your processor.`,
      notDetected: 'Your browser doesn’t reveal the graphics card. Select your graphics memory below.',
      vram: 'Graphics memory (VRAM)',
      ram: 'System memory (RAM)',
      noGpu: 'No dedicated GPU',
      recommended: 'Recommended for you',
      onGpu: 'on your graphics card',
      onCpu: 'on your processor',
      reason: {
        small: 'Fast and light – fits graphics cards with 4–6 GB.',
        medium: 'The best balance of quality and speed for 8 GB graphics cards and up.',
        large: 'The most capable model. Uses graphics memory and RAM together – needs 12 GB VRAM and 32 GB RAM or more.',
        cpu: 'Without a suitable graphics card the small model runs on your processor – it works, just slower.'
      } as Record<string, string>,
      tier: { small: 'Small', medium: 'Medium', large: 'Large' } as Record<string, string>,
      fit: { gpu: 'Runs on GPU', partial: 'GPU + RAM', cpu: 'CPU only · slow', no: 'Not enough memory' },
      note: 'Estimate based on typical memory sizes. The graphics card is read by your browser on this device only – nothing is sent anywhere.',
      active: (n: string) => `${n} active`,
      runtime: (name: string, version: string, license: string) =>
        `Runs with ${name} ${version} (${license}) and Qwen models (Apache 2.0). Downloads are pinned to fixed versions and checked with SHA-256.`
    }
  },
  how: {
    eyebrow: 'How it works',
    title: 'From data to progress in three steps.',
    steps: [
      {
        n: '01',
        title: 'Connect',
        text: 'Connect your supported game and training data sources.',
        detail: "KovaaK's is detected automatically and read locally. Valorant matches, rank and RR sync automatically via your Riot ID and a free HenrikDev API key – nothing to type in. AIMZU never asks for your Riot password."
      },
      {
        n: '02',
        title: 'Analyze',
        text: 'Understand your performance through detailed statistics.',
        detail: 'Stats, RR history, round replays and aim charts update as soon as new data arrives.'
      },
      {
        n: '03',
        title: 'Improve',
        text: 'Use your insights to build better training routines.',
        detail: 'Get a daily training plan that ticks itself off, agent recommendations for ranked and coach tasks with measurable targets.'
      }
    ]
  },
  showcase: {
    eyebrow: 'Inside the app',
    title: 'Built around how you actually improve.',
    items: [
      {
        key: 'home',
        label: 'New interface',
        title: 'One click and you’re there.',
        text: 'The new home is a mind map: click an area and its sections open with a short animation. Every area has its own color, and the cards show your current values.',
        points: ['Start animation with a 3D logo', 'A color for every area', 'Ctrl+K searches everything, Esc goes back'],
        image: 'valorant',
        alt: 'Valorant area in AIMZU with statistics, matches, agents, rank & RR and crosshair'
      },
      {
        key: 'coach',
        label: 'AI Coach',
        title: '13 analyses in one place.',
        text: 'An overview of your biggest mistakes, weekly report, progress, sessions and coach chat – plus matches & rounds, decisions, maps, opponents, economy, duels and your training plan.',
        points: ['Mistakes from real matches', 'Weekly report & progress', 'Training plan built from your mistakes'],
        image: 'coach',
        alt: 'AI Coach area in AIMZU with overview, weekly report, progress, coach chat, analysis and training plan'
      },
      {
        key: 'stats',
        label: 'Valorant Statistics',
        title: 'Numbers that explain your games.',
        text: 'Core stats, opening duels, clutches and multi-kills, plus your strongest and weakest agents and maps – filterable by time range.',
        points: ['KAST & first bloods', 'Agents, maps, rounds, teammates', 'Best matches & full history'],
        image: 'stats',
        alt: 'Valorant statistics page with K/D, win rate, ACS, ADR and headshot percentage'
      },
      {
        key: 'agents',
        label: 'Agents for Ranked',
        title: 'Play what actually wins.',
        text: 'Your best agents from real competitive matches – win rate, ACS and RR balance – plus the KovaaK’s scenarios that train exactly what each agent needs.',
        points: ['Main, solid or avoid', 'Best pick per role & map', 'Scenarios per agent'],
        image: 'agents',
        alt: 'AIMZU agents page with the best ranked agents and matching KovaaK’s scenarios'
      },
      {
        key: 'rr',
        label: 'RR Tracking',
        title: 'See where your RR goes.',
        text: 'A rank progression chart, RR per match, gained versus lost RR and the win rate you need to hold your rating.',
        points: ['Rank-up & rank protection aware', 'Average RR per win and loss', 'Break-even win rate'],
        image: 'rr',
        alt: 'RR tracking page with current rank, RR history chart and RR per match'
      },
      {
        key: 'kovaaks',
        label: "KovaaK's Analytics",
        title: 'Every run, automatically.',
        text: 'New runs appear the moment you finish them. Daily candlestick charts, personal records and the next milestone for every scenario.',
        points: ['Automatic run detection', 'Candlestick & run charts', 'Playlists & milestones'],
        image: 'scenario',
        alt: "KovaaK's scenario page with highscore, accuracy and candlestick progress chart"
      },
      {
        key: 'training',
        label: 'Daily Training',
        title: 'Show up prepared.',
        text: 'Pick your level from Beginner to Master and get a fresh KovaaK’s plan every day from more than 4,000 scenarios – aligned with your focus, with leaderboard comparison. Runs are detected automatically – finish the plan and your streak grows.',
        points: ['4 levels', '4,000+ scenarios', 'Automatic tick-off', 'Streak & recap'],
        image: 'training',
        alt: 'AIMZU training page with focus area, plan and training balance'
      },
      {
        key: 'achievements',
        label: 'Achievements & Level',
        title: 'Progress you can see.',
        text: 'Earn XP and 47 achievements from matches, training days and highscores, and compare your streak with friends.',
        points: ['XP & level', '47 achievements', 'Friends leaderboard'],
        image: 'achievements',
        alt: 'AIMZU achievements page with level, XP sources and unlocked achievements'
      }
    ]
  },
  download: {
    eyebrow: 'Download',
    title: 'READY TO IMPROVE?',
    text: 'Take control of your competitive performance.',
    button: 'DOWNLOAD FOR WINDOWS',
    soonButton: 'COMING SOON',
    soonNote: 'AIMZU is in active development. The first public release will be published here and on GitHub Releases.',
    checking: 'Checking for the latest release …',
    labels: { platform: 'Platform', version: 'Version', size: 'File size', date: 'Released' },
    platform: 'Windows 10 / 11 · 64-bit',
    notYet: 'Not released yet',
    count: (n: string) => `${n} downloads`,
    countHint: 'Each person counts once (one AIMZU account per person) – updates and reinstalls don’t count.',
    requirementsTitle: 'System requirements',
    requirements: [
      'Windows 10 or Windows 11 (64-bit)',
      'Internet connection for the first sign-in (Discord or e-mail), Valorant sync and official game icons – works offline afterwards',
      "KovaaK's FPS Aim Trainer (optional, for aim analytics)",
      'AI coach (optional): 8 GB RAM and 3–21 GB of disk space depending on the model. Recommended: a graphics card with 8 GB VRAM or more (NVIDIA, AMD or Intel via Vulkan) – without one the AI runs on the processor.'
    ],
    unsigned: 'The installer is not code-signed yet – Windows SmartScreen may show “Unknown publisher”.'
  },
  changelog: {
    eyebrow: 'Changelog',
    title: 'What’s new in AIMZU.',
    upcoming: 'In development – not released yet',
    added: 'New',
    improved: 'Improved',
    fixed: 'Fixed'
  },
  community: {
    eyebrow: 'Community',
    title: 'JOIN THE COMMUNITY.',
    text: 'Connect with other competitive players, share feedback and stay up to date.',
    button: 'JOIN OUR DISCORD',
    soonButton: 'DISCORD COMING SOON',
    planned: 'Channels on the server',
    channels: [
      { key: 'announcements', title: 'Announcements', text: 'Release news and important information.' },
      { key: 'updates', title: 'Updates', text: 'Changelogs and previews of upcoming features.' },
      { key: 'support', title: 'Support', text: 'Help with setup and data sources.' },
      { key: 'bugs', title: 'Bug Reports', text: 'Found a problem? Report it with steps to reproduce.' },
      { key: 'ideas', title: 'Suggestions', text: 'Ideas for new features and improvements.' }
    ]
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions & answers.',
    /** aReleased = answer shown once a release is published */
    items: <{ q: string; a: string; aReleased?: string }[]>[
      {
        q: 'What is AIMZU?',
        a: "AIMZU is a Windows desktop app for competitive Valorant players. It brings together your Valorant statistics, RR tracking, agent recommendations, round-by-round match analysis, KovaaK's aim training analytics, a daily training plan with streaks, achievements and a local AI coach. Your data is stored locally on your PC."
      },
      {
        q: 'Is AIMZU free?',
        a: 'AIMZU has not been publicly released yet. Details about availability and pricing will be published on this website with the first release.',
        aReleased: 'Yes – AIMZU is currently free to download and use.'
      },
      {
        q: 'What can the AI coach do?',
        a: 'It explains each round of your matches (what happened, what you can do better, what to watch next time), writes a match summary with the three most important points and a focus for your next match, and answers follow-up questions about a round. It only uses the data of your match and marks every statement as Confirmed, Strong estimate, Guess or Insufficient data.'
      },
      {
        q: 'Does the AI run on my PC?',
        a: 'Yes. AIMZU downloads an open model (Qwen, Apache 2.0) and the llama.cpp runtime once and runs them locally on your graphics card or processor. Your match data is not sent to any AI service. Positions between kills, utility usage and voice comms are not in the data – the coach never claims anything about them.'
      },
      {
        q: 'Which graphics card do I need for the AI?',
        a: 'None is required – the small model also runs on the processor. For fast answers: 4–6 GB VRAM → small model, 8 GB VRAM (e.g. RTX 4060 / RX 7600) → medium model, 12 GB VRAM and 32 GB RAM or more → large model. Use the model finder above for an estimate; AIMZU recommends a model automatically after measuring your PC. Measured on an RTX 4060 (8 GB): about 10–15 seconds per round explanation; on a modern processor without graphics card about one minute.'
      },
      {
        q: 'Does the AI affect my game performance?',
        a: 'No. With game mode (on by default) the model is unloaded as soon as Valorant starts – graphics memory and RAM are freed and no AI work or downloads run while you play. The model only loads when you ask for an explanation, runs with low process priority and unloads itself after a few idle minutes. You can also switch the AI off completely in the account menu at the top right.'
      },
      {
        q: 'Which games are supported?',
        a: "Valorant (statistics, RR tracking and match analysis) and KovaaK's FPS Aim Trainer (aim training analytics). Other games are not supported at the moment."
      },
      {
        q: "Does AIMZU support KovaaK's?",
        a: "Yes. AIMZU finds your KovaaK's installation via Steam and reads your local stats files (read-only). New runs appear automatically. You get per-scenario charts, highscores, accuracy, personal records, milestones and playlist statistics."
      },
      {
        q: 'Does AIMZU work on Windows?',
        a: 'Yes – AIMZU is built for Windows 10 and Windows 11 (64-bit). macOS and Linux are not supported.'
      },
      {
        q: 'How do Valorant stats get into AIMZU?',
        a: 'Automatically via your Riot ID and a free personal API key from HenrikDev (a community service, not affiliated with Riot Games) – matches, rank and RR arrive on their own. A CSV import is available in the settings. AIMZU never asks for your Riot password and does not scrape tracker websites.'
      },
      {
        q: 'Do I need an account?',
        a: 'Yes, a free online account (Discord or e-mail) – signing up takes a few seconds. Your game data stays local on your PC; the account syncs your data between PCs and enables the friends leaderboard. You can export or delete it at any time.'
      },
      {
        q: 'Which language is the app in?',
        a: 'English, German and French – including the answers of the AI coach. AIMZU starts in English; you can switch the language on the sign-in screen or in the settings.'
      },
      {
        q: 'How can I download AIMZU?',
        a: 'AIMZU is not available for download yet. As soon as the first version is published, you can download the Windows installer from the download section of this website.',
        aReleased:
          'Click “Download” on this website – the Windows installer (AIMZU-Setup-….exe) downloads directly from GitHub Releases. Run it and follow the setup. Because the installer is not code-signed yet, Windows SmartScreen may show “Unknown publisher” → “More info” → “Run anyway”.'
      },
      {
        q: 'How often is AIMZU updated?',
        a: 'There is no fixed release schedule. Every published update will be listed in the changelog on this page.'
      },
      {
        q: 'Where can I get support?',
        a: 'In the AIMZU Discord server (link above under “Discord”) – with channels for support, bug reports and ideas.'
      }
    ]
  },
  footer: {
    description: 'Performance hub for competitive Valorant players. Stats, RR tracking, agents, daily aim training and a local AI coach – on Windows.',
    product: 'Product',
    resources: 'Resources',
    privacy: 'Privacy',
    github: 'GitHub',
    copyright: '© 2026 AIMZU. All rights reserved.',
    riot:
      "AIMZU isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.",
    /** translation of the Riot notice; null for English (the original wording above is required) */
    riotTranslation: null as string | null,
    kovaaks: "KovaaK's is a trademark of its respective owner. AIMZU is an independent project and is not affiliated with KovaaK's."
  }
};

export type Content = typeof en;
