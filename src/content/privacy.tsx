// Datenschutzerklärung in drei Sprachen (Inhalt identisch, rechtlich maßgeblich ist die deutsche Fassung).
import type { ReactNode } from 'react';
import type { Lang } from './index';

export const PRIVACY_UPDATED: Record<Lang, string> = { de: '10. Dezember 2026', en: 'December 10, 2026', fr: '10 décembre 2026' };

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;
const code = (s: string) => <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[13px] text-text">{s}</code>;
const L = {
  gh: 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement',
  supa: 'https://supabase.com/privacy',
  discord: 'https://discord.com/privacy',
  hf: 'https://huggingface.co/privacy'
};

export interface PrivacyContent {
  back: string;
  eyebrow: string;
  title: string;
  updated: string;
  sections: { title: string; body: ReactNode }[];
}

export const privacy: Record<Lang, PrivacyContent> = {
  de: {
    back: 'Zurück zur Startseite',
    eyebrow: 'Datenschutz',
    title: 'Datenschutz',
    updated: 'Stand',
    sections: [
      {
        title: 'Kurz gesagt',
        body: (
          <ul>
            <li>Diese Website nutzt <strong>keine Cookies, keine Analyse, kein Tracking und keine Werbung</strong>. Gespeichert wird nur deine Sprachwahl – lokal in deinem Browser.</li>
            <li>Die AIMZU-Desktop-App speichert deine Daten <strong>lokal auf deinem PC</strong> und enthält keine Telemetrie und keine Werbung.</li>
            <li>Für die App ist ein <strong>kostenloses Online-Konto</strong> (Discord oder E-Mail) nötig. Dafür werden die unten genannten Kontodaten bei Supabase (Server in der EU, Irland) gespeichert; welche Spieldaten synchronisiert werden, wählst du selbst. Du kannst alles jederzeit exportieren und löschen.</li>
            <li>Verbindungen zu weiteren Diensten entstehen nur, wenn du die jeweilige Funktion nutzt.</li>
          </ul>
        )
      },
      {
        title: 'Diese Website',
        body: (
          <>
            <p>
              <strong>Hosting.</strong> Die Website liegt auf GitHub Pages (GitHub, Inc.). Beim Aufruf überträgt dein Browser technisch notwendige Daten wie IP-Adresse, aufgerufene Seite,
              Zeitpunkt und Browserkennung; GitHub verarbeitet sie zur Auslieferung und zum Schutz vor Missbrauch (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). Details:{' '}
              <a href={L.gh} {...ext}>GitHub-Datenschutzerklärung</a>.
            </p>
            <p>
              <strong>Sprachwahl.</strong> Wählst du eine Sprache, wird nur dieser Wert (z. B. „de“) im lokalen Speicher deines Browsers abgelegt, damit die Seite beim nächsten Besuch in deiner
              Sprache erscheint. Er wird an niemanden übertragen. Cookies gibt es nicht; Schriften und Bilder kommen von dieser Website selbst.
            </p>
            <p>
              <strong>Download-Infos.</strong> Für den Download-Knopf fragt dein Browser öffentliche Release-Informationen direkt bei der GitHub-API (api.github.com) ab. Für den Download-Zähler fragt er bei unserem Datenbankdienst Supabase nur die Anzahl der AIMZU-Konten ab – dabei werden keine Daten über dich gespeichert.
            </p>
            <p>
              <strong>Externe Links.</strong> Links zu Discord, GitHub und anderen Seiten öffnen Dienste mit eigenen Datenschutzbestimmungen. Daten fließen erst, wenn du klickst.
            </p>
          </>
        )
      },
      {
        title: 'Die AIMZU-App: lokale Daten',
        body: (
          <p>
            Dein lokales Profil (Benutzername, sicher gehashtes Passwort), Statistiken, Training, Ziele und Einstellungen liegen in einer lokalen Datenbank auf deinem PC ({code('%APPDATA%\\AIMZU')}).
            API-Schlüssel und Anmeldesitzungen werden mit dem Windows-Datenschutz (DPAPI) verschlüsselt. AIMZU fragt nie nach deinem Riot-Passwort.
          </p>
        )
      },
      {
        title: 'Online-Konto (Supabase)',
        body: (
          <>
            <p>Für die Nutzung der App meldest du dich mit E-Mail oder Discord an. Dabei speichern wir bei Supabase, Inc. (Rechenzentrum in Irland, EU):</p>
            <ul>
              <li><strong>Konto:</strong> E-Mail-Adresse (bei Discord: Discord-ID, Discord-Name und – falls vorhanden – E-Mail), Anmeldezeitpunkte, gehashtes Passwort bei E-Mail-Anmeldung.</li>
              <li><strong>Profil:</strong> Spielname, Freundescode, Level, XP, Trainings-Streak, Aim-Minuten der letzten 7 Tage, aktueller Rank.</li>
              <li><strong>Synchronisierte Daten</strong> – nur die Arten, die du in den Einstellungen auswählst: Ziele, Tagestraining, KovaaK's-Runs, Valorant-Matches und RR.</li>
              <li><strong>Online-Anzeige:</strong> Zeitpunkt deiner letzten Aktivität (alle 60 Sekunden aktualisiert). Öffentlich sichtbar sind nur Summen („N online · M Spieler“), keine Namen.</li>
              <li><strong>Freunde:</strong> wen du per Freundescode hinzugefügt hast. Freunde sehen deinen Spielnamen, Level, Streak, Rank und Aim-Minuten.</li>
            </ul>
            <p>
              Zweck ist die Bereitstellung der App und ihrer Online-Funktionen (Konto, Online-Anzeige, Freunde, Sync) – Art. 6 Abs. 1 lit. b DSGVO; die Spielerzahlen werden nur als Summen ausgewertet. Der Zugriff ist per Row-Level-Security auf dein eigenes Konto beschränkt. Für
              Bestätigungs- und Passwort-Mails nutzt Supabase deine E-Mail-Adresse. In der App kannst du alle Cloud-Daten <strong>als JSON exportieren</strong> und dein Konto{' '}
              <strong>mit allen Cloud-Daten sofort löschen</strong>; lokale Daten bleiben erhalten. Details: <a href={L.supa} {...ext}>Supabase Privacy Policy</a>.
            </p>
          </>
        )
      },
      {
        title: 'Discord',
        body: (
          <ul>
            <li>
              <strong>„Mit Discord anmelden“</strong>: Discord (Discord Inc.) erfährt, dass du dich bei AIMZU anmeldest, und übermittelt uns ID, Namen und ggf. E-Mail deines Discord-Kontos.
              Details: <a href={L.discord} {...ext}>Discord-Datenschutzerklärung</a>.
            </li>
            <li>
              <strong>Discord-Status</strong> („Spielt AIMZU“ mit Tagestraining, Streak, Rank und Level): Die App übergibt diese Angaben lokal an deinen Discord-Client; deine Discord-Freunde
              sehen sie. Abschaltbar in den Einstellungen.
            </li>
          </ul>
        )
      },
      {
        title: 'Weitere optionale Verbindungen',
        body: (
          <ul>
            <li><strong>Offizielle Spielgrafiken</strong> (Rank-/Agent-Icons, Minimaps) einmalig von valorant-api.com – ohne persönliche Daten, abschaltbar.</li>
            <li><strong>Valorant-Sync</strong>: Riot-ID und dein eigener HenrikDev-Schlüssel gehen an api.henrikdev.xyz (Community-Dienst, nicht mit Riot Games verbunden), um Matches und RR abzurufen.</li>
            <li><strong>KovaaK's-Playlist-Suche</strong>: nur der eingegebene Playlist-Code geht an kovaaks.com, wenn er lokal nicht gefunden wird – abschaltbar. Deine Stats-Dateien werden nur lokal gelesen.</li>
            <li><strong>Lokale KI</strong>: Laufzeit und Modell werden einmalig von GitHub bzw. Hugging Face heruntergeladen (<a href={L.hf} {...ext}>Datenschutz Hugging Face</a>). Danach läuft die KI offline; deine Spieldaten verlassen den PC nicht.</li>
            <li><strong>Tasten-Mechanik</strong> (optional, standardmäßig aus): Nur wenn du sie einschaltest und nur solange VALORANT das aktive Fenster ist, erfasst AIMZU, wann linke Maustaste, Crouch-Taste und W/A/S/D gedrückt werden, um deine Duelle auszuwerten. Die Rohdaten bleiben 14 Tage auf deinem PC, werden nicht synchronisiert und an niemanden gesendet.</li>
          </ul>
        )
      },
      {
        title: 'Deine Rechte',
        body: (
          <p>
            Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde.
            Export und Löschung deiner Cloud-Daten kannst du jederzeit selbst in der App auslösen (Einstellungen → Online-Konto).
          </p>
        )
      },
      {
        title: 'Änderungen',
        body: <p>Ändert sich der Umgang mit Daten, wird diese Seite aktualisiert und das Datum oben angepasst.</p>
      }
    ]
  },
  en: {
    back: 'Back to home',
    eyebrow: 'Privacy',
    title: 'Privacy',
    updated: 'Last updated',
    sections: [
      {
        title: 'In short',
        body: (
          <ul>
            <li>This website uses <strong>no cookies, no analytics, no tracking and no advertising</strong>. Only your language choice is stored – locally in your browser.</li>
            <li>The AIMZU desktop app stores your data <strong>locally on your PC</strong> and contains no telemetry and no ads.</li>
            <li>The app requires a <strong>free online account</strong> (Discord or e-mail). The account data listed below is stored at Supabase (servers in the EU, Ireland); you choose which game data is synced. You can export and delete everything at any time.</li>
            <li>Connections to other services only happen when you use the matching feature.</li>
          </ul>
        )
      },
      {
        title: 'This website',
        body: (
          <>
            <p>
              <strong>Hosting.</strong> The website is hosted on GitHub Pages (GitHub, Inc.). When you open a page, your browser transmits technically necessary data such as your IP address, the
              requested page, the time and your browser’s user agent; GitHub processes it to deliver the site and protect it against abuse. Details: <a href={L.gh} {...ext}>GitHub Privacy Statement</a>.
            </p>
            <p>
              <strong>Language choice.</strong> If you pick a language, only that value (e.g. “en”) is kept in your browser’s local storage so the site opens in your language next time. It is not
              sent anywhere. There are no cookies; fonts and images are served from this website itself.
            </p>
            <p><strong>Download information.</strong> For the download button your browser requests public release information directly from the GitHub API (api.github.com). For the download counter it only asks our database service Supabase for the number of AIMZU accounts – no data about you is stored.</p>
            <p><strong>External links.</strong> Links to Discord, GitHub and other sites open services with their own privacy policies. No data is sent unless you click.</p>
          </>
        )
      },
      {
        title: 'The AIMZU app: local data',
        body: (
          <p>
            Your local profile (username, securely hashed password), statistics, training, goals and settings live in a local database on your PC ({code('%APPDATA%\\AIMZU')}). API keys and sign-in
            sessions are encrypted with Windows Data Protection (DPAPI). AIMZU never asks for your Riot password.
          </p>
        )
      },
      {
        title: 'Online account (Supabase)',
        body: (
          <>
            <p>To use the app you sign in with e-mail or Discord. The following is stored at Supabase, Inc. (data centre in Ireland, EU):</p>
            <ul>
              <li><strong>Account:</strong> e-mail address (with Discord: Discord ID, Discord name and – if available – e-mail), sign-in times, hashed password for e-mail sign-in.</li>
              <li><strong>Profile:</strong> player name, friend code, level, XP, training streak, aim minutes of the last 7 days, current rank.</li>
              <li><strong>Synced data</strong> – only the types you select in the settings: goals, daily training, KovaaK's runs, Valorant matches and RR.</li>
              <li><strong>Online counter:</strong> time of your last activity (updated every 60 seconds). Only totals are public (“N online · M players”), never names.</li>
              <li><strong>Friends:</strong> who you added by friend code. Friends see your player name, level, streak, rank and aim minutes.</li>
            </ul>
            <p>
              The purpose is to provide the app and its online features (account, online counter, friends, sync) – Art. 6(1)(b) GDPR; player numbers are only evaluated as totals. Row-level security limits access to your own account. Supabase uses your e-mail for confirmation and password
              e-mails. In the app you can <strong>export all cloud data as JSON</strong> and <strong>delete your account with all cloud data immediately</strong>; local data stays. Details:{' '}
              <a href={L.supa} {...ext}>Supabase Privacy Policy</a>.
            </p>
          </>
        )
      },
      {
        title: 'Discord',
        body: (
          <ul>
            <li><strong>“Sign in with Discord”</strong>: Discord (Discord Inc.) learns that you sign in to AIMZU and sends us the ID, name and – if available – e-mail of your Discord account. Details: <a href={L.discord} {...ext}>Discord Privacy Policy</a>.</li>
            <li><strong>Discord status</strong> (“Playing AIMZU” with daily training, streak, rank and level): the app passes this locally to your Discord client; your Discord friends can see it. Can be turned off in the settings.</li>
          </ul>
        )
      },
      {
        title: 'Other optional connections',
        body: (
          <ul>
            <li><strong>Official game images</strong> (rank/agent icons, minimaps) downloaded once from valorant-api.com – no personal data, can be turned off.</li>
            <li><strong>Valorant sync</strong>: your Riot ID and your own HenrikDev key are sent to api.henrikdev.xyz (community service, not affiliated with Riot Games) to retrieve matches and RR.</li>
            <li><strong>KovaaK's playlist lookup</strong>: only the playlist code you enter is sent to kovaaks.com if it is not found locally – can be turned off. Your stats files are read locally only.</li>
            <li><strong>Local AI</strong>: runtime and model are downloaded once from GitHub and Hugging Face (<a href={L.hf} {...ext}>Hugging Face privacy</a>). Afterwards the AI runs offline; your game data never leaves your PC.</li>
            <li><strong>Key mechanics</strong> (optional, off by default): only when you turn it on and only while VALORANT is the active window, AIMZU records when the left mouse button, crouch key and W/A/S/D are pressed to analyse your duels. The raw data stays on your PC for 14 days, is never synced and never sent to anyone.</li>
          </ul>
        )
      },
      {
        title: 'Your rights',
        body: (
          <p>
            You have the right of access, rectification, erasure, restriction, data portability and objection, and the right to lodge a complaint with a data protection authority. You can export and
            delete your cloud data yourself at any time in the app (Settings → Online account).
          </p>
        )
      },
      { title: 'Changes', body: <p>If the handling of data changes, this page will be updated and the date above will change.</p> }
    ]
  },
  fr: {
    back: 'Retour à l’accueil',
    eyebrow: 'Confidentialité',
    title: 'Confidentialité',
    updated: 'Mise à jour',
    sections: [
      {
        title: 'En bref',
        body: (
          <ul>
            <li>Ce site n’utilise <strong>ni cookies, ni analyse, ni suivi, ni publicité</strong>. Seul ton choix de langue est enregistré – localement dans ton navigateur.</li>
            <li>L’application AIMZU enregistre tes données <strong>localement sur ton PC</strong> et ne contient ni télémétrie ni publicité.</li>
            <li>L’application nécessite un <strong>compte en ligne gratuit</strong> (Discord ou e-mail). Les données de compte ci-dessous sont stockées chez Supabase (serveurs dans l’UE, Irlande) ; tu choisis quelles données de jeu sont synchronisées. Tu peux tout exporter et supprimer à tout moment.</li>
            <li>Les connexions à d’autres services n’ont lieu que si tu utilises la fonction correspondante.</li>
          </ul>
        )
      },
      {
        title: 'Ce site',
        body: (
          <>
            <p>
              <strong>Hébergement.</strong> Le site est hébergé sur GitHub Pages (GitHub, Inc.). À l’ouverture d’une page, ton navigateur transmet des données techniques nécessaires (adresse IP,
              page demandée, heure, navigateur) ; GitHub les traite pour livrer le site et le protéger contre les abus. Détails : <a href={L.gh} {...ext}>déclaration de confidentialité GitHub</a>.
            </p>
            <p>
              <strong>Choix de langue.</strong> Si tu choisis une langue, seule cette valeur (par ex. « fr ») est conservée dans le stockage local de ton navigateur pour afficher le site dans ta langue
              la prochaine fois. Elle n’est transmise à personne. Pas de cookies ; polices et images proviennent de ce site.
            </p>
            <p><strong>Infos de téléchargement.</strong> Pour le bouton de téléchargement, ton navigateur interroge directement l’API publique de GitHub (api.github.com). Pour le compteur, il demande seulement le nombre de comptes AIMZU à notre service de base de données Supabase – aucune donnée te concernant n’est enregistrée.</p>
            <p><strong>Liens externes.</strong> Les liens vers Discord, GitHub et d’autres sites ouvrent des services avec leurs propres règles. Aucune donnée n’est envoyée avant ton clic.</p>
          </>
        )
      },
      {
        title: 'L’application AIMZU : données locales',
        body: (
          <p>
            Ton profil local (nom d’utilisateur, mot de passe haché), tes statistiques, ton entraînement, tes objectifs et paramètres sont dans une base de données locale sur ton PC ({code('%APPDATA%\\AIMZU')}).
            Les clés API et sessions de connexion sont chiffrées avec la protection des données Windows (DPAPI). AIMZU ne demande jamais ton mot de passe Riot.
          </p>
        )
      },
      {
        title: 'Compte en ligne (Supabase)',
        body: (
          <>
            <p>Pour utiliser l’application, tu te connectes par e-mail ou Discord. Les données suivantes sont stockées chez Supabase, Inc. (centre de données en Irlande, UE) :</p>
            <ul>
              <li><strong>Compte :</strong> adresse e-mail (avec Discord : ID, nom Discord et – si disponible – e-mail), heures de connexion, mot de passe haché pour la connexion par e-mail.</li>
              <li><strong>Profil :</strong> nom de joueur, code ami, niveau, XP, série d’entraînement, minutes de visée des 7 derniers jours, rang actuel.</li>
              <li><strong>Données synchronisées</strong> – uniquement les types choisis dans les paramètres : objectifs, entraînement du jour, runs KovaaK's, matchs Valorant et RR.</li>
              <li><strong>Compteur en ligne :</strong> heure de ta dernière activité (mise à jour toutes les 60 secondes). Seuls des totaux sont publics (« N en ligne · M joueurs »), jamais de noms.</li>
              <li><strong>Amis :</strong> les personnes ajoutées par code ami. Tes amis voient ton nom de joueur, niveau, série, rang et minutes de visée.</li>
            </ul>
            <p>
              Finalité : fournir l’application et ses fonctions en ligne (compte, compteur en ligne, amis, synchronisation) – art. 6, par. 1, point b du RGPD ; le nombre de joueurs n’est évalué qu’en totaux. La sécurité au niveau des lignes limite l’accès à ton propre compte. Supabase utilise ton e-mail pour les
              messages de confirmation et de mot de passe. Dans l’application, tu peux <strong>exporter toutes tes données cloud en JSON</strong> et <strong>supprimer immédiatement ton compte avec toutes ses données cloud</strong> ;
              les données locales restent. Détails : <a href={L.supa} {...ext}>politique de confidentialité Supabase</a>.
            </p>
          </>
        )
      },
      {
        title: 'Discord',
        body: (
          <ul>
            <li><strong>« Se connecter avec Discord »</strong> : Discord (Discord Inc.) sait que tu te connectes à AIMZU et nous transmet l’ID, le nom et – si disponible – l’e-mail de ton compte Discord. Détails : <a href={L.discord} {...ext}>politique de confidentialité Discord</a>.</li>
            <li><strong>Statut Discord</strong> (« Joue à AIMZU » avec entraînement du jour, série, rang et niveau) : l’application transmet ces infos localement à ton client Discord ; tes amis Discord peuvent les voir. Désactivable dans les paramètres.</li>
          </ul>
        )
      },
      {
        title: 'Autres connexions facultatives',
        body: (
          <ul>
            <li><strong>Images officielles du jeu</strong> (icônes de rangs/agents, minimaps) téléchargées une fois depuis valorant-api.com – sans données personnelles, désactivable.</li>
            <li><strong>Synchro Valorant</strong> : ton Riot ID et ta propre clé HenrikDev sont envoyés à api.henrikdev.xyz (service communautaire, non affilié à Riot Games) pour récupérer matchs et RR.</li>
            <li><strong>Recherche de playlist KovaaK's</strong> : seul le code saisi est envoyé à kovaaks.com s’il n’est pas trouvé en local – désactivable. Tes fichiers de stats ne sont lus qu’en local.</li>
            <li><strong>IA locale</strong> : moteur et modèle sont téléchargés une fois depuis GitHub et Hugging Face (<a href={L.hf} {...ext}>confidentialité Hugging Face</a>). Ensuite l’IA tourne hors ligne ; tes données de jeu ne quittent pas ton PC.</li>
            <li><strong>Mécanique des touches</strong> (facultative, désactivée par défaut) : seulement si tu l’actives et uniquement quand VALORANT est la fenêtre active, AIMZU enregistre quand le clic gauche, la touche accroupi et W/A/S/D sont pressés pour analyser tes duels. Les données brutes restent 14 jours sur ton PC, ne sont jamais synchronisées ni envoyées à qui que ce soit.</li>
          </ul>
        )
      },
      {
        title: 'Tes droits',
        body: (
          <p>
            Tu disposes d’un droit d’accès, de rectification, d’effacement, de limitation, de portabilité et d’opposition, ainsi que du droit d’introduire une réclamation auprès d’une autorité de
            protection des données. Tu peux exporter et supprimer toi-même tes données cloud à tout moment dans l’application (Paramètres → Compte en ligne).
          </p>
        )
      },
      { title: 'Modifications', body: <p>Si le traitement des données change, cette page sera mise à jour et la date ci-dessus modifiée.</p> }
    ]
  }
};
