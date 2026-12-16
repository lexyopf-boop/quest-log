// Czech translation layer. English text in the page is swapped for Czech as it appears.
// Anything inside an element with translate="no" (user content) is never touched.
let pref = 'auto';
try { pref = (JSON.parse(localStorage.getItem('questlog-opts') || '{}').lang) || 'auto'; } catch (e) {}
export const LANG = pref === 'auto' ? (/^(cs|sk)/i.test(navigator.language || '') ? 'cs' : 'en') : pref;
export const LOC = LANG === 'cs' ? 'cs-CZ' : undefined;
const pl = (n, one, few, many) => { n = Math.abs(+String(n).replace(/[^\d]/g, '')); return n === 1 ? one : n >= 2 && n <= 4 ? few : many; };
const N = s => String(s).trim();

const CS = {
  // navigation & common
  'Today': 'Dnes', 'Focus': 'Soustředění', 'Groups': 'Skupiny', 'Shop': 'Obchod', 'Progress': 'Pokrok', 'Proof wall': 'Galerie důkazů', 'Badges': 'Odznaky',
  'Get app': 'Stáhnout', 'Settings': 'Nastavení', 'Your profile': 'Tvůj profil', 'Quest log': 'Quest log', 'Synced': 'Synchronizováno', 'Saved on this device': 'Uloženo v zařízení',
  'Syncing…': 'Synchronizuji…', 'Offline · saved here': 'Offline · uloženo zde', 'Offline · will sync': 'Offline · synchronizuje se později', 'Sync failed · saved here': 'Synchronizace selhala · uloženo zde',
  'Save': 'Uložit', 'Cancel': 'Zrušit', 'Close': 'Zavřít', 'OK': 'OK', 'Next': 'Další', 'Skip': 'Přeskočit', 'Copy': 'Kopírovat', 'Use': 'Použít', 'Join': 'Připojit se', 'Leave': 'Opustit', 'Post': 'Zveřejnit',
  'Confirm?': 'Potvrdit?', 'Loading…': 'Načítám…', 'Hide': 'Skrýt', 'Free': 'Zdarma', 'Name': 'Název', 'Type': 'Typ', 'Length': 'Délka', 'Quests': 'Úkoly', 'Description': 'Popis',
  // hero
  'Level': 'Úroveň', 'Ready for today\'s quests?': 'Připraven na dnešní úkoly?', 'Keep going, you\'re on a roll.': 'Jen tak dál, daří se ti!', 'All quests done today. Nice work!': 'Dnes máš vše hotovo. Skvělá práce!',
  'Points to spend': 'Body k utracení', 'Best streak': 'Nejdelší série', 'Download the app': 'Stáhnout aplikaci', 'Free · iPhone, Android & computer': 'Zdarma · iPhone, Android a počítač',
  // today
  'Today\'s quests': 'Dnešní úkoly', 'New quest': 'Nový úkol', 'Habit': 'Návyk', 'Difficulty': 'Obtížnost', 'Schedule': 'Rozvrh', 'Add quest': 'Přidat úkol',
  'Every day': 'Každý den', 'Specific days': 'Vybrané dny', 'A few times a week': 'Několikrát týdně', 'Times per week': 'Kolikrát týdně',
  'Easy · 10 points': 'Lehký · 10 bodů', 'Medium · 25 points': 'Střední · 25 bodů', 'Hard · 50 points': 'Těžký · 50 bodů',
  'e.g. Drink 2 litres of water': 'např. Vypít 2 litry vody', 'How it works': 'Jak to funguje',
  'Finish a habit, then take a fresh photo of it. An AI checker makes sure the photo really shows the habit (no drawings or screenshots), then you earn its points. If it\'s unsure, a groupmate can verify it. Do it 3 days in a row for a 50% bonus, and earn 200 points to level up. The starter quests are examples.':
    'Splň návyk a vyfoť ho. AI kontrola ověří, že fotka opravdu ukazuje návyk (žádné kresby ani snímky obrazovky), a pak získáš body. Když si není jistá, může to ověřit někdo ze skupiny. Plň úkol 3 dny po sobě a získáš bonus 50 %, za 200 bodů postoupíš o úroveň. Úvodní úkoly jsou jen příklady.',
  'Prove it': 'Dokázat', 'Undo': 'Vrátit', 'Check again': 'Zkontrolovat znovu', 'Ask group': 'Požádat skupinu', 'Checking photo…': 'Kontroluji fotku…', 'Checking…': 'Kontroluji…', 'Rest day': 'Volný den', 'Weekly goal reached': 'Týdenní cíl splněn',
  'Delete quest': 'Smazat úkol', 'Tap again to delete': 'Klepni znovu pro smazání', 'Tap ✕ again to delete': 'Klepni znovu na ✕ pro smazání', 'Quest added': 'Úkol přidán', 'Quest updated': 'Úkol upraven', 'Edit quest': 'Upravit úkol',
  'Pick at least one day': 'Vyber aspoň jeden den', 'No quests yet. Add your first one.': 'Zatím žádné úkoly. Přidej první.', 'Easy': 'Lehký', 'Medium': 'Střední', 'Hard': 'Těžký', '+50% bonus': 'bonus +50 %',
  'The checker wasn\'t sure. Tap Check again, ask a group, or Undo and take a clearer photo.': 'Kontrola si nebyla jistá. Zkus „Zkontrolovat znovu“, požádej skupinu, nebo dej Vrátit a vyfoť to ostřeji.',
  'Waiting for a groupmate to tap "Looks legit".': 'Čeká se, až někdo ze skupiny klepne na „Vypadá pravě“.', 'Sent to your groups to verify.': 'Odesláno skupinám k ověření.',
  'You\'re offline. We\'ll check your photo when you\'re back online.': 'Jsi offline. Fotku zkontrolujeme, až budeš zase online.',
  'We\'ll check your photo when the checker is available.': 'Fotku zkontrolujeme, až bude kontrola dostupná.',
  'Sent to your groups for a quick check': 'Odesláno skupinám k rychlé kontrole', 'Couldn\'t reach your groups. Try again later.': 'Skupiny nejsou dostupné. Zkus to později.',
  // proof dialogs
  'Photo already used': 'Fotka už byla použita', 'You\'ve used this photo before. Take a new one of today\'s quest.': 'Tuhle fotku jsi už použil. Vyfoť dnešní úkol znovu.',
  'Take a new photo': 'Vyfotit znovu', 'Photo is too old': 'Fotka je moc stará', 'Proof not accepted': 'Důkaz nebyl přijat', 'Ask my group to check': 'Požádat skupinu o kontrolu',
  'Still not sure': 'Pořád si nejsem jistý', 'Photo checker error': 'Chyba kontroly fotky', 'That file isn\'t a photo': 'Tento soubor není fotka',
  // focus
  'Focus timer': 'Časovač soustředění', 'Ready': 'Připraveno', 'Start': 'Start', 'Pause': 'Pauza', 'Resume': 'Pokračovat', 'Reset': 'Vynulovat', 'Paused': 'Pozastaveno', 'Focusing': 'Soustředím se', 'Done': 'Hotovo',
  'Custom length': 'Vlastní délka', 'Set minutes': 'Nastavit minuty', 'Minutes': 'Minuty', 'sessions': 'sezení', 'minutes': 'minut', 'Finishing a session earns 1 point per minute.': 'Dokončené sezení dá 1 bod za minutu.',
  '5 min': '5 min', '15 min': '15 min', '25 min': '25 min', '50 min': '50 min',
  // progress
  'total points': 'bodů celkem', 'quests proven': 'splněných úkolů', 'focus minutes': 'minut soustředění', 'longest streak (days)': 'nejdelší série (dny)',
  'Points, last 7 days': 'Body za posledních 7 dní', 'Completion, last 30 days': 'Plnění za posledních 30 dní', 'Add quests to see stats.': 'Přidej úkoly a uvidíš statistiky.',
  'All quests': 'Všechny úkoly', 'Previous month': 'Předchozí měsíc', 'Next month': 'Další měsíc', 'Tap a day to see what you did.': 'Klepni na den a uvidíš, co jsi splnil.', 'Nothing scheduled.': 'Nic naplánováno.',
  // proof wall & badges
  'Your proof photos will show here.': 'Tady se objeví tvoje fotky důkazů.', 'Proof photo': 'Fotka důkazu', 'Photo': 'Fotka',
  'First proof': 'První důkaz', 'Prove your first quest': 'Dokaž svůj první úkol', 'On fire': 'V ráži', '3-day streak': 'Série 3 dny', 'Unstoppable': 'Nezastavitelný', '7-day streak': 'Série 7 dní',
  'Monthly master': 'Mistr měsíce', '30-day streak': 'Série 30 dní', 'Getting started': 'Začátečník', 'Reach level 2': 'Dosáhni úrovně 2', 'Rising star': 'Vycházející hvězda', 'Reach level 5': 'Dosáhni úrovně 5',
  'Legend': 'Legenda', 'Reach level 10': 'Dosáhni úrovně 10', 'Deep work': 'Hluboká práce', 'Finish 1 focus session': 'Dokonči 1 sezení', 'In the zone': 'V zóně', 'Finish 10 focus sessions': 'Dokonči 10 sezení',
  'Clean sweep': 'Čistý stůl', 'Finish every quest in a day': 'Splň všechny úkoly za den', 'Collector': 'Sběratel', 'Post 25 proof photos': 'Nasbírej 25 fotek důkazů', 'Thousand club': 'Klub tisícovky',
  'Earn 1,000 points': 'Získej 1 000 bodů', 'Treat yourself': 'Odměň se', 'Redeem your first reward': 'Vyber si první odměnu', 'Unlocked': 'Odemčeno',
  // shop
  'Your balance': 'Tvůj zůstatek', 'Spending points never lowers your level. Your level counts everything you\'ve ever earned.': 'Utrácení bodů nikdy nesníží tvoji úroveň. Úroveň počítá vše, co jsi kdy získal.',
  'Add a reward': 'Přidat odměnu', 'Add reward': 'Přidat odměnu', 'e.g. 1 hour of gaming': 'např. 1 hodina hraní', 'Reward': 'Odměna', 'Cost in points': 'Cena v bodech',
  'Your rewards': 'Tvoje odměny', 'Power-ups': 'Vylepšení', 'Themes': 'Motivy', 'Recent purchases': 'Poslední nákupy', 'Nothing bought yet.': 'Zatím nic nekoupeno.', 'Remove reward': 'Odebrat odměnu',
  'Add a reward you want to work toward.': 'Přidej odměnu, na kterou chceš šetřit.', 'Streak saver': 'Záchrana série', 'Yesterday is covered': 'Včerejšek je zachráněn', 'Counts yesterday as done for every quest': 'Započítá včerejšek jako splněný u všech úkolů',
  'Active': 'Aktivní', 'In use': 'Používá se', 'Owned': 'Vlastníš', 'Not enough points': 'Nemáš dost bodů', 'Reward added': 'Odměna přidána', 'Purchase': 'Nákup',
  'Cobalt': 'Kobalt', 'Forest': 'Les', 'Ocean': 'Oceán', 'Sunset': 'Západ slunce', 'Midnight': 'Půlnoc',
  '30 minutes of gaming': '30 minut hraní', 'Favourite snack': 'Oblíbená svačina', 'Movie night': 'Filmový večer', 'Lazy morning, no alarm': 'Líné ráno bez budíku',
  // starter habits & picks
  'Morning workout': 'Ranní cvičení', 'Read 20 pages': 'Přečíst 20 stran', 'Make the bed': 'Ustlat postel', 'Work out': 'Zacvičit si', 'Drink 2 litres of water': 'Vypít 2 litry vody',
  'Meditate 10 minutes': 'Meditovat 10 minut', 'Walk 8,000 steps': 'Ujít 8 000 kroků', 'Study 30 minutes': 'Učit se 30 minut', 'No phone before bed': 'Žádný mobil před spaním', 'Journal': 'Psát deník',
  'Eat a fruit or vegetable': 'Sníst ovoce nebo zeleninu', 'Stretch 10 minutes': 'Protáhnout se 10 minut', 'Practise an instrument': 'Cvičit na nástroj',
  // onboarding
  'Welcome to Quest log': 'Vítej v Quest logu', 'Turn your habits into quests. Do them every day to earn points, level up and keep your streaks alive.': 'Proměň své návyky v úkoly. Plň je každý den, sbírej body, postupuj na vyšší úrovně a drž své série.',
  'Prove it with a photo': 'Dokaž to fotkou', 'Finished a quest? Take a fresh photo. Our AI checker makes sure it really shows the habit, so no drawings or old pictures.': 'Splnil jsi úkol? Vyfoť ho. AI kontrola ověří, že fotka opravdu ukazuje návyk, takže žádné kresby ani staré fotky.',
  'Spend your points': 'Utrácej body', 'Use points in the Shop on your own rewards, streak savers and colour themes. Spending never lowers your level.': 'Body utrať v Obchodě za vlastní odměny, záchrany série a barevné motivy. Utrácení nikdy nesníží tvoji úroveň.',
  'Team up': 'Spoj se s přáteli', 'Join groups with friends to chat, share photos, take on challenges and climb the weekly leaderboard.': 'Přidej se do skupin s přáteli, piš si, sdílej fotky, plňte výzvy a soutěžte v týdenním žebříčku.',
  'Pick your first quests': 'Vyber si první úkoly', 'Choose a few to start with. You can change them anytime.': 'Vyber pár na začátek. Kdykoli je můžeš změnit.', 'Start my quests': 'Začít plnit úkoly',
  'Your quests are ready. Good luck!': 'Tvoje úkoly jsou připravené. Hodně štěstí!',
  // profile
  'Your name': 'Tvoje jméno', 'Edit profile': 'Upravit profil', 'Bio': 'O mně', 'What are you working toward?': 'Na čem pracuješ?', 'Change profile picture': 'Změnit profilovou fotku', 'Change banner': 'Změnit banner',
  'Remove pictures': 'Odebrat obrázky', 'Profile saved': 'Profil uložen', 'Add a short bio from Edit profile.': 'Přidej krátký popis přes Upravit profil.', 'Badges earned': 'Získané odznaky', 'All badges': 'Všechny odznaky',
  'Install app': 'Nainstalovat aplikaci', 'level': 'úroveň', 'longest streak': 'nejdelší série', 'badges': 'odznaky', 'None yet. Prove a quest to earn your first.': 'Zatím žádné. Dokaž úkol a získej první.',
  // groups
  'Your groups': 'Tvoje skupiny', 'Discover': 'Objevit', 'Start a group': 'Založit skupinu', 'e.g. Morning runners': 'např. Ranní běžci', 'What\'s the group about?': 'O čem skupina je?',
  'Private: only people with the invite link can join': 'Soukromá: připojit se mohou jen lidé s odkazem', 'Create group': 'Vytvořit skupinu', 'Have an invite?': 'Máš pozvánku?', 'Paste invite link or code': 'Vlož odkaz nebo kód pozvánky',
  'Invite link or code': 'Odkaz nebo kód pozvánky', 'You haven\'t joined a group yet. Create one or join one below.': 'Zatím nejsi v žádné skupině. Založ si ji, nebo se připoj níže.',
  'No public groups to join yet. Start one!': 'Zatím tu nejsou veřejné skupiny. Založ první!', 'Couldn\'t load groups. Check your connection.': 'Skupiny se nepodařilo načíst. Zkontroluj připojení.',
  'Group created': 'Skupina vytvořena', 'Couldn\'t create the group': 'Skupinu se nepodařilo vytvořit', 'That group doesn\'t exist': 'Tahle skupina neexistuje', 'Couldn\'t join that group': 'Do skupiny se nepodařilo připojit',
  '← All groups': '← Všechny skupiny', 'Copy invite link': 'Kopírovat pozvánku', 'Delete group': 'Smazat skupinu', 'Join group': 'Připojit se ke skupině', 'Loading group…': 'Načítám skupinu…', 'Back to groups': 'Zpět na skupiny',
  'Join to see the feed and leaderboard.': 'Připoj se a uvidíš příspěvky a žebříček.', 'Feed': 'Příspěvky', 'Challenges': 'Výzvy', 'Leaderboard': 'Žebříček', 'Members': 'Členové',
  'Cheer the group on, or share how today went…': 'Povzbuď skupinu nebo se pochlub, jak ti dnes šlo…', 'Photos are checked to keep the group safe for everyone.': 'Fotky kontrolujeme, aby skupina zůstala bezpečná pro všechny.',
  'No posts yet. Say hi, or share a photo!': 'Zatím žádné příspěvky. Pozdrav nebo sdílej fotku!', 'Cheer': 'Fandím', 'Looks legit': 'Vypadá pravě', 'Report': 'Nahlásit', 'Delete post': 'Smazat příspěvek',
  'Needs a check': 'Čeká na ověření', 'Verified by a groupmate': 'Ověřeno členem skupiny', 'Waiting for a groupmate to verify': 'Čeká na ověření členem skupiny', 'proved a quest · ': 'splnil úkol · ',
  'Thanks for verifying!': 'Díky za ověření!', 'Invite link copied': 'Pozvánka zkopírována', 'Group deleted': 'Skupina smazána', 'Couldn\'t delete': 'Nepodařilo se smazat', 'Couldn\'t leave': 'Nepodařilo se odejít', 'Couldn\'t post': 'Nepodařilo se zveřejnit',
  'Reported. Thanks for keeping groups friendly.': 'Nahlášeno. Díky, že pomáháš udržet skupiny přátelské.', 'Couldn\'t send the report': 'Nahlášení se nepodařilo odeslat',
  'Couldn\'t check the photo': 'Fotku se nepodařilo zkontrolovat', 'The photo checker isn\'t available right now. Try again in a moment, or post without the photo.': 'Kontrola fotek teď není dostupná. Zkus to za chvíli, nebo zveřejni příspěvek bez fotky.',
  'Photo not allowed': 'Fotka není povolená', 'This photo doesn\'t look safe for the group.': 'Tahle fotka nevypadá vhodně pro skupinu.', 'Remove photo': 'Odebrat fotku', 'Posting…': 'Zveřejňuji…',
  'This week': 'Tento týden', 'Resets every Monday': 'Vynuluje se každé pondělí', 'Your account is restricted.': 'Tvůj účet je omezený.',
  'An admin has blocked your account from posting in groups and joining or creating groups, because of a report. If you think this is a mistake, contact us through the link in Settings.':
    'Správce ti kvůli nahlášení zablokoval přispívání do skupin a jejich zakládání či připojování. Pokud si myslíš, že jde o omyl, kontaktuj nás přes odkaz v Nastavení.',
  // challenges
  'Start a challenge': 'Založit výzvu', 'e.g. Workout week': 'např. Týden cvičení', 'Together: reach a total': 'Společně: dosáhněte součtu', 'Everyone: each reaches a goal': 'Každý: každý splní cíl',
  '7 days': '7 dní', '14 days': '14 dní', '30 days': '30 dní', 'Start challenge': 'Spustit výzvu', 'Every quest you prove with a photo during the challenge counts.': 'Počítá se každý úkol, který během výzvy dokážeš fotkou.',
  'No active challenges. Start one above!': 'Žádné aktivní výzvy. Založ nějakou výše!', 'Past challenges': 'Minulé výzvy', 'Challenge complete!': 'Výzva splněna!', 'Ended': 'Skončila',
  'Challenge started!': 'Výzva spuštěna!', 'Couldn\'t start the challenge': 'Výzvu se nepodařilo spustit', 'less than an hour left': 'zbývá méně než hodina', 'Delete challenge': 'Smazat výzvu',
  // install
  'Install Quest log': 'Nainstaluj si Quest log', 'Put Quest log on your home screen. It opens full screen, works offline and keeps your streaks with you. It\'s free, with no app store needed.':
    'Přidej si Quest log na plochu. Otevře se přes celou obrazovku, funguje offline a tvoje série máš pořád u sebe. Zdarma a bez obchodu s aplikacemi.',
  'Install now': 'Nainstalovat', 'Copy link': 'Kopírovat odkaz', 'Link copied': 'Odkaz zkopírován', 'You\'re using the installed app. You\'re all set!': 'Používáš nainstalovanou aplikaci. Vše je připraveno!',
  'iPhone & iPad': 'iPhone a iPad', 'Android': 'Android', 'Computer': 'Počítač', 'After installing': 'Po instalaci',
  'Open Quest log from its icon, then tap your avatar (top right) and sign in. Your progress syncs to every device you sign in on.': 'Otevři Quest log z ikony, klepni na svůj avatar (vpravo nahoře) a přihlas se. Tvůj pokrok se synchronizuje na všechna zařízení.',
  'Not working?': 'Nefunguje to?', 'On iPhone, make sure you\'re in Safari and not in a private tab. If “Add to Home Screen” is missing, scroll the share menu down and tap “Edit Actions”. On Android, update Chrome and reload the page.':
    'Na iPhonu použij Safari a ne anonymní panel. Pokud chybí „Přidat na plochu“, sjeď v nabídce sdílení dolů a klepni na „Upravit akce“. Na Androidu aktualizuj Chrome a obnov stránku.',
  'Why install it': 'Proč si ji nainstalovat', 'One tap away': 'Na jedno klepnutí', 'Its own icon, no browser bars.': 'Vlastní ikona, žádné lišty prohlížeče.', 'Works offline': 'Funguje offline',
  'Prove quests anywhere. It syncs when you\'re back online.': 'Dokazuj úkoly kdekoli. Synchronizuje se, až budeš online.', 'Camera ready': 'Fotoaparát po ruce', 'Snap proof straight from the app.': 'Fot důkazy přímo v aplikaci.',
  'Always up to date': 'Vždy aktuální', 'New features arrive automatically.': 'Novinky přicházejí automaticky.', 'Installing Quest log…': 'Instaluji Quest log…', 'Quest log installed!': 'Quest log nainstalován!',
  'Open the link in Safari': 'Otevři odkaz v Safari', 'On iPhone, only Safari can install apps. Chrome and others can\'t.': 'Na iPhonu umí aplikace instalovat jen Safari, ne Chrome ani jiné prohlížeče.',
  'Tap the Share button': 'Klepni na tlačítko Sdílet', 'The square with an arrow pointing up, at the bottom of the screen (top right on iPad).': 'Čtvereček se šipkou nahoru, dole na obrazovce (na iPadu vpravo nahoře).',
  'Tap “Add to Home Screen”': 'Klepni na „Přidat na plochu“', 'Scroll down the share menu to find it.': 'Najdeš ho, když sjedeš v nabídce sdílení dolů.', 'Tap “Add”': 'Klepni na „Přidat“',
  'In the top-right corner. Then open Quest log from your home screen.': 'Vpravo nahoře. Pak otevři Quest log z plochy.', 'Open the link in Chrome': 'Otevři odkaz v Chromu', 'Samsung Internet and Edge work too.': 'Funguje i Samsung Internet a Edge.',
  'Tap “Install”': 'Klepni na „Nainstalovat“', 'If a banner appears at the bottom, tap it. Otherwise tap ⋮ in the top-right corner.': 'Pokud se dole objeví lišta, klepni na ni. Jinak klepni na ⋮ vpravo nahoře.',
  'Choose “Install app”': 'Vyber „Nainstalovat aplikaci“', 'Or “Add to Home screen” on some phones.': 'Na některých telefonech „Přidat na plochu“.', 'Confirm with “Install”': 'Potvrď „Nainstalovat“',
  'Quest log appears on your home screen and in your app list.': 'Quest log se objeví na ploše a v seznamu aplikací.', 'Open the link in Chrome or Edge': 'Otevři odkaz v Chromu nebo Edge', 'Safari on Mac: File → Add to Dock.': 'Safari na Macu: Soubor → Přidat do Docku.',
  'Click the install icon': 'Klikni na ikonu instalace', 'At the right end of the address bar.': 'Na pravém konci adresního řádku.', 'Click “Install”': 'Klikni na „Nainstalovat“', 'Quest log opens in its own window and gets a desktop or dock icon.': 'Quest log se otevře ve vlastním okně a dostane ikonu na ploše.',
  // settings
  'Appearance': 'Vzhled', 'Mode': 'Režim', 'Light': 'Světlý', 'Dark': 'Tmavý', 'Automatic': 'Automaticky', 'Colour theme': 'Barevný motiv', 'Language': 'Jazyk',
  'Default length': 'Výchozí délka', 'Sound when finished': 'Zvuk na konci', 'A short chime.': 'Krátké zazvonění.', 'Vibrate when finished': 'Vibrace na konci', 'On phones that support it.': 'Na telefonech, které to podporují.',
  'Reminders': 'Připomínky', 'Daily reminder': 'Denní připomínka', 'If you still have quests left.': 'Když ti ještě zbývají úkoly.', 'Remind me after': 'Připomenout po', 'Daily reminder on': 'Denní připomínka zapnuta', 'Reminder off': 'Připomínka vypnuta',
  'Reminder time saved': 'Čas připomínky uložen', 'Allow notifications to get reminders': 'Pro připomínky povol oznámení', 'Notifications aren\'t supported here': 'Oznámení tu nejsou podporována',
  'Your browser doesn\'t support notifications.': 'Tvůj prohlížeč nepodporuje oznámení.', 'Notifications are blocked. Allow them for this site in your browser settings.': 'Oznámení jsou zablokovaná. Povol je pro tento web v nastavení prohlížeče.',
  'Works best with the app installed. Your phone decides the exact time, so it may arrive a bit later.': 'Nejlépe funguje s nainstalovanou aplikací. Přesný čas určuje telefon, takže může přijít o něco později.',
  'Your device only shows reminders while Quest log is open or in the background. On iPhone, keep the app installed.': 'Tvoje zařízení zobrazí připomínky jen když je Quest log otevřený nebo na pozadí. Na iPhonu měj aplikaci nainstalovanou.',
  'Privacy': 'Soukromí', 'Account': 'Účet', 'Your data': 'Tvoje data', 'Download a backup': 'Stáhnout zálohu', 'All your quests, history and rewards as a file.': 'Všechny tvoje úkoly, historie a odměny v jednom souboru.', 'Download': 'Stáhnout',
  'Restore from backup': 'Obnovit ze zálohy', 'Adds the items from a backup file.': 'Přidá položky ze souboru zálohy.', 'Restore': 'Obnovit', 'Reset progress': 'Vynulovat pokrok', 'Clears points, history and photos. Keeps quests and rewards.': 'Smaže body, historii a fotky. Úkoly a odměny zůstanou.',
  'About': 'O aplikaci', 'Show the intro again': 'Zobrazit úvod znovu', 'Terms of Use': 'Podmínky použití', 'Privacy Policy': 'Zásady ochrany soukromí', 'Community Guidelines': 'Pravidla komunity', 'Install the app': 'Nainstalovat aplikaci', 'Report a problem': 'Nahlásit problém',
  'Your user ID': 'Tvoje ID uživatele', 'User ID copied': 'ID zkopírováno', 'Open admin & moderation': 'Otevřít správu a moderování', 'Delete my account': 'Smazat můj účet', 'Deleting…': 'Mažu…',
  'Backup downloaded': 'Záloha stažena', 'That file isn\'t a Quest log backup': 'Tento soubor není záloha Quest logu', 'Progress reset. Your quests and rewards are kept.': 'Pokrok vynulován. Úkoly a odměny zůstaly.',
  'Your account and data were deleted': 'Tvůj účet a data byly smazány', 'For safety, sign out and back in, then try again.': 'Z bezpečnostních důvodů se odhlas a znovu přihlas, pak to zkus znovu.', 'Couldn\'t finish deleting. Try again.': 'Mazání se nepodařilo dokončit. Zkus to znovu.',
  'Default focus length saved': 'Výchozí délka uložena', 'Unlock more in the': 'Další odemkneš v', 'Settings ': 'Nastavení ',
  // auth
  'Sign in to sync and join groups': 'Přihlas se pro synchronizaci a skupiny', 'Your progress on this device is kept and uploaded the first time you sign in.': 'Tvůj pokrok v tomto zařízení zůstane a při prvním přihlášení se nahraje.',
  'Continue with Google': 'Pokračovat přes Google', 'or with email': 'nebo e-mailem', 'Email': 'E-mail', 'Password (6+ characters)': 'Heslo (6+ znaků)', 'Sign in': 'Přihlásit se', 'Create account': 'Vytvořit účet',
  'Forgot password?': 'Zapomenuté heslo?', 'Sign out': 'Odhlásit se', 'Signed out': 'Odhlášeno', 'Reset email sent': 'E-mail pro obnovení odeslán', 'Type your email first': 'Nejdřív napiš svůj e-mail',
  'Wrong email or password.': 'Špatný e-mail nebo heslo.', 'That email already has an account. Sign in instead.': 'Tento e-mail už má účet. Přihlas se.', 'Use at least 6 characters.': 'Použij aspoň 6 znaků.', 'Sign-in was cancelled.': 'Přihlášení bylo zrušeno.',
  'No connection. Try again when you\'re online.': 'Bez připojení. Zkus to, až budeš online.', 'Accounts aren\'t set up yet': 'Účty zatím nejsou nastavené',
  // admin
  'Admin & moderation': 'Správa a moderování', '← Settings': '← Nastavení', 'This page is only for app admins.': 'Tato stránka je jen pro správce aplikace.', 'Loading reports…': 'Načítám nahlášení…',
  'Ban author': 'Zablokovat autora', 'Dismiss': 'Zamítnout', 'Unban': 'Odblokovat', 'No reports. All quiet!': 'Žádná nahlášení. Klid!', 'Nobody is banned.': 'Nikdo není zablokovaný.',
  'Post deleted': 'Příspěvek smazán', 'User banned and post removed': 'Uživatel zablokován a příspěvek odstraněn', 'Report dismissed': 'Nahlášení zamítnuto', 'User unbanned': 'Uživatel odblokován',
  'That didn\'t work. Are the latest rules published?': 'To nevyšlo. Jsou zveřejněná nejnovější pravidla?', 'Couldn\'t load reports. Check the Firestore rules are published.': 'Nahlášení se nepodařilo načíst. Zkontroluj, že jsou pravidla Firestore zveřejněná.',
  'Not due today': 'Dnes není na řadě', 'Photo checker:': 'Kontrola fotky:', 'Signed in as': 'Přihlášen jako', '. Your progress syncs to every device you sign in on.': '. Tvůj pokrok se synchronizuje na všechna zařízení.',
  '· owner': '· správce', '(you)': '(ty)', 'in': 've skupině', '· reported by': '· nahlásil(a)', 'deleted group': 'smazané skupině',
  'Your quests, points and proof photos are private. They\'re never posted to groups unless you tap': 'Tvoje úkoly, body a fotky důkazů jsou soukromé. Do skupin se nikdy nezveřejní, pokud neklepneš na',
  'on a proof. Photos you post in a group are checked to make sure they\'re safe for everyone. Read the': 'u důkazu. Fotky, které zveřejníš ve skupině, kontrolujeme, aby byly vhodné pro všechny. Přečti si',
  'Get Quest log on your phone': 'Měj Quest log v telefonu', 'Install it in a few taps. It works offline, like a normal app.': 'Nainstaluj ho pár klepnutími. Funguje offline jako běžná aplikace.', 'How to install': 'Jak nainstalovat', 'Gallery': 'Galerie', 'Quester': 'Hráč', 'Quest': 'Úkol', 'just now': 'právě teď', 'Verified!': 'Ověřeno!', 'Level up!': 'Nová úroveň!',
};

const P = [
  [/^· (.+)$/, (_, a) => '· ' + T(a)],
  [/^(Easy|Medium|Hard) · (\d+)$/, (_, a, b) => `${CS[a]} · ${b}`],
  [/^(.+) Restored$/, (_, a) => a],
  [/^(\d[\d,. ]*) points to level (\d+)$/, (_, a, b) => `Ještě ${a} ${pl(a, 'bod', 'body', 'bodů')} do úrovně ${b}`],
  [/^(\d[\d,. ]*) earned all time$/, (_, a) => `${a} získáno celkem`],
  [/^(\d[\d,. ]*) this week$/, (_, a) => `${a} tento týden`],
  [/^(\d+) photos?$/, (_, a) => `${a} ${pl(a, 'fotka', 'fotky', 'fotek')}`],
  [/^(\d+) of (\d+) unlocked$/, (_, a, b) => `${a} z ${b} odemčeno`],
  [/^Level (\d+) · (.+) points earned$/, (_, a, b) => `Úroveň ${a} · ${b} získaných bodů`],
  [/^(\d[\d,. ]*) points$/, (_, a) => `${a} ${pl(a, 'bod', 'body', 'bodů')}`],
  [/^\+(\d+) points$/, (_, a) => `+${a} ${pl(a, 'bod', 'body', 'bodů')}`],
  [/^(Level up!|Verified!) \+(\d+) points$/, (_, a, b) => `${a === 'Level up!' ? 'Nová úroveň!' : 'Ověřeno!'} +${b} ${pl(b, 'bod', 'body', 'bodů')}`],
  [/^“(.+)” verified · \+(\d+) points$/, (_, a, b) => `„${a}“ ověřeno · +${b} ${pl(b, 'bod', 'body', 'bodů')}`],
  [/^Focus done! \+(\d+) points$/, (_, a) => `Sezení hotovo! +${a} ${pl(a, 'bod', 'body', 'bodů')}`],
  [/^Undone · −(\d+)$/, (_, a) => `Vráceno · −${a}`],
  [/^Deleted (.*)$/, (_, a) => `Smazáno: ${a}`],
  [/^Joined (.+)$/, (_, a) => `Připojeno: ${a}`],
  [/^Enjoy: (.+)$/, (_, a) => `Užij si: ${a}`],
  [/^(.+) theme unlocked$/, (_, a) => `Motiv ${CS[a] || a} odemčen`],
  [/^Restored (\d+) items$/, (_, a) => `Obnoveno ${a} položek`],
  [/^Theme: (.+)$/, (_, a) => `Motiv: ${CS[a] || a}`],
  [/^(\d+) members?(.*)$/, (_, a, b) => `${a} ${pl(a, 'člen', 'členové', 'členů')}${b.replace(' · private, invite only', ' · soukromá, jen na pozvánku').replace(' · public', ' · veřejná').replace(' · private', ' · soukromá')}`],
  [/^(.*) · (\d+) members$/, (_, a, b) => `${a} · ${b} ${pl(b, 'člen', 'členové', 'členů')}`],
  [/^(\d+)× a week$/, (_, a) => `${a}× týdně`],
  [/^(\d+)× a week · (\d+)\/(\d+)$/, (_, a, b, c) => `${a}× týdně · ${b}/${c}`],
  [/^(\d+) days?$/, (_, a) => `${a} ${pl(a, 'den', 'dny', 'dní')}`],
  [/^(\d+) weeks?$/, (_, a) => `${a} ${pl(a, 'týden', 'týdny', 'týdnů')}`],
  [/^Not due today \((\d+)\)$/, (_, a) => `Dnes není na řadě (${a})`],
  [/^Waiting for a check · \+(\d+)$/, (_, a) => `Čeká na kontrolu · +${a}`],
  [/^Photo checker: (.*)$/, (_, a) => `Kontrola fotky: ${a.replace(/^unsure: /, 'nejistá: ').replace(/^error: /, 'chyba: ')}`],
  [/^Photo checker unavailable \((.*)\)\. Retrying soon\.$/, (_, a) => `Kontrola fotky není dostupná (${a}). Brzy to zkusíme znovu.`],
  [/^This photo was taken on (.+)\. Proofs need a fresh photo\.$/, (_, a) => `Tahle fotka byla pořízena ${a}. Důkaz potřebuje čerstvou fotku.`],
  [/^Group streak: (\d+) days?$/, (_, a) => `Série skupiny: ${a} ${pl(a, 'den', 'dny', 'dní')}`],
  [/^(\d+)\/(\d+) done a quest today( · streak safe!)?$/, (_, a, b, c) => `${a}/${b} dnes splnilo úkol${c ? ' · série je v bezpečí!' : ''}`],
  [/^(\d+) min ago$/, (_, a) => `před ${a} min`], [/^(\d+) h ago$/, (_, a) => `před ${a} h`], [/^(\d+) d ago$/, (_, a) => `před ${a} d`],
  [/^proved a quest · (.+)$/, (_, a) => `splnil úkol · ${T(a)}`],
  [/^(.+) \(you\)$/, (_, a) => `${a} (ty)`],
  [/^Level (\d+) · (\d+) day streak$/, (_, a, b) => `Úroveň ${a} · série ${b} ${pl(b, 'den', 'dny', 'dní')}`],
  [/^(.+) · owner$/, (_, a) => `${a} · správce`],
  [/^Everyone completes (\d+) quests · (.+)$/, (_, a, b) => `Každý splní ${a} ${pl(a, 'úkol', 'úkoly', 'úkolů')} · ${T(b)}`],
  [/^Complete (\d+) quests together · (.+)$/, (_, a, b) => `Splňte společně ${a} ${pl(a, 'úkol', 'úkoly', 'úkolů')} · ${T(b)}`],
  [/^(\d+) hours left$/, (_, a) => `zbývá ${a} ${pl(a, 'hodina', 'hodiny', 'hodin')}`], [/^(\d+) days left$/, (_, a) => `zbývá ${a} ${pl(a, 'den', 'dny', 'dní')}`],
  [/^(\d+)\/(\d+) members reached (\d+)$/, (_, a, b, c) => `${a}/${b} členů dosáhlo ${c}`],
  [/^\/ (\d+) quests together$/, (_, a) => `/ ${a} ${pl(a, 'úkol', 'úkoly', 'úkolů')} společně`],
  [/^Reports \((\d+)\)$/, (_, a) => `Nahlášení (${a})`], [/^Banned users \((\d+)\)$/, (_, a) => `Zablokovaní uživatelé (${a})`],
  [/^in (.+) · reported by (.+) · (.+)$/, (_, a, b, c) => `ve skupině ${a} · nahlásil(a) ${b} · ${T(c)}`],
  [/^The post was already deleted\. Reported text: (.*)$/, (_, a) => `Příspěvek už byl smazán. Nahlášený text: ${a}`],
  [/^Signed in as (.+)\. Your progress syncs to every device you sign in on\.$/, (_, a) => `Přihlášen jako ${a}. Tvůj pokrok se synchronizuje na všechna zařízení.`],
  [/^Version ([\d.]+) · (web|installed app)$/, (_, a, b) => `Verze ${a} · ${b === 'web' ? 'web' : 'nainstalovaná aplikace'}`],
  [/^You have (\d+) quests left today\. Keep your streak alive!$/, (_, a) => `Dnes ti zbývají ${a} ${pl(a, 'úkol', 'úkoly', 'úkolů')}. Udrž svou sérii!`],
  [/^Sign-in failed: (.+)$/, (_, a) => `Přihlášení selhalo: ${a}`],
  [/^Default focus length saved$/, () => 'Výchozí délka uložena'],
  [/^Proofs will be shared with your groups$/, () => 'Důkazy se budou sdílet se skupinami'],
  [/^(.+) See the Community Guidelines\.$/, (_, a) => `${a} Viz Pravidla komunity.`],
  [/^(.+) You can ask a group to verify it, or tap Undo and take a clearer photo\.$/, (_, a) => `${a} Můžeš požádat skupinu o ověření, nebo dát Vrátit a vyfotit to ostřeji.`],
  [/^Photo checker unavailable$/, () => 'Kontrola fotky není dostupná'],
];

export function T(s) {
  if (LANG !== 'cs' || s == null) return s;
  const t = N(s); if (!t) return s;
  if (CS[t] != null) return String(s).replace(t, CS[t]);
  for (const [re, fn] of P) { const m = t.match(re); if (m) return String(s).replace(t, fn(...m)); }
  return s;
}
const LEGAL = { 'terms.html': 'terms-cs.html', 'privacy.html': 'privacy-cs.html', 'guidelines.html': 'guidelines-cs.html' };
const skip = n => { const e = n.nodeType === 1 ? n : n.parentElement; return !e || !!e.closest(n.nodeType === 1 ? '[translate="no"],script,style,code' : '[translate="no"],script,style,textarea,code'); };
function tx(node) {
  if (node.nodeType === 3) { if (skip(node)) return; const v = node.nodeValue, w = T(v); if (w !== v) node.nodeValue = w; return; }
  if (node.nodeType !== 1 || skip(node)) return;
  for (const a of ['placeholder', 'aria-label', 'title']) if (node.hasAttribute(a)) { const v = node.getAttribute(a), w = T(v); if (w !== v) node.setAttribute(a, w); }
  if (node.tagName === 'A' && LEGAL[node.getAttribute('href')]) node.setAttribute('href', LEGAL[node.getAttribute('href')]);
  if (node.tagName === 'INPUT' && node.type === 'button') node.value = T(node.value);
  for (const c of node.childNodes) tx(c);
}
export function startI18n() {
  document.documentElement.lang = LANG;
  if (LANG !== 'cs') return;
  tx(document.body);
  new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') tx(m.target); else if (m.type === 'attributes') tx(m.target); else m.addedNodes.forEach(tx); } })
    .observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'aria-label', 'title', 'href'] });
}
