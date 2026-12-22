/* ---------- Mon Budget v2 · Documents et outils › Extraire des opérations ----------
   A. Relevé PDF Revolut (« Transactions du compte ») lu sur l'appareil, colonne par colonne,
      avec contrôle des soldes ligne à ligne.
   B. Texte collé (capture Win + Maj + S › « Copier tout le texte », ou copier-coller d'un relevé).
   Les lignes lues ne sont gardées nulle part : « Envoyer vers l'import » ouvre l'import habituel
   (choix du compte, doublons, échéances reconnues). Rien n'est ajouté sans validation. */
'use strict';
(function () {

const MOIS = { janv: 1, janvier: 1, jan: 1, 'févr': 2, fevr: 2, 'février': 2, fevrier: 2, feb: 2, mars: 3, mar: 3, avr: 4, avril: 4, apr: 4, mai: 5, may: 5, juin: 6, jun: 6,
  juil: 7, juillet: 7, jul: 7, 'août': 8, aout: 8, aug: 8, sept: 9, septembre: 9, sep: 9, oct: 10, octobre: 10, nov: 11, novembre: 11, 'déc': 12, dec: 12, 'décembre': 12, decembre: 12 };
const RE_DATE_L = /^(\d{1,2})(?:er)?\s+([A-Za-zÀ-ÿ]+)\.?\s+(\d{4})$/;
const RE_MT = /^[-−+]?\s?€?\s?\d{1,3}(?:[\s  .]?\d{3})*[,.]\d{2}\s?€?$/;
const pad = n => String(n).padStart(2, '0');
const isoL = (j, m, a) => { const k = MOIS[m.toLowerCase().replace(/\.$/, '')]; return k ? `${a}-${pad(k)}-${pad(j)}` : ''; };
const num = t => { let x = String(t).replace(/[€\s  ]/g, '').replace('−', '-');
  if (x.includes(',') && x.includes('.')) x = x.lastIndexOf(',') > x.lastIndexOf('.') ? x.replace(/\./g, '').replace(',', '.') : x.replace(/,/g, '');
  else x = x.replace(',', '.'); const v = parseFloat(x); return isNaN(v) ? null : Math.round(v * 100); };
const eur = c => (c / 100).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const escH = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const SVG = { back: '<path d="M15 18l-6-6 6-6"/>', lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>', file: '<path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 3v5h5"/>' };
const svg = (k, s = 20) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${SVG[k]}</svg>`;
const top = title => `<div class="page-top"><div class="row"><button class="back" data-out-go="outils" aria-label="Retour">${svg('back', 20)}</button><h1>${title}</h1></div></div>`;

/* État de la page (jamais enregistré) */
const X = { lignes: [], source: '', fichier: '', banque: '', msgs: [], texte: '', controle: null };

/* ---------- A. Relevé PDF Revolut ---------- */
/* Lit les lignes de la section « Transactions du compte » ; ignore « en attente », « annulées », coffres. */
function lireRevolut(pages) {
  const out = []; let actif = false, msgs = [], vu = false;
  for (const items of pages) {
    const enTete = items.filter(i => /^argent sortant$/i.test(i.s)).sort((a, b) => b.y - a.y).find(h => items.some(i => /^description$/i.test(i.s) && Math.abs(i.y - h.y) < 3));   // tableau des opérations (pas le résumé du solde)
    const cols = enTete ? (() => {
      const meme = items.filter(i => Math.abs(i.y - enTete.y) < 3);
      const c = k => meme.find(i => k.test(i.s));
      const centre = i => i ? i.x + i.w / 2 : null;
      return { y: enTete.y, xDesc: c(/^description$/i)?.x ?? 160, sortant: centre(enTete), entrant: centre(c(/^argent entrant$/i)), solde: centre(c(/^solde$/i)) };
    })() : null;
    /* Titres de section, du haut vers le bas de la page */
    const titres = items.filter(i => /^transactions\b/i.test(i.s) || /^(r[ée]sum[ée]|coffre|transactions en attente|transactions annul)/i.test(i.s)).sort((a, b) => b.y - a.y);
    const sectionA = y => { const t = titres.filter(t => t.y > y).pop(); return t ? /^transactions du compte/i.test(t.s) : null; };
    if (!cols) { const t = titres[titres.length - 1]; if (t) actif = /^transactions du compte/i.test(t.s); continue; }
    vu = true;
    const corps = items.filter(i => i.y < cols.y - 2).sort((a, b) => b.y - a.y || a.x - b.x);
    /* Dates : une par opération, dans la colonne Date */
    const lignesY = [];
    for (const i of corps) { if (i.x >= cols.xDesc - 4) continue; let l = lignesY.find(l => Math.abs(l.y - i.y) < 3); if (!l) { l = { y: i.y, s: [] }; lignesY.push(l); } l.s.push(i.s); }
    const dates = lignesY.map(l => { const m = l.s.join(' ').replace(/\s+/g, ' ').trim().match(RE_DATE_L); return m ? { y: l.y, d: isoL(m[1], m[2], m[3]) } : null; }).filter(d => d && d.d);
    dates.forEach((d, k) => {
      const s = sectionA(d.y); if (s !== null) actif = s; if (!actif) return;
      const bas = k + 1 < dates.length ? dates[k + 1].y + 2 : -1e9;
      const titreDessous = titres.find(t => t.y < d.y && t.y > bas); const fin = titreDessous ? titreDessous.y + 2 : bas;
      const bloc = corps.filter(i => i.y <= d.y + 3 && i.y > fin);
      const desc = bloc.filter(i => i.x >= cols.xDesc - 4 && !RE_MT.test(i.s) && i.x + i.w / 2 < (cols.sortant || 1e9) - 40);
      const mts = bloc.filter(i => RE_MT.test(i.s) && i.x >= cols.xDesc);
      const plus = c => cols[c] == null ? 1e9 : 0;
      const pres = (a, c) => cols[c] == null ? 1e9 : Math.abs(a.x + a.w / 2 - cols[c]);
      let sortant = null, entrant = null, solde = null;
      for (const a of mts) { const v = Math.abs(num(a.s)); const c = ['sortant', 'entrant', 'solde'].map(c => [c, pres(a, c) + plus(c)]).sort((x, y) => x[1] - y[1])[0][0];
        if (c === 'sortant' && sortant === null) sortant = v; else if (c === 'entrant' && entrant === null) entrant = v; else if (c === 'solde' && solde === null) solde = (/^[-−]/.test(a.s) ? -1 : 1) * v; }
      const lgs = []; for (const i of desc) { let l = lgs.find(l => Math.abs(l.y - i.y) < 3); if (!l) { l = { y: i.y, s: [] }; lgs.push(l); } l.s.push(i); }
      const txt = lgs.sort((a, b) => b.y - a.y).map(l => l.s.sort((a, b) => a.x - b.x).map(i => i.s).join(' ').replace(/\s+/g, ' ').trim());
      const iDet = txt.findIndex((t, n) => n && /^(à|a|vers|de|from|to|carte|card|référence|reference|réf|ref)\s?:/i.test(t));
      const libelle = (iDet > 0 ? txt.slice(0, iDet) : txt.slice(0, 1)).join(' ');
      const details = (iDet > 0 ? txt.slice(iDet) : txt.slice(1)).join(' · ');
      if (sortant === null && entrant === null) { msgs.push(`Ligne du ${d.d.split('-').reverse().join('/')} sans montant lisible : ignorée.`); return; }
      out.push({ date: d.d, libelle: libelle || 'Opération Revolut', details, montant: (entrant || 0) - (sortant || 0), solde, garder: true });
    });
  }
  if (!vu) msgs.push('Colonnes « Argent sortant / Argent entrant » introuvables : ce PDF ne ressemble pas à un relevé Revolut.');
  return { lignes: out, msgs };
}

/* Contrôle : solde d'avant + montant = solde de la ligne */
function controler(l) {
  let ok = 0, ko = 0; const avecSolde = l.filter(x => x.solde !== null);
  for (let k = 1; k < l.length; k++) { const a = l[k - 1], b = l[k]; if (a.solde === null || b.solde === null) continue; if (Math.abs(a.solde + b.montant - b.solde) < 1) { ok++; b.ecart = false; } else { ko++; b.ecart = true; } }
  return avecSolde.length > 1 ? { ok, ko } : null;
}

/* ---------- B. Texte collé ---------- */
const RE_D1 = /^(\d{1,2})[\/.\-](\d{1,2})(?:[\/.\-](\d{2,4}))?\b/;
const RE_D2 = /^(\d{1,2})(?:er)?\s+([A-Za-zÀ-ÿ]+)\.?(?:\s+(\d{4}))?\b/;
const RE_MT_FIN = /([-−+]?\s?€?\s?\d{1,3}(?:[\s  .]\d{3})*[,.]\d{2}\s?€?)\s*$/;
function lireTexte(t, an) {
  const out = [], msgs = []; let ign = 0;
  for (const brut of String(t).split(/\r?\n/)) {
    let l = brut.replace(/\t/g, ' ').replace(/\s+/g, ' ').trim(); if (!l) continue;
    let date = '', m;
    if ((m = l.match(RE_D1))) { const y = m[3] ? (m[3].length === 2 ? '20' + m[3] : m[3]) : an; date = `${y}-${pad(m[2])}-${pad(m[1])}`; l = l.slice(m[0].length).trim(); }
    else if ((m = l.match(RE_D2)) && MOIS[m[2].toLowerCase().replace(/\.$/, '')]) { date = isoL(m[1], m[2], m[3] || an); l = l.slice(m[0].length).trim(); }
    if (!date) { const p = out[out.length - 1]; if (p && !RE_MT_FIN.test(l)) p.details = (p.details ? p.details + ' · ' : '') + l; else ign++; continue; }
    l = l.replace(/^(\d{1,2}[\/.\-]\d{1,2}([\/.\-]\d{2,4})?)\s+/, '');           // date de valeur éventuelle
    const mts = []; while ((m = l.match(RE_MT_FIN))) { mts.unshift(m[1]); l = l.slice(0, m.index).trim(); }
    if (!mts.length) { ign++; continue; }
    const signe = s => /^\s?[-−]/.test(s) ? -1 : /^\s?\+/.test(s) ? 1 : 0;
    const v = Math.abs(num(mts[0])), sg = signe(mts[0]);
    const solde = mts.length > 1 ? (signe(mts[mts.length - 1]) < 0 ? -1 : 1) * Math.abs(num(mts[mts.length - 1])) : null;
    out.push({ date, libelle: l || 'Opération', details: '', montant: sg ? sg * v : -v, solde, signeSur: !!sg, doute: !sg, garder: true });
  }
  /* Sans signe : le solde de la ligne d'avant le donne */
  for (let k = 1; k < out.length; k++) { const a = out[k - 1], b = out[k]; if (b.signeSur || a.solde === null || b.solde === null) continue; const v = Math.abs(b.montant); if (Math.abs(a.solde + v - b.solde) < 1) { b.montant = v; b.doute = false; } else if (Math.abs(a.solde - v - b.solde) < 1) { b.montant = -v; b.doute = false; } }
  if (ign) msgs.push(`${ign} ligne${ign > 1 ? 's' : ''} sans date ou sans montant ignorée${ign > 1 ? 's' : ''} (titres, totaux…).`);
  return { lignes: out, msgs };
}

/* ---------- Vers l'import habituel ---------- */
/* Type Revolut déduit du relevé PDF : « Carte : … » = paiement par carte, retrait = distributeur, « De / À : » = virement */
const typeRev = x => /\bcarte\s?:|\bcard\s?:/i.test(x.details) ? (/retrait|distributeur|\batm\b/i.test(x.libelle) ? 'ATM' : 'CARD_PAYMENT') : /^(de|à|a|vers|from|to)\s?:/i.test(x.details) || /virement|transfer|recharg/i.test(x.libelle) ? 'TRANSFER' : '';
const csvC = v => { const s = String(v ?? ''); return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
function versCsv(l) {
  const g = l.filter(x => x.garder);
  if (X.banque === 'revolut') return ['Type,Product,Started Date,Completed Date,Description,Amount,Fee,Currency,State,Balance,Détails']
    .concat(g.map(x => [typeRev(x), 'Current', x.date + ' 00:00:00', x.date + ' 00:00:00', x.libelle, (x.montant / 100).toFixed(2), '0.00', 'EUR', 'COMPLETED', x.solde === null ? '' : (x.solde / 100).toFixed(2), x.details].map(csvC).join(','))).join('\n');
  return ['Date;Libellé;Montant;Détails'].concat(g.map(x => [x.date.split('-').reverse().join('/'), x.libelle, (x.montant / 100).toFixed(2).replace('.', ','), x.details].map(v => { const s = String(v ?? ''); return /[";\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(';'))).join('\n');
}
function envoyer() {
  const csv = versCsv(X.lignes), acc = (X.banque && accountForBank(X.banque)?.id) || activeAccounts()[0]?.id;
  if (!acc) { toast('Créez d’abord un compte dans Réglages › Comptes.'); return; }
  const nom = (X.fichier || 'Texte collé').replace(/\.pdf$/i, '') + ' (extrait)';
  try { importPreview(nom, acc, analyseCSV(csv, acc), csv); } catch (err) { alert(err.message); }
}

async function lirePdf(f) {
  X.msgs = []; X.lignes = []; X.controle = null; X.fichier = f.name; X.source = 'pdf'; render();
  try {
    const txt = await window.__textePdf(f), pages = window.__textePdf.pages;
    if (!/argent sortant/i.test(txt) || !/transactions du compte/i.test(txt)) { X.msgs = ['Ce PDF n’est pas un relevé Revolut reconnu (titres « Transactions du compte », « Argent sortant »). Pour une autre banque, utilisez le CSV de la banque ou copiez le texte (B).']; X.fichier = ''; render(); return; }
    const r = lireRevolut(pages); X.banque = 'revolut'; X.lignes = r.lignes; X.msgs = r.msgs; X.controle = controler(X.lignes);
  } catch (err) { X.msgs = ['Lecture impossible : ' + err.message]; }
  render();
}
function lireColle() {
  const t = document.querySelector('[data-ex-texte]')?.value || ''; X.texte = t;
  const r = lireTexte(t, String(new Date().getFullYear())); X.source = 'texte'; X.fichier = ''; X.banque = /argent sortant|revolut/i.test(t) ? 'revolut' : '';
  X.lignes = r.lignes; X.msgs = r.lignes.length ? r.msgs : ['Aucune opération trouvée : il faut une date en début de ligne et un montant en fin de ligne.']; X.controle = controler(X.lignes); render();
}

/* ---------- Page ---------- */
PAGES.outextraire = function () {
  const l = X.lignes, g = l.filter(x => x.garder), sorties = g.filter(x => x.montant < 0).reduce((a, x) => a - x.montant, 0), entrees = g.filter(x => x.montant > 0).reduce((a, x) => a + x.montant, 0);
  const dates = g.map(x => x.date).sort(), c = X.controle;
  return top('Extraire des opérations') + `<main class="out ex">
    <p class="out-lock">${svg('lock', 18)}<span>Le relevé est lu sur cet appareil et n’est gardé nulle part. Seules les opérations que vous importez sont enregistrées.</span></p>
    <div class="sec">1. Récupérer les opérations</div>
    <section class="card">
      <p class="out-txt"><b>A · Le plus fiable : le PDF Revolut</b></p>
      <label class="out-drop" data-ex-drop><input type="file" accept="application/pdf,.pdf" data-ex-file hidden>${svg('file', 26)}<b>Choisir le relevé PDF Revolut</b><span class="tiny">Application Revolut › Compte › Relevé › PDF. Lu colonne par colonne, soldes vérifiés.</span></label>
      <p class="tiny" style="margin:8px 0 0">Si Revolut vous propose le format <b>Excel (CSV)</b>, il s’importe aussi directement : Réglages › « Importer un relevé bancaire (CSV) ».</p>
    </section>
    <section class="card">
      <p class="out-txt"><b>B · Par capture ou copier-coller</b></p>
      <p class="tiny" style="margin:0 0 8px">Sous Windows : <kbd>Win</kbd> + <kbd>Maj</kbd> + <kbd>S</kbd>, encadrez la liste, cliquez sur la notification, puis <b>Actions de texte › Copier tout le texte</b>. Collez ici : une opération par ligne, la date au début, le montant à la fin.</p>
      <textarea data-ex-texte rows="5" class="ex-txt" placeholder="05/12  PRLV FOURNISSEUR ÉNERGIE   −84,20&#10;04/12  CB SUPERMARCHÉ                 −36,15&#10;03/12  VIR REÇU PENSION              +1 210,00">${escH(X.texte)}</textarea>
      <button type="button" class="btn ghost full" data-ex-act="texte" style="margin-top:8px">Analyser le texte</button>
    </section>
    ${X.msgs.length ? `<ul class="rc-msgs">${X.msgs.map(m => `<li class="warn">! ${escH(m)}</li>`).join('')}</ul>` : ''}
    ${l.length ? `<div class="sec">2. Vérifier</div>
    <section class="card" style="background:var(--bg)">
      <div class="b">${escH(X.fichier || 'Texte collé')}${X.banque === 'revolut' ? ' · Revolut' : ''}</div>
      <div class="small">${g.length} opération${g.length > 1 ? 's' : ''}${dates.length ? ' · du ' + dateFR(dates[0]) + ' au ' + dateFR(dates[dates.length - 1]) : ''}</div>
      <div class="grid3 split"><div><div class="tiny">Sorties</div><div class="b neg">−${eur(sorties)}</div></div><div><div class="tiny">Entrées</div><div class="b pos">+${eur(entrees)}</div></div><div><div class="tiny">Contrôle des soldes</div><div class="b ${c && c.ko ? 'neg' : ''}">${c ? (c.ko ? c.ko + ' écart' + (c.ko > 1 ? 's' : '') : '✓ ' + (c.ok + 1) + ' soldes justes') : '—'}</div></div></div>
      ${c && c.ko ? '<p class="tiny" style="margin:6px 0 0">Les lignes marquées « écart » ne suivent pas le solde : vérifiez leur montant (ou le sens, en touchant le montant) avant d’importer.</p>' : ''}
    </section>
    <section class="card list" style="padding:0">${l.map((x, k) => `<div class="row-item ex-l${x.garder ? '' : ' off'}">
      <input type="checkbox" data-ex-garder="${k}" ${x.garder ? 'checked' : ''} aria-label="Importer cette ligne">
      <span class="grow"><span class="t" style="display:block">${escH(x.libelle)}</span><span class="s" style="display:block">${dateFR(x.date).slice(0, 5)}${x.details ? ' · ' + escH(x.details) : ''}${x.ecart ? ' · <b class="neg">écart de solde</b>' : ''}${x.doute ? ' · <b>sens à vérifier</b> (touchez le montant)' : ''}</span></span>
      <button type="button" class="amt ${x.montant < 0 ? 'neg' : 'pos'} ex-sens" data-ex-sens="${k}" title="Toucher pour changer le sens">${x.montant < 0 ? '−' : '+'}${eur(Math.abs(x.montant))}</button></div>`).join('')}</section>
    <div class="sec">3. Importer</div>
    <div class="out-acts">
      <button type="button" class="btn full" data-ex-act="envoyer" ${g.length ? '' : 'disabled'}>Envoyer vers l’import (${g.length})</button>
      <p class="tiny" style="margin:0">L’import montre les doublons et reconnaît les échéances, comme pour un relevé CSV. Rien n’est ajouté sans votre validation.</p>
      <button type="button" class="btn ghost full" data-ex-act="csv">Télécharger en CSV</button>
      <button type="button" class="btn ghost full" data-ex-act="vider">Effacer la lecture</button>
    </div>` : ''}
  </main>`;
};

document.addEventListener('click', e => {
  const s = e.target.closest('[data-ex-sens]'); if (s) { const x = X.lignes[Number(s.dataset.exSens)]; x.montant = -x.montant; x.doute = false; X.controle = controler(X.lignes); render(); return; }
  const a = e.target.closest('[data-ex-act]'); if (!a) return;
  const act = a.dataset.exAct;
  if (act === 'texte') lireColle();
  else if (act === 'envoyer') envoyer();
  else if (act === 'csv') { download(`operations_extraites_${today()}.csv`, versCsv(X.lignes), 'text/csv;charset=utf-8'); toast('Fichier CSV téléchargé.'); }
  else if (act === 'vider') { Object.assign(X, { lignes: [], source: '', fichier: '', banque: '', msgs: [], texte: '', controle: null }); render(); }
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.matches('[data-ex-file]')) { const f = el.files?.[0]; el.value = ''; if (f) lirePdf(f); }
  else if (el.matches('[data-ex-garder]')) { X.lignes[Number(el.dataset.exGarder)].garder = el.checked; render(); }
});
document.addEventListener('input', e => { if (e.target.matches?.('[data-ex-texte]')) X.texte = e.target.value; });
document.addEventListener('dragover', e => { const d = e.target.closest?.('[data-ex-drop]'); if (d) { e.preventDefault(); d.classList.add('over'); } });
document.addEventListener('dragleave', e => e.target.closest?.('[data-ex-drop]')?.classList.remove('over'));
document.addEventListener('drop', e => { const d = e.target.closest?.('[data-ex-drop]'); if (!d) return; e.preventDefault(); d.classList.remove('over'); const f = e.dataTransfer.files?.[0]; if (f) lirePdf(f); });

window.__extraire = { lireRevolut, lireTexte, controler, versCsv, X };
})();
