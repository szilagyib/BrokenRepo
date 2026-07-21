/**
 * All user-facing copy. `hu` is the default; the toggle swaps to `en`.
 * Both dictionaries must have identical key sets — enforced by tests/i18n.test.js.
 */

export const LANGUAGES = ['hu', 'en'];
export const DEFAULT_LANGUAGE = 'hu';

export const STRINGS = {
  hu: {
    'meta.title': 'undisclosed — build failed',
    'meta.title.revealed': 'Boldog névnapot, Dániel ♥',
    'brand.repo': 'undisclosed',
    'brand.repo.revealed': 'project: dániel',

    'boot.line.1': '$ git clone git@origin:private/undisclosed.git',
    'boot.line.2': "Cloning into 'undisclosed'...",
    'boot.line.3': 'remote: Enumerating objects: 1, done.',
    'boot.line.4': 'remote: Total 1 (delta 0), reused 0',
    'boot.line.5': '$ cd undisclosed && npm ci && npm run build',
    'boot.line.6': 'added 1 package in 0.4s',
    'boot.line.7': '✗ build failed — 4 errors',

    'title.kicker': 'ismeretlen repó',
    'title.main': 'Találtál egy repót.',
    'title.name': 'A build el van törve.',
    'title.lede':
      'Négy hiba van benne. Javítsd ki mind a négyet, és kiderül, mi ez. Addig nem árulom el.',
    'title.start': 'Pipeline indítása',
    'title.hint': '4 stage · kb. 5 perc · a végén deploy',

    'nav.stage': 'stage',
    'nav.of': '/',
    'ui.continue': 'Következő stage →',
    'ui.hint': 'Súgó',
    'ui.lang': 'EN',

    'stage.1.name': 'build',
    'stage.1.title': 'A build elhasalt',
    'stage.1.brief':
      'Valaki felső határt szabott valaminek, aminek nem kellene. Egy sor az egész — keresd meg, és kattints rá.',
    'stage.1.error': 'ERROR: state.isBeating lett hamis. Ez nem fordulhatna elő.',
    'stage.1.wrong': 'Az a sor ártatlan. Nézd meg még egyszer.',
    'stage.1.success': 'Megvan. A szív nem tud túlcsordulni — nincs is felső határa.',
    'stage.1.hint': 'Keresd azt a sort, ahol egy szám megállít valamit.',

    'stage.2.name': 'circuit',
    'stage.2.title': 'Kösd össze az áramkört',
    'stage.2.brief':
      'Négy bemenet, öt kapu, egy kimenet. Kapcsolgasd a bemeneteket, amíg a szív ki nem gyullad.',
    'stage.2.wrong': 'A kimenet még sötét.',
    'stage.2.success': 'Zárt az áramkör. Ég a szív.',
    'stage.2.hint':
      'A NOT ág csali: ha a XOR igaz, az OR-on már nem változtat semmit. Az utolsó AND-hez mindkét bemenet kell.',
    'stage.2.scroll': '→ húzd oldalra a rajzot',
    'stage.2.input.A': 'clk',
    'stage.2.input.B': 'en',
    'stage.2.input.C': 'mi',
    'stage.2.input.D': 'most',
    'stage.2.output': 'szív',

    'stage.3.name': 'decode',
    'stage.3.title': 'Bejövő adás',
    'stage.3.brief':
      'A szerver hónapok óta ugyanazt a négy bájtot sugározza. 8 bites ASCII. Fejtsd meg.',
    'stage.3.placeholder': 'a megfejtett szó...',
    'stage.3.submit': 'Küldés',
    'stage.3.wrong': 'Nem ez az. Próbáld újra.',
    'stage.3.success':
      'Ez volt az. Egy szó, amit hónapok óta csendben sugárzok feléd.',
    'stage.3.hint': 'ASCII: A = 65 = 01000001. Bájtonként számolj.',
    'stage.3.table': 'ASCII tábla',

    'stage.4.name': 'merge',
    'stage.4.title': 'Merge conflict',
    'stage.4.brief':
      'Két branch is hozzányúlt ugyanahhoz a fájlhoz. Minden ütközésnél döntsd el, melyik sor maradjon.',
    'stage.4.ours': 'borbala',
    'stage.4.theirs': 'daniel',
    'stage.4.both': 'mindkettő',
    'stage.4.wrong': 'Nem fordul le. Valami hiányzik belőle.',
    'stage.4.success': 'Konfliktus feloldva. Kiderült, hogy nem kellett választani.',
    'stage.4.hint': 'Mi van, ha egyik oldalt sem kell eldobni?',
    'stage.4.resolve': 'Merge',

    'deploy.title': 'Deploy',
    'deploy.line.1': '$ git add .',
    'deploy.line.2': '$ git commit -m "fix: mind a 4 hiba javítva"',
    'deploy.line.3': '$ git push origin forever',
    'deploy.line.4': 'Running build...',
    'deploy.line.5': 'Compiled successfully.',
    'deploy.line.6': 'Deploying to production...',
    'deploy.line.7': '✓ Deployment live.',

    'finale.kicker': 'deployment sikeres',
    'finale.title': 'Boldog névnapot, Dániel!',
    'finale.p1':
      'Tudom, hogy egy webapp elég geek névnapi ajándék. Viszont te vagy az egyetlen ember, akiről biztosan tudom, hogy a source-ot is megnézi.',
    'finale.p2':
      'Szóval itt van feketén-fehéren, verziókövetve: te vagy a kedvenc projektem. Nincs benne technikai adósság, nincs benne egyetlen TODO sem, és soha nem akarlak refaktorálni.',
    'finale.p3':
      'Köszönöm a reggeleket, a hosszú sétákat a kutyával, és azt, hogy melletted minden bug megoldhatónak tűnik.',
    'finale.signature': 'Szeretlek — Borbála',
    'finale.stat.commits': 'commit',
    'finale.stat.commits.value': '∞',
    'finale.stat.bugs': 'nyitott bug',
    'finale.stat.bugs.value': '0',
    'finale.stat.uptime': 'uptime',
    'finale.stat.uptime.value': '100%',
    'finale.replay': 'Újra',
    'finale.footer': 'built with ♥ and zero frameworks',
  },

  en: {
    'meta.title': 'undisclosed — build failed',
    'meta.title.revealed': 'Happy name day, Dániel ♥',
    'brand.repo': 'undisclosed',
    'brand.repo.revealed': 'project: dániel',

    'boot.line.1': '$ git clone git@origin:private/undisclosed.git',
    'boot.line.2': "Cloning into 'undisclosed'...",
    'boot.line.3': 'remote: Enumerating objects: 1, done.',
    'boot.line.4': 'remote: Total 1 (delta 0), reused 0',
    'boot.line.5': '$ cd undisclosed && npm ci && npm run build',
    'boot.line.6': 'added 1 package in 0.4s',
    'boot.line.7': '✗ build failed — 4 errors',

    'title.kicker': 'unknown repository',
    'title.main': 'You found a repo.',
    'title.name': 'The build is broken.',
    'title.lede':
      'There are four bugs in it. Fix all four and you find out what this is. Not before.',
    'title.start': 'Run the pipeline',
    'title.hint': '4 stages · about 5 minutes · deploy at the end',

    'nav.stage': 'stage',
    'nav.of': '/',
    'ui.continue': 'Next stage →',
    'ui.hint': 'Hint',
    'ui.lang': 'HU',

    'stage.1.name': 'build',
    'stage.1.title': 'The build is broken',
    'stage.1.brief':
      'Someone put a ceiling on something that should not have one. One line — find it and click it.',
    'stage.1.error': 'ERROR: state.isBeating went false. This should be unreachable.',
    'stage.1.wrong': 'That line is innocent. Look again.',
    'stage.1.success': 'Found it. A heart cannot overflow — there is no upper bound.',
    'stage.1.hint': 'Look for the line where a number stops something.',

    'stage.2.name': 'circuit',
    'stage.2.title': 'Close the circuit',
    'stage.2.brief':
      'Four inputs, five gates, one output. Flip the inputs until the heart lights up.',
    'stage.2.wrong': 'The output is still dark.',
    'stage.2.success': 'Circuit closed. The heart is lit.',
    'stage.2.hint':
      'The NOT branch is a decoy: once XOR is true it changes nothing at the OR. The final AND needs both of its inputs.',
    'stage.2.scroll': '→ drag the diagram sideways',
    'stage.2.input.A': 'clk',
    'stage.2.input.B': 'en',
    'stage.2.input.C': 'us',
    'stage.2.input.D': 'now',
    'stage.2.output': 'heart',

    'stage.3.name': 'decode',
    'stage.3.title': 'Incoming transmission',
    'stage.3.brief':
      'The server has been broadcasting the same four bytes for months. 8-bit ASCII. Decode it.',
    'stage.3.placeholder': 'the decoded word...',
    'stage.3.submit': 'Send',
    'stage.3.wrong': 'Not it. Try again.',
    'stage.3.success':
      'That was it. One word I have been quietly broadcasting your way for months.',
    'stage.3.hint': 'ASCII: A = 65 = 01000001. Take it one byte at a time.',
    'stage.3.table': 'ASCII table',

    'stage.4.name': 'merge',
    'stage.4.title': 'Merge conflict',
    'stage.4.brief':
      'Two branches both touched the same file. For each conflict, decide which line survives.',
    'stage.4.ours': 'borbala',
    'stage.4.theirs': 'daniel',
    'stage.4.both': 'both',
    'stage.4.wrong': 'It does not compile. Something is missing from it.',
    'stage.4.success': 'Conflict resolved. Turns out there was nothing to choose between.',
    'stage.4.hint': 'What if neither side has to go?',
    'stage.4.resolve': 'Merge',

    'deploy.title': 'Deploy',
    'deploy.line.1': '$ git add .',
    'deploy.line.2': '$ git commit -m "fix: all 4 bugs resolved"',
    'deploy.line.3': '$ git push origin forever',
    'deploy.line.4': 'Running build...',
    'deploy.line.5': 'Compiled successfully.',
    'deploy.line.6': 'Deploying to production...',
    'deploy.line.7': '✓ Deployment live.',

    'finale.kicker': 'deployment successful',
    'finale.title': 'Happy name day, Dániel!',
    'finale.p1':
      'I know a web app is a deeply geeky name day present. But you are the one person I am certain will read the source too.',
    'finale.p2':
      'So here it is, in writing and under version control: you are my favourite project. No technical debt, not a single TODO, and I never want to refactor you.',
    'finale.p3':
      'Thank you for the mornings, for the long walks with the dog, and for making every bug feel solvable.',
    'finale.signature': 'I love you — Borbála',
    'finale.stat.commits': 'commits',
    'finale.stat.commits.value': '∞',
    'finale.stat.bugs': 'open bugs',
    'finale.stat.bugs.value': '0',
    'finale.stat.uptime': 'uptime',
    'finale.stat.uptime.value': '100%',
    'finale.replay': 'Replay',
    'finale.footer': 'built with ♥ and zero frameworks',
  },
};

export function createTranslator(language) {
  const dictionary = STRINGS[language] ?? STRINGS[DEFAULT_LANGUAGE];
  return function t(key) {
    if (!(key in dictionary)) {
      throw new Error(`Missing translation: ${language}.${key}`);
    }
    return dictionary[key];
  };
}
