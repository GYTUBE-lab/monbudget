/* ---------- Mode Courses : code-barres + étiquette, panier et budget en direct ----------
   Les prix vus restent dans vos données (state.prices), par enseigne. Rien n'est envoyé,
   sauf le code-barres à Open Food Facts pour retrouver le nom d'un article inconnu. */
'use strict';
const CR = { stream: null, timer: null, busy: false, pending: null, last: '', lastAt: 0, det: null, zx: null, ocr: null, msg: '' };
const CR_ZXING = 'https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js';
const CR_STORES = ['Leclerc', 'Carrefour', 'Super U', 'Intermarché', 'Lidl', 'Auchan', 'Aldi', 'Casino', 'Monoprix', 'Leader Price', 'Ecomax', 'Cora', 'Match', 'Picard'];

const crCart = () => state.cart && Array.isArray(state.cart.items) ? state.cart : null;
const crKey = (code, name) => code ? 'c' + code : 'n' + norm(name).replace(/[^a-z0-9]+/g, ' ').trim();
const crTotal = () => (crCart()?.items || []).reduce((s, i) => s + i.price * i.qty, 0);
const crCount = () => (crCart()?.items || []).reduce((s, i) => s + i.qty, 0);
const crBudgetCat = () => catByName('Alimentation') ? 'Alimentation' : '';
function eanOK(c) {
  if (!/^(\d{8}|\d{12}|\d{13})$/.test(c)) return false;
  const d = c.split('').map(Number), chk = d.pop(); let s = 0;
  d.reverse().forEach((v, i) => { s += v * (i % 2 === 0 ? 3 : 1); });
  return (10 - s % 10) % 10 === chk;
}
/* Mémoire des prix : par article, par enseigne, les 8 derniers relevés */
function crSeen(key, store) { const p = state.prices?.[key]?.s?.[store]; return p && p.length ? { price: p[p.length - 1][0], date: p[p.length - 1][1] } : null; }
function crCheaper(key, store, price) {
  const s = state.prices?.[key]?.s || {}; let best = null;
  for (const [st, arr] of Object.entries(s)) if (st !== store && arr.length) { const [p, d] = arr[arr.length - 1]; if (p < price && (!best || p < best.price)) best = { store: st, price: p, date: d }; }
  return best;
}
function crRemember(it, store) {
  state.prices ||= {}; const e = state.prices[it.key] ||= { n: it.name, s: {} };
  e.n = it.name; if (it.code) e.c = it.code;
  const arr = e.s[store] ||= []; const last = arr[arr.length - 1], d = today();
  if (last && last[0] === it.price && last[1] === d) return;
  if (last && last[1] === d) arr[arr.length - 1] = [it.price, d]; else arr.push([it.price, d]);
  if (arr.length > 8) arr.splice(0, arr.length - 8);
}

/* ---------- Écran ---------- */
PAGES.courses = function () {
  const c = crCart(); ui.crMode ||= 'code';
  if (!c || !c.store) {
    const mine = (state.stores || []).map(s => s.name), used = Object.values(state.prices || {}).flatMap(e => Object.keys(e.s || {}));
    const list = [...new Set([...used, ...CR_STORES, ...mine])];
    return subTop('Mode Courses') + `<main><section class="card"><h2 style="margin:0 0 4px">Où faites-vous vos courses ?</h2><p class="small" style="margin:0 0 12px">Les prix sont retenus pour chaque enseigne : la prochaine fois, un simple scan suffira.</p>
      <div class="cr-chips">${list.map(n => `<button type="button" class="chip-b" data-cr="store" data-v="${esc(n)}">${esc(n)}</button>`).join('')}</div>
      <label class="f" style="margin-top:12px">Autre magasin<input id="crStoreIn" list="storeList" placeholder="Ex. Super U" autocomplete="off"></label>
      <button class="btn full" data-cr="store-in" style="margin-top:10px">Commencer les courses</button></section>
      <p class="tiny" style="margin:4px 6px">Code-barres et prix sont lus sur l’appareil. Seul le code-barres d’un article inconnu est envoyé à Open Food Facts (base publique et gratuite) pour trouver son nom.</p></main>`;
  }
  const modes = [['code', 'Code-barres'], ['etiq', 'Étiquette'], ['pave', 'Pavé'], ['ticket', 'Ticket']];
  return subTop((c.store.length > 9 ? '' : 'Courses · ') + esc(c.store), `<button class="chip" data-cr="change-store" type="button">Changer</button>`) + `<main>
    <section class="card" id="crTop"></section>
    <div class="seg light cr-seg" role="group" aria-label="Mode de lecture">${modes.map(([k, l]) => `<button type="button" data-cr="mode" data-v="${k}" aria-pressed="${ui.crMode === k}">${l}</button>`).join('')}</div>
    <section id="crCam"></section>
    <section class="card" id="crPend" hidden></section>
    <section class="card list" id="crCart"></section>
    <div class="grid2"><button class="btn ghost" data-cr="clear">Vider le panier</button><button class="btn" data-cr="pay" id="crPay">Payer</button></div>
  </main>`;
};
function crDrawAll() { if (ui.page !== 'courses' || !crCart()?.store) return; crDrawTop(); crDrawCam(); crDrawPend(); crDrawCart(); }
function crDrawTop() {
  const el = $('#crTop'); if (!el) return; const tot = crTotal(), n = crCount(), cat = crBudgetCat();
  const spent = cat ? (monthTotals(thisMonth()).byCat['expense|' + cat] || 0) : 0, lim = cat ? state.budgets[cat] || 0 : 0, proj = spent + tot;
  const bar = lim ? `<div class="cr-bar" aria-hidden="true"><i style="width:${Math.min(100, Math.round(proj / lim * 100))}%;background:${proj > lim ? 'var(--coral)' : 'var(--pos)'}"></i></div>
    <div class="small" style="display:flex;justify-content:space-between;margin-top:6px"><span>Budget ${esc(cat)} · ce mois-ci</span><span><b>${money(proj)}</b> / ${money(lim)}</span></div>
    <div class="small b" style="margin-top:4px;color:${proj > lim ? 'var(--coral)' : 'var(--pos)'}">${proj > lim ? 'Budget dépassé de ' + money(proj - lim) : 'Reste au budget : ' + money(lim - proj)}</div>`
    : cat ? `<div class="small" style="margin-top:6px">${esc(cat)} ce mois-ci, panier compris : <b>${money(proj)}</b> · <button class="link" data-act="page" data-page="budgets" type="button">fixer un budget</button></div>` : '';
  el.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><span class="small">Panier · ${n} article${n > 1 ? 's' : ''}</span><span class="num" style="font:800 30px Outfit,sans-serif">${money(tot)}</span></div>${bar}`;
  const p = $('#crPay'); if (p) { p.textContent = tot ? 'Payer ' + money(tot) : 'Payer'; p.disabled = !tot; }
}
function crDrawCam() {
  const el = $('#crCam'); if (!el) return; const m = ui.crMode;
  if (m === 'ticket') { CR.pending = null; crDrawPend(); window.tkDraw?.(el); return; }
  if (m === 'pave') { el.innerHTML = ''; el.hidden = true; if (!CR.pending) crPendNew({}); return; }
  el.hidden = false;
  const fileIn = `<label class="btn sm ghost" style="cursor:pointer">${ic('phone', 16)} Prendre une photo<input type="file" accept="image/*" capture="environment" data-cr-file="${m}" class="visually-hidden"></label>`;
  if (!CR.stream) {
    el.innerHTML = `<div class="card" style="text-align:center"><p class="small" style="margin:0 0 10px">${m === 'code' ? 'Visez le code-barres de l’article : il est lu tout seul.' : 'Visez l’étiquette du prix en rayon, puis « Lire le prix ».'}</p>
      <button class="btn full" data-cr="cam-on">${ic('phone', 18)} Activer la caméra</button><div style="margin-top:8px">${fileIn}</div>${CR.msg ? `<p class="alert" style="margin-top:10px">${esc(CR.msg)}</p>` : ''}</div>`;
    return;
  }
  el.innerHTML = `<div class="cr-cam"><video id="crVideo" playsinline muted autoplay></video><div class="cr-frame ${m === 'etiq' ? 'wide' : ''}" aria-hidden="true">${m === 'code' ? '<i></i>' : ''}</div>
    <p class="cr-hint" id="crHint">${m === 'code' ? (CR.pending ? 'Article lu ✓' : 'Visez le code-barres') : 'Cadrez le prix de l’étiquette'}</p></div>
    <div class="cr-cam-acts">${m === 'etiq' ? `<button class="btn" data-cr="read-price" id="crRead">${ic('search', 18)} Lire le prix</button>` : ''}<button class="btn ghost" data-cr="cam-off">Arrêter la caméra</button></div>${CR.msg ? `<p class="alert" style="margin-top:8px">${esc(CR.msg)}</p>` : ''}`;
  crAttach();
}
function crDrawPend() {
  const el = $('#crPend'); if (!el) return; const p = CR.pending;
  if (!p) { el.hidden = true; el.innerHTML = ''; return; }
  el.hidden = false; const store = crCart().store, key = crKey(p.code, p.name), seen = p.name || p.code ? crSeen(key, store) : null;
  let info = '';
  if (p.loading) info = `<p class="small" style="margin:0">Recherche du nom de l’article…</p>`;
  else if (seen && p.price && seen.price !== p.price) { const d = Math.round((p.price - seen.price) / seen.price * 100); info = `<p class="small" style="margin:0">Vu à ${money(seen.price)} le ${dateFR(seen.date).slice(0, 5)} chez ${esc(store)} · <b style="color:${d > 0 ? 'var(--coral)' : 'var(--pos)'}">${d > 0 ? '+' : ''}${d} %</b></p>`; }
  else if (seen) info = `<p class="small b" style="margin:0;color:var(--pos)">${ic('check', 16)} Prix déjà connu chez ${esc(store)} (vu le ${dateFR(seen.date).slice(0, 5)})</p>`;
  else if (p.code && !p.name) info = `<p class="small" style="margin:0">Article inconnu : indiquez son nom une seule fois, il sera retenu.</p>`;
  const ch = p.price ? crCheaper(key, store, p.price) : null;
  if (ch) info += `<p class="small" style="margin:4px 0 0">Moins cher chez <b>${esc(ch.store)}</b> : ${money(ch.price)} (${dateFR(ch.date).slice(0, 5)})</p>`;
  if (p.note) info += `<p class="small" style="margin:4px 0 0">${esc(p.note)}</p>`;
  el.innerHTML = `${info}
    <div class="cr-pend-f"><label class="f">Article<input id="crName" value="${esc(p.name || '')}" placeholder="${p.code ? 'Nom de l’article' : 'Ex. Pain, pommes…'}" autocomplete="off"></label>
    <label class="f">Prix<input id="crPrice" inputmode="decimal" value="${p.price ? amountInput(p.price) : ''}" placeholder="0,00" autocomplete="off" class="cr-price"></label></div>
    ${ui.crMode === 'code' && CR.stream && !p.price && !p.loading ? `<button class="btn full" data-cr="read-price" style="margin-top:10px">${ic('search', 18)} Lire le prix sur l’étiquette</button><p class="tiny" style="margin:4px 0 0;text-align:center">Visez l’étiquette du rayon avec la caméra, puis touchez le bouton.</p>` : ''}
    <div class="cr-pend-a"><div class="cr-qty" role="group" aria-label="Quantité"><button type="button" data-cr="qty" data-v="-1" aria-label="Moins">−</button><span id="crQty">×${p.qty || 1}</span><button type="button" data-cr="qty" data-v="1" aria-label="Plus">+</button></div>
    <button class="btn" data-cr="add" id="crAdd" style="flex:1">Ajouter</button></div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px">${ui.crMode === 'code' && p.code ? `<label class="link" style="cursor:pointer;font-size:14px">Prix changé ? Photo de l’étiquette<input type="file" accept="image/*" capture="environment" data-cr-file="etiq" class="visually-hidden"></label>` : '<span></span>'}<button class="link" data-cr="cancel" type="button">Annuler</button></div>`;
  crPendTotal();
  if (!p.price && !p.loading) setTimeout(() => { const i = !p.name && p.code ? $('#crName') : $('#crPrice'); if (i && document.activeElement?.tagName !== 'INPUT') i.focus(); }, 30);
}
function crPendTotal() { const p = CR.pending, b = $('#crAdd'); if (!p || !b) return; const v = parseAmount($('#crPrice')?.value || ''); const ok = Number.isSafeInteger(v) && v > 0; b.textContent = ok ? 'Ajouter · ' + money(v * (p.qty || 1)) : 'Ajouter'; }
function crDrawCart() {
  const el = $('#crCart'); if (!el) return; const items = crCart()?.items || [];
  if (!items.length) { el.innerHTML = `<p class="empty" style="margin:8px 0">Panier vide. Scannez un premier article.</p>`; return; }
  el.innerHTML = [...items].reverse().map(i => `<div class="row-item cr-row"><span class="grow"><span class="t" style="display:block">${esc(i.name)}</span><span class="s" style="display:block">${i.qty > 1 ? '×' + i.qty + ' · ' : ''}${money(i.price)}</span></span><span class="amt">${money(i.price * i.qty)}</span>
    <button type="button" class="cr-mini" data-cr="dec" data-id="${esc(i.id)}" aria-label="Retirer un ${esc(i.name)}">−</button><button type="button" class="cr-mini" data-cr="inc" data-id="${esc(i.id)}" aria-label="Ajouter un ${esc(i.name)}">+</button></div>`).join('');
}

/* ---------- Caméra ---------- */
async function crCamOn() {
  CR.msg = '';
  if (!navigator.mediaDevices?.getUserMedia) { CR.msg = 'La caméra n’est pas disponible ici : utilisez « Prendre une photo » ou le pavé.'; crDrawCam(); return; }
  try { CR.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false }); }
  catch (e) { CR.stream = null; CR.msg = e && e.name === 'NotAllowedError' ? 'Accès à la caméra refusé. Autorisez-le dans les réglages du téléphone (Safari ou Chrome › Appareil photo), ou utilisez « Prendre une photo ».' : 'Caméra indisponible : ' + (e?.message || e); }
  crDrawCam();
}
function crCamOff() { clearInterval(CR.timer); CR.timer = null; CR.stream?.getTracks().forEach(t => t.stop()); CR.stream = null; }
function crAttach() {
  const v = $('#crVideo'); if (!v || !CR.stream) return;
  if (v.srcObject !== CR.stream) v.srcObject = CR.stream; v.play().catch(() => {});
  clearInterval(CR.timer); CR.timer = null;
  if (ui.crMode === 'code') CR.timer = setInterval(crTick, 280);
}
function crFrame(v, crop) {
  const w = v.videoWidth, h = v.videoHeight; if (!w || !h) return null;
  const cw = crop ? Math.round(w * 0.8) : w, chh = crop ? Math.round(h * 0.5) : h, x = (w - cw) / 2, y = (h - chh) / 2;
  const c = document.createElement('canvas'); c.width = cw; c.height = chh; c.getContext('2d', { willReadFrequently: true }).drawImage(v, x, y, cw, chh, 0, 0, cw, chh); return c;
}
async function crDetector() {
  if (CR.det) return CR.det;
  if ('BarcodeDetector' in window) {
    try { const f = await window.BarcodeDetector.getSupportedFormats(); if (f.includes('ean_13')) { const d = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e'].filter(x => f.includes(x)) }); return CR.det = { find: async c => (await d.detect(c))[0]?.rawValue || '' }; } } catch {}
  }
  await loadScriptOnce(CR_ZXING); const Z = window.ZXing;
  if (!Z || !Z.MultiFormatReader || !Z.HTMLCanvasElementLuminanceSource || !Z.HybridBinarizer || !Z.BinaryBitmap) throw Error('Lecteur de code-barres indisponible : utilisez « Étiquette » ou « Pavé »');
  const miss = e => [Z.NotFoundException, Z.ChecksumException, Z.FormatException].some(K => K && e instanceof K);
  const hints = new Map(); hints.set(Z.DecodeHintType.POSSIBLE_FORMATS, [Z.BarcodeFormat.EAN_13, Z.BarcodeFormat.EAN_8, Z.BarcodeFormat.UPC_A, Z.BarcodeFormat.UPC_E]); hints.set(Z.DecodeHintType.TRY_HARDER, true);
  const r = new Z.MultiFormatReader(); r.setHints(hints);
  return CR.det = { find: async c => { try { return r.decodeWithState(new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(c)))).getText(); } catch (e) { if (miss(e)) return ''; throw e; } finally { r.reset(); } } };
}
async function crTick() {
  if (CR.busy || CR.pending || ui.crMode !== 'code') return; const v = $('#crVideo'); if (!v || v.readyState < 2) return;
  CR.busy = true;
  try {
    const c = crFrame(v, true); if (!c) return; const det = await crDetector(); let code = String(await det.find(c) || '').replace(/\D/g, '');
    if (code.length === 12) code = '0' + code;                                       // UPC-A → EAN-13
    if (!eanOK(code) || (code === CR.last && Date.now() - CR.lastAt < 2500)) return;
    CR.last = code; CR.lastAt = Date.now(); navigator.vibrate?.(60); crOnCode(code);
  } catch (e) { CR.msg = e.message || String(e); clearInterval(CR.timer); CR.timer = null; crDrawCam(); }
  finally { CR.busy = false; }
}
async function crOnCode(code) {
  const store = crCart().store, key = crKey(code), known = state.prices?.[key], seen = crSeen(key, store);
  CR.pending = { code, name: known?.n || '', price: seen?.price || 0, qty: 1, loading: !known };
  const h = $('#crHint'); if (h) h.textContent = 'Article lu ✓';
  crDrawPend(); $('#crPend')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  if (known) return;
  try {
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 5000);
    const r = await fetch('https://world.openfoodfacts.org/api/v2/product/' + code + '.json?fields=product_name_fr,product_name,brands,quantity', { signal: ctl.signal }); clearTimeout(to);
    const j = r.ok ? await r.json() : null, pr = j?.product;
    if (CR.pending?.code !== code) return;
    const name = pr ? [(pr.product_name_fr || pr.product_name || '').trim(), (pr.brands || '').split(',')[0].trim(), (pr.quantity || '').trim()].filter(Boolean).join(' · ') : '';
    CR.pending.name = $('#crName')?.value.trim() || name.slice(0, 80); CR.pending.price = parseAmount($('#crPrice')?.value || '') || CR.pending.price;
  } catch { if (CR.pending?.code === code) CR.pending.note = 'Pas de connexion : indiquez le nom vous-même.'; }
  if (CR.pending?.code === code) { CR.pending.loading = false; crDrawPend(); }
}
function crPendNew(p) { CR.pending = { code: '', name: '', price: 0, qty: 1, ...p }; crDrawPend(); }

/* ---------- Lecture du prix sur une étiquette ---------- */
async function crOcr() {
  if (CR.ocr) return CR.ocr;
  await loadScriptOnce('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');
  const w = await window.Tesseract.createWorker('fra', 1); await w.setParameters({ tessedit_pageseg_mode: '11' }); return CR.ocr = w;
}
/* Le prix d'une étiquette est le nombre « 3,59 » / « 3€59 » écrit le plus gros, hors prix au kilo ou au litre */
function crPickPrice(data) {
  const out = [];
  for (const line of data.lines || []) {
    const txt = (line.text || '').replace(/(\d)[oO]/g, '$10').replace(/[oO](\d)/g, '0$1').replace(/\s+/g, ' ');
    if (/\b(kg|kilo|litre|\/ ?l\b|le l\b|prix au|soit)\b/i.test(txt)) continue;
    const hgt = Math.max(1, ...(line.words || []).map(w => (w.bbox?.y1 || 0) - (w.bbox?.y0 || 0)));
    for (const m of txt.matchAll(/(\d{1,3}) ?[,.€] ?(\d{2})(?!\d)/g)) { const v = Number(m[1]) * 100 + Number(m[2]); if (v > 0 && v < 100000) out.push({ v, hgt }); }
  }
  out.sort((a, b) => b.hgt - a.hgt); return out[0]?.v || 0;
}
async function crReadPrice(canvas, btn) {
  const b = btn || $('#crRead'), lbl = b?.innerHTML; if (b) { b.disabled = true; b.textContent = 'Lecture…'; }
  try {
    const w = await crOcr(), { data } = await w.recognize(canvas), v = crPickPrice(data);
    if (!CR.pending) CR.pending = { code: '', name: '', price: 0, qty: 1 };
    if (v) { CR.pending.price = v; CR.pending.note = ''; } else CR.pending.note = 'Prix non lu : rapprochez-vous de l’étiquette, ou tapez-le.';
    crDrawPend();
  } catch (e) { CR.msg = 'Lecture impossible : ' + (e.message || e) + '. Une connexion est nécessaire la première fois.'; crDrawCam(); }
  finally { if (b && b.isConnected) { b.disabled = false; b.innerHTML = lbl; } }
}
async function crFromFile(file, kind) {
  if (!file) return;
  const bmp = await createImageBitmap(file), sc = Math.min(1, 1600 / bmp.width), c = document.createElement('canvas');
  c.width = Math.round(bmp.width * sc); c.height = Math.round(bmp.height * sc); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  if (kind === 'code') {
    try { const det = await crDetector(); let code = String(await det.find(c) || '').replace(/\D/g, ''); if (code.length === 12) code = '0' + code; if (eanOK(code)) return crOnCode(code); } catch {}
    CR.msg = 'Code-barres non lu sur la photo : réessayez de plus près, bien à plat.'; crDrawCam(); return;
  }
  if (CR.pending) CR.pending.name = $('#crName')?.value.trim() || CR.pending.name;
  return crReadPrice(c);
}

/* ---------- Actions ---------- */
function crAdd() {
  const p = CR.pending; if (!p) return; const name = ($('#crName')?.value || '').trim(), price = parseAmount($('#crPrice')?.value || '');
  if (!name) { alert('Indiquez le nom de l’article.'); $('#crName')?.focus(); return; }
  if (!Number.isSafeInteger(price) || price <= 0) { alert('Indiquez le prix.'); $('#crPrice')?.focus(); return; }
  const c = crCart(), key = crKey(p.code, name), qty = p.qty || 1;
  const same = c.items.find(i => i.key === key && i.price === price);
  if (same) same.qty += qty; else c.items.push({ id: uid(), key, code: p.code || '', name: name.slice(0, 80), price, qty });
  crRemember({ key, code: p.code, name: name.slice(0, 80), price }, c.store); c.at = Date.now();
  save(); CR.pending = null; CR.lastAt = Date.now(); toast(name + ' ajouté · ' + money(price * qty));
  if (ui.crMode === 'pave') crPendNew({}); else crDrawPend();
  crDrawTop(); crDrawCart(); const h = $('#crHint'); if (h) h.textContent = ui.crMode === 'code' ? 'Visez le code-barres' : 'Cadrez le prix de l’étiquette';
}
function crPay() {
  const c = crCart(); if (!c?.items.length) return;
  const fb = crBudgetCat() || 'Autres', total = crTotal();
  const lines = c.items.map(i => ({ label: i.name + (i.qty > 1 ? ' ×' + i.qty : ''), category: ticketCategory(i.name, fb), subcategory: '', amount: i.price * i.qty }));
  const sub = catByName('Alimentation')?.subs.includes('Supermarché') ? 'Supermarché' : '';
  txForm('expense', { amount: total, label: c.store, category: fb, subcategory: fb === 'Alimentation' ? sub : '', split: true, splits: lines, store: c.store, note: 'Mode Courses · ' + crCount() + ' article' + (crCount() > 1 ? 's' : ''),
    onSaved: () => { state.cart = null; CR.pending = null; crCamOff(); ui.page = 'courses'; } });
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-cr]'); if (!b) return; e.preventDefault();
  const a = b.dataset.cr, c = crCart();
  switch (a) {
    case 'store': case 'store-in': {
      const name = a === 'store' ? b.dataset.v : ($('#crStoreIn')?.value || '').trim(); if (!name) { $('#crStoreIn')?.focus(); break; }
      if (c?.items.length) { c.store = name; } else state.cart = { store: name, items: [], at: Date.now() };
      save(); render(); scrollTo(0, 0); break;
    }
    case 'change-store': { if (c?.items.length && !confirm('Changer de magasin ? Les ' + crCount() + ' articles du panier sont gardés.')) break; const items = c?.items || []; state.cart = { store: '', items, at: Date.now() }; crCamOff(); save(); render(); break; }
    case 'mode': ui.crMode = b.dataset.v; CR.pending = ui.crMode === 'pave' ? CR.pending : (CR.pending && (CR.pending.name || CR.pending.price) ? CR.pending : null); CR.msg = '';
      document.querySelectorAll('[data-cr="mode"]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === ui.crMode)));
      if (ui.crMode === 'pave' || ui.crMode === 'ticket') crCamOff(); crDrawCam(); crDrawPend(); break;
    case 'cam-on': crCamOn(); break;
    case 'cam-off': crCamOff(); crDrawCam(); break;
    case 'read-price': { const v = $('#crVideo'); const cv = v && crFrame(v, false); if (!cv) break; if (CR.pending) { CR.pending.name = $('#crName')?.value.trim() || CR.pending.name; CR.pending.price = parseAmount($('#crPrice')?.value || '') || CR.pending.price; } crReadPrice(cv, b); break; }
    case 'qty': { const p = CR.pending; if (!p) break; p.qty = Math.max(1, Math.min(99, (p.qty || 1) + Number(b.dataset.v))); $('#crQty').textContent = '×' + p.qty; crPendTotal(); break; }
    case 'add': crAdd(); break;
    case 'cancel': CR.pending = null; CR.last = ''; if (ui.crMode === 'pave') crPendNew({}); else crDrawPend(); { const h = $('#crHint'); if (h) h.textContent = ui.crMode === 'code' ? 'Visez le code-barres' : 'Cadrez le prix de l’étiquette'; } break;
    case 'inc': case 'dec': {
      const i = c?.items.find(x => x.id === b.dataset.id); if (!i) break;
      if (a === 'inc') i.qty++; else if (i.qty > 1) i.qty--; else c.items = c.items.filter(x => x !== i);
      save({ silent: false }); crDrawTop(); crDrawCart(); break;
    }
    case 'clear': if (!c?.items.length || !confirm('Vider le panier (' + crCount() + ' articles) ? Les prix retenus sont gardés.')) break; c.items = []; save(); crDrawTop(); crDrawCart(); break;
    case 'pay': crPay(); break;
  }
});
document.addEventListener('input', e => {
  if (e.target.id === 'crPrice') crPendTotal();
  if ((e.target.id === 'crName' || e.target.id === 'crPrice') && CR.pending) { CR.pending.name = $('#crName').value; CR.pending.price = parseAmount($('#crPrice').value) || 0; }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.target.id === 'crPrice' || e.target.id === 'crName')) { e.preventDefault(); crAdd(); } });
document.addEventListener('change', e => { const k = e.target.dataset?.crFile; if (!k) return; const f = e.target.files?.[0]; e.target.value = ''; crFromFile(f, k).catch(err => { CR.msg = err.message || String(err); crDrawCam(); }); });
document.addEventListener('visibilitychange', () => { if (document.hidden && CR.stream) { crCamOff(); crDrawCam(); } });
/* Appelé après chaque affichage : redessine l'écran Courses, coupe la caméra ailleurs */
window.coursesMounted = () => {
  if (ui.page === 'courses' && ui.tab === 'plus') crDrawAll();
  else { if (CR.stream) crCamOff(); CR.pending = null; if (CR.ocr) { CR.ocr.terminate().catch(() => {}); CR.ocr = null; } }
};
window.coursesMounted();
