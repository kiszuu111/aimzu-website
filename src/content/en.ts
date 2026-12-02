// All website texts (English). To add another language, copy this file (e.g. de.ts),
// translate the values and register it in content/index.ts – the structure is type-checked.

export const en = {
  meta: {
    skip: 'Skip to content'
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
    soon: 'Coming soon'
  },
  hero: {
    pillSoon: 'Windows desktop app · Coming soon',
    pillAvailable: (v: string) => `Version ${v} is available`,
    /** shown while the newest published release is older than 2.0 */
    pillNext: 'Coming soon: AIMZU 2.0 with your own AI coach',
    /** shown once 2.x is published */
    pillAi: (v: string) => `AIMZU ${v} · Your AI coach is here`,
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
    caption: 'Real screenshot of the AIMZU desktop app with sample data. The app interface is currently in German.',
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
        key: 'warmup',
        title: 'Build Your Routine.',
        label: 'Warm-up',
        text: 'Create structured warm-up routines and prepare consistently before competitive matches.',
        points: ['Custom Routines', 'Training Tasks', 'Progress Tracking', 'Routine Completion']
      },
      {
        key: 'coach',
        title: 'Know What to Improve.',
        label: 'Performance Coach',
        text: 'Turn your performance data into actionable training recommendations.',
        points: ['Strengths', 'Weaknesses', 'Training Recommendations', 'Personal Goals']
      },
      {
        key: 'todo',
        title: 'Stay Consistent.',
        label: 'To-do',
        text: 'Organize your training goals and keep track of the tasks that matter.',
        points: ['Custom Tasks', 'Training Goals', 'Completion Tracking', 'Personal Organization']
      }
    ],
    moreTitle: 'Also inside AIMZU',
    more: [
      { key: 'replay', title: 'Match analysis', text: 'Replay every round on the official minimap – positions from real kill, plant and defuse snapshots, plus a death heatmap per map.' },
      { key: 'plan', title: 'Training plan', text: "KovaaK's scenarios matched to your Valorant weaknesses and training balance." },
      { key: 'goals', title: 'Goals', text: 'Rank and performance goals with automatic progress tracking.' },
      { key: 'behavior', title: 'Play patterns', text: 'Sessions, tilt and time-of-day effects – only statistically supported insights.' },
      { key: 'weapons', title: 'Weapon stats', text: 'Kills, efficiency and round win rate for every weapon you use.' },
      { key: 'ai', title: 'Optional cloud analysis', text: 'In addition to the local AI coach: an opt-in written analysis with Anthropic Claude and your own API key – you see exactly what is sent.' }
    ]
  },
  ai: {
    eyebrow: 'New in AIMZU 2.0',
    title: 'YOUR AI COACH. ON YOUR PC.',
    text: 'AIMZU 2.0 brings its own AI coach. It explains every round, sums up your matches and answers your questions – running completely on your own computer. No cloud, no account, no API key.',
    pillars: [
      { key: 'rounds', title: 'Every round explained', text: 'Why did you win or lose? The coach walks through the round – first blood, trades, buys, the decisive moment – and gives you a concrete tip.' },
      { key: 'match', title: 'Match summary', text: 'A short verdict, the three points that mattered most and one measurable focus for your next match.' },
      { key: 'chat', title: 'Ask follow-up questions', text: '“Was our buy right?” “What decided the round?” Ask in your own words – answers stay grounded in your match data.' },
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
        detail: "KovaaK's is detected automatically and read locally. Valorant matches sync via your Riot ID and a free HenrikDev API key – or add them manually or by CSV. AIMZU never asks for your Riot password."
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
        detail: 'Get concrete tasks with measurable targets, a training plan and warm-up routines you can tick off.'
      }
    ]
  },
  showcase: {
    eyebrow: 'Inside the app',
    title: 'Built around how you actually improve.',
    items: [
      {
        key: 'home',
        label: 'Home Dashboard',
        title: 'Everything at a glance.',
        text: 'Your rank, win rate, K/D and ACS, this week compared to last week, your latest matches, new KovaaK’s highscores and your warm-up progress.',
        points: ['Animated 3D logo', 'Week-over-week comparison', 'Latest matches & highscores'],
        image: 'home',
        alt: 'AIMZU home dashboard with rank, win rate, K/D, ACS and weekly comparison'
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
        key: 'warmup',
        label: 'Warm-up',
        title: 'Show up prepared.',
        text: 'Build your own routines with timed steps, tick them off before you queue and keep your streak going.',
        points: ['Custom routines', 'Step timers & status', 'History & streaks'],
        image: 'warmup',
        alt: 'Warm-up routine with completed, running and open steps'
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
    requirementsTitle: 'System requirements',
    requirements: [
      'Windows 10 or Windows 11 (64-bit)',
      'Internet connection only for optional features (Valorant sync, official game icons)',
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
    planned: 'Planned channels',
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
        a: "AIMZU is a Windows desktop app for competitive Valorant players. It brings together your Valorant statistics, RR tracking, round-by-round match analysis, KovaaK's aim training analytics, warm-up routines, goals and a local performance coach. Your data is stored locally on your PC."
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
        a: 'No. With game mode (on by default) the model is unloaded as soon as Valorant starts – graphics memory and RAM are freed and no AI work or downloads run while you play. The model only loads when you ask for an explanation, runs with low process priority and unloads itself after a few idle minutes. You can also switch the AI off completely with one click in the sidebar.'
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
        a: 'Either automatically via your Riot ID and a free personal API key from HenrikDev (a community service, not affiliated with Riot Games), or manually / by CSV import. AIMZU never asks for your Riot password and does not scrape tracker websites.'
      },
      {
        q: 'Which language is the app in?',
        a: 'The app interface is currently in German.'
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
        a: 'Support will be available in the AIMZU Discord server, which is coming soon. The invite link will be posted on this website.'
      }
    ]
  },
  footer: {
    description: 'Performance hub for competitive Valorant players. Stats, RR tracking, aim training analytics and routines – on Windows.',
    product: 'Product',
    resources: 'Resources',
    privacy: 'Privacy',
    github: 'GitHub',
    copyright: '© 2026 AIMZU. All rights reserved.',
    riot:
      "AIMZU isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.",
    kovaaks: "KovaaK's is a trademark of its respective owner. AIMZU is an independent project and is not affiliated with KovaaK's."
  }
};

export type Content = typeof en;
