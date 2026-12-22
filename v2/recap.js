/* ---------- Mon Budget v2 · Documents et outils › Récapitulatif des relevés ----------
   Lit les relevés d'origine Booking (« Relevé du paiement ») et les rapports de revenus Airbnb, sur l'appareil.
   Les séjours lus sont gardés dans state.recap (sauvegardé et synchronisé avec le Google Drive privé de l'utilisateur).
   Lecture reprise de l'outil « Récapitulatif des locations v3 ». Ne modifie jamais les opérations, comptes ou budgets ;
   « Reporter dans Mes impôts » ne change que les recettes Airbnb / Booking de l'année, après confirmation. */
'use strict';
(function () {

const NOM_MOIS = ['', 'janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MOIS = { janv: 1, janvier: 1, 'févr': 2, fevr: 2, 'février': 2, fevrier: 2, mars: 3, avr: 4, avril: 4, mai: 5, juin: 6, juil: 7, juillet: 7,
  'août': 8, aout: 8, sept: 9, septembre: 9, oct: 10, octobre: 10, nov: 11, novembre: 11, 'déc': 12, dec: 12, 'décembre': 12, decembre: 12 };
const RD = '(\\d{1,2})(?:er)?\\s+([A-Za-zÀ-ÿ]+)\\.?\\s+(\\d{4})';
const iso = (j, m, a) => { const k = MOIS[m.toLowerCase().replace(/\.$/, '')]; if (!k) throw new Error('mois inconnu ' + m); return `${a}-${String(k).padStart(2, '0')}-${String(j).padStart(2, '0')}`; };
const num = t => { let x = String(t).replace(/[€$\s  ]/g, '').replace(/USD|EUR/g, '');
  if (x.includes(',') && x.includes('.')) x = x.lastIndexOf(',') > x.lastIndexOf('.') ? x.replace(/\./g, '').replace(',', '.') : x.replace(/,/g, '');
  else x = x.replace(',', '.'); return parseFloat(x) || 0; };
const r2 = v => Math.round(v * 100) / 100;
const jours = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const fr = d => d ? d.split('-').reverse().join('/') : '';
const AB = ['', 'janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const court = d => `${Number(d.slice(8, 10))} ${AB[Number(d.slice(5, 7))]}`;
const eur = v => r2(v).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const escH = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SVG = { back: '<path d="M15 18l-6-6 6-6"/>', r: '<path d="M9 6l6 6-6 6"/>', lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>', file: '<path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z"/><path d="M14 3v6h6"/>' };
const svg = (k, s = 20, c = 'currentColor') => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${SVG[k]}</svg>`;
const top = (title, backTo) => `<div class="page-top"><div class="row"><button class="back" data-out-go="${backTo}" aria-label="Retour">${svg('back', 20)}</button><h1>${title}</h1></div></div>`;

/* ---------- Données ---------- */
const R = () => { const r = (state.recap ||= {}); r.sejours ||= []; r.fichiers ||= {}; return r; };
const cle = s => s.plateforme + '|' + s.reference + '|' + s.arrivee + '|' + s.type;
const pareil = (a, b) => a.plateforme === b.plateforme && (cle(a) === cle(b) || (a.arrivee === b.arrivee && a.depart === b.depart && Math.abs((a.net || 0) - (b.net || 0)) < 0.01 && /annul/i.test(a.type) === /annul/i.test(b.type)));
const vraiNum = s => /^\d{6,}$/.test(String(s.reference || ''));
/* Fusionne un séjour lu deux fois (relevé + page de versement) : on garde les renseignements les plus complets */
function fusion(a, b) { if (!vraiNum(a) && vraiNum(b)) a.reference = b.reference; if (!a.client && b.client) a.client = b.client; if (!a.paiement && b.paiement) a.paiement = b.paiement; return a; }
function nettoyer(r) {   // enlève les doublons déjà enregistrés
  const garde = []; let n = 0;
  for (const s of r.sejours) { const d = garde.find(g => pareil(g, s)); if (d) { fusion(d, s); n++; } else garde.push(s); }
  r.sejours = garde; return n;
}
const F = { an: null, mois: 'tout', site: 'tout', msgs: [] };         // filtres et messages (non enregistrés)
const moisDe = s => s.arrivee.slice(0, 7);

/* ---------- Lecture des PDF ---------- */
async function textePdf(file) {
  const { pdfjs } = await window.__chargerPdf();
  const pdf = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const lignes = []; textePdf.pages = [];
  for (let p = 1; p <= pdf.numPages; p++) {
    const items = (await (await pdf.getPage(p)).getTextContent()).items.filter(i => i.str.trim());
    textePdf.pages.push(items.map(it => ({ s: it.str.trim(), x: it.transform[4], y: it.transform[5], w: it.width, h: it.height || Math.abs(it.transform[3]) || 8 })));
    const g = [];
    for (const it of items) { const y = it.transform[5]; let l = g.find(l => Math.abs(l.y - y) < 3); if (!l) { l = { y, m: [] }; g.push(l); } l.m.push({ x: it.transform[4], s: it.str.trim() }); }
    g.sort((a, b) => b.y - a.y).forEach(l => lignes.push(l.m.sort((a, b) => a.x - b.x).map(m => m.s).join(' ')));
  }
  pdf.destroy?.();
  return lignes.join('\n');
}

function lireBooking(txt, source) {
  const lignes = txt.split('\n');
  const pai = txt.match(new RegExp('Date du paiement\\s+' + RD));
  const paiement = pai ? iso(pai[1], pai[2], pai[3]) : null;
  const re = new RegExp('^(R[ée]servation|Annulation|[A-Za-zÀ-ÿ]+)\\s+(\\d{6,})\\s+\\S+\\s+' + RD + '\\s+' + RD +
    '(.*?)(EUR|USD)\\s+(-?[\\d.,]+)\\s+(-?[\\d.,]+)\\s+(-?[\\d.,]+)\\s+(-?[\\d.,]+)\\s+(-?[\\d.,]+)');
  const nomLike = l => /^[A-Za-zÀ-ÿ'’. -]{2,40}$/.test(l.trim()) && !/R[ée]servation|Type|client|Totaux|Montant|paiement|Arriv|D[ée]part|Devise|Frais|service/i.test(l);
  const idx = lignes.map((l, i) => re.test(l) ? i : -1).filter(i => i >= 0);
  const out = [];
  idx.forEach((i, k) => {
    const m = lignes[i].match(re);
    const arr = iso(m[3], m[4], m[5]), dep = iso(m[6], m[7], m[8]);
    const montant = num(m[11]), taxe = Math.abs(num(m[12])), comm = Math.abs(num(m[13])), frais = Math.abs(num(m[14])), net = num(m[15]);
    const signe = montant < 0 ? -1 : 1;
    out.push({ plateforme: 'Booking', reference: m[2], type: m[1], client: m[9].replace(/Booking\.com B\.V\.|Booking\.com/g, '').trim(), avant: '', apres: '',
      arrivee: arr, depart: dep, nuits: /R[ée]servation/.test(m[1]) ? jours(arr, dep) : 0,
      brut: r2(montant - signe * taxe), taxe: signe * taxe, frais: signe * r2(comm + frais), ajust: 0, net, paiement, source });
    const debut = k === 0 ? Math.max(0, i - 1) : idx[k - 1] + 1;
    const gap = lignes.slice(debut, i).filter(nomLike), prec = out[k - 1];
    if (k === 0) out[k].avant = gap.at(-1) || '';
    else if (prec.avant && gap.length) { prec.apres = gap[0]; out[k].avant = gap.slice(1).join(' '); }
    else out[k].avant = gap.join(' ');
  });
  if (out.length) { const der = out.at(-1), ap = lignes[idx.at(-1) + 1] || ''; if (der.avant && nomLike(ap)) der.apres = ap; }
  for (const s of out) { s.client = [s.avant, s.client, s.apres].filter(Boolean).join(' ').trim(); delete s.avant; delete s.apres; }
  const tot = txt.match(/Totaux\s*\(\s*EUR\s*\)\s+(.*)/);
  let controle = null;
  if (tot) { const v = [...tot[1].matchAll(/-?\s*€\s*-?[\d\s.]*\d,\d\d|-?[\d.]+,\d\d|-?\d+\.\d\d/g)].map(x => num(x[0]));
    if (v.length) controle = { attendu: v.at(-1), lu: r2(out.reduce((a, s) => a + s.net, 0)) }; }
  return { sejours: out, controle };
}

function lireAirbnb(txt, source) {
  const per = txt.match(new RegExp(RD + '\\s*[–-]\\s*' + RD + '\\s*\\n?\\s*Rapport de revenus'));
  if (!per) return null;
  const debut = iso(per[1], per[2], per[3]), fin = iso(per[4], per[5], per[6]);
  const M5 = '(-?[\\d\\s.  ]*\\d,\\d\\d)\\s*€';
  const rec = txt.match(new RegExp('\\nRevenus\\s+' + [M5, M5, M5, M5, M5].join('\\s+')));
  const [brut, regul, frais, retenue, net] = rec ? rec.slice(1, 6).map(num) : [0, 0, 0, 0, 0];
  let nuits = 0; const iStat = txt.lastIndexOf('Logement Nuits r');
  if (iStat >= 0) for (const l of txt.slice(iStat).split('\n').slice(1)) { const m = l.match(/^(.*\D)\s(\d+)\s+([\d,.]+)$/); if (m) nuits += +m[2]; else break; }
  if (!nuits) { const m = txt.match(/Nuits r[ée]serv[ée]es[\s\S]*?\n\s*(\d+)\s*(?:\n|$)/); if (m) nuits = +m[1]; }
  const mt = txt.match(/Taxes revers[ée]es par Airbnb\s*:\s*([\d\s.,  ]+)\s*€/);
  return { sejours: [{ plateforme: 'Airbnb', reference: 'Rapport ' + debut.slice(0, 7), type: 'Rapport', client: '', arrivee: debut, depart: fin, nuits,
    brut, taxe: mt ? num(mt[1]) : 0, frais: Math.abs(frais), ajust: r2(regul + retenue), net, paiement: fin, source, multi: debut.slice(0, 7) !== fin.slice(0, 7) }],
    controle: rec ? { attendu: net, lu: r2(brut - Math.abs(frais) + regul + retenue) } : { attendu: 1, lu: 0 } };
}

/* Page « Informations de versement » de l'extranet Booking (imprimée depuis le navigateur) :
   une ligne par réservation « N° · Type · Client · Arrivée · Départ · Montant · Taxe · Commission · Frais · Net », sous la ligne du versement */
function lireBookingX(txt, source) {
  const MT = /(-?)\s*€\s*(-?[\d\s.  ]*\d,\d\d)|(-?[\d\s.  ]*\d,\d\d)\s*€/g;
  const montants = t => [...t.matchAll(MT)].map(m => m[2] != null ? (m[1] ? -1 : 1) * num(m[2]) : num(m[3]));
  const reLigne = new RegExp('^(\\d{6,})\\s+(R[ée]servation|Annulation|[A-Za-zÀ-ÿ]+)\\s+(.*?)\\s*' + RD + '\\s+' + RD + '\\s+(.*)$');
  const reVers = new RegExp('^' + RD + '\\s.*\\b(En cours|Pay[ée]|Envoy[ée]|Programm[ée])');
  const out = []; let paiement = null, attendu = 0, totaux = 0;
  for (const l of txt.split('\n')) {
    const v = l.match(reVers); if (v) { paiement = iso(v[1], v[2], v[3]); continue; }
    if (/^Totaux/i.test(l)) { const m = montants(l); if (m.length) { attendu += m.at(-1); totaux++; } continue; }
    const m = l.match(reLigne); if (!m) continue;
    const vals = montants(m[10]); if (vals.length < 5) continue;
    const [montant, taxeS, comm, frais, net] = vals.slice(-5), taxe = Math.abs(taxeS), signe = montant < 0 ? -1 : 1;
    const arr = iso(m[4], m[5], m[6]), dep = iso(m[7], m[8], m[9]);
    out.push({ plateforme: 'Booking', reference: m[1], type: m[2], client: m[3].trim(), arrivee: arr, depart: dep, nuits: /R[ée]servation/.test(m[2]) ? jours(arr, dep) : 0,
      brut: r2(montant - signe * taxe), taxe: signe * taxe, frais: signe * r2(Math.abs(comm) + Math.abs(frais)), ajust: 0, net, paiement, source });
  }
  return { sejours: out, controle: totaux ? { attendu: r2(attendu), lu: r2(out.reduce((a, s) => a + s.net, 0)) } : null };
}

/* Même page, lue par colonnes (comme le masquage) : chaque case est rangée sous le titre de sa colonne,
   même si les textes d'une ligne ne sont pas exactement à la même hauteur (nom sur deux lignes, cellules centrées). */
function lireBookingXCol(pages, source) {
  const TITRE = /^(type|num[ée]ro( de)?|r[ée]servation|nom( du)?( client)?|client|arriv[ée]e|d[ée]part|montant|taxe( de)?( s[ée]jour)?|s[ée]jour|commission|frais( de)?|service( de)?( paiement)?|paiement|net)\W*$/i;
  const reDate = new RegExp('^' + RD + '$'), reDateIn = new RegExp(RD);
  const MT = /(-?)\s*€\s*(-?[\d\s.  ]*\d,\d\d)|(-?[\d\s.  ]*\d,\d\d)\s*€/;
  const val = t => { const m = String(t).match(MT); return m ? (m[2] != null ? (m[1] ? -1 : 1) * num(m[2]) : num(m[3])) : null; };
  const out = []; let attendu = 0, totaux = 0; const diag = { titres: [], dates: 0 };
  for (const items of pages) {
    const com = items.find(it => /^Commission\b/i.test(it.s)); if (!com) continue;
    const tete = items.filter(it => it.y > com.y - com.h * 2.5 && it.y < com.y + com.h * 4.5 && TITRE.test(it.s));
    const cols = [];
    for (const it of [...tete].sort((a, b) => b.y - a.y)) {
      const x0 = it.x, x1 = it.x + it.w, c = cols.find(c => x0 < c.x1 + 2 && x1 > c.x0 - 2 && Math.abs(c.cx - (x0 + x1) / 2) < 45);
      if (c) { c.x0 = Math.min(c.x0, x0); c.x1 = Math.max(c.x1, x1); c.cx = (c.x0 + c.x1) / 2; c.t += ' ' + it.s; }
      else cols.push({ x0, x1, cx: (x0 + x1) / 2, t: it.s });
    }
    cols.sort((a, b) => a.cx - b.cx);
    const role = c => /num[ée]ro|r[ée]servation/i.test(c.t) && !/type/i.test(c.t) ? 'ref' : /^type$/i.test(c.t) ? 'type' : /nom|client/i.test(c.t) ? 'client'
      : /arriv/i.test(c.t) ? 'arr' : /d[ée]part/i.test(c.t) ? 'dep' : /taxe|s[ée]jour/i.test(c.t) ? 'taxe' : /commission/i.test(c.t) ? 'com'
      : /frais|service/i.test(c.t) ? 'frais' : /montant/i.test(c.t) ? 'montant' : /\bnet\b/i.test(c.t) ? 'net' : '';
    cols.forEach(c => { c.r = role(c); }); diag.titres = cols.map(c => c.t + (c.r ? '' : ' (?)'));
    const cA = cols.find(c => c.r === 'arr'); if (!cA) continue;
    const bornes = cols.slice(1).map((c, k) => (cols[k].x1 + c.x0) / 2);
    const colDe = it => { const cx = it.x + it.w / 2; let k = 0; while (k < bornes.length && cx > bornes[k]) k++; return cols[k]; };
    const bas = Math.min(...tete.map(it => it.y)) - 1;
    const uniq = ys => ys.filter((y, i) => ys.findIndex(z => Math.abs(z - y) < 2) === i);
    const tots = uniq(items.filter(it => /^Totau/i.test(it.s) && it.y < bas).map(it => it.y));
    // versements (« En cours », « Payé »…) : leur date est la 1re date de leur ligne
    const vers = items.filter(it => /^(En cours|Pay[ée]|Envoy[ée]|Programm[ée])/i.test(it.s)).map(st => {
      const d = items.filter(o => Math.abs(o.y - st.y) < 4 && o.x < st.x && reDateIn.test(o.s)).sort((a, b) => a.x - b.x)[0];
      const m = d && d.s.match(reDateIn); return { y: st.y, date: m ? iso(m[1], m[2], m[3]) : null }; });
    // une réservation = une date dans la colonne Arrivée, sous les titres et avant la ligne « Totaux »
    const ancres = items.filter(it => it.y < bas && colDe(it) === cA && reDate.test(it.s) && !tots.some(t => it.y < t + 2 && it.y > t - 2)).sort((a, b) => b.y - a.y)
      .filter((a, i, l) => !l.slice(0, i).some(b => Math.abs(b.y - a.y) < 2));
    diag.dates += ancres.length;
    ancres.forEach((a, k) => {
      const haut = k ? (ancres[k - 1].y + a.y) / 2 : bas, tot = tots.filter(t => t < a.y).sort((x, y) => y - x)[0];
      const basR = k < ancres.length - 1 ? Math.max((ancres[k + 1].y + a.y) / 2, tot ?? -Infinity) : (tot ?? a.y - 3 * a.h) + 2;
      const cases = {};
      const vus = [];
      for (const it of items.filter(it => it.y <= haut && it.y > basR).sort((p, q) => q.y - p.y || p.x - q.x)) {
        if (vus.some(v => v.s === it.s && Math.abs(v.x - it.x) < 2 && Math.abs(v.y - it.y) < 2)) continue; vus.push(it);
        const c = colDe(it); if (c?.r) (cases[c.r] ||= []).push(it.s); }
      const t = r => (cases[r] || []).join(' ').trim();
      const da = t('arr').match(reDateIn), dd = t('dep').match(reDateIn); if (!da || !dd) return;
      const montant = val(t('montant')), net = val(t('net')); if (montant == null || net == null) return;
      const taxe = Math.abs(val(t('taxe')) || 0), com = Math.abs(val(t('com')) || 0), frais = Math.abs(val(t('frais')) || 0), signe = montant < 0 ? -1 : 1;
      const arr = iso(da[1], da[2], da[3]), dep = iso(dd[1], dd[2], dd[3]), typ = t('type') || 'Réservation';
      const v = vers.filter(v => v.y > a.y).sort((p, q) => p.y - q.y)[0];
      out.push({ plateforme: 'Booking', reference: (t('ref').match(/\d{6,}/) || [''])[0] || ('versement ' + arr), type: typ, client: t('client'), arrivee: arr, depart: dep,
        nuits: /R[ée]servation/i.test(typ) ? jours(arr, dep) : 0, brut: r2(montant - signe * taxe), taxe: signe * taxe, frais: signe * r2(com + frais), ajust: 0, net, paiement: v?.date || null, source });
    });
    const cN = cols.find(c => c.r === 'net');
    for (const ty of tots) { const it = items.filter(it => Math.abs(it.y - ty) < 3 && colDe(it) === cN && val(it.s) != null).sort((a, b) => b.x - a.x)[0]; if (it) { attendu += val(it.s); totaux++; } }
  }
  return { sejours: out, diag, controle: totaux ? { attendu: r2(attendu), lu: r2(out.reduce((a, s) => a + s.net, 0)) } : null };
}

/* ---------- Fichiers CSV téléchargés sur Booking ou Airbnb (lecture reprise de l'éditeur de factures v5, complétée) ----------
   Les titres de colonnes sont reconnus en français ou en anglais. Seules les lignes de réservation sont gardées
   (pas les lignes de versement). Recette brute = net + commission + frais (sans la taxe de séjour). */
function parseCSV(txt) {
  txt = txt.replace(/^﻿/, '');
  const first = txt.split(/\r?\n/)[0], sep = [';', ',', '\t'].sort((a, b) => first.split(b).length - first.split(a).length)[0];
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < txt.length; i++) { const ch = txt[i];
    if (q) { if (ch === '"') { if (txt[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += ch; }
    else if (ch === '"') q = true; else if (ch === sep) { row.push(f); f = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && txt[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += ch; }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows.filter(r => r.some(c => c.trim()));
}
const normT = t => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const colDe = (H, noms, sauf) => { for (const n of noms) { const i = H.indexOf(normT(n)); if (i >= 0) return i; }
  for (const n of noms) { const i = H.findIndex(h => h.includes(normT(n)) && !(sauf && sauf.test(h))); if (i >= 0) return i; } return -1; };
const MOIS_EN = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
function dateCsv(t, anglais) {
  t = String(t || '').trim(); let m;
  const z = (a, mo, j) => `${a}-${String(mo).padStart(2, '0')}-${String(j).padStart(2, '0')}`;
  if ((m = t.match(/(\d{4})-(\d{1,2})-(\d{1,2})/))) return z(m[1], m[2], m[3]);
  if ((m = t.match(new RegExp(RD, 'i')))) { try { return iso(m[1], m[2], m[3]); } catch { /* mois anglais ? */ } }
  if ((m = t.match(/([a-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})/i)) && MOIS_EN[m[1].toLowerCase().slice(0, 3)]) return z(m[3], MOIS_EN[m[1].toLowerCase().slice(0, 3)], m[2]);
  if ((m = t.match(/(\d{1,2})[\/.](\d{1,2})[\/.](\d{2,4})/))) { let a = +m[1], b = +m[2], y = +m[3]; if (y < 100) y += 2000;
    if (a > 12) return z(y, b, a); if (b > 12) return z(y, a, b); return anglais ? z(y, a, b) : z(y, b, a); }
  return null;
}
function lireCsvPlateforme(txt, source) {
  const rows = parseCSV(txt); if (rows.length < 2) return null;
  const H = rows[0].map(normT);
  const airbnb = colDe(H, ['code de confirmation', 'confirmation code']) >= 0 || (colDe(H, ['voyageur', 'guest']) >= 0 && colDe(H, ['logement', 'listing']) >= 0);
  const anglais = ['confirmation code', 'start date', 'guest', 'check in', 'arrival'].some(n => H.includes(n));
  const C = {
    ref: colDe(H, ['code de confirmation', 'confirmation code', 'numero de reservation', 'reservation number', 'book number', 'numero de reference', 'reference number', 'numero de confirmation']),
    nom: colDe(H, ['voyageur', 'guest name', 'nom du client', 'guest', 'client', 'booker name']),
    din: colDe(H, ['date de debut', 'start date', 'date d arrivee', 'arrivee', 'check in', 'arrival']),
    dout: colDe(H, ['date de fin', 'end date', 'date de depart', 'depart', 'check out', 'departure']),
    nuits: colDe(H, ['nuits', 'nights', 'nombre de nuits']),
    type: colDe(H, ['type de transaction', 'type', 'transaction type']),
    pay: colDe(H, ['date du paiement', 'date de versement', 'payout date', 'date']),
    net: airbnb ? colDe(H, ['montant', 'amount', 'paid out', 'verse'], /brut|gross/) : colDe(H, ['montant net', 'net amount', 'net', 'payable amount', 'montant a payer']),
    brut: colDe(H, ['revenus bruts', 'gross earnings', 'montant brut', 'gross amount']),
    com: colDe(H, ['commission', 'commission amount']),
    frais: colDe(H, ['frais de service de paiement', 'payments service fee', 'payment charge', 'frais de service', 'service fee', 'host fee']),
    taxe: colDe(H, ['taxe de sejour', 'taxes de sejour', 'city tax', 'tourist tax', 'occupancy taxes', 'occupancy tax'])
  };
  if (C.din < 0 || C.net < 0) return { sejours: [], ignore: 0, inconnu: true };
  const montant = t => { t = String(t || '').replace(/[^\d,.\-−]/g, '').replace('−', '-'); if (!t) return 0; const c = t.lastIndexOf(','), d = t.lastIndexOf('.');
    t = c > d ? t.replace(/\./g, '').replace(',', '.') : t.replace(/,/g, ''); return parseFloat(t) || 0; };
  const out = []; let ignore = 0;
  for (const r of rows.slice(1)) {
    const ty = C.type >= 0 ? normT(r[C.type]) : '';
    if (ty && !/reserv|booking|confirm/.test(ty)) { ignore++; continue; }      // versements, ajustements…
    const arr = dateCsv(r[C.din], anglais); if (!arr) { ignore++; continue; }
    let dep = C.dout >= 0 ? dateCsv(r[C.dout], anglais) : null;
    if (!dep && C.nuits >= 0 && +r[C.nuits] > 0) { const x = new Date(arr + 'T12:00:00'); x.setDate(x.getDate() + +r[C.nuits]); dep = x.toISOString().slice(0, 10); }
    dep ||= arr;
    const net = montant(r[C.net]), com = Math.abs(C.com >= 0 ? montant(r[C.com]) : 0), frais = Math.abs(C.frais >= 0 ? montant(r[C.frais]) : 0);
    const taxe = Math.abs(C.taxe >= 0 ? montant(r[C.taxe]) : 0), signe = net < 0 ? -1 : 1;
    const brut = C.brut >= 0 && montant(r[C.brut]) ? montant(r[C.brut]) : r2(net + signe * (com + frais));
    out.push({ plateforme: airbnb ? 'Airbnb' : 'Booking', reference: String(r[C.ref] ?? '').trim() || ('csv ' + arr), type: /annul|cancel/.test(ty) ? 'Annulation' : 'Réservation',
      client: C.nom >= 0 ? String(r[C.nom] || '').trim() : '', arrivee: arr, depart: dep, nuits: C.nuits >= 0 && +r[C.nuits] > 0 ? +r[C.nuits] : jours(arr, dep),
      brut: r2(brut), taxe: taxe * signe, frais: r2((com + frais) * signe), ajust: 0, net: r2(net), paiement: C.pay >= 0 ? dateCsv(r[C.pay], anglais) : null, source, csv: true });
  }
  return { sejours: out, ignore, sansTaxe: C.taxe < 0 };
}

async function ajouter(files) {
  files = [...files].filter(f => /\.(pdf|csv)$/i.test(f.name) || /pdf|csv/.test(f.type));
  if (!files.length) { toast('Choisissez des relevés PDF ou CSV.'); return; }
  const r = R(); F.msgs = []; let total = 0;
  for (const [i, f] of files.entries()) {
    toast(`Lecture ${i + 1} / ${files.length} : ${f.name}`, 2500);
    try {
      if (/\.csv$/i.test(f.name) || /csv/.test(f.type)) {   // fichier CSV : ancien récapitulatif, ou export Booking / Airbnb
        const brut = await f.text(), ancien = lireCsv(brut);
        const res = ancien ? { sejours: ancien } : lireCsvPlateforme(brut, f.name);
        if (!res || !res.sejours.length) { F.msgs.push({ ok: false, t: `${f.name} : ${res?.inconnu ? 'colonnes non reconnues (dates ou montant introuvables)' : 'aucune réservation trouvée'} dans ce CSV.` }); continue; }
        let nouv = 0;
        for (const s0 of res.sejours) { const d = r.sejours.find(x => pareil(x, s0)); if (d) fusion(d, s0); else { r.sejours.push(s0); nouv++; } }
        r.fichiers[f.name] = { type: 'CSV', lu: today(), lignes: res.sejours.length, ecart: false };
        total += nouv;
        const pl = [...new Set(res.sejours.map(x => x.plateforme))].join(' + ');
        F.msgs.push({ ok: true, t: `${f.name} — ${ancien ? 'ancien récapitulatif' : 'CSV ' + pl} : ${res.sejours.length} ligne${res.sejours.length > 1 ? 's' : ''}, net ${eur(res.sejours.reduce((a, x) => a + x.net, 0))}`
          + (res.ignore ? ` · ${res.ignore} ligne${res.ignore > 1 ? 's' : ''} de versement ou d’ajustement ignorée${res.ignore > 1 ? 's' : ''}` : '')
          + (res.sansTaxe ? ' · pas de colonne de taxe de séjour dans ce fichier' : '') + (nouv ? '' : ' (déjà lu)') });
        continue;
      }
      const txt = await textePdf(f);
      if (!txt.trim()) { F.msgs.push({ ok: false, t: `${f.name} : aucun texte lisible (copie masquée ou scannée). Choisissez le relevé d’origine.` }); continue; }
      let res = null, type = '';
      if (/Booking\.com/.test(txt) && /Relev[ée] du paiement/.test(txt)) { res = lireBooking(txt, f.name); type = 'Booking'; }
      else if (/Airbnb/.test(txt) && /Rapport de revenus/.test(txt)) { res = lireAirbnb(txt, f.name); type = 'Airbnb'; }
      else if (/Informations de versement/.test(txt) && /Nom du client/.test(txt) && /Commission/.test(txt)) { res = lireBookingXCol(textePdf.pages, f.name); const diag = res.diag; if (!res.sejours.length) { res = lireBookingX(txt, f.name); res.diag = diag; } type = 'Booking (extranet)'; }
      if (!res || !res.sejours.length) { F.msgs.push({ ok: false, t: res ? `${f.name} : aucune réservation lisible. Si c’est une copie masquée, choisissez la version d’origine.` + (res.diag ? ` (pour le dépannage : colonnes vues « ${res.diag.titres.join(' | ') || 'aucune'} », dates d’arrivée trouvées : ${res.diag.dates})` : '') : `${f.name} : pas un relevé Booking, une page de versement Booking ni un rapport Airbnb.` }); continue; }
      let nouv = 0;
      for (const s of res.sejours) { const d = r.sejours.find(x => pareil(x, s)); if (d) fusion(d, s); else { r.sejours.push(s); nouv++; } }
      const ecart = res.controle && Math.abs(res.controle.attendu - res.controle.lu) > 0.02;
      r.fichiers[f.name] = { type, lu: today(), lignes: res.sejours.length, ecart: !!ecart, multi: res.sejours.some(s => s.multi) };
      total += nouv;
      F.msgs.push({ ok: !ecart, t: `${f.name} — ${type} : ${res.sejours.length} ligne${res.sejours.length > 1 ? 's' : ''}, net ${eur(res.sejours.reduce((a, s) => a + s.net, 0))}`
        + (ecart ? ` — le total du relevé (${eur(res.controle.attendu)}) ne correspond pas : une ligne n’a peut-être pas été lue` : '')
        + (res.sejours.some(s => s.multi) ? ' — rapport sur plusieurs mois' : '') + (nouv ? '' : ' (déjà lu)') });
    } catch (e) { console.error(e); F.msgs.push({ ok: false, t: `${f.name} : lecture impossible.` }); }
  }
  const doublons = nettoyer(r);
  r.sejours.sort((a, b) => a.arrivee.localeCompare(b.arrivee) || a.plateforme.localeCompare(b.plateforme));
  if (doublons) F.msgs.push({ ok: true, t: `${doublons} doublon${doublons > 1 ? 's' : ''} retiré${doublons > 1 ? 's' : ''} (même séjour lu dans deux documents).` });
  if (total || doublons) { save(); const ans = [...new Set(r.sejours.map(s => s.arrivee.slice(0, 4)))].sort(); if (!F.an || !ans.includes(F.an)) F.an = ans.at(-1); }
  toast(total ? `${total} séjour${total > 1 ? 's' : ''} ajouté${total > 1 ? 's' : ''}.` : 'Rien de nouveau.', 3000);
  render();
}

/* ---------- Filtres et calculs ---------- */
const annees = () => [...new Set(R().sejours.map(s => s.arrivee.slice(0, 4)))].sort().reverse();
function anCourant() { const a = annees(); if (!F.an || !a.includes(F.an)) F.an = a[0] || String(new Date().getFullYear()); return F.an; }
const remplace = s => s.plateforme === 'Airbnb' && s.type === 'Rapport' && R().sejours.some(x => x.plateforme === 'Airbnb' && x.type !== 'Rapport' && moisDe(x) === moisDe(s));
const liste = (mois = F.mois) => R().sejours.filter(s => !remplace(s) && s.arrivee.startsWith(anCourant()) && (mois === 'tout' || moisDe(s) === mois) && (F.site === 'tout' || s.plateforme === F.site));
const somme = (l, k) => r2(l.reduce((a, s) => a + (Number(s[k]) || 0), 0));
const libPeriode = () => (F.mois === 'tout' ? anCourant() : NOM_MOIS[Number(F.mois.slice(5))] + ' ' + anCourant()) + (F.site === 'tout' ? '' : ' · ' + F.site);
const filtres = () => {
  const a = annees(), mois = [...new Set(R().sejours.filter(s => s.arrivee.startsWith(anCourant())).map(moisDe))].sort();
  return `<div class="rc-filtres">
    <select data-rc-f="an" aria-label="Année">${(a.length ? a : [anCourant()]).map(x => `<option ${x === anCourant() ? 'selected' : ''}>${x}</option>`).join('')}</select>
    <select data-rc-f="mois" aria-label="Mois"><option value="tout">Toute l’année</option>${mois.map(m => `<option value="${m}" ${m === F.mois ? 'selected' : ''}>${NOM_MOIS[Number(m.slice(5))]}</option>`).join('')}</select>
    <select data-rc-f="site" aria-label="Site"><option value="tout">Tous les sites</option><option value="Airbnb" ${F.site === 'Airbnb' ? 'selected' : ''}>Airbnb</option><option value="Booking" ${F.site === 'Booking' ? 'selected' : ''}>Booking</option></select>
  </div>`;
};
const tuile = (l, v, sub = '', large = false) => `<div class="rc-tuile${large ? ' large' : ''}"><span>${l}</span><b>${v}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
function synthese(l) {
  const b = somme(l, 'brut'), fr_ = somme(l, 'frais'), aj = somme(l, 'ajust');
  return `${tuile('Nuitées', somme(l, 'nuits'))}${tuile('Revenus bruts', eur(b), 'hors taxe de séjour')}
    ${tuile('Commissions et frais', eur(fr_), b ? (fr_ / b * 100).toFixed(1).replace('.', ',') + ' % du brut' : '')}
    ${tuile('Net versé', eur(somme(l, 'net')), F.site === 'tout' ? `Airbnb ${eur(somme(l.filter(s => s.plateforme === 'Airbnb'), 'net'))} · Booking ${eur(somme(l.filter(s => s.plateforme === 'Booking'), 'net'))}` : '')}
    ${Math.abs(aj) >= 0.01 ? tuile('Ajustements Airbnb', eur(aj), 'régularisations et retenues') : ''}
    ${tuile('Taxe de séjour (reversée par les plateformes)', eur(somme(l, 'taxe')), '', true)}`;
}
function tableMois(l) {
  const mois = [...new Set(l.map(moisDe))].sort();
  const ligne = (lib, x, cls = '') => `<tr class="${cls}"><td>${lib}</td><td>${somme(x, 'nuits')}</td><td>${eur(somme(x, 'brut'))}</td><td>${eur(somme(x, 'net'))}</td><td>${eur(somme(x, 'taxe'))}</td></tr>`;
  return `<table class="rc-tab"><thead><tr><th>Mois</th><th>Nuits</th><th>Brut</th><th>Net</th><th>Taxe</th></tr></thead><tbody>
    ${mois.map(m => ligne(NOM_MOIS[Number(m.slice(5))].replace(/^./, c => c.toUpperCase()), l.filter(s => moisDe(s) === m))).join('')}${ligne('Total', l, 'tot')}</tbody></table>`;
}

/* ---------- Écrans ---------- */
PAGES.outrecap = function () {
  const r = R(), l = liste(), n = Object.keys(r.fichiers).length;
  const nb = r.sejours.filter(s => s.plateforme === 'Booking').length, na = r.sejours.filter(s => s.plateforme === 'Airbnb').length;
  return top('Récapitulatif des relevés', 'outils') + `<main class="out rc">
    <p class="out-lock">${svg('lock', 18)}<span>Les relevés sont lus sur cet appareil. Les séjours sont gardés avec vos données, dans votre Google Drive privé.</span></p>
    <section class="card rc-depot">
      <label class="out-drop" data-rc-drop><input type="file" accept="application/pdf,.pdf,.csv,text/csv" multiple data-rc-file hidden>${svg('file', 26)}<b>Ajouter des relevés Booking ou Airbnb</b><span class="tiny">PDF d’origine (relevé du paiement, page « Informations de versement », rapport Airbnb) ou fichiers CSV téléchargés sur les deux sites · plusieurs à la fois</span></label>
      ${r.sejours.length ? `<p class="rc-etat"><b>${n} relevé${n > 1 ? 's' : ''} lu${n > 1 ? 's' : ''}</b> · ${nb} séjour${nb > 1 ? 's' : ''} Booking · ${na} rapport${na > 1 ? 's' : ''} Airbnb</p>` : ''}
      ${F.msgs.length ? `<ul class="rc-msgs">${F.msgs.map(m => `<li class="${m.ok ? 'ok' : 'warn'}">${m.ok ? '✓' : '!'} ${escH(m.t)}</li>`).join('')}</ul>` : ''}
    </section>
    ${!r.sejours.length ? `<section class="card"><p class="out-txt"><b>Comment ça marche</b></p><ol class="out-ol">
      <li>Téléchargez vos relevés sur Booking (Relevé du paiement) et Airbnb (Rapport de revenus).</li>
      <li>Choisissez-les ici, plusieurs à la fois : ils sont lus tout de suite, et les séjours déjà lus ne sont jamais comptés deux fois.</li>
      <li>La synthèse donne les nuitées, le brut, les commissions, le net versé et la taxe de séjour, par mois.</li>
      <li>« Reporter dans Mes impôts » recopie les recettes brutes de l’année, après votre accord.</li></ol></section>` : `
    ${filtres()}
    <div class="sec">Synthèse ${escH(libPeriode())}</div>
    <section class="card rc-tuiles">${l.length ? synthese(l) : '<p class="tiny" style="margin:0">Aucun séjour pour cette période.</p>'}</section>
    ${l.length ? `<div class="sec">Par mois</div><section class="card">${tableMois(F.mois === 'tout' ? l : liste('tout'))}</section>` : ''}
    <div class="out-acts">
      <button type="button" class="btn full" data-rc-act="impots">Reporter dans Mes impôts</button>
      <div class="rc-2"><button type="button" class="btn ghost" data-rc-act="imprimer">Imprimer</button><button type="button" class="btn ghost" data-rc-act="csv">Fichier Excel (CSV)</button></div>
      <button type="button" class="btn ghost full" data-out-go="outrecapdet">Voir le détail des séjours</button>
    </div>`}
    <div class="sec">Réglages du récapitulatif</div>
    <section class="card list">
      <label class="row-item" style="cursor:pointer"><input type="file" accept=".csv,text/csv" data-rc-csv hidden><span class="grow"><span class="t" style="display:block">Reprendre un ancien fichier CSV</span><span class="s" style="display:block">Celui de l’outil « Récapitulatif des locations »</span></span>${svg('r', 18)}</label>
      ${r.sejours.length ? `<button class="row-item" data-rc-act="vider"><span class="grow"><span class="t" style="display:block">Tout effacer</span><span class="s" style="display:block">Les séjours lus (pas vos opérations ni vos relevés)</span></span>${svg('r', 18)}</button>` : ''}
    </section>
  </main>`;
};

PAGES.outrecapdet = function () {
  const l = liste(), r = R();
  const rempl = r.sejours.filter(remplace).filter(s => s.arrivee.startsWith(anCourant()));
  const fich = Object.entries(r.fichiers), ecarts = fich.filter(([, f]) => f.ecart), multi = fich.filter(([, f]) => f.multi);
  return top('Détail des séjours', 'outrecap') + `<main class="out rc">
    ${filtres()}
    <div class="sec">${l.length} ligne${l.length > 1 ? 's' : ''} · ${escH(libPeriode())}</div>
    <section class="card rc-sej">${l.length ? l.map(s => `<div class="rc-s">
        <b>${s.plateforme === 'Airbnb' ? 'Rapport ' + NOM_MOIS[Number(s.arrivee.slice(5, 7))] : `${court(s.arrivee)} → ${court(s.depart)}`} · ${s.nuits} nuit${s.nuits > 1 ? 's' : ''}${/annul/i.test(s.type) ? ' · annulation' : ''}</b><b class="n">${eur(s.net)}</b>
        <span>${s.plateforme} · ${escH(s.plateforme === 'Airbnb' ? 'non détaillé par Airbnb' : s.client || '—')}${s.reference && s.plateforme === 'Booking' ? ' · n° ' + escH(s.reference) : ''}</span><span class="n">brut ${eur(s.brut)} · taxe ${eur(s.taxe)}</span></div>`).join('')
      + `<div class="rc-s tot"><b>Total</b><b class="n">${eur(somme(l, 'net'))}</b></div>` : '<p class="tiny" style="margin:0">Aucun séjour pour cette période.</p>'}</section>
    <div class="sec">Contrôle des relevés</div>
    <section class="card rc-ctrl">
      <p>${ecarts.length ? '!' : '✓'} ${ecarts.length ? `${ecarts.length} relevé${ecarts.length > 1 ? 's' : ''} dont le total ne correspond pas : ${ecarts.map(([n]) => escH(n)).join(', ')}. Une ligne n’a peut-être pas été lue.` : 'Pour chaque relevé lu, le total retrouvé correspond au total du relevé.'}</p>
      ${multi.length ? `<p>! Rapport${multi.length > 1 ? 's' : ''} Airbnb sur plusieurs mois : ${multi.map(([n]) => escH(n)).join(', ')}. Il compte pour son premier mois.</p>` : ''}
      ${rempl.length ? `<p>✓ Airbnb : ${rempl.map(s => NOM_MOIS[Number(s.arrivee.slice(5, 7))]).join(', ')} — le rapport du mois est remplacé par le détail des réservations du fichier CSV (il n’est pas compté deux fois).</p>` : ''}
      <p>! Un relevé masqué n’a plus de texte : il ne peut pas être lu. Choisissez la version d’origine.</p>
    </section>
  </main>`;
};

/* ---------- Reporter dans Mes impôts ---------- */
function reporterSheet() {
  const an = anCourant(), l = R().sejours.filter(s => !remplace(s) && s.arrivee.startsWith(an));
  const v = { airbnb: somme(l.filter(s => s.plateforme === 'Airbnb'), 'brut'), booking: somme(l.filter(s => s.plateforme === 'Booking'), 'brut') };
  const deja = window.ImpotsAPI?.meuble(an) || {};
  const aff = x => x === '' || x == null ? '—' : eur(Number(x));
  const remp = ['airbnb', 'booking'].filter(k => v[k] > 0 && deja[k] !== '' && deja[k] != null && Math.abs(Number(deja[k]) - v[k]) > 0.005);
  const nb = ['airbnb', 'booking'].filter(k => v[k] > 0).length;
  if (!nb) { toast(`Aucune recette Airbnb ou Booking lue pour ${an}.`, 3500); return; }
  openSheet(`Reporter les revenus ${an}`, `<div class="rc-rep">
    <p class="out-txt">Les recettes <b>brutes</b> (avant commission, sans la taxe de séjour) vont dans « Estimer mon impôt », aux lignes Airbnb et Booking.</p>
    <table class="rc-tab"><thead><tr><th>Plateforme</th><th>Déjà saisi</th><th>Récapitulatif</th></tr></thead><tbody>
      <tr><td>Airbnb</td><td>${aff(deja.airbnb)}</td><td><b>${v.airbnb > 0 ? eur(v.airbnb) : '—'}</b></td></tr>
      <tr><td>Booking</td><td>${aff(deja.booking)}</td><td><b>${v.booking > 0 ? eur(v.booking) : '—'}</b></td></tr></tbody></table>
    ${remp.length ? `<p class="rc-alerte">Le montant ${remp.map(k => k === 'airbnb' ? 'Airbnb' : 'Booking').join(' et ')} déjà saisi sera <b>remplacé</b>.</p>` : ''}
    <p class="tiny">Les séjours en direct ne sont pas concernés : ils restent saisis à la main. Rien n’est reporté sans cette confirmation.</p></div>`,
    `<button type="button" class="btn ghost" style="flex:1" data-act="close">Annuler</button><button type="button" class="btn" style="flex:1" data-act="rc-reporter">Reporter ${nb > 1 ? 'ces 2 montants' : 'ce montant'}</button>`,
    { 'rc-reporter': () => { window.ImpotsAPI.reporter(an, { airbnb: v.airbnb > 0 ? v.airbnb : null, booking: v.booking > 0 ? v.booking : null }); closeSheet(); toast(`Recettes ${an} reportées dans Mes impôts.`, 3500); render(); } });
}

/* ---------- Impression et CSV (même colonnes que l'ancien outil, pour pouvoir le reprendre) ---------- */
const ENTETE = ['Plateforme', 'Type', 'N° réservation', 'Client', 'Arrivée', 'Départ', 'Versement', 'Mois', 'Nuitées', 'Revenus bruts', 'Commissions et frais', 'Ajustements', 'Net versé', 'Taxe de séjour', 'Fichier'];
function csvTout() {
  const f = v => String(r2(v)).replace('.', ',');
  const rows = [ENTETE, ...R().sejours.map(s => [s.plateforme === 'Booking' ? 'Booking.com' : s.plateforme, s.type, s.reference, s.client, fr(s.arrivee), fr(s.depart), fr(s.paiement), s.arrivee.slice(0, 7), s.nuits, f(s.brut), f(s.frais), f(s.ajust), f(s.net), f(s.taxe), s.source])];
  return '﻿' + rows.map(r => r.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n');
}
function lireCsv(txt) {
  const lignes = txt.replace(/^﻿/, '').split(/\r?\n/).filter(Boolean).map(l => [...l.matchAll(/"((?:[^"]|"")*)"|([^;]+)|(?<=;|^)(?=;|$)/g)].map(m => (m[1] ?? m[2] ?? '').replace(/""/g, '"')));
  const h = lignes.shift() || [], i = n => h.indexOf(n), d = s => { const [j, m, a] = String(s || '').split('/'); return a ? `${a}-${m.padStart(2, '0')}-${j.padStart(2, '0')}` : null; };
  if (i('Plateforme') < 0 || i('Arrivée') < 0) return null;
  return lignes.filter(c => c.length >= ENTETE.length - 1 && d(c[i('Arrivée')])).map(c => ({
    plateforme: /airbnb/i.test(c[i('Plateforme')]) ? 'Airbnb' : 'Booking', type: c[i('Type')], reference: c[i('N° réservation')], client: /non détaillé/.test(c[i('Client')]) ? '' : c[i('Client')],
    arrivee: d(c[i('Arrivée')]), depart: d(c[i('Départ')]), paiement: d(c[i('Versement')]), nuits: +c[i('Nuitées')] || 0, brut: num(c[i('Revenus bruts')]), frais: num(c[i('Commissions et frais')]),
    ajust: num(c[i('Ajustements')]), net: num(c[i('Net versé')]), taxe: num(c[i('Taxe de séjour')]), source: c[i('Fichier')] || 'CSV' }));
}
function imprimer() {
  const l = liste(), pa = document.getElementById('printArea');
  pa.innerHTML = `<div class="pr-head"><h1>Récapitulatif des relevés · ${escH(libPeriode())}</h1></div><p class="pr-sub">Imprimé le ${new Date().toLocaleDateString('fr-FR')}. Airbnb ne détaille pas les séjours : chaque rapport compte pour le mois qu’il couvre.</p>
    <p class="pr-sub">Nuitées : <b>${somme(l, 'nuits')}</b> · Revenus bruts : <b>${eur(somme(l, 'brut'))}</b> · Commissions et frais : <b>${eur(somme(l, 'frais'))}</b> · Net versé : <b>${eur(somme(l, 'net'))}</b> · Taxe de séjour : <b>${eur(somme(l, 'taxe'))}</b></p>
    <h2>Par mois</h2>${tableMois(l)}
    <h2>Détail</h2><table class="rc-tab"><thead><tr><th>Site</th><th>N°</th><th>Client</th><th>Arrivée</th><th>Départ</th><th>Nuits</th><th>Brut</th><th>Frais</th><th>Net</th><th>Taxe</th></tr></thead><tbody>
    ${l.map(s => `<tr><td>${s.plateforme}</td><td>${escH(s.plateforme === 'Booking' ? s.reference : '')}</td><td>${escH(s.client)}</td><td>${fr(s.arrivee)}</td><td>${fr(s.depart)}</td><td>${s.nuits}</td><td>${eur(s.brut)}</td><td>${eur(s.frais)}</td><td>${eur(s.net)}</td><td>${eur(s.taxe)}</td></tr>`).join('')}</tbody></table>`;
  setTimeout(() => window.print(), 250);
}

/* ---------- Événements ---------- */
document.addEventListener('click', e => {
  const a = e.target.closest('[data-rc-act]'); if (!a) return;
  const act = a.dataset.rcAct;
  if (act === 'impots') reporterSheet();
  else if (act === 'imprimer') imprimer();
  else if (act === 'csv') { download(`recapitulatif_locations_${today()}.csv`, csvTout(), 'text/csv;charset=utf-8'); toast('Fichier CSV téléchargé : il s’ouvre dans Excel.', 3500); }
  else if (act === 'vider') {
    if (!confirm('Effacer tous les séjours du récapitulatif ?\nVos opérations, vos relevés PDF et vos fichiers CSV ne sont pas touchés.')) return;
    state.recap = { sejours: [], fichiers: {} }; F.msgs = []; save(); render();
  }
});
document.addEventListener('change', async e => {
  const el = e.target;
  if (el.matches('[data-rc-file]')) { const fs = [...(el.files || [])]; el.value = ''; ajouter(fs); }
  else if (el.matches('[data-rc-f]')) { const k = el.dataset.rcF; F[k] = el.value; if (k === 'an') F.mois = 'tout'; render(); }
  else if (el.matches('[data-rc-csv]')) {
    const f = el.files?.[0]; el.value = ''; if (!f) return;
    const l = lireCsv(await f.text());
    if (!l) { toast('Ce fichier n’est pas un récapitulatif reconnu.', 3500); return; }
    const r = R(); let n = 0;
    for (const s of l) { const d = r.sejours.find(x => pareil(x, s)); if (d) fusion(d, s); else { r.sejours.push(s); n++; } }
    const dbl = nettoyer(r);
    r.sejours.sort((a, b) => a.arrivee.localeCompare(b.arrivee));
    r.fichiers[f.name] = { type: 'CSV', lu: today(), lignes: l.length, ecart: false };
    if (n || dbl) save(); F.an = null; toast(n ? `${n} ligne${n > 1 ? 's' : ''} reprise${n > 1 ? 's' : ''} du fichier.` : 'Tout était déjà dans le récapitulatif.', 3500); render();
  }
});
document.addEventListener('dragover', e => { const d = e.target.closest?.('[data-rc-drop]'); if (d) { e.preventDefault(); d.classList.add('over'); } });
document.addEventListener('dragleave', e => e.target.closest?.('[data-rc-drop]')?.classList.remove('over'));
document.addEventListener('drop', e => { const d = e.target.closest?.('[data-rc-drop]'); if (!d) return; e.preventDefault(); d.classList.remove('over'); ajouter(e.dataTransfer.files); });
window.__textePdf = async f => { const t = await textePdf(f); window.__textePdf.pages = textePdf.pages; return t; };
window.__recap = { lireCsvPlateforme, lireBookingXCol, lireBookingX, lireBooking, lireAirbnb, lireCsv, csvTout, ajouter, F };

const css = `
.rc-depot{display:flex;flex-direction:column;gap:10px}.rc-depot .out-drop{margin:0}.rc-etat{margin:0;padding:9px 12px;border-radius:12px;background:#DFF1EA;color:var(--ink);font-size:14px}
.rc-msgs{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;font-size:13.5px;line-height:1.4;color:var(--ink)}.rc-msgs .warn{color:#9A5B00;font-weight:600}
.rc-filtres{display:grid;grid-template-columns:76px 1.1fr 1fr;gap:6px;margin:14px 0 4px}.rc-filtres select{min-width:0;font-size:13.5px!important;padding:0 2px 0 9px!important;min-height:42px;border-radius:99px;border:1.5px solid var(--teal);background:var(--card,#fff);color:var(--teal);font:inherit;font-weight:700;padding:0 12px}
.rc-tuiles{display:grid;grid-template-columns:1fr 1fr;gap:8px}.rc-tuile{background:var(--bg,#EEF6F7);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:1px}.rc-tuile.large{grid-column:1/3}
.rc-tuile span,.rc-tuile small{font-size:12.5px;color:var(--ink)}.rc-tuile small{opacity:.8}.rc-tuile b{font-family:Outfit,sans-serif;font-size:19px;color:var(--ink)}
.rc-tab{width:100%;border-collapse:collapse;font-size:13.5px;color:var(--ink)}.rc-tab th{text-align:right;font-size:12.5px;padding:4px 2px;border-bottom:1px solid var(--line,#D6E9EB)}.rc-tab td{text-align:right;padding:7px 2px;border-bottom:1px solid var(--line,#E3EFF0);white-space:nowrap}
.rc-tab th:first-child,.rc-tab td:first-child{text-align:left}.rc-tab tr.tot td{font-weight:700;border-top:2px solid var(--ink);border-bottom:0}
.rc-2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.rc-sej{padding-top:4px}.rc-s{display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:10px 0;border-bottom:1px solid var(--line,#E3EFF0);font-size:13px;color:var(--ink)}.rc-s b{font-size:14.5px}.rc-s .n{text-align:right}.rc-s.tot{border-bottom:0;border-top:2px solid var(--ink)}
.rc-ctrl p{margin:0 0 6px;font-size:13.5px;line-height:1.4;color:var(--ink)}.rc-ctrl p:last-child{margin:0}
.rc-rep{display:flex;flex-direction:column;gap:12px}.rc-rep .tiny{color:var(--ink);font-size:13.5px;margin:0}.rc-alerte{margin:0;padding:10px 12px;border-radius:12px;background:#FFF1D6;color:var(--ink);font-size:13.5px}
@media print{#printArea .rc-tab{font-size:9pt}#printArea .rc-tab td,#printArea .rc-tab th{padding:2px 4px}}
`;
const st = document.createElement('style'); st.id = 'rc-css'; st.textContent = css; document.head.appendChild(st);
})();
