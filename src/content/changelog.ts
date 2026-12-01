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
    version: '1.6.0',
    status: 'upcoming',
    date: null,
    title: 'First public release – in preparation',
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
