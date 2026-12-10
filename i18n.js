const I18N = {
  en: {
    'nav.screens': 'Screens',
    'nav.trailer': 'Trailer',
    'nav.crew': 'Crew',
    'nav.demo': 'Try the demo',
    'hero.tag': 'A chaotic 2.5D couch co-op where two beavers ruin... er, run a summer campsite. Gather materials, patch up the place, and keep every guest smiling.',
    'hero.updates': 'Get camp updates',
    'hero.trailer': 'Watch the trailer',
    'screens.title': 'A Look Around Camp',
    'screens.intro': 'A few snapshots from around the site.',
    'trailer.title': 'Watch the Chaos Unfold...',
    'crew.title': "Who's Behind the Dam",
    'crew.intro': 'Made by five students. Let us introduce ourselves!',
    'role.tereza': 'Lead design, art direction, environment art',
    'role.vojtech-k': 'Programming, music & sound design',
    'role.alzbeta': 'Gameplay & UI programming',
    'role.vojtech-g': 'Graphics programming',
    'role.eliska': 'Character art & animation'
  },
  cs: {
    'nav.screens': 'Ukázky',
    'nav.trailer': 'Trailer',
    'nav.crew': 'Tým',
    'nav.demo': 'Vyzkoušet demo',
    'hero.tag': 'Chaotická 2.5D kooperativní hra, kde dva bobři provozují kemp. Sbírejte materiál, opravujte místo a udržte každého hosta v dobré náladě.',
    'hero.updates': 'Novinky z kempu',
    'hero.trailer': 'Pustit trailer',
    'screens.title': 'Rozhlédněte se po kempu',
    'screens.intro': 'Pár momentek z kempu.',
    'trailer.title': 'Sledujte, jak chaos propuká...',
    'crew.title': 'Kdo stojí za přehradou',
    'crew.intro': 'Vytvořilo pět studentů. Pojďme se představit!',
    'role.tereza': 'Hlavní design, umělecké vedení, prostředí',
    'role.vojtech-k': 'Programování, hudba a zvuk',
    'role.alzbeta': 'Programování herních mechanik a UI',
    'role.vojtech-g': 'Grafické programování',
    'role.eliska': 'Postavy a animace'
  },
  sk: {
    'nav.screens': 'Ukážky',
    'nav.trailer': 'Trailer',
    'nav.crew': 'Tím',
    'nav.demo': 'Vyskúšať  demo',
    'hero.tag': 'Chaotická 2.5D kooperatívna hra, kde dva bobry kemp prevádzkujú kemp. Zbierajte materiál, opravujte miesto a udržte každého hosta v dobrej nálade.',
    'hero.updates': 'Novinky z kempu',
    'hero.trailer': 'Pustiť trailer',
    'screens.title': 'Pozrite sa po kempe',
    'screens.intro': 'Pár momentiek z kempu.',
    'trailer.title': 'Sledujte, ako chaos vypuká...',
    'crew.title': 'Kdo stojí za priehradou',
    'crew.intro': 'Vytvorilo peť študentov. Poďme sa predstaviť!',
    'role.tereza': 'Hlavný design, umelecké vedenie, prostredie',
    'role.vojtech-k': 'Programovanie, hudba a zvuk',
    'role.alzbeta': 'Programovanie herných mechaník a UI',
    'role.vojtech-g': 'Grafické programovanie',
    'role.eliska': 'Postavy a animácie'
  }
};

(function () {
  const buttons = document.querySelectorAll('.lang-btn');
  const fallback = navigator.language.toLowerCase().startsWith('cs') ? 'cs' : 'en';

  function getSaved() {
    try { return localStorage.getItem('lang'); } catch (e) { return null; }
  }

  function setLang(lang) {
    if (!I18N[lang]) lang = 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const text = I18N[lang][el.dataset.i18n];
      if (text) el.textContent = text;
    });
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  buttons.forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  setLang(getSaved() || fallback);
})();