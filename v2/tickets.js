/* ---------- Mon Budget v2 · Courses › onglet « Ticket » : importer des tickets de caisse ----------
   PDF des applis d'enseigne (dossier iCloud, Fichiers…), photo d'un ticket papier ou texte collé.
   Tout est lu sur l'appareil ; le ticket n'est gardé nulle part. Un ticket qui correspond à une
   opération déjà sur le compte (même montant, à 3 jours près) la détaille au lieu d'en créer une autre. */
'use strict';
(function () {

const TK = { lots: [], vue: null, msg: '', busy: '', colle: false, texte: '' };
const courant = () => TK.lots[TK.lots.length === 1 ? 0 : TK.vue] || null;
const retirer = () => { const x = courant(); TK.lots = TK.lots.filter(y => y !== x); TK.vue = null; };
const MOIS = { janv: 1, janvier: 1, fevr: 2, fevrier: 2, mars: 3, avr: 4, avril: 4, mai: 5, juin: 6, juil: 7, juillet: 7, aout: 8, sept: 9, septembre: 9, oct: 10, octobre: 10, nov: 11, novembre: 11, dec: 12, decembre: 12 };
const pad = n => String(n).padStart(2, '0');
const jours = (a, b) => Math.abs((new Date(a) - new Date(b)) / 864e5);

/* Enseigne et date lues en tête du ticket */
function tkEntete(text) {
  const lignes = String(text || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  let date = '';
  for (const l of lignes) {
    let m = l.match(/\b(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})\b/);
    if (m) { const y = m[3].length === 2 ? '20' + m[3] : m[3], mo = Number(m[2]), d = Number(m[1]); if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31 && y >= 2020) { date = `${y}-${pad(mo)}-${pad(d)}`; break; } }
    m = norm(l).match(/\b(\d{1,2})(?:er)? ([a-z]+)\.? (\d{4})\b/);
    if (m && MOIS[m[2]]) { date = `${m[3]}-${pad(MOIS[m[2]])}-${pad(m[1])}`; break; }
  }
  const connues = [...new Set([...(state.stores || []).map(s => s.name), ...CR_STORES])];
  const tout = norm(lignes.join(' '));   // l'enseigne peut n'être écrite qu'en bas (« VOTRE INTERMARCHE ») ou dans l'adresse web
  const pos = s => { const k = norm(s).replace(/[^a-z0-9]+/g, ' ').trim(), m = tout.replace(/[^a-z0-9]+/g, ' ').match(new RegExp('\\b' + k.replace(/ /g, ' ?') + '\\b')); return m ? m.index : -1; };
  let store = connues.map(s => [s, pos(s)]).filter(x => x[1] >= 0).sort((a, b) => a[1] - b[1])[0]?.[0] || '';
  if (!store && /\bmarket\b/.test(tout)) store = 'Carrefour Market';
  const sure = !!store;
  if (!store) { const l = lignes.slice(0, 5).find(l => /[a-zA-Z]{3}/.test(l) && !/\d{2}[\/.]\d{2}|tel|siret|bienvenue|ticket|www|http/i.test(l)); store = l ? l.replace(/^(?:s\.?a\.?s\.?|sarl|sa)\s+/i, '').replace(/\s+/g, ' ').slice(0, 40) : ''; }
  return { date, store, sure };
}

/* Un ticket lu : lignes, total, contrôle, opération déjà sur le compte */
function tkLire(text, nom) {
  const r = parseTicketText(text), h = tkEntete(text), fb = catByName('Alimentation') ? 'Alimentation' : 'Autres';
  const store = h.sure ? h.store : (crCart()?.store || h.store || ''), date = h.date || today(), total = r.total || r.sum;
  const lignes = r.items.map(i => ({ label: i.label, qty: i.qty || 1, amount: i.amount, category: ticketCategory(i.label, fb), garder: true }));
  const cle = norm(store) + '|' + date + '|' + total;
  const deja = state.transactions.find(t => t.ticketKey === cle && t.splits?.length) || state.transactions.find(t => t.type === 'expense' && t.amount === total && t.splits?.length && jours(t.date, date) <= 3);   // déjà détaillée (même montant, à 3 jours près)
  const op = deja ? null : state.transactions.filter(t => t.type === 'expense' && !t.treatment && !t.splits?.length && t.amount === total && jours(t.date, date) <= 3 && !isPlanned(t))
    .sort((a, b) => jours(a.date, date) - jours(b.date, date))[0] || null;
  return { id: uid(), nom: nom || 'Texte collé', store, date, total, sum: r.sum, lignes, cle, deja: deja || null, op, garder: !deja && lignes.length > 0 };
}
const somme = l => l.lignes.filter(x => x.garder).reduce((a, x) => a + x.amount, 0);
const lignesOp = l => l.lignes.filter(x => x.garder).map(x => ({ label: x.label + (x.qty > 1 ? ' ×' + x.qty : ''), category: x.category, subcategory: '', amount: x.amount }));

/* ---------- Dessin de l'onglet ---------- */
function tkDraw(el) {
  el.hidden = false;
  if (courant()) { el.innerHTML = tkVerifier(courant()); return; }
  if (TK.lots.length > 1) { el.innerHTML = tkListe(); return; }
  el.innerHTML = `<div class="card" style="display:flex;flex-direction:column;gap:10px">
    <h2 style="margin:0;font:700 18px Outfit,sans-serif">Importer un ticket de caisse</h2>
    <label class="tk-drop" data-tk-drop><input type="file" accept="application/pdf,.pdf,image/*" multiple data-tk-file class="visually-hidden">${ic('dl', 26)}<b>Choisir un ou plusieurs tickets</b><span class="tiny">PDF de l’appli de l’enseigne (Fichiers › iCloud Drive, par ex. un dossier « Tickets ») ou photo d’un ticket papier</span></label>
    <button type="button" class="btn ghost full" data-tk="colle">Coller le texte d’un ticket</button>
    ${TK.colle ? `<textarea data-tk-texte rows="6" class="ex-txt" placeholder="Collez ici le texte du ticket (une ligne par article, avec le TOTAL)">${esc(TK.texte)}</textarea><button type="button" class="btn full" data-tk="analyser">Lire ce texte</button>` : ''}
    <p class="tiny" style="margin:0">Ticket papier : photo, ou sur iPhone l’icône de texte › « Tout sélectionner » › Copier, puis « Coller ». Sur PC : Win + Maj + S › « Copier tout le texte ».</p>
    ${TK.busy ? `<p class="small b" style="margin:0">${esc(TK.busy)}</p>` : ''}${TK.msg ? `<p class="alert" style="margin:0">${esc(TK.msg)}</p>` : ''}
    <p class="tiny" style="margin:0">Le ticket est lu sur l’appareil et n’est gardé nulle part. Seules les lignes que vous validez sont enregistrées.</p></div>`;
}
function tkVerifier(l) {
  const s = somme(l), ok = l.total && s === l.total;
  return `<div class="card" style="display:flex;flex-direction:column;gap:10px">
    <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><span><b style="font-size:16px">${esc(l.store || 'Ticket')}</b><span class="tiny" style="display:block">${l.date ? dateFR(l.date) : ''} · ${l.lignes.length} ligne${l.lignes.length > 1 ? 's' : ''}</span></span><span class="num" style="font:800 24px Outfit,sans-serif">${money(l.total)}</span></div>
    <div class="tk-ctrl ${ok ? 'ok' : 'ko'}">${ok ? '✓ Somme des lignes = total du ticket (' + money(l.total) + ')' : `Somme des lignes cochées ${money(s)} · total du ticket ${money(l.total)} : écart ${money(Math.abs(l.total - s))} (ligne mal lue ou décochée ?)`}</div>
    ${l.deja ? `<p class="alert" style="margin:0">Ce ticket semble déjà importé (${dateFR(l.deja.date).slice(0, 5)} · ${esc(l.deja.label)}).</p>` : ''}
    <div class="list">${l.lignes.map((x, k) => `<div class="row-item tk-l${x.garder ? '' : ' off'}"><input type="checkbox" data-tk-garder="${k}" ${x.garder ? 'checked' : ''} aria-label="Garder ${esc(x.label)}">
      <span class="grow"><input class="tk-in" data-tk-lab="${k}" value="${esc(x.label)}" aria-label="Article"><select class="tk-sel" data-tk-cat="${k}" aria-label="Catégorie de ${esc(x.label)}">${catOptions(x.category, 'expense')}</select></span>
      <input class="tk-in tk-amt" data-tk-amt="${k}" inputmode="decimal" value="${amountInput(x.amount)}" aria-label="Prix de ${esc(x.label)}"></div>`).join('')}</div>
    ${l.op ? `<div class="tk-op"><span class="small">Déjà sur votre compte, même montant :</span><b style="display:block">${esc(l.op.label)} · ${dateFR(l.op.date).slice(0, 5)} · ${esc(accName(l.op.account))}</b><span class="small">Le ticket peut <b>détailler cette opération</b> : pas de doublon, le total ne change pas.</span></div>` : ''}
    <button type="button" class="btn full" data-tk="panier">Mettre dans le panier (${l.lignes.filter(x => x.garder).length} lignes)</button>
    ${l.op ? `<button type="button" class="btn full" data-tk="detailler">Détailler l’opération « ${esc(l.op.label.slice(0, 24))} »</button>` : ''}
    <button type="button" class="btn ghost full" data-tk="depense">${l.op ? 'Non, créer une nouvelle dépense' : 'Enregistrer comme dépense détaillée'}</button>
    <button type="button" class="btn ghost full" data-tk="annuler">${TK.lots.length > 1 ? 'Retour à la liste' : 'Annuler'}</button></div>`;
}
function tkListe() {
  const n = TK.lots.filter(l => l.garder).length;
  return `<div class="card" style="display:flex;flex-direction:column;gap:10px"><b style="font-size:16px">${TK.lots.length} tickets lus</b>
    <div class="list">${TK.lots.map((l, k) => `<div class="row-item tk-l${l.garder ? '' : ' off'}"><input type="checkbox" data-tk-lot="${k}" ${l.garder ? 'checked' : ''} ${l.lignes.length ? '' : 'disabled'} aria-label="Importer ce ticket">
      <button type="button" class="grow" data-tk="voir" data-k="${k}" style="border:0;background:none;text-align:left;padding:0;min-height:44px"><span class="t" style="display:block">${esc(l.store || l.nom)}</span><span class="s" style="display:block">${l.date ? dateFR(l.date).slice(0, 5) : '?'} · ${l.lignes.length} lignes · ${l.deja ? 'déjà importé' : !l.lignes.length ? 'rien de lisible' : l.op ? 'détaille ' + esc(l.op.label.slice(0, 18)) + ' du ' + dateFR(l.op.date).slice(0, 5) : 'nouvelle dépense'}${l.total && somme(l) !== l.total ? ' · <b class="neg">écart</b>' : ''}</span></button>
      <span class="amt neg">${money(l.total)}</span></div>`).join('')}</div>
    <p class="tiny" style="margin:0">Un ticket déjà importé (même enseigne, date et total) est laissé de côté. Touchez un ticket pour vérifier ses lignes.</p>
    <button type="button" class="btn full" data-tk="valider" ${n ? '' : 'disabled'}>Valider ${n} ticket${n > 1 ? 's' : ''}</button>
    <button type="button" class="btn ghost full" data-tk="annuler">Annuler</button></div>`;
}
const redraw = () => { const el = $('#crCam'); if (el && ui.crMode === 'ticket') tkDraw(el); };

/* ---------- Lecture des fichiers ---------- */
async function tkFichiers(files) {
  TK.msg = ''; const lus = [];
  for (const [i, f] of [...files].entries()) {
    TK.busy = `Lecture du ticket ${i + 1} sur ${files.length}…`; redraw();
    try {
      const pdf = /pdf/i.test(f.type) || /\.pdf$/i.test(f.name);
      const prog = p => { TK.busy = `Lecture ${pdf ? 'du ticket (image)' : 'de la photo'} ${i + 1} sur ${files.length}… ${p} %`; redraw(); };
      const txt = pdf ? await ticketFromPDF(f, prog) : await ticketFromImage(f, prog);
      lus.push(tkLire(txt, f.name));
    } catch (err) { lus.push({ id: uid(), nom: f.name, store: '', date: '', total: 0, sum: 0, lignes: [], garder: false, err: err.message }); }
  }
  TK.busy = ''; TK.vue = null; TK.lots = lus.filter(l => l.lignes.length || files.length > 1);
  if (!TK.lots.length) TK.msg = 'Aucun article reconnu. Essayez le PDF d’origine de l’enseigne (pas une copie masquée), une photo plus nette, ou collez le texte.';
  redraw();
}

/* ---------- Enregistrer ---------- */
function tkCompte() { const c = activeAccounts(); return accountById(ui.acc) || c.find(a => a.type !== 'epargne') || c[0]; }
function tkCreer(l) {
  const a = tkCompte(); if (!a) return null;
  const parts = lignesOp(l), parCat = {}; parts.forEach(p => parCat[p.category] = (parCat[p.category] || 0) + p.amount);
  const cat = Object.entries(parCat).sort((x, y) => y[1] - x[1])[0]?.[0] || 'Alimentation', def = isDeferredAcc(a);
  const t = { id: uid(), type: 'expense', date: l.date, amount: somme(l), label: l.store || 'Courses', category: cat, subcategory: '', account: a.id, payment: def ? 'deferred' : 'card', splits: parts, store: l.store, note: 'Ticket importé', ticketKey: l.cle, fromTicket: true };
  if (def) t.dueDate = dueDateFor(a, l.date);
  upsertTx(t); return t;
}
function tkDetailler(l) { const t = l.op; if (!t) return; t.splits = lignesOp(l); t.store ||= l.store; t.ticketKey = l.cle; t.note = (t.note ? t.note + ' · ' : '') + 'Ticket importé'; }
const fini = () => { TK.lots = []; TK.vue = null; TK.colle = false; TK.texte = ''; save(); render(); };

document.addEventListener('click', e => {
  const b = e.target.closest('[data-tk]'); if (!b) return; e.preventDefault();
  const a = b.dataset.tk, l = courant();
  if (a === 'colle') { TK.colle = !TK.colle; redraw(); setTimeout(() => document.querySelector('[data-tk-texte]')?.focus(), 50); }
  else if (a === 'analyser') { const t = document.querySelector('[data-tk-texte]')?.value || ''; TK.texte = t; const r = tkLire(t); if (!r.lignes.length) { TK.msg = 'Aucun article reconnu dans ce texte : il faut une ligne par article avec son prix, et le TOTAL.'; redraw(); return; } TK.lots = [r]; TK.msg = ''; redraw(); }
  else if (a === 'annuler') { if (TK.lots.length > 1 && TK.vue !== null) TK.vue = null; else TK.lots = []; TK.msg = ''; redraw(); }
  else if (a === 'voir') { const k = Number(b.dataset.k); if (!TK.lots[k]?.lignes.length) return; TK.vue = k; redraw(); }
  else if (a === 'panier' && l) {
    const c = crCart(); if (!c) return; if (l.store && !c.items.length) c.store = l.store;
    for (const x of l.lignes.filter(x => x.garder)) { const unit = Math.round(x.amount / (x.qty || 1)), qty = unit * (x.qty || 1) === x.amount ? (x.qty || 1) : 1, price = qty > 1 ? unit : x.amount;
      c.items.push({ id: uid(), key: crKey('', x.label), code: '', name: x.label.slice(0, 80), price, qty }); if (price > 0) crRemember({ key: crKey('', x.label), code: '', name: x.label.slice(0, 80), price }, c.store); }
    c.at = Date.now(); toast(l.lignes.filter(x => x.garder).length + ' lignes mises dans le panier'); retirer(); save(); crDrawTop(); crDrawCart(); redraw();
  }
  else if (a === 'detailler' && l?.op) { const op = l.op, parts = lignesOp(l); op.ticketKey = l.cle; retirer(); txForm('expense', { tx: op, split: true, splits: parts }); }
  else if (a === 'depense' && l) { const parts = lignesOp(l), lab = l.store || crCart()?.store || 'Courses'; retirer();
    txForm('expense', { amount: somme(l), label: lab, date: l.date, category: parts[0]?.category || 'Alimentation', split: true, splits: parts, store: l.store, note: 'Ticket importé', onSaved: t => { t.ticketKey = l.cle; t.fromTicket = true; save(); } }); }
  else if (a === 'valider') {
    let nD = 0, nN = 0; for (const x of TK.lots.filter(x => x.garder && x.lignes.length)) { if (x.op) { tkDetailler(x); nD++; } else if (tkCreer(x)) nN++; }
    toast([nD ? nD + ' opération' + (nD > 1 ? 's' : '') + ' détaillée' + (nD > 1 ? 's' : '') : '', nN ? nN + ' dépense' + (nN > 1 ? 's' : '') + ' créée' + (nN > 1 ? 's' : '') : ''].filter(Boolean).join(' · ') || 'Rien à importer'); fini();
  }
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.matches?.('[data-tk-file]')) { const f = [...(el.files || [])]; el.value = ''; if (f.length) tkFichiers(f); }
  else if (el.matches?.('[data-tk-garder]')) { courant().lignes[Number(el.dataset.tkGarder)].garder = el.checked; redraw(); }
  else if (el.matches?.('[data-tk-cat]')) courant().lignes[Number(el.dataset.tkCat)].category = el.value;
  else if (el.matches?.('[data-tk-lot]')) { TK.lots[Number(el.dataset.tkLot)].garder = el.checked; redraw(); }
  else if (el.matches?.('[data-tk-amt]')) { const v = parseAmount(el.value); if (Number.isSafeInteger(v)) courant().lignes[Number(el.dataset.tkAmt)].amount = v; redraw(); }
  else if (el.matches?.('[data-tk-lab]')) { const x = courant().lignes[Number(el.dataset.tkLab)]; x.label = el.value.trim() || x.label; }
});
document.addEventListener('input', e => { if (e.target.matches?.('[data-tk-texte]')) TK.texte = e.target.value; });
document.addEventListener('dragover', e => { const d = e.target.closest?.('[data-tk-drop]'); if (d) { e.preventDefault(); d.classList.add('over'); } });
document.addEventListener('dragleave', e => e.target.closest?.('[data-tk-drop]')?.classList.remove('over'));
document.addEventListener('drop', e => { const d = e.target.closest?.('[data-tk-drop]'); if (!d) return; e.preventDefault(); d.classList.remove('over'); const f = [...(e.dataTransfer.files || [])]; if (f.length) tkFichiers(f); });

window.tkDraw = tkDraw;
window.__tickets = { tkLire, tkEntete, TK };
})();
