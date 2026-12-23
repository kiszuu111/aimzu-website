// Discord-Community automatisch pflegen (Discord REST API v10, keine Abhängigkeiten):
//   roles     Rollen anlegen/angleichen (alle englisch; alte deutsche Namen werden umbenannt)
//   members   jedes Mitglied ohne „Member“ bekommt „Member“, jeder Bot bekommt „Bot“ (neue wie alte)
//   reminder  in #announcements an die Update-Suche in AIMZU erinnern (mit Bild) – nur noch von Hand, kein Zeitplan mehr;
//             postet nur, wenn die letzte mindestens 4 Tage her ist; --force = sofort
//   watch     dauerhaft laufen (lokal, z. B. per scripts/discord-watch.mjs im App-Repo): Rollen innerhalb von Sekunden statt
//             erst beim nächsten (von GitHub oft um 1–2 h verzögerten) Workflow-Lauf
// Läuft im Workflow .github/workflows/discord-community.yml; wird auch von scripts/discord-setup.mjs im App-Repo genutzt.
//
//   DISCORD_BOT_TOKEN=… DISCORD_GUILD_ID=… node scripts/discord-community.mjs members [--dry-run]
//
// Mitgliederliste: ohne die privilegierte „Server Members Intent“ liefert Discord keine Liste – dann sucht das Skript
// nach jedem Anfangszeichen (Discord-Benutzernamen bestehen nur aus a–z, 0–9, „_“ und „.“) und findet so alle.

import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const API = 'https://discord.com/api/v10';
const ACCENT = 0xff3b55;
const P = { KICK: 1n << 1n, AUDIT_LOG: 1n << 7n, PRIORITY_SPEAKER: 1n << 8n, MANAGE_MESSAGES: 1n << 13n, MUTE: 1n << 22n, DEAFEN: 1n << 23n, MOVE: 1n << 24n, MANAGE_NICKNAMES: 1n << 27n, MANAGE_THREADS: 1n << 34n, TIMEOUT: 1n << 40n };
const or = (...b) => b.reduce((a, x) => a | x, 0n).toString();

/**
 * Rollen, Reihenfolge = Rang (oben = höchste). key: Kurzname (für --role) · name: Anzeigename (darüber wird die Rolle
 * erkannt) · aliases: frühere Namen, die beim Angleichen umbenannt werden · keys: frühere Kurznamen.
 */
export const ROLES = [
  { key: 'team', name: 'AIMZU Team', color: ACCENT, perms: '0', about: 'builds AIMZU · posts in the info channels' },
  { key: 'mod', name: 'Moderator', color: 0x3b82f6, perms: or(P.KICK, P.TIMEOUT, P.MANAGE_MESSAGES, P.MANAGE_THREADS, P.MUTE, P.DEAFEN, P.MOVE, P.MANAGE_NICKNAMES, P.AUDIT_LOG), about: 'timeouts, deletes messages, voice moderation · sees 🔒 Team' },
  { key: 'bot', name: 'Bot', color: 0x5865f2, perms: '0', about: 'every bot on the server (automatic)' },
  { key: 'helper', name: 'Helper', color: 0x14b8a6, perms: '0', about: 'answers questions in #help' },
  { key: 'ambassador', keys: ['botschafter'], name: 'Ambassador', aliases: ['Botschafter'], color: 0xf5b342, perms: or(P.PRIORITY_SPEAKER), about: 'shows AIMZU to others and brings people to the server' },
  { key: 'creator', name: 'Creator', color: 0xa855f7, perms: '0', about: 'makes videos/streams with AIMZU' },
  { key: 'tester', name: 'Beta Tester', aliases: ['Beta-Tester'], color: 0x22c55e, perms: '0', about: 'tests new versions early' },
  { key: 'member', name: 'Member', color: 0x9ca3af, perms: '0', about: 'everyone on the server (automatic)' }
];
export const findRoleSpec = (key) => ROLES.find((r) => r.key === key || r.keys?.includes(key));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/** Discord-REST-Aufruf mit Bot-Token und Rate-Limit-Behandlung. body = JSON oder FormData. */
export function makeApi(token) {
  return async function api(method, path, body) {
    for (let attempt = 0; attempt < 8; attempt++) {
      const form = typeof FormData !== 'undefined' && body instanceof FormData;
      const res = await fetch(API + path, {
        method,
        headers: { Authorization: `Bot ${token}`, 'User-Agent': 'DiscordBot (aimzu-community, 1.0)', ...(form || body === undefined ? {} : { 'Content-Type': 'application/json' }) },
        body: body === undefined ? undefined : form ? body : JSON.stringify(body)
      });
      if (res.status === 429) {
        const j = await res.json().catch(() => ({}));
        await sleep(((j.retry_after ?? 1) + 0.25) * 1000);
        continue;
      }
      if (res.status === 204) return null;
      const j = await res.json().catch(() => null);
      if (!res.ok) {
        const e = new Error(`${method} ${path}: ${res.status} ${JSON.stringify(j).slice(0, 300)}`);
        e.status = res.status;
        throw e;
      }
      return j;
    }
    throw new Error(`${method} ${path}: zu viele Rate-Limits`);
  };
}

/**
 * Rollen anlegen, alte Namen umbenennen, Farbe/Rechte angleichen und unter die Bot-Rolle sortieren
 * (ein Bot kann nur Rollen unter seiner eigenen vergeben). Gibt { key: roleId } zurück.
 */
export async function syncRoles(api, guildId, { log = console.log } = {}) {
  const roles = await api('GET', `/guilds/${guildId}/roles`);
  const ids = {};
  for (const spec of ROLES) {
    const body = { name: spec.name, color: spec.color, hoist: true, mentionable: false, permissions: spec.perms };
    let r = roles.find((x) => x.name === spec.name) ?? roles.find((x) => spec.aliases?.includes(x.name));
    if (!r) {
      r = await api('POST', `/guilds/${guildId}/roles`, body);
      log(`  Rolle „${spec.name}“ angelegt`);
    } else if (r.name !== spec.name || r.color !== spec.color || r.permissions !== spec.perms || !r.hoist) {
      if (r.name !== spec.name) log(`  Rolle „${r.name}“ → „${spec.name}“`);
      await api('PATCH', `/guilds/${guildId}/roles/${r.id}`, body);
    }
    ids[spec.key] = r.id;
  }
  const me = await api('GET', '/users/@me');
  const botMember = await api('GET', `/guilds/${guildId}/members/${me.id}`);
  const botTop = Math.max(...roles.filter((r) => botMember.roles.includes(r.id)).map((r) => r.position), 1);
  const order = ROLES.map((s, i) => ({ id: ids[s.key], position: Math.max(botTop - 1 - i, 1) }));
  await api('PATCH', `/guilds/${guildId}/roles`, order).catch((e) =>
    log(`  Rollen-Reihenfolge nicht gesetzt (${e.message.slice(0, 80)}) – in den Server-Einstellungen → Rollen die Bot-Rolle ganz nach oben ziehen und erneut starten.`)
  );
  log('Rollen ok: ' + ROLES.map((s) => s.name).join(' > '));
  return ids;
}

/** Alle Mitglieder: Liste (braucht „Server Members Intent“), sonst Suche nach jedem Anfangszeichen eines Benutzernamens. */
export async function listMembers(api, guildId) {
  try {
    const out = [];
    let after = '0';
    for (;;) {
      const page = await api('GET', `/guilds/${guildId}/members?limit=1000&after=${after}`);
      out.push(...page);
      if (page.length < 1000) return out;
      after = page[page.length - 1].user.id;
    }
  } catch (e) {
    if (e.status !== 403) throw e;
  }
  const seen = new Map();
  for (const c of 'abcdefghijklmnopqrstuvwxyz0123456789_.') {
    const found = await api('GET', `/guilds/${guildId}/members/search?query=${encodeURIComponent(c)}&limit=1000`);
    for (const m of found) seen.set(m.user.id, m);
  }
  return [...seen.values()];
}

/** Menschen ohne „Member“ bekommen „Member“, Bots ohne „Bot“ bekommen „Bot“. */
export async function assignRoles(api, guildId, { dryRun = false, log = console.log, quiet = false } = {}) {
  const roles = await api('GET', `/guilds/${guildId}/roles`);
  const byName = (n) => roles.find((r) => r.name === n)?.id;
  let ids = { member: byName('Member'), bot: byName('Bot') };
  if (!ids.member || !ids.bot) ids = await syncRoles(api, guildId, { log });
  const members = await listMembers(api, guildId);
  let given = 0;
  for (const m of members) {
    const want = m.user.bot ? ids.bot : ids.member;
    if (m.roles.includes(want)) continue;
    const label = `${m.user.global_name ?? m.user.username} (@${m.user.username})`;
    log(`  ${dryRun ? '[Probe] ' : ''}${label} → ${m.user.bot ? 'Bot' : 'Member'}`);
    if (!dryRun) await api('PUT', `/guilds/${guildId}/members/${m.user.id}/roles/${want}`).catch((e) => log(`    nicht möglich: ${e.message.slice(0, 120)}`));
    given++;
  }
  if (!quiet || given) log(`Mitglieder: ${members.length} · neu vergeben: ${given}`);
  return given;
}

/**
 * Dauerbetrieb: alle checkMs die (eine) Abfrage der Mitgliederzahl – ändert sie sich, sofort Rollen vergeben;
 * unabhängig davon alle fullMs ein voller Abgleich (Zahl kann bei Discord kurz nachhinken). Läuft, bis der Prozess endet.
 */
export async function watchMembers(api, guildId, { log = console.log, checkMs = 20000, fullMs = 5 * 60000 } = {}) {
  let lastCount = null;
  let lastFull = 0;
  log(`Wächter gestartet (Zahl alle ${checkMs / 1000} s, voller Abgleich alle ${fullMs / 60000} min)`);
  for (;;) {
    try {
      const g = await api('GET', `/guilds/${guildId}?with_counts=true`);
      const count = g.approximate_member_count;
      if (count !== lastCount || Date.now() - lastFull >= fullMs) {
        if (lastCount !== null && count !== lastCount) log(`Mitgliederzahl ${lastCount} → ${count}`);
        await assignRoles(api, guildId, { log, quiet: true });
        lastCount = count;
        lastFull = Date.now();
      }
    } catch (e) {
      log('Fehler: ' + (e instanceof Error ? e.message : String(e)).slice(0, 200));
    }
    await sleep(checkMs);
  }
}

// ───────────── Erinnerung an die Update-Suche ─────────────
export const REMINDER_DAYS = 4;
const REMINDER_TITLE = '🔄 Check for updates · Nach Updates suchen';
const REMINDER_IMAGE = new URL('./assets/update-reminder.png', import.meta.url);
const SITE = 'https://kiszuu111.github.io/aimzu-website/';

export const reminderEmbed = () => ({
  color: ACCENT,
  title: REMINDER_TITLE,
  description:
    '**EN** · Is your AIMZU up to date? **Settings → Updates → Check for updates**. When a new version is ready, click **Restart & install** – takes a few seconds, your data stays.\n\n' +
    '**DE** · Ist dein AIMZU aktuell? **Einstellungen → Updates → Nach Updates suchen**. Ist eine neue Version bereit, auf **Neu starten & installieren** klicken – dauert ein paar Sekunden, deine Daten bleiben.\n\n' +
    `💡 Keep **Update automatically** on · lass **Automatisch aktualisieren** an.\n🆕 What’s new · Was ist neu: <#UPDATES> · ${SITE}`,
  image: { url: 'attachment://update-reminder.png' },
  footer: { text: `Reminder every ${REMINDER_DAYS} days · Erinnerung alle ${REMINDER_DAYS} Tage` }
});

/** Alle REMINDER_DAYS Tage (gemessen an der letzten Erinnerung des Bots) in #announcements posten; force = jetzt. */
export async function postReminder(api, guildId, { force = false, dryRun = false, log = console.log, now = Date.now() } = {}) {
  const channels = await api('GET', `/guilds/${guildId}/channels`);
  const target = channels.find((c) => /announcements/.test(c.name) && (c.type === 5 || c.type === 0));
  const updates = channels.find((c) => /┃updates$/.test(c.name));
  if (!target) throw new Error('Kanal #announcements nicht gefunden');
  const me = await api('GET', '/users/@me');
  const recent = await api('GET', `/channels/${target.id}/messages?limit=50`);
  const last = recent.find((m) => m.author.id === me.id && m.embeds?.some((e) => e.title === REMINDER_TITLE));
  // 3 h Spielraum, weil geplante GitHub-Läufe sich verspäten können
  const due = !last || now - Date.parse(last.timestamp) >= REMINDER_DAYS * 86400000 - 3 * 3600000;
  if (!force && !due) {
    log(`Erinnerung: zuletzt ${new Date(last.timestamp).toISOString()} – noch nicht fällig.`);
    return null;
  }
  const embed = reminderEmbed();
  embed.description = embed.description.replace('<#UPDATES>', updates ? `<#${updates.id}>` : '#updates');
  if (dryRun) {
    log('[Probe] Erinnerung würde gepostet:\n' + embed.description);
    return null;
  }
  const form = new FormData();
  form.append('payload_json', JSON.stringify({ embeds: [embed], allowed_mentions: { parse: [] }, attachments: [{ id: 0, filename: 'update-reminder.png' }] }));
  form.append('files[0]', new Blob([readFileSync(REMINDER_IMAGE)], { type: 'image/png' }), 'update-reminder.png');
  const msg = await api('POST', `/channels/${target.id}/messages`, form);
  // Ankündigungskanal: veröffentlichen, damit gefolgte Server sie auch bekommen
  if (target.type === 5) await api('POST', `/channels/${target.id}/messages/${msg.id}/crosspost`).catch(() => undefined);
  log(`Erinnerung gepostet in #${target.name}.`);
  return msg;
}

// ───────────── Aufruf ─────────────
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const token = process.env.DISCORD_BOT_TOKEN;
  const guildId = process.env.DISCORD_GUILD_ID;
  if (!token || !guildId) {
    console.error('DISCORD_BOT_TOKEN und DISCORD_GUILD_ID fehlen.');
    process.exit(1);
  }
  const api = makeApi(token);
  const task = process.argv[2];
  const dryRun = process.argv.includes('--dry-run');
  if (task === 'roles') await syncRoles(api, guildId);
  else if (task === 'members') await assignRoles(api, guildId, { dryRun });
  else if (task === 'reminder') await postReminder(api, guildId, { force: process.argv.includes('--force'), dryRun });
  else if (task === 'watch') await watchMembers(api, guildId);
  else {
    console.error('Aufruf: node scripts/discord-community.mjs roles|members|reminder|watch [--force] [--dry-run]');
    process.exit(2);
  }
}
