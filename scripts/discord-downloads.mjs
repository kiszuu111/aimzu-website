// Download-Zähler im Discord: gesperrter Sprachkanal „📥 Downloads: 1.234“ ganz oben in der Kategorie „📌 AIMZU“.
// Wert = Personen mit AIMZU-Konto – jede Person zählt einmal (wie auf der Website).
// Keine Abhängigkeiten. Wird vom Workflow .github/workflows/discord-downloads.yml (alle 5 Min.) und von
// scripts/discord-setup.mjs im App-Repo genutzt.
//
//   DISCORD_BOT_TOKEN=… DISCORD_GUILD_ID=… node scripts/discord-downloads.mjs [--dry-run]
// Ohne Token wird nur der Zählerstand ausgegeben.

import { pathToFileURL } from 'node:url';

const API = 'https://discord.com/api/v10';
// öffentliche Werte (Publishable Key ist für Clients gedacht, Row-Level-Security schützt die Daten)
const STATS_URL = 'https://gabdyufrzxmvttwkcpyq.supabase.co';
const STATS_KEY = 'sb_publishable_CPz2neN1NypWWmyA0Exndg_ZuRVsZmG';
export const COUNTER_PREFIX = '📥';
const CATEGORY = '📌 AIMZU';
const VIEW = 1n << 10n;
const CONNECT = 1n << 20n;

/**
 * Downloads = Personen mit AIMZU-Konto (jede Person zählt einmal; Updates und Neuinstallationen nicht).
 * Öffentliche Statistik-Funktion des Supabase-Projekts (wie in der App und auf der Website).
 */
export async function fetchDownloads() {
  const r = await fetch(`${STATS_URL}/rest/v1/rpc/aimzu_stats`, { method: 'POST', headers: { apikey: STATS_KEY, 'Content-Type': 'application/json' }, body: '{}' });
  if (!r.ok) throw new Error(`Supabase: ${r.status}`);
  const j = await r.json();
  if (typeof j.registered !== 'number') throw new Error('Supabase: keine Kontenzahl');
  return j.registered;
}

export const counterName = (n) => `${COUNTER_PREFIX} Downloads: ${n.toLocaleString('de-DE')}`;

/**
 * Kanal anlegen oder umbenennen (nur bei geändertem Wert – Discord erlaubt 2 Umbenennungen pro 10 Min.).
 * `api(method, path, body)` = Discord-REST-Aufruf mit Bot-Token.
 */
export async function syncDownloadsChannel(api, guildId, downloads, { dryRun = false } = {}) {
  const channels = await api('GET', `/guilds/${guildId}/channels`);
  const cat = channels.find((c) => c.type === 4 && c.name === CATEGORY);
  if (!cat) throw new Error(`Kategorie „${CATEGORY}“ fehlt – erst scripts/discord-setup.mjs ausführen`);
  const name = counterName(downloads);
  const existing = channels.find((c) => c.type === 2 && c.name.startsWith(COUNTER_PREFIX));
  // Für alle sichtbar, niemand kann beitreten
  const permission_overwrites = [{ id: guildId, type: 0, allow: VIEW.toString(), deny: CONNECT.toString() }];
  if (dryRun) return console.log(`[dry-run] ${existing ? `„${existing.name}“ → ` : 'neu: '}„${name}“`);
  if (!existing) {
    await api('POST', `/guilds/${guildId}/channels`, { name, type: 2, parent_id: cat.id, position: 0, permission_overwrites });
    console.log(`Kanal angelegt: ${name}`);
  } else if (existing.name !== name || existing.parent_id !== cat.id) {
    await api('PATCH', `/channels/${existing.id}`, { name, parent_id: cat.id, permission_overwrites });
    console.log(`Kanal aktualisiert: ${name}`);
  } else console.log(`Unverändert: ${name}`);
}

// ───────────── Aufruf als Skript ─────────────
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const token = process.env.DISCORD_BOT_TOKEN?.trim();
  const guildId = process.env.DISCORD_GUILD_ID?.trim();
  const downloads = await fetchDownloads();
  console.log(`Downloads gesamt: ${downloads}`);
  if (!token || !guildId) {
    console.log('Kein DISCORD_BOT_TOKEN/DISCORD_GUILD_ID – Discord wird nicht geändert.');
    process.exit(0);
  }
  const api = async (method, path, body) => {
    for (let i = 0; i < 5; i++) {
      const r = await fetch(API + path, { method, headers: { Authorization: `Bot ${token}`, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
      if (r.status === 429) {
        const wait = ((await r.json()).retry_after ?? 1) * 1000 + 250;
        await new Promise((res) => setTimeout(res, wait));
        continue;
      }
      if (!r.ok) throw new Error(`${method} ${path}: ${r.status} ${await r.text()}`);
      return r.status === 204 ? null : r.json();
    }
    throw new Error(`${method} ${path}: zu viele Rate-Limits`);
  };
  await syncDownloadsChannel(api, guildId, downloads, { dryRun: process.argv.includes('--dry-run') });
}
