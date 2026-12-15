/* ---------- Mon Budget v2 · Documents et outils ----------
   Réglages › Documents et outils : les outils de traitement des documents, regroupés dans l'appli.
   Tout se fait sur l'appareil : les PDF ouverts ne sont envoyés nulle part et ne sont pas enregistrés.
   Seuls les réglages (zones mémorisées, adresse du portail) vont dans state.outils, sauvegardé et synchronisé.
   Les bibliothèques PDF (pdf.js 6.2.108, Apache 2.0 ; pdf-lib, MIT) sont dans lib/ et chargées seulement à l'ouverture d'un outil.
   Ce module ne modifie jamais les opérations, comptes, échéances ou budgets. */
'use strict';
(function () {

const SVG = {
  back: '<path d="M15 18l-6-6 6-6"/>',
  r: '<path d="M9 6l6 6-6 6"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
  file: '<path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z"/><path d="M14 3v6h6"/>',
  mask: '<path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z"/><path d="M14 3v6h6"/><rect x="7" y="12" width="10" height="4" rx="1" fill="currentColor"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/>',
  bank: '<path d="M3 10l9-6 9 6"/><path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"/>',
  doc: '<path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  sum: '<path d="M18 5H7l6 7-6 7h11"/>',
  book: '<path d="M4 4h10a4 4 0 014 4v12H8a4 4 0 01-4-4z"/><path d="M4 16a4 4 0 014-4h10"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  print: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
  save: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 19h16"/>',
  link: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 010 10h-3"/>'
};
const svg = (k, s = 20, c = 'currentColor') => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${SVG[k]}</svg>`;
const escH = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const top = (title, backTo) => `<div class="page-top"><div class="row"><button class="back" ${backTo ? `data-out-go="${backTo}"` : 'data-act="back"'} aria-label="Retour">${svg('back', 20)}</button><h1>${title}</h1></div></div>`;
const row = (go, icon, t, s, soon) => soon
  ? `<div class="row-item out-soon"><span class="ico">${svg(icon, 20)}</span><span class="grow"><span class="t" style="display:block">${t}</span><span class="s" style="display:block">${s}</span></span><span class="out-tag">Bientôt</span></div>`
  : `<button class="row-item" data-out-go="${go}"><span class="ico">${svg(icon, 20)}</span><span class="grow"><span class="t" style="display:block">${t}</span><span class="s" style="display:block">${s}</span></span>${svg('r', 18)}</button>`;

/* Réglages des outils : dans l'état sauvegardé (sans aucune donnée des documents) */
const store = () => (state.outils ||= {});
const hasBung = () => typeof hasBungalow === 'function' && hasBungalow();

/* ---------- Page d'accueil des outils ---------- */
/* Tuiles de couleur (mêmes couleurs que la fenêtre « Ajouter »), 2 par ligne ; « large » = toute la largeur */
const tuile = (go, icon, t, s, bg, sh, { soon = false, large = false, page = false } = {}) => soon
  ? `<div class="out-tuile soon${large ? ' large' : ''}" style="background:${bg};box-shadow:0 4px 0 ${sh}" aria-disabled="true"><span class="out-ti">${svg(icon, 20, '#fff')}</span><b>${t}</b><span class="out-ts">${s}</span><span class="out-bientot">Bientôt</span></div>`
  : `<button type="button" class="out-tuile${large ? ' large' : ''}" ${page ? `data-act="page" data-page="${go}"` : `data-out-go="${go}"`} style="background:${bg};box-shadow:0 4px 0 ${sh}"><span class="out-ti">${svg(icon, 20, '#fff')}</span><b>${t}</b><span class="out-ts">${s}</span></button>`;
PAGES.outils = function () {
  return top('Documents et outils') + `<main class="out">
    <p class="out-lock">${svg('lock', 18)}<span>Tout se fait sur cet appareil : vos relevés, PDF et CSV ne sont envoyés nulle part.</span></p>
    <div class="sec">Mes impôts et mes documents</div>
    <div class="out-grille">
      ${tuile('impots', 'sum', 'Mes impôts', 'Impôt estimé, ce que je recopie', '#80682F', '#57461C', { page: true })}
      ${tuile('outmasque', 'mask', 'Masquer un PDF', 'Montants, IBAN, nom…', '#5B3F8C', '#3A2660')}
      ${tuile('', 'table', 'Masquer un CSV', 'Vider des colonnes', '#3A5E7A', '#233E54', { soon: true })}
      ${tuile('', 'bank', 'Extraire des opérations', 'Relevé bancaire, vers l’import', '#466B67', '#2C4744', { soon: true })}
    </div>
    ${hasBung() ? `<div class="sec">Bungalow</div>
    <div class="out-grille">
      ${tuile('outmairie', 'print', 'Relevés pour la mairie', 'Masqués, prêts à imprimer', '#44735A', '#2A4D3A')}
      ${tuile('outrecap', 'doc', 'Récapitulatif des relevés', 'Séjours, net, taxe', '#55547A', '#373654')}
      ${tuile('outfact', 'receipt', 'Factures', 'Direct, Booking, Airbnb', '#8A4B32', '#5E2F1D')}
      ${tuile('', 'pen', 'Contrat de location', 'Séjours en direct', '#76475F', '#502E40', { soon: true })}
      ${tuile('', 'book', 'Livre des recettes et taxe de séjour', 'Registre, taxe à reverser', '#6B4C4C', '#463030', { soon: true, large: true })}
    </div>` : ''}
    <p class="tiny out-foot">Les tuiles pâlies « Bientôt » arrivent une par une. Le récapitulatif et les factures sont gardés avec vos données, dans votre Google Drive privé.</p>
  </main>`;
};

/* =========================================================================
   Outil de masquage (Masquer un PDF / Relevés pour la mairie)
   ========================================================================= */
let libs = null;
async function chargerLibs() {
  if (libs) return libs;
  const base = new URL('lib/', document.baseURI).href;
  const pdfjs = await import(base + 'pdf.min.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.mjs';
  if (!window.PDFLib) await new Promise((ok, ko) => { const s = document.createElement('script'); s.src = base + 'pdf-lib.min.js'; s.onload = ok; s.onerror = ko; document.head.append(s); });
  return (libs = { pdfjs, PDFLib: window.PDFLib });
}

/* Zones à masquer sur un relevé Booking / Airbnb, repérées dans le texte (reprises de l'outil « Masquer un PDF v1 »).
   items : éléments texte pdf.js d'une page ; renvoie des rectangles en unités PDF {x, y, w, h} (origine en bas à gauche). */
const RE_MONTANT = /\d[\d\s.]*[.,]\d\d/;
function zonesAuto(items, type, page = {}) {
  const zones = [], M = 3;
  const boite = (it, d = 0, f = 1) => { const x = it.transform[4], h = it.height || Math.abs(it.transform[3]) || 8;
    const g = d > 0 ? 0 : M;
    return { x: x + it.width * d - g, y: it.transform[5] - M - 1, w: it.width * (f - d) + g + M, h: h + 2 * M + 1 }; };
  const s = it => it.str.trim(), X = it => it.transform[4], Y = it => it.transform[5], H = it => it.height || Math.abs(it.transform[3]) || 8;
  const large = it => { const z = boite(it); z.x -= 2; z.w += 4; z.y -= 2; z.h += 4; return z; };
  // un montant peut être suivi de sa devise en lettres (« 308,77 $ USD », « 12,00 EUR ») : les codes de devise ne comptent pas comme du texte
  const montant = t => RE_MONTANT.test(t) && !/[a-zA-Z]{3,}/.test(t.replace(/\b(EUR|USD|GBP|CHF|CAD|XCD|ANG)\b/g, ''));

  /* ---- Booking (relevé du paiement PDF, ou page « Informations de versement » de l'extranet) : tableau par colonnes ----
     Les titres tiennent sur 1 à 3 lignes (« Frais de / service de / paiement ») ; on regroupe les morceaux par colonne.
     Masqués : numéro de réservation, nom du client, montant (brut), commission, frais, net, et les totaux de ces colonnes.
     Visibles : type, dates, prestataire, devise, taxe de séjour. */
  if (type === 'booking' || type === 'bookingx') {
    const com = items.find(it => /^Commission\b/i.test(s(it)));
    if (com) {
      const yH = Y(com), ht = H(com);
      // les titres de colonnes : seulement des mots connus (un nom de client sur deux lignes n'en fait jamais partie)
      const TITRE = /^(type|num[ée]ro( de)?|r[ée]servation|nom( du)?( client)?|client|arriv[ée]e|d[ée]part|prestataire( de)?|paiement|devise|montant( brut| net)?|taxe( de)?( s[ée]jour)?|s[ée]jour|commission|frais( de)?|service( de)?( paiement)?|net)\W*$/i;
      const tete = items.filter(it => Y(it) > yH - ht * 2.2 && Y(it) < yH + ht * 4.5 && TITRE.test(s(it)));
      const y1re = Math.min(...tete.map(Y)) - ht * 0.4;                 // sous la dernière ligne des titres : le tableau
      const cols = [];
      for (const it of [...tete].sort((a, b) => Y(b) - Y(a))) {
        const x0 = X(it), x1 = x0 + it.width;
        const c = cols.find(c => x0 < c.x1 + 2 && x1 > c.x0 - 2 && Math.abs(c.cx - (x0 + x1) / 2) < 45);
        if (c) { c.x0 = Math.min(c.x0, x0); c.x1 = Math.max(c.x1, x1); c.cx = (c.x0 + c.x1) / 2; c.t += ' ' + s(it); }
        else cols.push({ x0, x1, cx: (x0 + x1) / 2, t: s(it) });
      }
      cols.sort((a, b) => a.cx - b.cx);
      const cache = c => /num[ée]ro|r[ée]servation|nom|client|brut|montant|\bnet\b|commission|frais|service/i.test(c.t) && !/taxe|s[ée]jour|prestataire|devise|^type$|arriv|d[ée]part/i.test(c.t);
      const bornes = cols.slice(1).map((c, k) => (cols[k].x1 + c.x0) / 2);       // frontières entre colonnes
      const fins = items.filter(it => /^(Montant total|Paiement net)/i.test(s(it)));
      const fin = fins.length ? Math.min(...fins.map(Y)) - ht : -Infinity;
      const yTot = items.filter(it => /^Totau/i.test(s(it))).map(Y);
      if (cols.some(cache)) {
        for (const it of items) {
          const y = Y(it), t = s(it);
          if (!t || y > y1re || y < fin) continue;
          if (/^(Totau|Montant total|Paiement net)/i.test(t)) continue;
          if (!montant(t) && yTot.some(v => Math.abs(v - y) < 2) && X(it) < (cols[2]?.x0 ?? Infinity)) continue;   // « Totaux ( EUR ) » reste lisible
          const ix0 = X(it), ix1 = ix0 + it.width;
          const parts = cols.map((c, k) => ({ c, a0: Math.max(ix0, k ? bornes[k - 1] : -Infinity), a1: Math.min(ix1, k < bornes.length ? bornes[k] : Infinity) })).filter(p => p.a1 - p.a0 > 0.5);
          if (!parts.length) continue;
          if (montant(t) || parts.length === 1) { if (parts.some(p => cache(p.c))) zones.push(large(it)); continue; }   // un montant n'est jamais coupé
          // un texte qui déborde un peu sur la colonne voisine (« Réservation », une date) appartient à sa colonne principale ;
          // un texte collé sur deux colonnes (« Nom Prénom Booking.com B.V. ») : seulement la partie dans une colonne cachée
          const prin = parts.reduce((a, p) => p.a1 - p.a0 > a.a1 - a.a0 ? p : a);
          if (cache(prin.c) && parts.every(p => p === prin || cache(p.c) || (p.a1 - p.a0) < it.width * 0.3)) { zones.push(large(it)); continue; }
          for (const p of parts) if (cache(p.c) && (p === prin || (p.a1 - p.a0) >= it.width * 0.3)) { const z = boite(it, (p.a0 - ix0) / it.width, (p.a1 - ix0) / it.width); if (p.a0 <= ix0) { z.x -= 2; z.w += 2; } if (p.a1 >= ix1) z.w += 2; z.y -= 2; z.h += 4; zones.push(z); }
        }
      }
      if (type === 'bookingx') {   // montant du versement, sur la ligne du statut (« En cours », « Payé »…), au-dessus du tableau
        for (const st of items.filter(it => /^(En cours|Pay[ée]|Envoy[ée]|Programm[ée])/i.test(s(it))))
          for (const it of items) if (it !== st && Math.abs(Y(it) - Y(st)) < 4 && X(it) > X(st) && montant(s(it))) zones.push(large(it));
      }
    }
    if (!zones.length && type === 'booking') {     // ancienne présentation (titres sur une seule ligne)
      const ent = {};
      for (const it of items) {
        const t = s(it), cx = X(it) + it.width / 2;
        if (['Devise', 'Montant', 'Taxe de séjour', 'Commission', 'Net'].includes(t)) ent[t] = { cx, y: Y(it) };
        if (t === 'service de') ent.Frais = { cx, y: Y(it) };
      }
      if (ent.Montant) {
        const cols = Object.entries(ent), cacher = new Set(['Montant', 'Commission', 'Frais', 'Net']);
        for (const it of items) {
          if (Y(it) >= ent.Montant.y - 2 || !RE_MONTANT.test(it.str)) continue;
          const cx = X(it) + it.width / 2;
          const [nom] = cols.reduce((a, c) => Math.abs(c[1].cx - cx) < Math.abs(a[1].cx - cx) ? c : a);
          if (cacher.has(nom)) zones.push(boite(it));
        }
      }
    }
    // coordonnées bancaires : cadre « Coordonnées bancaires / IBAN », ou toute ligne avec un IBAN ou un BIC
    const cb = items.find(it => /^Coordonn[ée]es bancaires/i.test(s(it))), iban = items.find(it => /^IBAN\b/.test(s(it)));
    if (iban) {
      const yb = Y(iban);
      const ligne = items.filter(it => Math.abs(Y(it) - yb) < 2 || (cb && it === cb));
      const x0 = Math.min(...ligne.map(X)), x1 = Math.max(...ligne.map(it => X(it) + it.width));
      const y0 = Math.min(...ligne.map(Y)), y1 = Math.max(...ligne.map(it => Y(it) + H(it)));
      zones.push({ x: x0 - 6, y: y0 - 6, w: x1 - x0 + 12, h: y1 - y0 + 12 });
    }
    for (const it of items) if (it !== iban && /\b(IBAN|BIC|SWIFT)\b|\b[A-Z]{2}\d{2}(\s?[A-Z0-9]{4}){3,}/.test(s(it))) zones.push(boite(it));
  }

  /* ---- Airbnb, rapport de revenus : tous les montants sont masqués, sauf la colonne « Taxes reversées par Airbnb » du tableau Taxes
     et la phrase du récapitulatif ; dans « Modes de versement », tout ce qui suit le nom (compte) est masqué. ---- */
  if (type === 'airbnb') {
    const cands = items.filter(it => /Taxes revers[ée]es par Airbnb$/.test(s(it)));
    const hdr = cands.find(h => items.some(o => /Taxes revers[ée]es par l/.test(s(o)) && Math.abs(Y(o) - Y(h)) < 2)) || null;
    const garde = it => hdr && Y(it) < Y(hdr) - 2 && Y(it) > Y(hdr) - H(hdr) * 7 && X(it) + it.width > X(hdr) - 4 && X(it) < X(hdr) + hdr.width + 10;
    const larg = page.w || 612;
    for (const it of items) {
      const t = s(it), i = t.indexOf('IBAN');
      if (i >= 0) {
        const c = (zonesAuto._ctx ||= document.createElement('canvas').getContext('2d'));
        c.font = '10px Arial'; const frac = c.measureText(t.slice(0, i)).width / c.measureText(t).width;
        zones.push(boite(it, frac, 1)); continue; }
      if (t.length > 26 || !montant(t)) continue;
      if (garde(it)) continue;
      zones.push(large(it));
    }
    // lignes des modes de versement : « NOM PRÉNOM, compte… » (en colonne de gauche, éventuellement en haut de la page 2)
    const ancre = items.find(it => /^Mode de versement$/i.test(s(it)));
    const finModes = items.find(it => /^Statistiques de performance$/i.test(s(it)) && (!ancre || Y(it) < Y(ancre)));
    for (const it of items) {
      const t = s(it), v = t.indexOf(',');
      if (v < 1 || t.length > 70 || /^\d/.test(t) || X(it) > larg * 0.45 || / : /.test(t)) continue;
      if (ancre ? Y(it) >= Y(ancre) : false) continue;
      if (finModes && Y(it) <= Y(finModes)) continue;
      if (!ancre && (!finModes || items.some(o => /Rapport de revenus/i.test(s(o))))) continue;   // sans titre sur la page : seulement le haut de la page 2
      if (/[a-zé]{4,} [a-zé]{4,} [a-zé]{4,}/.test(t.slice(v))) continue;   // une phrase, pas un compte
      const c = (zonesAuto._ctx ||= document.createElement('canvas').getContext('2d'));
      c.font = '10px Arial'; const frac = c.measureText(t.slice(0, v + 1)).width / c.measureText(t).width;
      if (v < t.length - 1) zones.push(boite(it, frac, 1));
      // le compte peut aussi être un morceau de texte à part, sur la même ligne, à droite
      for (const o of items) if (o !== it && Math.abs(Y(o) - Y(it)) < 3 && X(o) > X(it) && X(o) < larg * 0.6 && !montant(s(o))) zones.push(large(o));
    }
  }
  return zones;
}

/* État de travail (jamais enregistré) */
const M = { zoom: 1, base: 360, sel: null, mode: 'outmasque', doc: null, nom: '', type: 'autre', pages: [], zones: [], hist: [], couleur: 'noir', dessin: false, etat: '', occupe: false, work: null };
const NOMS_TYPE = { bookingx: 'Versement Booking (extranet)', booking: 'Relevé Booking', airbnb: 'Rapport Airbnb', autre: 'Document' };
const NOMS_MODELE = { bookingx: 'pages de versement Booking', booking: 'relevés Booking', airbnb: 'rapports Airbnb', autre: 'ce type de document' };
const modeles = () => (store().modeles ||= {});

const VIDE = () => ({ zoom: 1, sel: null, doc: null, nom: '', type: 'autre', pages: [], zones: [], hist: [], dessin: false, etat: '', work: null, vu: false });
const DOC_KEYS = Object.keys(VIDE()).filter(k => k !== 'dessin');
const snap = () => Object.fromEntries(DOC_KEYS.map(k => [k, M[k]]));
const charger = o => Object.assign(M, VIDE(), o);
/* Lot : plusieurs PDF ouverts ensemble. M contient le document affiché ; les autres attendent dans M.lot. */
M.lot = []; M.cur = -1; M.vue = 'doc';
const sync = () => { if (M.lot.length && M.cur >= 0 && M.vue === 'doc') M.lot[M.cur] = snap(); };
async function avecDoc(i, fn) {   // travailler sur le document i du lot, puis revenir au document affiché
  sync(); const garde = snap();
  charger(M.lot[i]); try { return await fn(); } finally { M.lot[i] = snap(); charger(garde); }
}
function vider() {
  for (const d of M.lot) if (d.doc !== M.doc) d.doc?.destroy?.();
  M.doc?.destroy?.(); charger({}); M.lot = []; M.cur = -1; M.vue = 'doc';
}

/* ---------- Lot : la liste ---------- */
const ICO_OK = '<path d="M5 12l5 5L20 7"/>', ICO_VOIR = '<path d="M12 8v5M12 17h.01"/><circle cx="12" cy="12" r="9"/>';
function vueLot(mairie) {
  sync();
  const n = M.lot.length, rec = M.lot.filter(d => d.type !== 'autre').length, aVoir = M.lot.filter(d => !d.zones.length && !d.vu).length;
  const pages = M.lot.reduce((a, d) => a + d.pages.length, 0);
  return `<section class="card out-head"><div><b>${n} PDF dans le lot</b> · ${pages} page${pages > 1 ? 's' : ''}</div>
      <span class="tiny">${rec} reconnu${rec > 1 ? 's' : ''} et masqué${rec > 1 ? 's' : ''} tout seul${rec > 1 ? 's' : ''}${aVoir ? ` · <b>${aVoir} à vérifier</b>` : ''}</span></section>
    <label class="out-drop out-drop-s" data-out-drop><input type="file" accept="application/pdf,.pdf" multiple data-out-file data-out-ajout hidden><b>Ajouter d’autres PDF</b></label>
    <div class="sec">Les documents du lot</div>
    <section class="card list">${M.lot.map((d, i) => {
      const ok = d.zones.length > 0 || d.vu, z = d.zones.length;
      return `<button class="row-item" data-out-act="voir" data-out-i="${i}"><span class="ico ${ok ? 'out-ok' : 'out-warn'}">${ok ? `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${ICO_OK}</svg>` : `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${ICO_VOIR}</svg>`}</span>
        <span class="grow"><span class="t" style="display:block">${escH(d.nom)}</span><span class="s" style="display:block">${d.vu ? 'Vérifié' : ok ? 'Prêt' : 'À vérifier'} · ${({ booking: 'Booking', bookingx: 'Booking extranet', airbnb: 'Airbnb', autre: 'non reconnu' })[d.type]} · ${z} zone${z > 1 ? 's' : ''}</span></span>
        <span class="out-voir">Vérifier</span>${svg('r', 18)}</button>`; }).join('')}</section>
    <p class="tiny out-aide">Touchez « Vérifier » pour voir l’aperçu d’un document, ajouter ou enlever des zones. Les zones mémorisées pour chaque type sont aussi appliquées.</p>
    <div class="out-acts">
      <button type="button" class="btn full" data-out-act="lot-imprimer" ${M.occupe ? 'disabled' : ''}>${svg('print', 18, '#fff')} ${mairie ? 'Tout imprimer pour la mairie' : 'Tout imprimer'}</button>
      <button type="button" class="btn ghost full" data-out-act="lot-un" ${M.occupe ? 'disabled' : ''}>${svg('save', 18)} Enregistrer un seul PDF (tous les documents)</button>
      <button type="button" class="btn ghost full" data-out-act="lot-chaque" ${M.occupe ? 'disabled' : ''}>${svg('save', 18)} Enregistrer chaque PDF masqué</button>
      ${mairie ? `<button type="button" class="btn ghost full" data-out-act="portail">${svg('link', 18)} Portail de la mairie</button>` : ''}
    </div>
    <p class="tiny out-aide">${window.showDirectoryPicker ? 'Pour « chaque PDF », vous choisissez un dossier une fois : chaque fichier y est enregistré sous son nom, suivi de « _masque ».' : 'Pour « chaque PDF », les fichiers arrivent un par un dans vos téléchargements, sous leur nom suivi de « _masque ».'}</p>
    <section class="card list"><button class="row-item" data-out-act="fermer"><span class="grow"><span class="t" style="display:block">Vider le lot</span><span class="s" style="display:block">Ferme tous les documents (les originaux ne sont pas touchés)</span></span>${svg('r', 18)}</button></section>`;
}
const aujourdhui = () => new Date().toISOString().slice(0, 10);
const telecharger = (data, nom) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/pdf' })); a.download = nom; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); };
async function lotImprimer() {
  const pa = document.getElementById('printArea'); pa.innerHTML = '';
  let st = document.getElementById('out-print'); if (!st) { st = document.createElement('style'); st.id = 'out-print'; document.head.append(st); }
  st.textContent = '@media print{@page{margin:0}@page por{size:A4 portrait;margin:0}@page pay{size:A4 landscape;margin:0}#printArea img.out-pr{display:block;width:100%;height:auto;break-after:page}#printArea img.out-pr.por{page:por}#printArea img.out-pr.pay{page:pay}#printArea img.out-pr:last-child{break-after:auto}}';
  for (let i = 0; i < M.lot.length; i++) await avecDoc(i, async () => {
    for (let n = 0; n < M.pages.length; n++) {
      toast(`Préparation : document ${i + 1} / ${M.lot.length}`, 2000);
      const { w, h } = M.pages[n], img = new Image(); img.className = 'out-pr ' + (w > h ? 'pay' : 'por'); img.alt = '';
      img.src = (await pageMasquee(n)).toDataURL('image/jpeg', 0.92); await img.decode(); pa.append(img);
    }
  });
  const fin = () => { st.textContent = ''; pa.innerHTML = ''; removeEventListener('afterprint', fin); };
  addEventListener('afterprint', fin);
  setTimeout(() => window.print(), 100);
}
async function lotUnPdf() {
  const { PDFLib } = await chargerLibs(), sortie = await PDFLib.PDFDocument.create();
  for (let i = 0; i < M.lot.length; i++) await avecDoc(i, async () => {
    toast(`Préparation : document ${i + 1} / ${M.lot.length}`, 2000);
    for (let n = 0; n < M.pages.length; n++) {
      const c = await pageMasquee(n), jpg = new Uint8Array(await new Promise(ok => c.toBlob(b => b.arrayBuffer().then(ok), 'image/jpeg', 0.92)));
      const img = await sortie.embedJpg(jpg), { w, h } = M.pages[n];
      sortie.addPage([w, h]).drawImage(img, { x: 0, y: 0, width: w, height: h });
    }
  });
  sortie.setTitle('Documents masqués'); sortie.setProducer('Mon Budget'); sortie.setCreator('Mon Budget');
  const data = await sortie.save(), nom = `Documents_masques_${aujourdhui()}.pdf`;
  if (window.showSaveFilePicker) {
    try { const fh = await window.showSaveFilePicker({ suggestedName: nom, id: 'monBudgetMasque', types: [{ description: 'PDF', accept: { 'application/pdf': ['.pdf'] } }] });
      const wr = await fh.createWritable(); await wr.write(data); await wr.close(); toast('PDF enregistré : ' + fh.name, 4000); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  telecharger(data, nom); toast('PDF téléchargé : ' + nom, 4000);
}
async function lotChaque() {
  let dossier = null;
  if (window.showDirectoryPicker) {
    try { dossier = await window.showDirectoryPicker({ id: 'monBudgetMasque', mode: 'readwrite' }); }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  let n = 0;
  for (let i = 0; i < M.lot.length; i++) await avecDoc(i, async () => {
    toast(`Enregistrement ${i + 1} / ${M.lot.length}`, 2000);
    const data = await genererPdf(), nom = M.nom + '_masque.pdf';
    if (dossier) { const fh = await dossier.getFileHandle(nom, { create: true }); const wr = await fh.createWritable(); await wr.write(data); await wr.close(); }
    else { telecharger(data, nom); await new Promise(r => setTimeout(r, 700)); }
    n++;
  });
  toast(`${n} PDF masqué${n > 1 ? 's' : ''} ${dossier ? 'enregistré' + (n > 1 ? 's' : '') + ' dans le dossier ' + dossier.name : 'téléchargé' + (n > 1 ? 's' : '')}.`, 5000);
}
function allerA(i) { sync(); M.cur = i; charger(M.lot[i]); M.vue = 'doc'; render(); scrollTo(0, 0); }

const pageOutil = mode => function () {
  if (M.mode !== mode) { vider(); M.mode = mode; }
  if (store().couleur === 'blanc' || store().couleur === 'noir') M.couleur = store().couleur;
  const mairie = mode === 'outmairie', portail = store().portail || '';
  const z = M.zones.length, auto = M.zones.filter(x => x.auto).length;
  return top(mairie ? 'Relevés pour la mairie' : 'Masquer un PDF', 'outils') + `<main class="out">
    <p class="out-lock">${svg('lock', 18)}<span>Le PDF reste sur cet appareil. L’original n’est jamais modifié.</span></p>
    ${M.lot.length && M.vue === 'liste' ? vueLot(mairie) : !M.doc ? `
    <label class="out-drop" data-out-drop><input type="file" accept="application/pdf,.pdf" multiple data-out-file hidden>
      ${svg('file', 30)}<b>${mairie ? 'Choisir les relevés Booking ou Airbnb' : 'Choisir un ou plusieurs PDF'}</b><span class="tiny">Un ou plusieurs à la fois · ou les glisser ici</span></label>
    <section class="card"><p class="out-txt"><b>Comment ça marche</b></p><ol class="out-ol">
      ${mairie ? '<li>Choisissez le relevé (PDF) téléchargé sur Booking ou Airbnb.</li><li>Les montants et l’IBAN sont masqués tout seuls ; la taxe de séjour reste visible.</li><li>Vérifiez l’aperçu, ajoutez ou enlevez des zones si besoin.</li><li>Imprimez pour la mairie, ou enregistrez le PDF masqué.</li>'
        : '<li>Choisissez le PDF.</li><li>Touchez « Ajouter une zone », puis tracez un rectangle sur ce qu’il faut cacher.</li><li>Enregistrez ou imprimez : le texte caché est vraiment supprimé, pas seulement recouvert.</li>'}
    </ol></section>` : `
    ${M.lot.length ? `<section class="card out-nav"><button type="button" class="btn ghost" data-out-act="prec" ${M.cur > 0 ? '' : 'disabled'} aria-label="Document précédent">‹</button>
      <span class="grow"><b>Document ${M.cur + 1} sur ${M.lot.length}</b><span class="tiny">${escH(M.nom)}.pdf</span></span>
      <button type="button" class="btn ghost" data-out-act="suiv" ${M.cur < M.lot.length - 1 ? '' : 'disabled'} aria-label="Document suivant">›</button></section>` : ''}
    <section class="card out-head"><div><b>${NOMS_TYPE[M.type]}${M.type !== 'autre' ? ' reconnu' : ''}</b> · ${M.pages.length} page${M.pages.length > 1 ? 's' : ''} · ${z} zone${z > 1 ? 's' : ''}${auto ? ` (dont ${auto} automatique${auto > 1 ? 's' : ''})` : ''}</div>
      <span class="tiny">${escH(M.nom)}.pdf</span>${M.etat ? `<span class="tiny out-etat">${escH(M.etat)}</span>` : ''}</section>
    <div class="out-tools">
      <button type="button" class="btn ${M.dessin ? '' : 'ghost'}" data-out-act="dessin">${svg('pen', 18)} ${M.dessin ? 'Tracez un rectangle…' : 'Ajouter une zone'}</button>
      <button type="button" class="btn ghost" data-out-act="annuler" ${M.hist.length ? '' : 'disabled'} aria-label="Annuler">${svg('undo', 18)}</button>
      <select data-out-act="couleur" aria-label="Couleur des zones"><option value="noir" ${M.couleur === 'noir' ? 'selected' : ''}>Noir</option><option value="blanc" ${M.couleur === 'blanc' ? 'selected' : ''}>Blanc</option></select>
    </div>
    <div class="out-tools out-zrow"><span class="tiny">Taille de l’aperçu</span>
      <span class="out-zoom"><button type="button" class="btn ghost" data-out-act="zoom-" ${M.zoom <= ZOOMS[0] ? 'disabled' : ''} aria-label="Réduire">−</button><b>${Math.round(M.zoom * 100)} %</b><button type="button" class="btn ghost" data-out-act="zoom+" ${M.zoom >= ZOOMS.at(-1) ? 'disabled' : ''} aria-label="Agrandir">+</button></span>
    </div>
    <p class="tiny out-aide">${M.dessin ? 'Tracez le rectangle avec le doigt ou la souris.' : 'Cadres verts : zones placées automatiquement. Touchez une zone pour la choisir : faites-la glisser pour la déplacer, tirez le carré rouge pour l’agrandir, touchez × pour l’enlever. Une zone tracée couvre toujours les caractères entiers qu’elle touche.'}</p>
    <div id="out-host"></div>
    ${M.lot.length ? `<div class="out-acts">
      <button type="button" class="btn full" data-out-act="bon">${M.cur < M.lot.length - 1 ? 'Bon, document suivant' : 'Bon, retour à la liste'}</button>
      <button type="button" class="btn ghost full" data-out-act="liste">Retour à la liste</button>
      <button type="button" class="link out-retirer" data-out-act="retirer">Retirer ce document du lot</button>
    </div>` : `<div class="out-acts">
      <button type="button" class="btn full" data-out-act="imprimer" ${M.occupe ? 'disabled' : ''}>${svg('print', 18, '#fff')} ${mairie ? 'Imprimer pour la mairie' : 'Imprimer'}</button>
      <button type="button" class="btn ghost full" data-out-act="enregistrer" ${M.occupe ? 'disabled' : ''}>${svg('save', 18)} Enregistrer le PDF masqué</button>
      ${mairie ? `<button type="button" class="btn ghost full" data-out-act="portail">${svg('link', 18)} Portail de la mairie</button>` : ''}
    </div>`}
    <section class="card list">
      ${M.type !== 'autre' ? `<button class="row-item" data-out-act="auto"><span class="grow"><span class="t" style="display:block">Replacer les zones automatiques</span></span>${svg('r', 18)}</button>` : ''}
      <button class="row-item" data-out-act="memo"><span class="grow"><span class="t" style="display:block">Mémoriser les zones tracées</span><span class="s" style="display:block">Elles seront remises sur les prochains ${NOMS_MODELE[M.type]}</span></span>${svg('r', 18)}</button>
      <button class="row-item" data-out-act="effacer"><span class="grow"><span class="t" style="display:block">Tout effacer</span></span>${svg('r', 18)}</button>
      ${M.lot.length ? '' : `<label class="row-item" style="cursor:pointer"><input type="file" accept="application/pdf,.pdf" multiple data-out-file data-out-ajout hidden><span class="grow"><span class="t" style="display:block">Ajouter d’autres PDF (traiter par lot)</span></span>${svg('r', 18)}</label>
      <button class="row-item" data-out-act="fermer"><span class="grow"><span class="t" style="display:block">Ouvrir un autre PDF</span></span>${svg('r', 18)}</button>`}
    </section>`}
    ${mairie ? `<div class="sec">Portail de la mairie</div><section class="card imp-form">
      <label class="f">Adresse du portail de la taxe de séjour<input type="url" inputmode="url" placeholder="https://…" value="${escH(portail)}" data-out-portail></label>
      <p class="tiny" style="margin:6px 0 0">À saisir une fois : l’adresse donnée par la mairie. Elle est gardée dans vos réglages.</p></section>` : ''}
  </main>`;
};
PAGES.outmasque = pageOutil('outmasque');
PAGES.outmairie = pageOutil('outmairie');

/* Remet la zone de travail (pages dessinées) après chaque affichage, sans redessiner les PDF */
window.outilsMounted = function () {
  const host = document.getElementById('out-host');
  if (host && M.work) { host.append(M.work); dessinerZones(); }
};

async function detecterType() {
  const t = (await (await M.doc.getPage(1)).getTextContent()).items.map(i => i.str).join(' ');
  if (/Booking\.com/.test(t) && /Relev[ée] du paiement/.test(t)) return 'booking';
  if (/Informations de versement/.test(t) && /booking\.com|Prochain versement|Nom du client/i.test(t)) return 'bookingx';
  if (/Airbnb/.test(t) && /Rapport de revenus/.test(t)) return 'airbnb';
  return 'autre';
}

const estPdf = f => f && (/\.pdf$/i.test(f.name) || f.type === 'application/pdf');
async function ouvrir(file) {
  if (!file) return;
  if (!estPdf(file)) { toast('Choisissez un fichier PDF.'); return; }
  M.occupe = true;
  try {
    toast('Ouverture du PDF…', 1500);
    vider();
    await lireFichier(file);
  } catch (e) {
    console.error(e); vider(); toast('Ce PDF n’a pas pu être ouvert.', 4000);
  } finally { M.occupe = false; render(); }
}
/* Plusieurs PDF : chacun est reconnu et masqué tout seul, puis la liste du lot s'affiche */
async function ouvrirPlusieurs(files) {
  files = [...(files || [])].filter(estPdf);
  if (!files.length) { toast('Choisissez des fichiers PDF.'); return; }
  if (files.length === 1 && !M.lot.length && !M.doc) return ouvrir(files[0]);
  M.occupe = true; let rates = 0;
  try {
    sync();
    if (!M.lot.length && M.doc) { M.lot.push(snap()); }          // le PDF déjà ouvert devient le 1er du lot
    for (let i = 0; i < files.length; i++) {
      toast(`Ouverture ${i + 1} / ${files.length} : ${files[i].name}`, 3000);
      charger({});
      try { await lireFichier(files[i]); M.lot.push(snap()); }
      catch (e) { console.error(e); M.doc?.destroy?.(); rates++; }
    }
    charger({}); M.vue = 'liste'; M.cur = -1;
    if (rates) toast(`${rates} PDF n’${rates > 1 ? 'ont' : 'a'} pas pu être ouvert${rates > 1 ? 's' : ''}.`, 4000);
  } finally { M.occupe = false; render(); scrollTo(0, 0); }
}
async function lireFichier(file) {
    const { pdfjs } = await chargerLibs();
    const octets = new Uint8Array(await file.arrayBuffer());
    M.nom = file.name.replace(/\.pdf$/i, '');
    M.doc = await pdfjs.getDocument({ data: octets }).promise;
    M.type = await detecterType();
    const work = document.createElement('div'); work.className = 'out-scroll';
    const inner = document.createElement('div'); inner.className = 'out-work'; work.append(inner);
    for (let n = 1; n <= M.doc.numPages; n++) {
      const page = await M.doc.getPage(n);
      const [x0, y0, x1, y1] = page.view, w = x1 - x0, h = y1 - y0;
      const c = document.createElement('canvas');
      const el = document.createElement('div'); el.className = 'out-page'; el.style.aspectRatio = `${w} / ${h}`;
      el.innerHTML = `<span class="out-num">Page ${n} / ${M.doc.numPages}</span>`; el.append(c);
      inner.append(el);
      const idx = M.pages.length; M.pages.push({ el, c, w, h, x0, y0 });
      brancherDessin(el, idx);
    }
    M.base = Math.min(document.querySelector('#app main')?.clientWidth || 360, 900) - 4;
    M.work = work;
    await rendrePages();
    await lireTextes();
    const auto = await calculerAuto();
    const modele = (modeles()[M.type] || []).filter(z => z.page < M.pages.length).map(z => ({ ...z }));
    M.zones = [...auto, ...modele];
    M.etat = auto.length || modele.length ? 'Vérifiez l’aperçu avant d’imprimer.' : (M.type === 'autre' ? 'Touchez « Ajouter une zone » pour cacher un élément.' : 'Aucune zone trouvée automatiquement : ajoutez-les à la main.');
}

/* Aperçu : dessiné au zoom choisi, au moins en double résolution pour un texte net */
const ZOOMS = [1, 1.5, 2, 3];
async function rendrePages() {
  const largeur = Math.round(M.base * M.zoom), inner = M.work.querySelector('.out-work');
  inner.style.width = largeur + 'px';
  const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 2), 3);
  for (let n = 0; n < M.pages.length; n++) {
    const pg = M.pages[n], page = await M.doc.getPage(n + 1);
    const ech = Math.min(largeur * dpr, 4200) / pg.w, vp = page.getViewport({ scale: ech });
    const c = document.createElement('canvas'); c.width = Math.ceil(vp.width); c.height = Math.ceil(vp.height);
    await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
    pg.c.replaceWith(c); pg.c = c;
  }
}

async function calculerAuto() {
  if (M.type === 'autre') return [];
  const res = [];
  for (let n = 0; n < M.pages.length; n++) {
    const items = (await (await M.doc.getPage(n + 1)).getTextContent()).items.filter(i => i.str.trim());
    const { w, h, x0, y0 } = M.pages[n];
    for (const z of zonesAuto(items, M.type, { w, h }))
      res.push({ page: n, x: (z.x - x0) / w, y: 1 - (z.y - y0 + z.h) / h, w: z.w / w, h: z.h / h, couleur: M.couleur, auto: true });
  }
  return res;
}

/* Positions des textes de chaque page (en fractions de la page), pour ajuster les zones tracées à la main */
async function lireTextes() {
  for (let n = 0; n < M.pages.length; n++) {
    const pg = M.pages[n], items = (await (await M.doc.getPage(n + 1)).getTextContent()).items.filter(i => i.str.trim());
    pg.boites = items.map(it => { const hi = it.height || Math.abs(it.transform[3]) || 8, X = it.transform[4] - pg.x0, Y = it.transform[5] - pg.y0;
      return { x0: X / pg.w, x1: (X + it.width) / pg.w, y0: 1 - (Y + hi) / pg.h, y1: 1 - (Y - hi * 0.28) / pg.h, str: it.str }; });
  }
}
/* Une zone tracée à la main est agrandie pour couvrir entièrement les lettres et les chiffres qu'elle touche :
   toute la hauteur de la ligne, et jusqu'au bord du caractère coupé (jamais un demi-chiffre). */
function ajuster(z) {
  const pg = M.pages[z.page]; if (!pg?.boites) return z;
  const mx = 1.5 / pg.w, my = 1.5 / pg.h;
  let x0 = z.x, x1 = z.x + z.w, y0 = z.y, y1 = z.y + z.h;
  const c = (ajuster._ctx ||= document.createElement('canvas').getContext('2d')); c.font = '10px Arial';
  for (const b of pg.boites) {
    const hy = Math.min(y1, b.y1) - Math.max(y0, b.y0), hx = Math.min(x1, b.x1) - Math.max(x0, b.x0);
    if (hy <= (b.y1 - b.y0) * 0.15 || hx <= 0) continue;          // la zone ne touche pas vraiment ce texte
    const L = b.x1 - b.x0, tot = c.measureText(b.str).width || 1;
    const bords = [0]; for (let k = 1; k <= b.str.length; k++) bords.push(c.measureText(b.str.slice(0, k)).width / tot);
    const g = (Math.max(x0, b.x0) - b.x0) / L, d = (Math.min(x1, b.x1) - b.x0) / L;
    const gk = bords.filter(v => v <= g + 1e-6).at(-1) ?? 0, dk = bords.find(v => v >= d - 1e-6) ?? 1;
    x0 = Math.min(x0, b.x0 + gk * L - (gk === 0 ? mx : 0)); x1 = Math.max(x1, b.x0 + dk * L + (dk === 1 ? mx : 0));
    y0 = Math.min(y0, b.y0 - my); y1 = Math.max(y1, b.y1 + my);
  }
  return { ...z, x: Math.max(0, x0), y: Math.max(0, y0), w: Math.min(1, x1) - Math.max(0, x0), h: Math.min(1, y1) - Math.max(0, y0) };
}

function brancherDessin(el, idx) {
  let depart = null, cadre = null, glisse = null;
  const pos = ev => { const r = el.getBoundingClientRect();
    return { x: Math.min(Math.max(ev.clientX - r.left, 0), r.width) / r.width, y: Math.min(Math.max(ev.clientY - r.top, 0), r.height) / r.height }; };
  el.addEventListener('pointerdown', ev => {
    if (ev.button !== 0 || ev.target.closest('.out-x')) return;
    const zs = ev.target.closest('.out-zone.sel');
    if (zs && !M.dessin) {                                       // zone choisie : la déplacer, ou l'agrandir par sa poignée
      ev.preventDefault(); el.setPointerCapture(ev.pointerId);
      const i = Number(zs.dataset.outSel);
      glisse = { i, el: zs, mode: ev.target.closest('.out-poignee') ? 'taille' : 'deplace', p: pos(ev), z: { ...M.zones[i] }, bouge: false };
      return;
    }
    if (!M.dessin && ev.target.closest('.out-zone')) return;   // toucher une zone la sélectionne (voir « click »)
    if (!M.dessin && ev.pointerType !== 'mouse') return;      // au doigt : on fait défiler, sauf en mode « Ajouter une zone »
    ev.preventDefault();
    depart = pos(ev); el.setPointerCapture(ev.pointerId);
    cadre = document.createElement('div'); cadre.className = 'out-encours'; el.append(cadre);
  });
  el.addEventListener('pointermove', ev => {
    if (glisse) {
      const p = pos(ev), dx = p.x - glisse.p.x, dy = p.y - glisse.p.y, z = glisse.z;
      if (Math.abs(dx) + Math.abs(dy) > 0.003) glisse.bouge = true;
      const n = glisse.mode === 'deplace'
        ? { x: Math.min(Math.max(z.x + dx, 0), 1 - z.w), y: Math.min(Math.max(z.y + dy, 0), 1 - z.h), w: z.w, h: z.h }
        : { x: z.x, y: z.y, w: Math.max(0.005, Math.min(z.w + dx, 1 - z.x)), h: Math.max(0.004, Math.min(z.h + dy, 1 - z.y)) };
      glisse.n = n; Object.assign(glisse.el.style, { left: n.x * 100 + '%', top: n.y * 100 + '%', width: n.w * 100 + '%', height: n.h * 100 + '%' });
      return;
    }
    if (!depart) return; const p = pos(ev);
    Object.assign(cadre.style, { left: Math.min(p.x, depart.x) * 100 + '%', top: Math.min(p.y, depart.y) * 100 + '%', width: Math.abs(p.x - depart.x) * 100 + '%', height: Math.abs(p.y - depart.y) * 100 + '%' });
  });
  const fin = ev => {
    if (glisse) {
      const g = glisse; glisse = null;
      if (!g.bouge || !g.n) return;
      M.ignoreClic = true; setTimeout(() => { M.ignoreClic = false; }, 0);
      M.hist.push(M.zones.map(x => ({ ...x })));
      M.zones[g.i] = ajuster({ ...M.zones[g.i], ...g.n, auto: false });
      render(); return;
    }
    if (!depart) return; const p = pos(ev); cadre.remove();
    const z = { page: idx, x: Math.min(p.x, depart.x), y: Math.min(p.y, depart.y), w: Math.abs(p.x - depart.x), h: Math.abs(p.y - depart.y), couleur: M.couleur };
    depart = null;
    if (z.w * el.clientWidth < 4 && z.h * el.clientHeight < 4) return;   // simple toucher
    M.hist.push(M.zones.map(x => ({ ...x }))); M.zones.push(ajuster(z)); M.dessin = false; M.sel = M.zones.length - 1; render();
  };
  el.addEventListener('pointerup', fin);
  el.addEventListener('pointercancel', () => { depart = null; glisse = null; cadre?.remove(); dessinerZones(); });
}

function dessinerZones() {
  if (!M.work) return;
  M.work.querySelector('.out-work')?.classList.toggle('dessin', M.dessin);
  M.work.querySelectorAll('.out-zone').forEach(z => z.remove());
  M.zones.forEach((z, i) => {
    const d = document.createElement('div'); d.className = 'out-zone ' + z.couleur + (z.auto ? ' auto' : '') + (M.sel === i ? ' sel' : ''); d.dataset.outSel = i;
    Object.assign(d.style, { left: z.x * 100 + '%', top: z.y * 100 + '%', width: z.w * 100 + '%', height: z.h * 100 + '%' });
    const x = document.createElement('button'); x.type = 'button'; x.className = 'out-x'; x.textContent = '×'; x.setAttribute('aria-label', 'Enlever cette zone'); x.dataset.outZone = i;
    d.append(x);
    if (M.sel === i) { const h = document.createElement('span'); h.className = 'out-poignee'; h.setAttribute('aria-hidden', 'true'); d.append(h); }
    M.pages[z.page]?.el.append(d);
  });
}

/* Page rendue en image, zones peintes : le texte caché disparaît vraiment */
async function pageMasquee(n, ech = 300 / 72) {   // 300 points par pouce : net à l'impression
  const page = await M.doc.getPage(n + 1), vp = page.getViewport({ scale: ech });
  const c = document.createElement('canvas'); c.width = Math.ceil(vp.width); c.height = Math.ceil(vp.height);
  const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
  await page.render({ canvasContext: ctx, viewport: vp }).promise;
  for (const z of M.zones.filter(z => z.page === n)) { ctx.fillStyle = z.couleur === 'blanc' ? '#fff' : '#000'; ctx.fillRect(z.x * c.width, z.y * c.height, z.w * c.width, z.h * c.height); }
  return c;
}
async function genererPdf() {
  const { PDFLib } = await chargerLibs(), sortie = await PDFLib.PDFDocument.create();
  for (let n = 0; n < M.pages.length; n++) {
    const c = await pageMasquee(n);
    const jpg = new Uint8Array(await new Promise(ok => c.toBlob(b => b.arrayBuffer().then(ok), 'image/jpeg', 0.92)));
    const img = await sortie.embedJpg(jpg), { w, h } = M.pages[n];
    sortie.addPage([w, h]).drawImage(img, { x: 0, y: 0, width: w, height: h });
  }
  sortie.setTitle(M.nom + ' (masqué)'); sortie.setProducer('Mon Budget'); sortie.setCreator('Mon Budget');
  return await sortie.save();
}
window.__chargerPdf = () => chargerLibs();
window.__outils = { M, genererPdf, zonesAuto, ouvrir, ouvrirPlusieurs: (...a) => ouvrirPlusieurs(...a), ajuster };   // pour les essais automatiques

async function imprimer() {
  const pa = document.getElementById('printArea'); pa.innerHTML = '';
  const { w, h } = M.pages[0];
  let st = document.getElementById('out-print'); if (!st) { st = document.createElement('style'); st.id = 'out-print'; document.head.append(st); }
  st.textContent = `@media print{@page{size:${w > h ? 'A4 landscape' : 'A4 portrait'};margin:0}#printArea img.out-pr{display:block;width:100%;height:auto;break-after:page}#printArea img.out-pr:last-child{break-after:auto}}`;
  for (let n = 0; n < M.pages.length; n++) {
    const img = new Image(); img.className = 'out-pr'; img.alt = ''; img.src = (await pageMasquee(n)).toDataURL('image/jpeg', 0.92);
    await img.decode(); pa.append(img);
  }
  const fin = () => { st.textContent = ''; pa.innerHTML = ''; removeEventListener('afterprint', fin); };
  addEventListener('afterprint', fin);
  setTimeout(() => window.print(), 100);
}
async function enregistrer() {
  const data = await genererPdf(), nom = M.nom + '_masque.pdf';
  if (window.showSaveFilePicker) {
    try {
      const fh = await window.showSaveFilePicker({ suggestedName: nom, id: 'monBudgetMasque', types: [{ description: 'PDF', accept: { 'application/pdf': ['.pdf'] } }] });
      const wr = await fh.createWritable(); await wr.write(data); await wr.close(); toast('PDF masqué enregistré : ' + fh.name, 4000); return;
    } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/pdf' })); a.download = nom;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  toast('PDF masqué téléchargé : ' + nom, 4000);
}

/* ---------- Événements ---------- */
document.addEventListener('click', async e => {
  const go = e.target.closest('[data-out-go]');
  if (go) { ui.tab = 'plus'; ui.page = go.dataset.outGo; render(); scrollTo(0, 0); return; }
  const zx = e.target.closest('[data-out-zone]');
  if (zx) { e.preventDefault(); M.hist.push(M.zones.map(x => ({ ...x }))); M.zones.splice(Number(zx.dataset.outZone), 1); M.sel = null; render(); return; }
  if (M.ignoreClic && e.target.closest('.out-page')) return;
  const zs = e.target.closest('[data-out-sel]');
  if (zs && !M.dessin) { const i = Number(zs.dataset.outSel); M.sel = M.sel === i ? null : i; dessinerZones(); return; }
  if (M.sel != null && e.target.closest('.out-page')) { M.sel = null; dessinerZones(); }
  const a = e.target.closest('[data-out-act]'); if (!a || a.tagName === 'SELECT') return;
  const act = a.dataset.outAct;
  if (act === 'zoom+' || act === 'zoom-') {
    if (M.occupe || !M.doc) return;
    const i = ZOOMS.indexOf(M.zoom) + (act === 'zoom+' ? 1 : -1); if (i < 0 || i >= ZOOMS.length) return;
    const sc = M.work.querySelector('.out-scroll') || M.work, fx = sc.scrollWidth ? (sc.scrollLeft + sc.clientWidth / 2) / sc.scrollWidth : 0, fy = (scrollY + innerHeight / 2) / document.documentElement.scrollHeight;
    M.zoom = ZOOMS[i]; M.occupe = true;
    try { await rendrePages(); } finally { M.occupe = false; }
    render(); M.work.scrollLeft = fx * M.work.scrollWidth - M.work.clientWidth / 2; scrollTo(0, fy * document.documentElement.scrollHeight - innerHeight / 2);
    return;
  }
  if (act === 'dessin') M.dessin = !M.dessin;
  else if (act === 'annuler') { if (M.hist.length) M.zones = M.hist.pop(); M.sel = null; }
  else if (act === 'effacer') { if (M.zones.length) { M.hist.push(M.zones.map(x => ({ ...x }))); M.zones = []; } }
  else if (act === 'fermer') vider();
  else if (act === 'voir') { allerA(Number(a.dataset.outI)); return; }
  else if (act === 'prec' || act === 'suiv') { if (M.lot.length) { allerA(Math.min(Math.max(M.cur + (act === 'suiv' ? 1 : -1), 0), M.lot.length - 1)); } return; }
  else if (act === 'bon') { M.vu = true; if (M.cur < M.lot.length - 1) { allerA(M.cur + 1); return; } sync(); charger({}); M.vue = 'liste'; M.cur = -1; scrollTo(0, 0); }
  else if (act === 'liste') { sync(); charger({}); M.vue = 'liste'; M.cur = -1; scrollTo(0, 0); }
  else if (act === 'retirer') {
    const i = M.cur; M.lot[i]?.doc?.destroy?.(); M.lot.splice(i, 1); charger({}); M.cur = -1;
    if (!M.lot.length) vider(); else M.vue = 'liste';
    toast('Document retiré du lot (l’original n’est pas touché).'); scrollTo(0, 0);
  }
  else if (act === 'lot-imprimer' || act === 'lot-un' || act === 'lot-chaque') {
    if (M.occupe || !M.lot.length) return;
    const vides = M.lot.filter(d => !d.zones.length).length;
    if (vides && !confirm(`${vides} document${vides > 1 ? 's n’ont' : ' n’a'} aucune zone masquée. Continuer quand même ?`)) return;
    M.occupe = true; render();
    try { await (act === 'lot-imprimer' ? lotImprimer() : act === 'lot-un' ? lotUnPdf() : lotChaque()); }
    catch (err) { console.error(err); toast('Les documents n’ont pas pu être préparés.', 4000); }
    finally { M.occupe = false; render(); }
    return;
  }
  else if (act === 'auto') { M.hist.push(M.zones.map(x => ({ ...x }))); M.zones = [...M.zones.filter(z => !z.auto), ...(await calculerAuto())]; toast('Zones automatiques replacées.'); }
  else if (act === 'memo') {
    const manu = M.zones.filter(z => !z.auto).map(({ page, x, y, w, h, couleur }) => ({ page, x, y, w, h, couleur }));
    modeles()[M.type] = manu; save();
    toast(`${manu.length} zone(s) tracée(s) mémorisée(s) pour les ${NOMS_MODELE[M.type]}.` + (M.type !== 'autre' ? ' Les zones automatiques sont recalculées à chaque fois.' : ''), 4500);
    return;
  }
  else if (act === 'portail') {
    const u = store().portail;
    if (!u) { toast('Indiquez d’abord l’adresse du portail, en bas de la page.', 4000); document.querySelector('[data-out-portail]')?.focus(); return; }
    window.open(u, '_blank', 'noopener'); return;
  }
  else if (act === 'imprimer' || act === 'enregistrer') {
    if (M.occupe || !M.doc) return;
    if (!M.zones.length && !confirm('Aucune zone n’est masquée. Continuer quand même ?')) return;
    M.occupe = true; render(); toast('Préparation du document masqué…', 2000);
    try { await (act === 'imprimer' ? imprimer() : enregistrer()); }
    catch (err) { console.error(err); toast('Le document n’a pas pu être préparé.', 4000); }
    finally { M.occupe = false; render(); }
    return;
  }
  render();
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.matches('[data-out-file]')) { const fs = [...(el.files || [])]; el.value = ''; if (el.matches('[data-out-ajout]') || fs.length > 1) ouvrirPlusieurs(fs); else ouvrir(fs[0]); }
  else if (el.matches('[data-out-act="couleur"]')) { M.couleur = el.value; M.zones.forEach(z => { z.couleur = el.value; }); if (store().couleur !== el.value) { store().couleur = el.value; save(); } render(); }
  else if (el.matches('[data-out-portail]')) {
    const v = el.value.trim();
    if (v && !/^https:\/\/[^\s/]+\.[^\s]+/i.test(v)) { toast('L’adresse doit commencer par https://', 4000); return; }
    if ((store().portail || '') !== v) { store().portail = v; save(); toast(v ? 'Adresse du portail enregistrée.' : 'Adresse du portail effacée.'); }
  }
});
document.addEventListener('dragover', e => { const d = e.target.closest?.('[data-out-drop]'); if (d) { e.preventDefault(); d.classList.add('over'); } });
document.addEventListener('dragleave', e => e.target.closest?.('[data-out-drop]')?.classList.remove('over'));
document.addEventListener('drop', e => {
  const d = e.target.closest?.('[data-out-drop]'); if (!d) return;
  e.preventDefault(); d.classList.remove('over');
  const fs = [...e.dataTransfer.files].filter(estPdf); if (fs.length > 1 || M.lot.length || (M.doc && d.closest('.out-drop-s'))) ouvrirPlusieurs(fs); else ouvrir(fs[0]);
});

const css = `
.out-lock{display:flex;gap:8px;align-items:flex-start;margin:0 0 12px;padding:10px 12px;border-radius:12px;background:var(--teal-l);color:var(--ink);font-size:14px;line-height:1.4;font-weight:500}.out-lock svg{flex:none;color:var(--teal);margin-top:1px}
.out .row-item .ico{color:var(--teal)}.out-grille{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:6px}.out-tuile{position:relative;min-height:116px;border:0;border-radius:16px;padding:12px;color:#fff;text-align:left;font:inherit;display:flex;flex-direction:column;align-items:flex-start;gap:5px;cursor:pointer}.out-tuile:active{transform:translateY(2px)}.out-tuile.large{grid-column:1/3;min-height:84px}.out-tuile.soon{opacity:.55;cursor:default}.out-ti{width:36px;height:36px;border-radius:10px;background:rgba(255,255,255,.18);display:grid;place-items:center}.out-tuile b{font-family:Outfit,sans-serif;font-size:15.5px;line-height:1.2;color:#fff}.out-ts{font-size:12.5px;line-height:1.3;opacity:.95;color:#fff}.out-bientot{position:absolute;top:10px;right:10px;font-size:11px;font-weight:700;padding:2px 7px;border-radius:99px;background:rgba(255,255,255,.25);color:#fff}.out-soon{opacity:.62}.out-tag{flex:none;font-size:12px;font-weight:700;padding:3px 8px;border-radius:99px;background:var(--teal-l);color:var(--teal)}
.out .tiny{color:var(--ink)!important;font-size:13.5px;line-height:1.4;font-weight:500}.out-foot{margin:10px 4px}.out-txt{margin:0;font-size:14.5px;color:var(--ink)}.out-ol{margin:6px 0 0;padding-left:20px;font-size:14.5px;line-height:1.5;color:var(--ink)}
.out-drop{display:flex;flex-direction:column;align-items:center;gap:6px;padding:28px 16px;margin:0 0 12px;border:2px dashed var(--teal);border-radius:16px;background:var(--card,#fff);color:var(--teal);text-align:center;cursor:pointer}.out-drop b{color:var(--ink);font-size:16px}.out-drop.over{background:var(--teal-l)}
.out-head{display:flex;flex-direction:column;gap:2px}.out-head b{color:var(--ink)}.out-etat{color:var(--teal)!important}
.out-tools{display:flex;gap:8px;margin:12px 0 6px;align-items:stretch}.out-tools .btn{display:inline-flex;align-items:center;justify-content:center;gap:6px}.out-tools .btn:first-child{flex:1}.out-tools select{border-radius:12px;padding:0 10px;font:inherit;border:1px solid var(--line,#ccd);background:var(--card,#fff);color:var(--ink)}
.out-aide{margin:0 4px 10px}
.out-scroll{overflow-x:auto;margin:10px -4px 16px;padding:22px 4px 4px;-webkit-overflow-scrolling:touch}.out-work{display:flex;flex-direction:column;gap:26px}.out-zoom{display:flex;align-items:center;gap:6px;margin-left:auto}.out-zoom b{min-width:52px;text-align:center;color:var(--ink)}.out-zoom .btn{width:42px;padding:0;font-size:20px}.out-zrow{align-items:center;margin-top:0}.out-zrow .btn{flex:none!important}.out-page{position:relative;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.15);user-select:none;-webkit-user-select:none}
.out-page canvas{display:block;width:100%;height:100%}.out-num{position:absolute;top:-19px;left:0;font-size:12px;color:var(--ink)}
.out-work.dessin .out-page{touch-action:none;cursor:crosshair;outline:2px solid var(--teal)}
@media (pointer:fine){.out-page{cursor:crosshair}}
.out-zone{position:absolute;border:1.5px dashed #2563eb}.out-zone.noir{background:#000}.out-zone.blanc{background:#fff}.out-zone.auto{border-color:#16a34a}
.out-zone.sel{outline:3px solid #dc2626;outline-offset:1px;z-index:2}.out-x{display:none;position:absolute;top:-30px;right:-6px;width:26px;height:26px;padding:0;border:0;border-radius:50%;background:#dc2626;color:#fff;font-size:17px;line-height:26px;text-align:center;cursor:pointer;z-index:3}.out-zone.sel .out-x{display:block}@media (hover:hover){.out-zone:not(.sel){cursor:pointer}.out-zone:hover{box-shadow:0 0 0 2px #dc2626}}
.out-zone.sel{cursor:move;touch-action:none}.out-poignee{position:absolute;right:-9px;bottom:-9px;width:18px;height:18px;border-radius:4px;background:#dc2626;border:2px solid #fff;cursor:nwse-resize;touch-action:none}.out-encours{position:absolute;border:1.5px dashed #2563eb;background:rgba(37,99,235,.15);pointer-events:none}
.out-nav{display:flex;align-items:center;gap:10px}.out-nav .btn{width:46px;padding:0;font-size:22px;flex:none}.out-nav .grow{text-align:center;display:flex;flex-direction:column}.out-nav b{color:var(--ink)}.out-drop-s{padding:12px;flex-direction:row;justify-content:center}.out .ico.out-ok{color:#0E6B4F;background:#DFF1EA}.out .ico.out-warn{color:#9A5B00;background:#FFF1D6}.out-voir{font-size:13.5px;font-weight:700;color:var(--teal);margin-right:2px}.out-retirer{display:block;margin:2px auto 0;font-size:14.5px;color:var(--ink)}.out-acts{display:flex;flex-direction:column;gap:8px;margin:4px 0 14px}.out-acts .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px}
`;
const st = document.createElement('style'); st.id = 'out-css'; st.textContent = css; document.head.appendChild(st);
})();
