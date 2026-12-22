/* Centro de pedidos · catering · reservas (Mama's Empanadas)
   Datos reales: empanada 5,50 € · caja de 6 = 33,00 € · caja de 12 = 66,00 € · ensalada 30,00 € · cheesecake vasco 65,00 € (12 pers.)
   tiramisú sin alcohol 55,00 € (8 pers.) · reparto 25,00 € (Helsinki / Espoo / Vantaa) · recogida gratis en Vaasankatu 11 · IVA 13,5 % incluido */
(function () {
  'use strict';
  const MAIL = 'urito.moreno@gmail.com';
  const PRICE = 5.5, VAT = 0.135;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const eur = (n) => n.toFixed(2).replace('.', ',') + ' €';
  const card = $('#orderCard');
  if (!card) return;

  /* ---------- idioma (EN por defecto; FI al cambiar el selector del sitio) ---------- */
  const FI = {
    title: 'Tilaa, catering ja pöytävaraus',
    lead: 'Tuoreena paistettuja bokseja noudettavaksi, tapahtumacatering Helsingissä, Espoossa ja Vantaalla tai viihtyisä pöytä Kalliossa.',
    'tab.box': 'Kokoa boxisi', 'tab.box.s': '(6 tai 12+)', 'tab.cat': 'Tapahtuma- ja toimistocatering', 'tab.table': 'Varaa pöytä Kalliosta',
    'box.q6': '6 empanadan box', 'box.q12': '12 empanadan box', each: '/ kpl', each2: '/ kpl',
    'box.note': 'Vähintään 6 empanadaa. Jokaiseen boxiin kuuluu chimichurri-, habanero- ja sitruuna-jogurttikastike. Hinnat sisältävät ALV 13,5 %.',
    'f.name': 'Nimi', 'f.company': 'Yritys', 'f.email': 'Sähköposti', 'f.date': 'Tapahtuman päivä', 'f.notes': 'Lisätietoja',
    'box.pickup': 'Noutopäivä ja -aika', 'box.emp': 'empanadaa', 'box.total': 'Yhteensä', 'box.hint0': 'Lisää vähintään 6 empanadaa lähettääksesi tilauksen.',
    'box.send': 'Lähetä boxtilaus', 'box.pickupAt': 'Nouto:',
    'cat.guests': 'Vieraiden määrä', 'cat.suggest': 'Ehdota määriä vieraille', 'cat.sugnote': 'Laskemme 2,5 empanadaa per henkilö ja ehdotamme sille sopivat lisukkeet.',
    'cat.emp': 'Empanadat', 'cat.salad': 'Tuore vihersalaatti tai bulgursalaatti', 'cat.cheese': 'Kokonainen baskilainen juustokakku GF/LF', 'cat.cheese.s': '12 hengelle',
    'cat.tira': 'Alkoholiton tiramisu', 'cat.tira.s': '8 hengelle', 'cat.delivery': 'Kuljetus', 'cat.pickup': 'Nouto ilmaiseksi',
    'cat.sumtitle': 'Tarjouksesi', 'cat.total': 'Yhteensä (sis. ALV 13,5 %)', 'cat.vat': 'josta ALV', 'cat.pp': 'Hinta per henkilö',
    'cat.formtitle': 'Kerro tapahtumastasi', 'cat.send': 'Pyydä cateringtarjous',
    'bk.guests': 'Vieraita', 'bk.date': 'Päivä', 'bk.time': 'Aika', 'bk.wine': 'Varaa pöytäämme pullo luonnonviiniä', 'bk.send': 'Vahvista pöytävaraus', 'bk.where': 'Odotamme sinua osoitteessa',
    'rv.eyebrow': 'Oikeita arvosteluja Kalliosta', 'rv.on': 'Googlessa', 'rv.reviews': 'arvostelua', 'rv.ver': 'Vahvistettu Google-arvostelu', 'rv.more': 'Lue kaikki arvostelut tai kirjoita omasi Googlessa',
    'm.mail': 'Avaa sähköpostiluonnos', 'm.close': 'Sulje'
  };
  const EN = {};
  $$('[data-o]').forEach((el) => { EN[el.dataset.o] = el.innerHTML; });
  function applyLang() {
    const fi = document.documentElement.lang === 'fi';
    $$('[data-o]').forEach((el) => { const k = el.dataset.o; el.innerHTML = fi && FI[k] !== undefined ? FI[k] : EN[k]; });
    renderBox(); renderCat();
  }
  new MutationObserver(applyLang).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  /* ---------- pestañas ---------- */
  const tabs = $$('.o-tab', card), panels = { box: $('#panel-box'), catering: $('#panel-catering'), table: $('#panel-table') };
  function openTab(id, focus) {
    tabs.forEach((b) => {
      const on = b.dataset.tab === id;
      b.classList.toggle('is-on', on); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus({ preventScroll: true });
    });
    Object.entries(panels).forEach(([k, p]) => { p.hidden = k !== id; });
  }
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => openTab(b.dataset.tab));
    b.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); openTab(tabs[(i + d + tabs.length) % tabs.length].dataset.tab, true); }
    });
  });
  // botones de otras secciones: [data-open-tab] hacen scroll suave a la pestaña correspondiente
  const section = $('#catering');
  function goTab(id) {
    openTab(id);
    // la pizarra del menú se desenrolla mientras se baja y cambia la altura de la página: se re-apunta hasta aterrizar
    const aim = () => { const d = section.getBoundingClientRect().top - 68; if (Math.abs(d) > 6) window.scrollTo({ top: window.scrollY + d, behavior: reduce ? 'auto' : 'smooth' }); return Math.abs(d) <= 6; };
    aim();
    [700, 1400, 2200, 3200].forEach((ms) => setTimeout(aim, ms));
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-open-tab]');
    if (!a) return;
    e.preventDefault(); goTab(a.dataset.openTab);
    try { history.replaceState(null, '', '#' + ({ box: 'order-box', catering: 'order-catering', table: 'book-table' }[a.dataset.openTab])); } catch (err) { /* nada */ }
  });
  const HASH = { '#order-box': 'box', '#order-catering': 'catering', '#book-table': 'table' };
  if (HASH[location.hash]) setTimeout(() => goTab(HASH[location.hash]), 400);
  window.addEventListener('hashchange', () => { if (HASH[location.hash]) goTab(HASH[location.hash]); });

  /* ---------- correo / modal ---------- */
  const modal = $('#oModal'); let lastFocus = null;
  const mailto = (subject, body) => 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  function showModal(title, html, href) {
    $('#oModalT').textContent = title; $('#oModalB').innerHTML = html; $('#oModalMail').href = href;
    lastFocus = document.activeElement; modal.hidden = false; document.body.classList.add('o-lock');
    requestAnimationFrame(() => { modal.classList.add('is-in'); $('#oModalClose').focus(); });
  }
  function closeModal() { modal.classList.remove('is-in'); modal.hidden = true; document.body.classList.remove('o-lock'); if (lastFocus) lastFocus.focus({ preventScroll: true }); }
  $('#oModalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
  const openMail = (href) => { try { window.location.href = href; } catch (e) { /* el usuario usa el botón del modal */ } };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ================= TAB 1 · BUILD YOUR BOX ================= */
  const FL = {
    tradicional: { name: 'Tradicional', img: 'assets/tradicional-solid.png' },
    'quatro-quesos': { name: 'Quatro Quesos', img: 'assets/quatro-quesos-solid.png' },
    verde: { name: 'Verde', img: 'assets/verde-solid.png' },
    humita: { name: 'Humita Vegan', img: 'assets/humita.png' }
  };
  const qty = { tradicional: 0, 'quatro-quesos': 0, verde: 0, humita: 0 };
  const items = [];                      // {flavor, el, landed}
  const layer = $('#kbItems'), kbox = $('#kbox');
  const total = () => Object.values(qty).reduce((a, b) => a + b, 0);

  function slot(el, k) {
    const row = Math.floor(k / 4) % 3, col = k % 4, extra = Math.floor(k / 12);
    el.style.setProperty('--l', (4.5 + col * 21.5 + (row === 1 ? 3 : row === 2 ? 1.5 : 0) + extra * 1.2).toFixed(1) + '%');
    el.style.setProperty('--b', (24 + row * 8 + extra * 2).toFixed(1) + '%');
    el.style.setProperty('--z', String(10 - row + extra));
  }
  function relayout() { items.forEach((it, k) => slot(it.el, k)); }

  function renderBox() {
    const n = items.filter((i) => i.landed).length;
    $('#kbN').textContent = n;
    $('#kbCap').textContent = n <= 6 ? 6 : n <= 12 ? 12 : n;
    $('#kbBar').style.width = Math.min(100, (n / (n <= 6 ? 6 : n <= 12 ? 12 : n)) * 100) + '%';
    $('#kbEur').textContent = eur(n * PRICE);
    const fi = document.documentElement.lang === 'fi';
    const hint = $('#kbHint'), q = total();
    if (q < 6) { hint.textContent = (fi ? 'Lisää vielä ' : 'Add ') + (6 - q) + (fi ? ' empanadaa, niin box on valmis.' : ' more to reach the minimum of 6.'); }
    else { hint.textContent = fi ? 'Box on valmis lähetettäväksi.' : (q === 6 ? 'Your box of 6 is ready to send.' : q === 12 ? 'Your box of 12 is ready to send.' : 'Your box is ready to send.'); }
    hint.classList.toggle('is-ok', q >= 6);
    $('#boxSend').disabled = q < 6;
    $$('.flv-row').forEach((r) => { r.querySelector('.o-qty').textContent = qty[r.dataset.flavor]; r.classList.toggle('has', qty[r.dataset.flavor] > 0); });
  }

  function fly(flavor, from, target, done) {
    if (reduce || !from || !from.getBoundingClientRect) { done(); return; }
    const a = from.getBoundingClientRect(), b = target.getBoundingClientRect();
    const f = document.createElement('img');
    f.src = FL[flavor].img; f.alt = ''; f.className = 'o-fly';
    const w = 54;
    f.style.cssText = 'position:fixed;z-index:9999;pointer-events:none;width:' + w + 'px;left:' + (a.left + a.width / 2 - w / 2) + 'px;top:' + (a.top + a.height / 2 - w * .38) + 'px;filter:drop-shadow(0 6px 6px rgba(40,12,0,.35));will-change:transform';
    document.body.appendChild(f);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2), s = Math.max(.6, b.width / w);
    const an = f.animate([
      { transform: 'translate(0,0) scale(.55) rotate(-14deg)', opacity: .1 },
      { transform: 'translate(' + dx * .5 + 'px,' + (Math.min(0, dy * .5) - 120) + 'px) scale(1.12) rotate(150deg)', opacity: 1, offset: .5 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ') rotate(340deg)', opacity: 1 }
    ], { duration: 720, easing: 'cubic-bezier(.4,.05,.55,.95)', fill: 'forwards' });
    an.onfinish = () => { f.remove(); done(); };
    an.oncancel = () => { f.remove(); done(); };
  }

  function addOne(flavor, from) {
    qty[flavor]++;
    const el = document.createElement('img');
    el.src = FL[flavor].img; el.alt = ''; el.className = 'kb-item'; el.draggable = false;
    el.style.setProperty('--rot', ((Math.random() * 14) - 7).toFixed(1) + 'deg');
    const it = { flavor, el, landed: false };
    items.push(it); slot(el, items.length - 1); layer.appendChild(el);
    el.style.visibility = 'hidden';
    renderBox();
    fly(flavor, from, el, () => {
      if (!items.includes(it)) return;
      it.landed = true; el.style.visibility = ''; el.classList.add('is-land');
      if (!reduce) { kbox.classList.remove('is-bump'); void kbox.offsetWidth; kbox.classList.add('is-bump'); }
      renderBox();
    });
  }
  function removeOne(flavor) {
    if (qty[flavor] <= 0) return;
    qty[flavor]--;
    for (let i = items.length - 1; i >= 0; i--) if (items[i].flavor === flavor) { const [it] = items.splice(i, 1); it.el.classList.add('is-out'); setTimeout(() => it.el.remove(), 260); break; }
    relayout(); renderBox();
  }
  function clearBox() { items.splice(0).forEach((it) => it.el.remove()); Object.keys(qty).forEach((k) => (qty[k] = 0)); }

  $$('.flv-row').forEach((r) => {
    r.querySelector('.o-plus').addEventListener('click', (e) => addOne(r.dataset.flavor, e.currentTarget));
    r.querySelector('.o-minus').addEventListener('click', () => removeOne(r.dataset.flavor));
  });
  const PATTERN = { 6: [['tradicional', 2], ['quatro-quesos', 2], ['verde', 1], ['humita', 1]], 12: [['tradicional', 3], ['quatro-quesos', 3], ['verde', 3], ['humita', 3]] };
  $$('.q-btn').forEach((b) => b.addEventListener('click', () => {
    clearBox(); renderBox();
    const seq = []; PATTERN[b.dataset.quick].forEach(([f, n]) => { for (let i = 0; i < n; i++) seq.push(f); });
    seq.forEach((f, i) => setTimeout(() => addOne(f, $('.flv-row[data-flavor="' + f + '"] .o-plus')), reduce ? 0 : i * 110));
  }));

  function boxSummary() {
    const lines = Object.keys(FL).filter((k) => qty[k] > 0).map((k) => qty[k] + ' × ' + FL[k].name);
    return { lines, n: total(), eur: total() * PRICE };
  }
  $('#boxSend').addEventListener('click', () => {
    const name = $('#boxName'), s = boxSummary();
    if (s.n < 6) return;
    if (!name.value.trim()) { name.focus(); name.classList.add('is-bad'); setTimeout(() => name.classList.remove('is-bad'), 1600); return; }
    const pickup = $('#boxPickup').value.trim() || '(to be agreed)';
    const body = ['Hi Mama’s! I’d like to order a box for pickup.', '', ...s.lines, '', 'Total: ' + s.n + ' empanadas = ' + eur(s.eur) + ' (VAT 13,5 % incl.)', 'Includes chimichurri, habanero and lemon-yogurt sauces.', 'Pickup: Vaasankatu 11, Kallio. ' + pickup, '', 'Name: ' + name.value.trim()].join('\n');
    const href = mailto('Box order (' + s.n + ' empanadas) · ' + name.value.trim(), body);
    showModal('Your box is on its way to the oven', '<ul class="m-list">' + s.lines.map((l) => '<li>' + esc(l) + '</li>').join('') + '</ul><p class="m-tot">' + s.n + ' empanadas · <b>' + eur(s.eur) + '</b></p><p>Pickup at <b>Vaasankatu 11, Kallio</b> · ' + esc(pickup) + '.</p><p class="m-fine">Your email draft to ' + MAIL + ' just opened. Press send and we will confirm your pickup time.</p>', href);
    openMail(href);
  });

  /* ================= TAB 2 · CATERING ================= */
  const C = { emp: 50, salad: 0, cheese: 0, tira: 0 };
  const NAMES = { emp: 'Empanadas', salad: 'Salad', cheese: 'Whole Basque Cheesecake GF/LF (serves 12)', tira: 'Alcohol-free Tiramisu (serves 8)' };
  let deliv = 25;
  const guestsEl = $('#cGuests');
  const guests = () => Math.max(1, Math.min(500, parseInt(guestsEl.value, 10) || 1));
  function catLines() {
    const kind = $('#cSaladKind').value;
    const L = [];
    $$('.c-row').forEach((r) => {
      const k = r.dataset.item, p = Number(r.dataset.price), q = C[k];
      if (q > 0) L.push({ k, label: (k === 'salad' ? kind : NAMES[k]), q, p, sum: q * p });
    });
    return L;
  }
  function renderCat() {
    $$('.c-row').forEach((r) => (r.querySelector('.o-qty').textContent = C[r.dataset.item]));
    const L = catLines(), g = guests();
    const items$ = L.reduce((a, l) => a + l.sum, 0), tot = items$ + deliv;
    const fi = document.documentElement.lang === 'fi';
    const ul = $('#sumLines'); ul.innerHTML = '';
    L.forEach((l) => { const li = document.createElement('li'); li.innerHTML = '<span>' + l.q + ' × ' + esc(l.label) + '</span><b>' + eur(l.sum) + '</b>'; ul.appendChild(li); });
    const d = document.createElement('li');
    d.innerHTML = '<span>' + (deliv ? (fi ? 'Kuljetus' : 'Delivery') : (fi ? 'Nouto Vaasankatu 11' : 'Pickup, Vaasankatu 11')) + '</span><b>' + eur(deliv) + '</b>'; ul.appendChild(d);
    if (!L.length) { const e = document.createElement('li'); e.className = 'sum-empty'; e.textContent = fi ? 'Lisää tuotteita tarjoukseen.' : 'Add items to build your quote.'; ul.insertBefore(e, d); }
    $('#sumTotal').textContent = eur(tot);
    $('#sumVat').textContent = eur(tot * VAT / (1 + VAT));
    $('#sumPP').textContent = eur(tot / g);
    $('#sumTotal').classList.remove('tick'); void $('#sumTotal').offsetWidth; $('#sumTotal').classList.add('tick');
  }
  $$('.c-row').forEach((r) => {
    r.querySelector('.o-plus').addEventListener('click', () => { C[r.dataset.item]++; renderCat(); });
    r.querySelector('.o-minus').addEventListener('click', () => { C[r.dataset.item] = Math.max(0, C[r.dataset.item] - 1); renderCat(); });
  });
  $('#cSaladKind').addEventListener('change', renderCat);
  guestsEl.addEventListener('input', renderCat);
  $('#gMinus').addEventListener('click', () => { guestsEl.value = Math.max(1, guests() - 5); renderCat(); });
  $('#gPlus').addEventListener('click', () => { guestsEl.value = Math.min(500, guests() + 5); renderCat(); });
  $$('.dv').forEach((b) => b.addEventListener('click', () => {
    deliv = Number(b.dataset.deliv);
    $$('.dv').forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', String(x === b)); });
    renderCat();
  }));
  $('#cSuggest').addEventListener('click', () => {
    const g = guests();
    C.emp = Math.ceil(g * 2.5); C.salad = Math.ceil(g / 10); C.cheese = Math.ceil(g / 12); C.tira = 0;
    const fi = document.documentElement.lang === 'fi';
    $('#cSuggestNote').textContent = fi
      ? g + ' vieraalle: ' + C.emp + ' empanadaa (2,5 / henkilö), ' + C.salad + ' salaattia ja ' + C.cheese + ' juustokakkua. Muokkaa vapaasti.'
      : 'For ' + g + ' guests: ' + C.emp + ' empanadas (2,5 each), ' + C.salad + ' salad' + (C.salad > 1 ? 's' : '') + ' and ' + C.cheese + ' cheesecake' + (C.cheese > 1 ? 's' : '') + ' to finish. Adjust anything you like.';
    renderCat();
  });
  const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  const iso = today.toISOString().slice(0, 10);
  $('#qDate').min = iso; $('#bkDate').min = iso;

  const qf = $('#quoteForm');
  qf.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(qf), L = catLines();
    if (!qf.reportValidity()) return;
    if (!L.length) { $('#sumLines').scrollIntoView({ behavior: 'smooth', block: 'center' }); $('#cSuggest').focus({ preventScroll: true }); return; }
    const g = guests(), tot = L.reduce((a, l) => a + l.sum, 0) + deliv;
    const body = [
      'Hi Mama’s! I’d like a catering quote.', '',
      'Name: ' + fd.get('name'), 'Company: ' + (fd.get('company') || '-'), 'Email: ' + fd.get('email'), 'Event date: ' + fd.get('date'), 'Guests: ' + g, '',
      ...L.map((l) => l.q + ' × ' + l.label + ' @ ' + eur(l.p) + ' = ' + eur(l.sum)),
      (deliv ? 'Delivery (Helsinki / Espoo / Vantaa): ' : 'Free pickup at Vaasankatu 11: ') + eur(deliv), '',
      'TOTAL (VAT 13,5 % incl.): ' + eur(tot), 'of which VAT: ' + eur(tot * VAT / (1 + VAT)), 'Per person: ' + eur(tot / g), '',
      'Notes: ' + (fd.get('notes') || '-')
    ].join('\n');
    const href = mailto('Catering quote · ' + fd.get('date') + ' · ' + g + ' guests', body);
    const done = $('#quoteDone');
    done.innerHTML = '<div class="done-ico" aria-hidden="true">✓</div><h3>Quote request ready</h3><p>' + g + ' guests · <b>' + eur(tot) + '</b> incl. VAT 13,5 % (' + eur(tot / g) + ' per person).</p><p class="m-fine">Your email draft to ' + MAIL + ' just opened with the full breakdown. Press send and we will come back to you.</p><p><a class="btn btn--red" href="' + href + '">Open email draft</a> <button type="button" class="btn btn--ghost-red" id="quoteEdit">Edit request</button></p>';
    done.hidden = false; qf.hidden = true; done.classList.add('is-in');
    $('#quoteEdit').addEventListener('click', () => { done.hidden = true; qf.hidden = false; });
    openMail(href);
  });

  /* ================= TAB 3 · BOOK A TABLE ================= */
  const pick = { guests: null, time: null };
  function chips(id, key) {
    const row = $(id);
    $$('.chip', row).forEach((c) => c.addEventListener('click', () => {
      pick[key] = c.dataset.v;
      $$('.chip', row).forEach((x) => { x.classList.toggle('is-on', x === c); x.setAttribute('aria-checked', String(x === c)); });
      $('#bkErr').hidden = true;
    }));
  }
  chips('#bkGuests', 'guests'); chips('#bkTime', 'time');
  const bf = $('#bookForm');
  bf.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = $('#bkErr');
    const miss = !pick.guests ? 'Choose how many of you are coming.' : !$('#bkDate').value ? 'Pick a date.' : !pick.time ? 'Choose a time slot.' : !$('#bkName').value.trim() ? 'Add your name.' : !/^\S+@\S+\.\S+$/.test($('#bkEmail').value.trim()) ? 'Add a valid email so we can confirm.' : '';
    if (miss) { err.textContent = miss; err.hidden = false; return; }
    err.hidden = true;
    const wine = $('#bkWine').checked, d = $('#bkDate').value;
    const nice = new Date(d + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    const body = ['Hi Mama’s! Table request:', '', 'Guests: ' + pick.guests, 'Date: ' + d + ' (' + nice + ')', 'Time: ' + pick.time, 'Name: ' + $('#bkName').value.trim(), 'Email: ' + $('#bkEmail').value.trim(), wine ? 'Please save a bottle of natural wine for our table.' : ''].join('\n');
    const href = mailto('Table request · ' + d + ' ' + pick.time + ' · ' + pick.guests + ' guests', body);
    const done = $('#bookDone');
    done.innerHTML = '<img class="done-art" src="assets/hero/owner.png" alt="" width="557" height="620"><div class="done-ico" aria-hidden="true">✓</div><h3>See you in Kallio, ' + esc($('#bkName').value.trim().split(' ')[0]) + '!</h3><p><b>' + esc(pick.guests) + '</b> ' + (pick.guests === '1' ? 'guest' : 'guests') + ' · <b>' + esc(nice) + '</b> · <b>' + esc(pick.time) + '</b></p>' + (wine ? '<p>We will save a bottle of natural wine for your table.</p>' : '') + '<p class="done-addr">Vaasankatu 11, Kallio, Helsinki</p><p class="m-fine">Your email draft to ' + MAIL + ' just opened. Press send and we will confirm your table by email.</p><p><a class="btn btn--red" href="' + href + '">Open email draft</a> <button type="button" class="btn btn--ghost-red" id="bookEdit">Change request</button></p>';
    done.hidden = false; bf.hidden = true; done.classList.add('is-in');
    $('#bookEdit').addEventListener('click', () => { done.hidden = true; bf.hidden = false; });
    openMail(href);
  });

  /* ---------- Reseñas: tarjetas escalonadas al llegar (IntersectionObserver, threshold .25) ---------- */
  const rv = $('#rvGrid');
  if (rv) {
    if (!('IntersectionObserver' in window)) rv.classList.add('is-in');
    else { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { rv.classList.add('is-in'); io.disconnect(); } }), { threshold: 0.25 }); io.observe(rv); }
  }

  renderBox(); renderCat();
  if (document.documentElement.lang === 'fi') applyLang();
})();
