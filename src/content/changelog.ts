// Changelog entries – newest first.
// To add an update: copy the template below, fill it in and put it at the top of the list.
// Only list versions that are actually published (status "released") with their real date.
//
//   {
//     version: '1.7.0',
//     status: 'released',
//     date: '2027-02-01',
//     title: 'Short headline',
//     added: ['…'],
//     improved: ['…'],
//     fixed: ['…']
//   },

export interface ChangelogEntry {
  version: string;
  /** "upcoming" = in development, not published yet */
  status: 'released' | 'upcoming';
  /** ISO date – required for released versions, null for upcoming ones */
  date: string | null;
  title: string;
  added: string[];
  improved: string[];
  fixed: string[];
}

export const changelog: ChangelogEntry[] = [
  {
    version: '2.1.1',
    status: 'released',
    date: '2026-12-03',
    title: 'Sign in with Discord or e-mail',
    added: [
      'Free online account on first start: sign in with Discord or e-mail (replaces the local password login).',
      'Stays signed in without internet – the app keeps working offline and reconnects later.'
    ],
    improved: [
      'Your existing local data is kept and synced automatically after signing in.',
      'Online and total player counters now include every installation.'
    ],
    fixed: []
  },
  {
    version: '2.1.0',
    status: 'released',
    date: '2026-12-03',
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
  {
    version: '2.0.0',
    status: 'released',
    date: '2026-12-02',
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
      'Automatic updates: new versions download in the background and install on the next start.',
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
  {
    version: '1.6.0',
    status: 'released',
    date: '2026-12-01',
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
  }
];
