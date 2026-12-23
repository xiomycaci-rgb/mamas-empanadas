/* Ask Urito · asistente virtual flotante (Mama's Empanadas)
   Sin servidor: respuestas guiadas con los datos reales del negocio (EN / FI según el selector del sitio). */
(function () {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const MAPS = 'https://www.google.com/maps/search/?api=1&query=Mama%27s+Empanadas+Vaasankatu+11+Helsinki';
  const L = () => (root.lang === 'fi' ? 'fi' : 'en');

  /* ---------------- textos ---------------- */
  const UI = {
    en: {
      launcher: 'Ask Urito', sub: 'Mama’s Empanadas · Kallio', close: 'Close chat', ph: 'Type your question…', send: 'Send',
      hello: '¡Hola! Soy Urito 👋 Fresh empanadas, natural wine or catering in Kallio — how can I help you today?',
      chips: ['🥟 Recommend empanadas', '🍷 Wine pairing', '📦 Boxes & Catering', '📍 Hours & Book a Table'],
      typing: 'Urito is typing'
    },
    fi: {
      launcher: 'Kysy Uritolta', sub: 'Mama’s Empanadas · Kallio', close: 'Sulje chat', ph: 'Kirjoita kysymyksesi…', send: 'Lähetä',
      hello: '¡Hola! Olen Urito 👋 Tuoreita empanadoja, luonnonviiniä tai cateringia Kalliossa – miten voin auttaa tänään?',
      chips: ['🥟 Suosittele empanadoja', '🍷 Viinisuositus', '📦 Boxit & catering', '📍 Aukioloajat & pöytävaraus'],
      typing: 'Urito kirjoittaa'
    }
  };
  const ACT = {
    en: { box: 'Build my box ↓', catering: 'Plan my catering ↓', table: 'Book a table ↓', maps: 'Open in Google Maps' },
    fi: { box: 'Kokoa boxini ↓', catering: 'Suunnittele cateringini ↓', table: 'Varaa pöytä ↓', maps: 'Avaa Google Mapsissa' }
  };
  const FL = { trad: 'Tradicional', quatro: 'Quatro Quesos', verde: 'Verde', humita: 'Humita Vegan' };
  const FOLLOW = {
    en: { rec: ['🍷 Wine pairing', '📦 Boxes & Catering', '🍰 Desserts'], pair: ['🥟 Recommend empanadas', '📦 Boxes & Catering', '📍 Hours & Book a Table'], boxes: ['🥟 Recommend empanadas', '🍷 Wine pairing', '📍 Hours & Book a Table'], hours: ['🥟 Recommend empanadas', '🍷 Wine pairing', '📦 Boxes & Catering'], sweet: ['🍷 Wine pairing', '📦 Boxes & Catering'], all: ['🥟 Recommend empanadas', '🍷 Wine pairing', '📦 Boxes & Catering', '📍 Hours & Book a Table'] },
    fi: { rec: ['🍷 Viinisuositus', '📦 Boxit & catering', '🍰 Jälkiruoat'], pair: ['🥟 Suosittele empanadoja', '📦 Boxit & catering', '📍 Aukioloajat & pöytävaraus'], boxes: ['🥟 Suosittele empanadoja', '🍷 Viinisuositus', '📍 Aukioloajat & pöytävaraus'], hours: ['🥟 Suosittele empanadoja', '🍷 Viinisuositus', '📦 Boxit & catering'], sweet: ['🍷 Viinisuositus', '📦 Boxit & catering'], all: ['🥟 Suosittele empanadoja', '🍷 Viinisuositus', '📦 Boxit & catering', '📍 Aukioloajat & pöytävaraus'] }
  };
  const R = {
    en: {
      rec: { t: 'Here’s the family lineup, all handmade and baked fresh:\n🥟 Tradicional — braided, beef & olive, our classic.\n🧀 Quatro Quesos — round, four melty cheeses.\n🥬 Verde — baked in a ring, spinach & feta.\n🌽 Humita Vegan — square, sweet corn, 100% plant-based.\n5,50 € each. Can’t decide? A box of 6 is 33 €!', a: ['box'], f: 'rec' },
      wine: { t: 'Our natural wines start at 6 € (house pours, 12cl: red, white or cava). Which empanada are you having? I’ll pick a glass for it 🍷', c: [FL.trad, FL.quatro, FL.verde, FL.humita], f: 'pair' },
      p_trad: { t: 'Tradicional loves a red: try Gatito Loco Rioja Tinto (8 €) or our house Origen Tinto (6 €). Feeling adventurous? L’en Orange (11 €) is a great match too.', f: 'pair' },
      p_quatro: { t: 'Quatro Quesos + bubbles is pure joy: house Cava (6 €) or a crisp Hugel Riesling (9 €). A Petit Gascoon Rosé (6 €) works beautifully too.', f: 'pair' },
      p_verde: { t: 'Verde is fresh, so go white: Gatito Loco Rioja Blanco (8 €) or Blonde By Nature · Natu (11 €). The Mousse bubbles (12 €) are lovely too.', f: 'pair' },
      p_humita: { t: 'Sweet corn loves a fresh glass: Origen Blanco (6 €) or a Cava (6 €). Ask us at the bar which bottles are vegan-friendly.', f: 'pair' },
      boxes: { t: '📦 Boxes: 6 empanadas for 33 € or 12 for 66 € (5,50 € each, minimum 6), with chimichurri, habanero and lemon-yogurt sauces. Pickup at Vaasankatu 11.\n🎉 Catering across Helsinki, Espoo & Vantaa: I suggest 2,5 empanadas per guest, plus fresh salad (30 €), Basque cheesecake (65 €) or tiramisu (55 €). Delivery 25 €, pickup is free. Prices include 13,5 % VAT.', a: ['box', 'catering'], f: 'boxes' },
      hours: { t: '📍 Vaasankatu 11, Kallio — 2 minutes from Sörnäinen metro.\n🕒 Tue–Thu 15:00–21:00 · Fri–Sat 14:00–22:00 · closed Sun–Mon.\nWalk-ins are always welcome, or save your table:', a: ['table', 'maps'], f: 'hours' },
      sweet: { t: 'Something sweet? We have Basque Cheesecake (gluten & lactose free), alcohol-free Tiramisu and Alfajores 🍰. For events: a whole cheesecake is 65 € (serves 12) and a tiramisu 55 € (serves 8).', a: ['catering'], f: 'sweet' },
      vegan: { t: 'Humita Vegan is our square empanada, 100% plant-based, with sweet corn. Add it to your box with the + button 🌽', a: ['box'], f: 'rec' },
      thanks: { t: '¡De nada! See you in Kallio 🧡', f: 'all' },
      hi: { t: '¡Hola! 👋 Tell me what you’re craving and I’ll help.', f: 'all' },
      fall: { t: 'Hmm, I’m not sure I got that 🤔 I can help with empanadas, wine, boxes, catering, hours or booking a table. For anything else, write to urito.moreno@gmail.com.', f: 'all' }
    },
    fi: {
      rec: { t: 'Tässä perheen valikoima, kaikki käsintehtyjä ja tuoreena paistettuja:\n🥟 Tradicional — palmikoitu, naudanliha & oliivi, klassikkomme.\n🧀 Quatro Quesos — pyöreä, neljä sulavaa juustoa.\n🥬 Verde — rengasmuotoinen, pinaatti & feta.\n🌽 Humita Vegan — neliö, makea maissi, 100 % kasvipohjainen.\n5,50 € / kpl. Ei osaa päättää? 6 empanadan box on 33 €!', a: ['box'], f: 'rec' },
      wine: { t: 'Luonnonviinimme alkavat 6 eurosta (talon lasit, 12 cl: punainen, valkoinen tai cava). Mitä empanadaa aiot syödä? Valitsen sille lasin 🍷', c: [FL.trad, FL.quatro, FL.verde, FL.humita], f: 'pair' },
      p_trad: { t: 'Tradicional sopii punaviinille: kokeile Gatito Loco Rioja Tinto (8 €) tai talon Origen Tinto (6 €). Seikkailunhaluisena L’en Orange (11 €) on myös loistava pari.', f: 'pair' },
      p_quatro: { t: 'Quatro Quesos + kuohuva on pelkkää iloa: talon Cava (6 €) tai raikas Hugel Riesling (9 €). Myös Petit Gascoon Rosé (6 €) toimii hienosti.', f: 'pair' },
      p_verde: { t: 'Verde on raikas, joten valitse valkoinen: Gatito Loco Rioja Blanco (8 €) tai Blonde By Nature · Natu (11 €). Myös Mousse-kuohuviini (12 €) on ihana.', f: 'pair' },
      p_humita: { t: 'Makea maissi rakastaa raikasta lasillista: Origen Blanco (6 €) tai Cava (6 €). Kysy baarissa, mitkä pullot ovat vegaaniystävällisiä.', f: 'pair' },
      boxes: { t: '📦 Boxit: 6 empanadaa 33 € tai 12 kpl 66 € (5,50 € / kpl, vähintään 6), mukana chimichurri-, habanero- ja sitruuna-jogurttikastikkeet. Nouto osoitteesta Vaasankatu 11.\n🎉 Catering Helsingissä, Espoossa ja Vantaalla: suosittelen 2,5 empanadaa per vieras sekä tuoretta salaattia (30 €), baskilaista juustokakkua (65 €) tai tiramisua (55 €). Kuljetus 25 €, nouto on ilmainen. Hinnat sisältävät ALV 13,5 %.', a: ['box', 'catering'], f: 'boxes' },
      hours: { t: '📍 Vaasankatu 11, Kallio — 2 minuutin kävely Sörnäisten metroasemalta.\n🕒 Ti–To 15:00–21:00 · Pe–La 14:00–22:00 · su–ma suljettu.\nTervetuloa ilman varaustakin, tai varaa pöytä:', a: ['table', 'maps'], f: 'hours' },
      sweet: { t: 'Jotain makeaa? Meillä on baskilaista juustokakkua (gluteeniton ja laktoositon), alkoholitonta tiramisua ja alfajoreja 🍰. Tapahtumiin: kokonainen juustokakku 65 € (12 hengelle) ja tiramisu 55 € (8 hengelle).', a: ['catering'], f: 'sweet' },
      vegan: { t: 'Humita Vegan on neliönmuotoinen empanadamme, 100 % kasvipohjainen, makealla maissilla. Lisää se boxiisi +-napilla 🌽', a: ['box'], f: 'rec' },
      thanks: { t: '¡De nada! Nähdään Kalliossa 🧡', f: 'all' },
      hi: { t: '¡Hola! 👋 Kerro mitä tekee mieli, niin autan.', f: 'all' },
      fall: { t: 'Hmm, en ihan ymmärtänyt 🤔 Autan empanadoissa, viineissä, boxeissa, cateringissa, aukioloajoissa ja pöytävarauksissa. Muuhun: urito.moreno@gmail.com.', f: 'all' }
    }
  };
  /* palabras clave (EN / FI / ES) */
  const KEYS = [
    ['p_trad', /tradicional|braid|palmik|beef|naudan|carne/],
    ['p_quatro', /quatro|cuatro|quesos|four cheese|neljä juusto/],
    ['p_verde', /verde|spinach|pinaatti|feta|espinaca/],
    ['p_humita', /humita|vegan|vegaan|plant|kasvi/],
    ['sweet', /dessert|cheesecake|tiramisu|alfajor|postre|jälkiruoka|jalkiruoka|juustokakku|sweet|makea/],
    ['wine', /wine|vino|viini|pairing|natural|cava|bubbl|kuohu|drink|juoma/],
    ['boxes', /box|caja|laatikko|catering|event|office|party|guest|pickup|takeaway|nouto|tilaisuus|juhla|order|tilaa|pedido|price|cost|hinta|precio|how much|paljonko/],
    ['hours', /hour|open|close|aukea|aukiolo|avoinna|when|horas|abierto|where|address|location|metro|sörnäinen|sornainen|osoite|donde|dónde|find|book|reserv|table|pöytä|poyta|varaa|varaus|mesa/],
    ['rec', /empanada|recommend|suosit|menu|menú|ruoka|food|eat|syö|hungry|nälk|flavou?r|maku/],
    ['thanks', /thank|kiitos|gracias|merci/],
    ['hi', /^(hi|hello|hey|hola|hei|moi|terve|buenas)\b/]
  ];
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, (m) => m).trim();
  function intent(txt) {
    const s = txt.toLowerCase();
    for (const [k, re] of KEYS) if (re.test(s)) return k;
    return 'fall';
  }
  /* los 4 botones rápidos y los chips de seguimiento → intención */
  function chipIntent(label) {
    const s = label.toLowerCase();
    if (/recommend|suosittele/.test(s)) return 'rec';
    if (/wine|viini/.test(s)) return 'wine';
    if (/box|catering/.test(s)) return 'boxes';
    if (/hours|aukiolo/.test(s)) return 'hours';
    if (/dessert|jälkiruoka/.test(s)) return 'sweet';
    if (s === FL.trad.toLowerCase()) return 'p_trad';
    if (s === FL.quatro.toLowerCase()) return 'p_quatro';
    if (s === FL.verde.toLowerCase()) return 'p_verde';
    if (s === FL.humita.toLowerCase()) return 'p_humita';
    return intent(label);
  }

  /* ---------------- DOM ---------------- */
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
  const wrap = el('div', 'uc');
  wrap.innerHTML = `
    <button type="button" class="uc-launch" aria-expanded="false" aria-controls="ucPanel">
      <span class="uc-launch-l"></span>
      <span class="uc-avatar"><img src="assets/hero/owner.png" alt="" width="64" height="64" loading="lazy"></span>
    </button>
    <section class="uc-panel" id="ucPanel" role="dialog" aria-label="Ask Urito" tabindex="-1" hidden>
      <header class="uc-head">
        <span class="uc-avatar uc-avatar--s"><img src="assets/hero/owner.png" alt="" width="44" height="44" loading="lazy"></span>
        <div class="uc-who"><strong>Urito</strong><span class="uc-sub"></span></div>
        <button type="button" class="uc-x" aria-label="Close">×</button>
      </header>
      <div class="uc-log" role="log" aria-live="polite"></div>
      <div class="uc-chips"></div>
      <form class="uc-form" autocomplete="off">
        <input type="text" class="uc-in" maxlength="200" enterkeyhint="send">
        <button type="submit" class="uc-send" aria-label="Send">➤</button>
      </form>
    </section>`;
  document.body.appendChild(wrap);
  const q = (s) => wrap.querySelector(s);
  const launch = q('.uc-launch'), panel = q('#ucPanel'), log = q('.uc-log'), chips = q('.uc-chips'), form = q('.uc-form'), input = q('.uc-in');
  let started = false, busy = false, chatLang = null;

  function labels() {
    const u = UI[L()];
    q('.uc-launch-l').textContent = u.launcher;
    launch.setAttribute('aria-label', u.launcher);
    panel.setAttribute('aria-label', u.launcher);
    q('.uc-sub').textContent = u.sub;
    q('.uc-x').setAttribute('aria-label', u.close);
    input.placeholder = u.ph; input.setAttribute('aria-label', u.ph);
    q('.uc-send').setAttribute('aria-label', u.send);
  }
  function setChips(list) {
    chips.textContent = '';
    list.forEach((lb) => {
      const b = el('button', 'uc-chip', lb); b.type = 'button';
      b.addEventListener('click', () => ask(lb, chipIntent(lb)));
      chips.appendChild(b);
    });
  }
  const scroll = () => { log.scrollTop = log.scrollHeight; };
  function bubble(kind, text, actions) {
    const b = el('div', 'uc-msg uc-msg--' + kind);
    b.appendChild(el('p', '', text));
    if (actions && actions.length) {
      const row = el('div', 'uc-acts');
      actions.forEach((k) => {
        const lab = ACT[L()][k];
        let a;
        if (k === 'maps') { a = el('a', 'uc-act', lab); a.href = MAPS; a.target = '_blank'; a.rel = 'noopener'; }
        else { a = el('button', 'uc-act', lab); a.type = 'button'; a.dataset.openTab = k; a.addEventListener('click', () => minimize(false)); }
        row.appendChild(a);
      });
      b.appendChild(row);
    }
    log.appendChild(b); scroll();
    return b;
  }
  function reply(key) {
    const r = R[L()][key] || R[L()].fall;
    busy = true;
    const dots = el('div', 'uc-msg uc-msg--bot uc-typing'); dots.setAttribute('aria-label', UI[L()].typing); dots.innerHTML = '<i></i><i></i><i></i>';
    log.appendChild(dots); scroll(); chips.textContent = '';
    setTimeout(() => {
      dots.remove();
      bubble('bot', r.t, r.a);
      setChips(r.c || FOLLOW[L()][r.f || 'all']);
      busy = false; scroll();
    }, reduce ? 0 : 650);
  }
  function ask(label, key) {
    if (busy) return;
    bubble('me', label);
    reply(key);
  }
  function greet() {
    log.textContent = '';
    bubble('bot', UI[L()].hello);
    setChips(UI[L()].chips);
    chatLang = L(); started = true; labels();
  }
  function minimize() { panel.hidden = true; wrap.classList.remove('is-open'); launch.setAttribute('aria-expanded', 'false'); }
  function open() {
    if (!started) greet();
    panel.hidden = false; wrap.classList.add('is-open'); launch.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => { panel.classList.add('is-in'); panel.focus({ preventScroll: true }); scroll(); });
  }
  function close() { panel.classList.remove('is-in'); minimize(); launch.focus({ preventScroll: true }); }
  launch.addEventListener('click', open);
  q('.uc-x').addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) close(); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = input.value.trim(); if (!v || busy) return;
    input.value = ''; ask(v, intent(v));
  });
  /* cambio de idioma EN | FI */
  function onLang() {
    labels();
    if (started && chatLang !== L()) {
      if (log.querySelectorAll('.uc-msg--me').length === 0) greet();           /* solo el saludo: se traduce */
      else { chatLang = L(); setChips(UI[L()].chips); }
    }
  }
  new MutationObserver(onLang).observe(root, { attributes: true, attributeFilter: ['lang'] });
  labels();
})();
