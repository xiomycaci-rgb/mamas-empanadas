(() => {
  'use strict';

  /* ---------- Textos EN / FI ---------- */
  const I18N = {
    en: {
      'nav.empanadas': 'Empanadas',
      'nav.local': 'Empanadas & Wine',
      'nav.catering': 'Catering',
      'nav.visit': 'Visit',
      'vegan': 'Vegan Mode',
      'hero.title': 'Handmade Argentine empanadas & wine in Kallio',
      'hero.sub': 'Family recipes, baked fresh daily. Dine in at our cosy wine bar or order catering across Helsinki.',
      'hero.cta1': 'See the empanadas',
      'hero.cta2': 'Catering & Boxes',
      'hero.bubble': 'Handmade every day',
      'hero.stamp': 'Kallio · Freshly baked',
      'intro.skip': 'Skip →',
      'man.title': 'What are empanadas?',
      'man.body': '“Golden baked pastries folded by hand around rich savoury fillings. Argentine family recipes made fresh every day in Kallio.”',
      'u1': 'Our classic beef & olive recipe, baked crisp!',
      'u2': 'Pairs amazingly with a glass of white wine!',
      'u3': 'Broccoli, spinach & feta, Greek inspired!',
      'u4': '100% plant-based Andean sweet corn & coconut!',
      'u5': 'Save room for our Basque cheesecake & alfajores!',
      'emp.title': 'The empanadas',
      'emp.lead': 'Four shapes, so you always know which one you’re holding.',
      'd1.desc': 'The house classic, folded by hand and sealed with a braided edge.',
      'd2.desc': 'Four cheeses in a round, golden little pie.',
      'd3.desc': 'The green one, twisted into a ring.',
      'd4.desc': 'Sweet corn humita folded into a square. Fully plant-based.',
      'tag': 'Plant-based',
      'sweet.title': 'Something sweet',
      's1.desc': 'Rich and creamy with a lightly caramelized top, served with seasonal jam.',
      's2.desc': 'Espresso-soaked ladyfingers layered with mascarpone and cocoa.',
      's3.desc': 'Argentine cookie filled with sweet and creamy dulce de leche.',
      's4.desc': 'Argentine chocolate cookie filled with sweet and creamy dulce de leche, covered with chocolate.',
      'local.title': 'Empanadas & Wine',
      'local.p1': 'Step into the orange room on Vaasankatu. The menu hangs on the wall, the empanadas are made by hand, and there’s wine to go with them.',
      'local.p2': 'Come for a quick bite after work or stay for a glass. Kallio is right outside the door.',
      'local.note': 'cheers',
      'local.cta': 'Find us',
      'vinos.f.all': 'All',
      'vinos.f.house': 'House (6 €)',
      'vinos.f.rw': 'Red & White',
      'vinos.f.ro': 'Rosé & Orange',
      'vinos.f.snack': 'Bar Snacks',
      'vinos.foot': 'Tap a wine for a pairing',
      'pair.tr': 'Perfect match for Tradicional',
      'pair.qq': 'Pairs great with Quatro Quesos',
      'pair.vd': 'Fresh with Verde',
      'pair.sn1': 'Nibble while the empanadas bake',
      'pair.sn2': 'Lovely next to Quatro Quesos',
      'pair.sn3': 'Perfect alongside any empanada',
      'vinos.inv.title': 'Step into the orange room on Vaasankatu',
      'vinos.inv.body': 'Natural wines, house pours from 6 € and bar snacks to share alongside handmade empanadas. Walk-ins always welcome.',
      'vinos.inv.cta': 'Find us in Kallio',
      'story.kicker': 'THE STORY BEHIND MAMA’S',
      'story.label': 'From Argentina to Kallio',
      'story.b1': 'People always ask who ‘Mama’ is...',
      'story.b2': 'It started in my mother’s kitchen in Argentina, folding empanadas by hand every Sunday.',
      'story.b3': 'When I moved to Helsinki, I missed that smell of warm dough, sweet corn and good wine.',
      'story.b4': 'So we opened our little orange room in Kallio. Same family recipes, baked fresh every morning.',
      'cat.title': 'Catering & Boxes',
      'cat.lead': 'Empanadas for office lunches, launches and parties anywhere in Helsinki. Handmade and easy to share.',
      'cat.f1.t': 'Office lunches',
      'cat.f1.d': 'A tray for the team, with a vegan option for everyone who needs one.',
      'cat.f2.t': 'Events & parties',
      'cat.f2.d': 'Platters for launches, birthdays and gatherings of any size.',
      'cat.f3.t': 'Boxes to go',
      'cat.f3.d': 'Ready-to-share boxes, simple to carry and serve.',
      'plan.title': 'Plan your order',
      'plan.guests': 'Guests',
      'plan.occ': 'Occasion',
      'plan.snack': 'Snacks',
      'plan.meal': 'Full meal',
      'plan.vegan': 'Vegan guests',
      'plan.total': 'About {n} empanadas',
      'plan.veg': '{v} of them Humita Vegan',
      'plan.novegan': 'No vegan guests added',
      'plan.hint': 'A rough guide. We confirm the real numbers when you call.',
      'plan.call': 'Call',
      'plan.copy': 'Copy my request',
      'plan.copied': 'Copied!',
      'plan.req': 'Hi Mama’s! I’d like a catering quote: {g} guests, {o}, about {n} empanadas{v}.',
      'plan.req.vegan': ' ({v} Humita Vegan)',
      'visit.title': 'Come by',
      'visit.maps': 'Open in Maps',
      'dock.cta': 'Catering'
    },
    fi: {
      'nav.empanadas': 'Empanadat',
      'nav.local': 'Empanadas & Wine',
      'nav.catering': 'Catering',
      'nav.visit': 'Käy meillä',
      'vegan': 'Vegaanitila',
      'hero.title': 'Käsintehtyjä argentiinalaisia empanadoja ja viiniä Kalliossa',
      'hero.sub': 'Perhereseptejä, leivottuna tuoreeksi joka päivä. Nauti viinibaarissamme tai tilaa catering ympäri Helsinkiä.',
      'hero.cta1': 'Katso empanadat',
      'hero.cta2': 'Catering ja boxit',
      'hero.bubble': 'Käsintehtyä joka päivä',
      'hero.stamp': 'Kallio · Vastaleivottua',
      'intro.skip': 'Ohita →',
      'man.title': 'Mitä ovat empanadat?',
      'man.body': '“Kullanruskeiksi paistettuja leivonnaisia, käsin taiteltuja täyteläisten suolaisten täytteiden ympärille. Argentiinalaisia perhereseptejä, tehtyinä tuoreina joka päivä Kalliossa.”',
      'u1': 'Klassinen naudanliha ja oliivi, paistettu rapeaksi!',
      'u2': 'Sopii mahtavasti lasilliseen valkoviiniä!',
      'u3': 'Parsakaalia, pinaattia ja fetaa, kreikkalaisvaikutteinen!',
      'u4': '100 % kasvipohjaista andien makeaa maissia ja kookosta!',
      'u5': 'Jätä tilaa baskijuustokakulle ja alfajoreille!',
      'emp.title': 'Empanadat',
      'emp.lead': 'Neljä muotoa, joten tiedät aina, mikä on kädessäsi.',
      'd1.desc': 'Talon klassikko, käsin taiteltu ja kiinni punotulla reunalla.',
      'd2.desc': 'Neljä juustoa pyöreässä, kultaisessa pikkupiirakassa.',
      'd3.desc': 'Vihreä, renkaaksi kierretty empanada.',
      'd4.desc': 'Makeaa maissia sisältävä humita neliöksi taiteltuna. Täysin kasvipohjainen.',
      'tag': 'Kasvipohjainen',
      'sweet.title': 'Jotain makeaa',
      's1.desc': 'Täyteläinen ja kermainen, kevyesti karamellisoitu pinta. Tarjoillaan kausihillon kanssa.',
      's2.desc': 'Espressoon kastettuja savoiardi-keksejä kerrostettuna mascarponen ja kaakaon kanssa.',
      's3.desc': 'Argentiinalainen keksi, jonka välissä makeaa ja kermaista dulce de lechea.',
      's4.desc': 'Argentiinalainen suklaakeksi, jonka välissä makeaa ja kermaista dulce de lechea. Suklaakuorrutteella.',
      'local.title': 'Empanadas & Wine',
      'local.p1': 'Astu oranssiin huoneeseen Vaasankadulla. Menu roikkuu seinällä, empanadat tehdään käsin ja viini kuuluu asiaan.',
      'local.p2': 'Tule pikaiselle haukkaukselle työpäivän jälkeen tai jää lasilliselle. Kallio on heti oven takana.',
      'local.note': 'kippis',
      'local.cta': 'Löydä meille',
      'vinos.f.all': 'Kaikki',
      'vinos.f.house': 'Talon viinit (6 €)',
      'vinos.f.rw': 'Puna- ja valkoviinit',
      'vinos.f.ro': 'Rosé ja oranssi',
      'vinos.f.snack': 'Naposteltavaa',
      'vinos.foot': 'Napauta viiniä ja näe sopiva pari',
      'pair.tr': 'Täydellinen pari Tradicionalille',
      'pair.qq': 'Sopii hienosti Quatro Quesosin kanssa',
      'pair.vd': 'Raikas Verden kanssa',
      'pair.sn1': 'Näpräile, kun empanadat paistuvat',
      'pair.sn2': 'Ihana Quatro Quesosin vierellä',
      'pair.sn3': 'Sopii jokaisen empanadan kanssa',
      'vinos.inv.title': 'Astu oranssiin huoneeseen Vaasankadulla',
      'vinos.inv.body': 'Luonnonviinejä, talon laseja 6 eurosta ja naposteltavaa jaettavaksi käsintehtyjen empanadojen kanssa. Kävelijät aina tervetulleita.',
      'vinos.inv.cta': 'Löydä meille Kalliossa',
      'story.kicker': 'MAMA’S-TARINA',
      'story.label': 'Argentiinasta Kallioon',
      'story.b1': 'Ihmiset kysyvät aina, kuka se ‘Mama’ oikein on...',
      'story.b2': 'Kaikki alkoi äitini keittiöstä Argentiinassa, jossa taittelimme empanadoja käsin joka sunnuntai.',
      'story.b3': 'Kun muutin Helsinkiin, kaipasin lämpimän taikinan, makean maissin ja hyvän viinin tuoksua.',
      'story.b4': 'Niinpä avasimme pienen oranssin huoneemme Kallioon. Samat perhereseptit, paistettuna tuoreeltaan joka aamu.',
      'cat.title': 'Catering ja boxit',
      'cat.lead': 'Empanadoja toimistolounaille, julkaisuihin ja juhliin kaikkialle Helsinkiin. Käsintehtyjä ja helppo jakaa.',
      'cat.f1.t': 'Toimistolounaat',
      'cat.f1.d': 'Vati tiimille, ja vegaaninen vaihtoehto kaikille, jotka sitä tarvitsevat.',
      'cat.f2.t': 'Tapahtumat ja juhlat',
      'cat.f2.d': 'Tarjoiluvadit julkaisuihin, syntymäpäiville ja kaiken kokoisiin kokoontumisiin.',
      'cat.f3.t': 'Boxit mukaan',
      'cat.f3.d': 'Jaettavaksi valmiit boxit, helppo kantaa ja tarjoilla.',
      'plan.title': 'Suunnittele tilauksesi',
      'plan.guests': 'Vieraita',
      'plan.occ': 'Tilaisuus',
      'plan.snack': 'Pikku purtavaa',
      'plan.meal': 'Koko ateria',
      'plan.vegan': 'Vegaanivieraita',
      'plan.total': 'Noin {n} empanadaa',
      'plan.veg': 'joista {v} Humita Vegan',
      'plan.novegan': 'Ei vegaanivieraita',
      'plan.hint': 'Suuntaa antava arvio. Varmistamme tarkat määrät puhelussa.',
      'plan.call': 'Soita',
      'plan.copy': 'Kopioi pyyntöni',
      'plan.copied': 'Kopioitu!',
      'plan.req': 'Hei Mama’s! Haluaisin tarjouksen cateringista: {g} vierasta, {o}, noin {n} empanadaa{v}.',
      'plan.req.vegan': ' (joista {v} Humita Vegan)',
      'visit.title': 'Tule käymään',
      'visit.maps': 'Avaa kartassa',
      'dock.cta': 'Catering'
    }
  };

  const root = document.documentElement;
  let lang = 'en';

  /* ---------- Tiempos de la apertura (segundos) ----------
     0–1.7 el neón chisporrotea y queda encendido · 1.7–2.4 se disuelve sobre el Hero · salón en penumbra .25 s · el foquito se enciende a 2.35 s ---------- */
  const INTRO = { neon: 2.7, fade: 0.4, dim: 0.25 };
  root.style.setProperty('--t-lit', (INTRO.neon + INTRO.fade + INTRO.dim).toFixed(2) + 's');

  /* ---------- Hero: la coreografía arranca cuando cargan las imágenes ---------- */
  (function startHero() {
    const heroEl = document.querySelector('.hero');
    if (!heroEl) return;
    let started = false;
    const go = () => { if (!started) { started = true; heroEl.classList.add('is-play'); document.documentElement.classList.add('is-lit'); } };
    const waits = [...heroEl.querySelectorAll('img')].map((img) =>
      img.complete ? Promise.resolve() : new Promise((r) => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); })
    );
    waits.push(new Promise((r) => { const w = new Image(); w.onload = w.onerror = r; w.src = 'assets/hero/wall.jpg'; }));
    Promise.all(waits).then(go);
    setTimeout(go, 1200); // nunca dejamos la página en penumbra
  })();

  /* ---------- Hero: parallax (ratón y scroll) ---------- */
  (function heroMotion() {
    const heroEl = document.querySelector('.hero');
    if (!heroEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let mx = 0, my = 0, sy = 0, raf = 0;
    const apply = () => {
      raf = 0;
      heroEl.style.setProperty('--mx', mx.toFixed(3));
      heroEl.style.setProperty('--my', my.toFixed(3));
      heroEl.style.setProperty('--sy', sy.toFixed(3));
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(apply); };
    heroEl.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = heroEl.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      my = ((e.clientY - r.top) / r.height - 0.5) * 2;
      queue();
    });
    heroEl.addEventListener('pointerleave', () => { mx = my = 0; queue(); });
    window.addEventListener('scroll', () => { sy = Math.min(1, Math.max(0, window.scrollY / heroEl.offsetHeight)); queue(); }, { passive: true });
  })();

  /* ---------- Modo grabación: ?reel=1 salta el encendido; la tecla R lo repite desde cero ---------- */
  (function reelMode() {
    const htmlEl = document.documentElement;
    const skip = document.querySelector('.intro-skip');
    if (skip) skip.addEventListener('click', () => htmlEl.classList.add('is-skipped'));   // salta la intro al instante
    document.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() !== 'r' || e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target;
      if (el && (/^(input|textarea|select)$/i.test(el.tagName) || el.isContentEditable)) return;
      window.scrollTo(0, 0);
      htmlEl.classList.remove('is-reel', 'is-skipped');
      htmlEl.classList.add('anim-reset');
      void htmlEl.offsetWidth;               // cancela las animaciones…
      htmlEl.classList.remove('anim-reset'); // …y se reinician desde 0.0 s
    });
  })();

  const t = (key, vars = {}) => {
    let s = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
    for (const k in vars) s = s.replace('{' + k + '}', vars[k]);
    return s;
  };

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } }
  };

  /* ---------- Idioma ---------- */
  function applyLang(next) {
    lang = next;
    root.lang = next;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[lang][key] !== undefined) el.textContent = I18N[lang][key];
    });
    document.querySelectorAll('[data-lang]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.lang === next));
    });
    document.title = next === 'fi'
      ? 'Mama’s Empanadas · Käsintehdyt argentiinalaiset empanadat ja viini Helsingissä'
      : 'Mama’s Empanadas · Handmade Argentine Empanadas & Wine in Helsinki';
    store.set('mamas-lang', next);
    renderPlanner();
    if (window.__buildManifesto) window.__buildManifesto();
    if (window.__uritoRefresh) window.__uritoRefresh();
  }

  document.querySelectorAll('[data-lang]').forEach((b) =>
    b.addEventListener('click', () => applyLang(b.dataset.lang))
  );

  /* ---------- Vegan Mode ---------- */
  const veganBtns = document.querySelectorAll('[data-vegan-toggle]');
  function setVegan(on) {
    root.dataset.vegan = on ? 'on' : 'off';
    veganBtns.forEach((b) => b.setAttribute('aria-checked', String(on)));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = '#E8781C';
  }
  veganBtns.forEach((b) =>
    b.addEventListener('click', () => setVegan(root.dataset.vegan !== 'on'))
  );

  /* ---------- Header y barra flotante ---------- */
  const header = document.getElementById('header');
  const dock = document.getElementById('dock');
  const hero = document.querySelector('.hero');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ---------- Pizarra de vinos: filtros, maridaje al pasar/tocar, subrayado a tiza ---------- */
  (function chalkboard() {
    const board = document.getElementById('chalkboard');
    if (!board) return;
    const groups = [...board.querySelectorAll('.cg')];
    const cols = [...board.querySelectorAll('.cb-col')];
    const rows = [...board.querySelectorAll('.cw')];
    const touch = window.matchMedia('(hover: none)').matches;
    const setOn = (li, on) => { li.classList.toggle('is-on', on); li.querySelector('.cw-row').setAttribute('aria-expanded', String(on)); };
    const closeAll = (except) => rows.forEach((li) => { if (li !== except) setOn(li, false); });
    rows.forEach((li) => {
      const btn = li.querySelector('.cw-row');
      btn.addEventListener('click', () => { if (!touch) return; const on = !li.classList.contains('is-on'); closeAll(li); setOn(li, on); });
      if (!touch) {
        li.addEventListener('pointerenter', () => { closeAll(li); setOn(li, true); });
        li.addEventListener('pointerleave', () => setOn(li, false));
      }
      btn.addEventListener('focus', () => { if (btn.matches(':focus-visible')) { closeAll(li); setOn(li, true); } });
      btn.addEventListener('blur', () => setOn(li, false));
    });
    document.querySelectorAll('.vf').forEach((b) => b.addEventListener('click', () => {
      const f = b.dataset.f;
      document.querySelectorAll('.vf').forEach((x) => { const on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
      closeAll();
      groups.forEach((g) => { const show = f === 'all' || g.dataset.g === f; g.hidden = !show; if (show) { g.classList.remove('cg-in'); void g.offsetWidth; g.classList.add('cg-in'); } });
      cols.forEach((c) => { c.hidden = !c.querySelector('.cg:not([hidden])'); });
    }));
    const seen = () => board.classList.add('is-in');
    if (reduceMotion || !('IntersectionObserver' in window)) seen();
    else { const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { seen(); io.disconnect(); } }, { threshold: 0.25 }); io.observe(board); }
  })();

  /* ---------- Historia: la postal rebota y cada globo aparece con rebote y se «escribe» (0.8 s) uno tras otro ---------- */
  (function story() {
    const el = document.getElementById('story');
    if (!el) return;
    const bubs = [...el.querySelectorAll('.bub')];
    const showAll = () => { el.classList.add('is-in'); bubs.forEach((b) => b.classList.add('is-shown')); };
    if (reduceMotion || !('IntersectionObserver' in window)) { showAll(); return; }
    const TYPE = 800, GAP = 350, POP = 200;
    const typeIn = (p, done) => {
      const words = p.textContent.split(/(\s+)/);
      p.textContent = '';
      const chars = [];
      words.forEach((w) => {
        if (/^\s+$/.test(w)) { p.appendChild(document.createTextNode(' ')); return; }
        const sw = document.createElement('span'); sw.className = 'tw-w';
        [...w].forEach((ch) => { const c = document.createElement('span'); c.className = 'tw-c'; c.textContent = ch; sw.appendChild(c); chars.push(c); });
        p.appendChild(sw);
      });
      const t0 = performance.now();
      const step = (now) => {
        const n = Math.min(chars.length, Math.ceil(((now - t0) / TYPE) * chars.length));
        for (let i = 0; i < n; i++) chars[i].classList.add('on');
        if (n < chars.length) requestAnimationFrame(step); else done();
      };
      requestAnimationFrame(step);
    };
    const play = () => {
      el.classList.add('is-in');
      let i = 0;
      const next = () => {
        const b = bubs[i++];
        if (!b) return;
        b.classList.add('is-shown');
        setTimeout(() => typeIn(b.querySelector('p'), () => setTimeout(next, GAP)), POP);
      };
      setTimeout(next, 600);          /* primero la postal (0.55 s) */
    };
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { play(); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
  })();

  function onScroll() {
    const past = hero.getBoundingClientRect().bottom < 120;
    header.classList.toggle('is-scrolled', window.scrollY > 12);   // fondo crema sólido en cuanto se hace scroll
    dock.classList.toggle('is-visible', past);
    dock.setAttribute('aria-hidden', String(!past));
    dock.querySelectorAll('button, a').forEach((el) => (el.tabIndex = past ? 0 : -1));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ---------- Planificador de catering ---------- */
  const guests = document.getElementById('guests');
  const guestsOut = document.getElementById('guestsOut');
  const vInput = document.getElementById('veganGuests');
  const resTotal = document.getElementById('resTotal');
  const resVegan = document.getElementById('resVegan');

  const occ = () => Number(document.querySelector('input[name="occ"]:checked').value);
  const occLabel = () => document.querySelector('input[name="occ"]:checked + span').textContent.toLowerCase();

  function calc() {
    const g = Number(guests.value);
    let v = Math.max(0, Math.min(g, Number(vInput.value) || 0));
    const per = occ();
    return { g, v, per, total: g * per, vegan: v * per };
  }

  function renderPlanner() {
    const g = Number(guests.value);
    vInput.max = g;
    if (Number(vInput.value) > g) vInput.value = g;
    const c = calc();
    guestsOut.textContent = c.g;
    resTotal.textContent = t('plan.total', { n: c.total });
    resVegan.textContent = c.v > 0 ? t('plan.veg', { v: c.vegan }) : t('plan.novegan');
  }

  guests.addEventListener('input', renderPlanner);
  vInput.addEventListener('input', renderPlanner);
  document.querySelectorAll('input[name="occ"]').forEach((r) => r.addEventListener('change', renderPlanner));
  document.getElementById('vMinus').addEventListener('click', () => { vInput.value = Math.max(0, Number(vInput.value) - 1); renderPlanner(); });
  document.getElementById('vPlus').addEventListener('click', () => { vInput.value = Math.min(Number(guests.value), Number(vInput.value) + 1); renderPlanner(); });

  const copyBtn = document.getElementById('copyReq');
  copyBtn.addEventListener('click', async () => {
    const c = calc();
    const text = t('plan.req', {
      g: c.g,
      o: occLabel(),
      n: c.total,
      v: c.v > 0 ? t('plan.req.vegan', { v: c.vegan }) : ''
    });
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (err) { /* nada */ }
      ta.remove();
    }
    copyBtn.textContent = t('plan.copied');
    setTimeout(() => (copyBtn.textContent = t('plan.copy')), 1800);
  });

  /* ---------- Menú: el cartel crema queda ENROLLADO hasta que el usuario baja a verlo ----------
     se abre solo si window.scrollY > 150 Y el borde superior del cartel entra en el 70 % visible de la ventana; sin temporizadores */
  const menuHang = document.getElementById('menuHang');
  if (menuHang) {
    const open = () => { menuHang.classList.add('is-in'); window.removeEventListener('scroll', check); window.removeEventListener('resize', check); };
    const check = () => {
      if (menuHang.classList.contains('is-in')) return;
      if (window.scrollY > 150 && menuHang.getBoundingClientRect().top < window.innerHeight * 0.7) open();
    };
    if (reduceMotion) open();
    else { window.addEventListener('scroll', check, { passive: true }); window.addEventListener('resize', check); check(); }
  }

  /* ---------- Manifiesto: las palabras se iluminan (crema .25 → sólido) de izquierda a derecha al bajar ---------- */
  (function manifesto() {
    const body = document.getElementById('manBody');
    if (!body) return;
    let words = [];
    const calc = () => {
      if (reduceMotion) { words.forEach((w) => (w.style.opacity = 1)); return; }
      const r = body.getBoundingClientRect(), vh = window.innerHeight;
      // 0 cuando el bloque entra por abajo (78 % de la altura) → 1 cuando su final llega al 42 %
      const p = Math.min(1, Math.max(0, (vh * 0.78 - r.top) / (r.height + vh * 0.36)));
      const n = words.length, soft = 3;
      words.forEach((w, i) => { w.style.opacity = (0.25 + 0.75 * Math.min(1, Math.max(0, (p * (n + soft) - i) / soft))).toFixed(3); });
    };
    window.__buildManifesto = () => {
      const txt = t('man.body');
      body.textContent = '';
      words = txt.split(/\s+/).map((s, i, a) => {
        const w = document.createElement('span'); w.className = 'w'; w.textContent = s;
        body.appendChild(w); if (i < a.length - 1) body.appendChild(document.createTextNode(' '));
        return w;
      });
      calc();
    };
    window.addEventListener('scroll', calc, { passive: true });
    window.addEventListener('resize', calc);
  })();

  /* ---------- UN solo Urito: sigue el scroll en tiempo real (rAF) y se coloca en la fila más cercana al centro de la ventana ---------- */
  (function uritoZigzag() {
    const hang = document.getElementById('menuHang'), fig = document.getElementById('urito'), bubble = document.getElementById('uritoBubble');
    if (!hang || !fig || !bubble) return;
    const dishes = [...hang.querySelectorAll('.dish')];
    const sweetsTitle = hang.querySelector('.sweets-title');
    const rows = sweetsTitle ? [...dishes, sweetsTitle] : dishes;     // 5 filas: Tradicional, Quatro Quesos, Verde, Humita Vegan, Something sweet
    const desktop = window.matchMedia('(min-width: 900px)');
    let cur = -1, placed = false, swapT = 0, ready = reduceMotion;
    const setText = (i) => { bubble.textContent = t('u' + (i + 1)); };
    window.__uritoRefresh = () => { if (cur >= 0) setText(cur); };
    // cada empanada se «descubre» al entrar en pantalla (se mide en cada frame, nunca se salta ninguna)
    const seen = new Set(); let lastAt = 0;
    const reveal = (d) => {
      if (seen.has(d)) return; seen.add(d);
      const now = performance.now(); lastAt = Math.max(now, lastAt + 130);
      setTimeout(() => d.classList.add('is-seen'), reduceMotion ? 0 : lastAt - now);
    };
    function update() {
      const vh = window.innerHeight;
      if (hang.classList.contains('is-in') && ready) dishes.forEach((d) => { const r = d.getBoundingClientRect(); if (r.top < vh * 0.88 && r.bottom > vh * 0.08) reveal(d); });
      if (!ready || !desktop.matches) { fig.classList.remove('is-on'); return; }
      const hr = hang.getBoundingClientRect();
      if (hr.bottom < vh * 0.32 || hr.top > vh) { fig.classList.remove('is-on'); return; }       // se desvanece al salir de la pizarra
      // fila activa = la más cercana al centro de la ventana
      let best = 0, bd = Infinity;
      rows.forEach((r, i) => { const b = r.getBoundingClientRect(); const d = Math.abs(b.top + b.height / 2 - vh * 0.5); if (d < bd) { bd = d; best = i; } });
      const rr = rows[best].getBoundingClientRect();
      const top = rr.top - hr.top + rr.height / 2 - fig.offsetHeight * 0.62;
      if (!placed) { fig.style.transition = 'none'; fig.style.top = top.toFixed(1) + 'px'; void fig.offsetWidth; fig.style.transition = ''; placed = true; }
      else fig.style.top = top.toFixed(1) + 'px';
      if (best !== cur) {
        const first = cur < 0; cur = best;
        fig.classList.toggle('urito--l', best % 2 === 0);
        fig.classList.toggle('urito--r', best % 2 === 1);
        fig.classList.toggle('urito--vegan', best === 3);
        if (first) setText(best);
        else { bubble.classList.add('is-swap'); clearTimeout(swapT); swapT = setTimeout(() => { setText(cur); bubble.classList.remove('is-swap'); }, 160); }
      }
      fig.classList.add('is-on');
    }
    let raf = 0;
    const q = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
    window.addEventListener('scroll', q, { passive: true });
    window.addEventListener('resize', q);
    if ('ResizeObserver' in window) new ResizeObserver(q).observe(hang);
    // la pizarra tarda ~1.5 s en desplegarse: justo después empiezan las entradas y Urito
    const arm = () => setTimeout(() => { ready = true; q(); }, reduceMotion ? 0 : 1300);
    if (hang.classList.contains('is-in')) arm();
    else new MutationObserver((m, o) => { if (hang.classList.contains('is-in')) { o.disconnect(); arm(); } }).observe(hang, { attributes: true, attributeFilter: ['class'] });
    if (!('IntersectionObserver' in window)) dishes.forEach((d) => d.classList.add('is-seen'));
  })();

  /* ---------- Inicio ---------- */
  const saved = store.get('mamas-lang');
  const guess = (navigator.language || 'en').toLowerCase().startsWith('fi') ? 'fi' : 'en';
  applyLang(saved === 'fi' || saved === 'en' ? saved : guess);
  onScroll();
})();
