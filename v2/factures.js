/* ---------- Mon Budget v2 · Documents et outils › Factures ----------
   Factures de location saisonnière (en direct, Booking, Airbnb), reprises de l'éditeur « Factures v5 ».
   Le registre et les informations de l'hôte sont gardés dans state.factures (sauvegardé et synchronisé avec le Drive privé).
   Aucune coordonnée réelle n'est écrite dans ce fichier : tout se saisit dans « Informations de l'hôte ».
   Ne modifie jamais les opérations, comptes, échéances ou budgets. */
'use strict';
(function () {

const escH = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const eur = n => (Number(n) || 0).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const fd = d => d ? d.split('-').reverse().join('/') : '…/…/……';
const num = v => parseFloat(String(v ?? '').replace(/\s/g, '').replace(',', '.')) || 0;
const SVG = { back: '<path d="M15 18l-6-6 6-6"/>', r: '<path d="M9 6l6 6-6 6"/>', lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>' };
const svg = (k, s = 20) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${SVG[k]}</svg>`;
const top = (title, backTo) => `<div class="page-top"><div class="row"><button class="back" data-out-go="${backTo}" aria-label="Retour">${svg('back', 20)}</button><h1>${title}</h1></div></div>`;
const CN = { directe: 'Directe', booking: 'Booking.com', airbnb: 'Airbnb' };
const CN_COURT = { directe: 'Directe', booking: 'Booking', airbnb: 'Airbnb' };
const MODES = ['Virement bancaire', 'Espèces', 'Carte bancaire', 'Chèque'];

/* ---------- Données ---------- */
const S = () => { const f = (state.factures ||= {}); f.hote ||= {}; f.lastUsed ||= {}; f.liste ||= []; return f; };
const hote = () => S().hote;
const hoteOk = () => !!(hote().nom && hote().adresse);
const cleMois = d => (d || today()).slice(0, 7);
function prochainNum(cle) { let m = S().lastUsed[cle] || 0; for (const f of S().liste) if (f.num.startsWith('FACT-' + cle + '-')) { const n = parseInt(f.num.slice(-3), 10); if (n > m) m = n; } return m + 1; }
const fmtNum = (cle, n) => 'FACT-' + cle + '-' + String(n).padStart(3, '0');
const nuits = o => { if (!o.dIn || !o.dOut) return 0; const n = Math.round((Date.parse(o.dOut) - Date.parse(o.dIn)) / 864e5); return n > 0 ? n : 0; };

/* Brouillon de la facture en cours (pas enregistré tant qu'on n'a pas appuyé sur « Enregistrer ») */
const V = { brouillon: null, voir: null, edite: null };
const vide = () => ({ canal: 'directe', emis: today(), client: '', adr: '', ref: '', dIn: '', dOut: '', occ: 2, net: '', taxe: '', mode: MODES[0], dPay: '' });

/* ---------- La facture (même contenu que la v5) ---------- */
function facture(o, numero) {
  const h = hote(), n = nuits(o), P = o.canal !== 'directe', PL = CN[o.canal] || 'Directe', total = num(o.net);
  const nomH = escH(h.nom || '[Nom de l’hébergement]'), adr = [h.adresse, h.cp].filter(Boolean).map(escH).join('<br>') || '[Adresse]';
  const mail = escH(P ? (h.mailB || h.mailD) : (h.mailD || h.mailB) || '');
  const de = o.canal === 'airbnb' ? 'd’Airbnb' : 'de Booking.com';
  const detaillee = !P && h.taxe === 'detaillee' && num(o.taxe) > 0, taxe = detaillee ? num(o.taxe) : 0;
  const detail = P ? `Montant net perçu par l’hôte (commissions ${de} déduites)` : detaillee ? 'Ménage inclus' : 'Tout compris : ménage et taxe de séjour inclus';
  const pay = P
    ? `<li>Règlement : paiement du voyageur encaissé par ${PL} pour le compte de l’hôte, montant net reversé le ${fd(o.dPay)}</li><li>Taxe de séjour : collectée et reversée directement par ${PL} à la collectivité</li>`
    : `<li>Mode de règlement : ${escH(o.mode)}</li><li>Payé en totalité le ${fd(o.dPay)}</li>${detaillee ? '<li>Taxe de séjour : collectée par l’hôte et reversée à la commune</li>' : ''}`;
  return `<div class="fa-doc">
  <div class="fa-top"><div class="fa-t">FACTURE DE LOCATION SAISONNIÈRE</div><div class="fa-c">[${P ? PL.toUpperCase() : 'RÉSERVATION DIRECTE'}]</div>
    <div>N° FACTURE : <b>${escH(numero)}</b></div><div>Date d’émission : ${fd(o.emis)}</div></div>
  <div class="fa-rule"></div>
  <div class="fa-parties">
    <div><b>ÉMETTEUR / HÔTE</b>${nomH}<br>${adr}${h.tel ? '<br>Tél : ' + escH(h.tel) : ''}${mail ? '<br>Email : ' + mail : ''}${h.siret ? '<br>SIRET / SIREN : ' + escH(h.siret) : ''}</div>
    <div><b>CLIENT / VOYAGEUR</b>${escH(o.client) || '…'}${o.adr ? '<br>' + escH(o.adr) : ''}<br>Canal : ${P ? PL : 'Réservation directe'}${o.ref ? '<br>' + (o.canal === 'booking' ? 'N° confirmation' : o.canal === 'airbnb' ? 'Code réservation' : 'Réf.') + ' : ' + escH(o.ref) : ''}</div>
  </div>
  <div class="fa-sec">DÉTAILS DU SÉJOUR</div>
  <ul class="fa-list"><li>Hébergement : ${nomH}${h.adresse ? ' (' + escH(h.adresse) + ')' : ''}</li><li>Du ${fd(o.dIn)} au ${fd(o.dOut)} – ${n} nuit${n > 1 ? 's' : ''}</li><li>Nombre de personnes : ${escH(o.occ)}</li></ul>
  <table class="fa-tab"><tr><th>Désignation</th><th class="c">Nuits</th><th class="r">Montant</th></tr>
    <tr><td>Location ${nomH} – séjour complet<br><small>${detail}</small></td><td class="c">${n}</td><td class="r">${eur(total - taxe)}</td></tr>
    ${detaillee ? `<tr><td>Taxe de séjour</td><td class="c"></td><td class="r">${eur(taxe)}</td></tr>` : ''}
    <tr class="tot"><td class="blank"></td><td class="r">TOTAL :</td><td class="r">${eur(total)}</td></tr></table>
  <div class="fa-sec">RÈGLEMENT ET MENTIONS LÉGALES</div>
  <ul class="fa-list">${pay}<li>TVA non applicable – Article 293 B du CGI</li><li>La présente facture vaut quittance.</li></ul>
  <div class="fa-rgpd"><b>Données personnelles (RGPD) :</b> les informations de cette facture sont conservées 10 ans à des fins comptables et fiscales. Droit d’accès, de rectification et d’effacement sur demande${mail ? ' à ' + mail : ' auprès de l’hôte'}.</div>
  <div class="fa-sign">Pour faire valoir ce que de droit,<br>${nomH}</div></div>`;
}

/* ---------- Écrans ---------- */
const anFact = () => (V.an ||= today().slice(0, 4));
PAGES.outfact = function () {
  const L = S().liste, an = anFact(), ans = [...new Set([today().slice(0, 4), ...L.map(f => f.emis.slice(0, 4))])].sort().reverse();
  const l = L.filter(f => f.emis.startsWith(an)).sort((a, b) => b.num.localeCompare(a.num));
  return top('Factures', 'outils') + `<main class="out fa">
    <div class="out-acts" style="margin-top:4px"><button type="button" class="btn full" data-fa-act="nouvelle">Nouvelle facture</button></div>
    ${hoteOk() ? '' : `<section class="card fa-alerte"><b>!</b><span>À faire une fois : <button class="link" data-out-go="outfacthote">Informations de l’hôte</button> (nom de l’hébergement, adresse, téléphone, e-mails, SIRET). Elles restent dans vos données privées, jamais dans le code de l’appli.</span></section>`}
    <div class="sec fa-sec-an">Registre des factures · <select data-fa-an aria-label="Année">${ans.map(a => `<option ${a === an ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
    <section class="card fa-reg">${l.length ? l.map(f => `<div class="fa-r">
        <b>${escH(f.num)}</b><b class="n">${eur(f.net)}</b>
        <span>${fd(f.emis)} · ${CN_COURT[f.canal] || f.canal} · ${escH(f.client)}</span>
        <span class="n"><button class="link" data-fa-voir="${escH(f.num)}">Réimprimer</button></span></div>`).join('')
      + `<div class="fa-r tot"><b>${l.length} facture${l.length > 1 ? 's' : ''}</b><b class="n">${eur(l.reduce((a, f) => a + num(f.net), 0))}</b></div>`
      : '<p class="tiny" style="margin:0">Aucune facture pour cette année.</p>'}</section>
    <div class="sec">Réglages des factures</div>
    <section class="card list">
      <button class="row-item" data-out-go="outfacthote"><span class="grow"><span class="t" style="display:block">Informations de l’hôte</span><span class="s" style="display:block">Nom, adresse, téléphone, e-mails, SIRET, taxe de séjour</span></span>${svg('r', 18)}</button>
      <button class="row-item" data-fa-act="numero"><span class="grow"><span class="t" style="display:block">Numérotation</span><span class="s" style="display:block">FACT-AAAA-MM-NNN · dernier n° utilisé</span></span>${svg('r', 18)}</button>
      <label class="row-item" style="cursor:pointer"><input type="file" accept=".json,application/json" data-fa-json hidden><span class="grow"><span class="t" style="display:block">Reprendre une ancienne sauvegarde</span><span class="s" style="display:block">Le fichier .json de l’éditeur de factures v5</span></span>${svg('r', 18)}</label>
    </section>
    <p class="tiny out-foot">Le registre est gardé avec vos données, dans votre Google Drive privé : plus besoin de fichier de sauvegarde à part.</p>
  </main>`;
};

const champ = (k, l, v, type = 'text', extra = '') => `<label class="f">${l}<input type="${type}" data-fa-f="${k}" value="${escH(v ?? '')}" ${extra}></label>`;
PAGES.outfactnew = function () {
  const o = V.brouillon ||= vide(), P = o.canal !== 'directe', h = hote(), det = !P && h.taxe === 'detaillee';
  const numero = V.edite ? V.edite : fmtNum(cleMois(o.emis), prochainNum(cleMois(o.emis)));
  return top(V.edite ? 'Modifier la facture' : 'Nouvelle facture', V.edite ? 'outfactvoir' : 'outfact') + `<main class="out fa">
    <section class="card imp-form fa-form">
      ${V.edite ? '' : `<button type="button" class="btn ghost full" data-fa-act="recap">Remplir depuis le récapitulatif des relevés</button>
      <p class="tiny" style="margin:6px 0 0">Choisissez un séjour déjà lu : client, dates et montant sont remplis.</p>`}
      <span class="f" style="margin-top:12px">Réservation</span>
      <div class="fa-seg" role="group">${['directe', 'booking', 'airbnb'].map(c => `<button type="button" class="${o.canal === c ? 'on' : ''}" data-fa-canal="${c}">${CN_COURT[c]}</button>`).join('')}</div>
      <div class="fa-2 fa-2n">${champ('emis', 'Date de la facture', o.emis, 'date', V.edite ? 'disabled' : '')}<label class="f">N° (automatique)<input value="${escH(numero)}" readonly></label></div>
      ${champ('client', 'Client · nom et prénom', o.client, 'text', 'autocomplete="off"')}
      ${champ('adr', 'Adresse (facultatif)', o.adr)}
      ${champ('ref', o.canal === 'booking' ? 'N° de confirmation Booking' : o.canal === 'airbnb' ? 'Code de réservation Airbnb' : 'Référence (facultatif)', o.ref)}
      <div class="fa-2">${champ('dIn', 'Arrivée', o.dIn, 'date')}${champ('dOut', 'Départ', o.dOut, 'date')}</div>
      <div class="fa-2">${champ('occ', 'Personnes', o.occ, 'number', 'min="1" inputmode="numeric"')}<label class="f">Nuits<input value="${nuits(o)}" readonly></label></div>
      ${champ('net', P ? 'Montant net perçu (€)' : 'Montant total (€)', o.net, 'text', 'inputmode="decimal"')}
      <p class="tiny" style="margin:4px 0 0">${P ? 'Montant versé par la plateforme, commissions déduites.' : det ? 'Tout compris : ménage et taxe de séjour. La taxe est détaillée sur une ligne à part.' : 'Tout compris : ménage et taxe de séjour inclus.'}</p>
      ${det ? champ('taxe', 'dont taxe de séjour (€)', o.taxe, 'text', 'inputmode="decimal"') : ''}
      <div class="fa-2">${P ? '' : `<label class="f">Règlement<select data-fa-f="mode">${MODES.map(m => `<option ${m === o.mode ? 'selected' : ''}>${m}</option>`).join('')}</select></label>`}${champ('dPay', P ? 'Versé le' : 'Payé le', o.dPay, 'date')}</div>
    </section>
    <div class="out-acts"><button type="button" class="btn full" data-fa-act="voir">Voir la facture</button><button type="button" class="btn ghost full" data-fa-act="annuler">Annuler</button></div>
  </main>`;
};

PAGES.outfactvoir = function () {
  const f = V.voir ? S().liste.find(x => x.num === V.voir) : null;
  const o = f || V.brouillon || vide(), numero = f ? f.num : fmtNum(cleMois(o.emis), prochainNum(cleMois(o.emis)));
  return top(f ? f.num : 'Aperçu de la facture', f ? 'outfact' : 'outfactnew') + `<main class="out fa">
    ${hoteOk() ? '' : `<section class="card fa-alerte"><b>!</b><span>Les informations de l’hôte ne sont pas remplies : <button class="link" data-out-go="outfacthote">les remplir</button>.</span></section>`}
    <div class="fa-apercu">${facture(o, numero)}</div>
    <div class="out-acts">
      ${f ? `<button type="button" class="btn full" data-fa-act="imprimer">Réimprimer</button>
        <div class="rc-2"><button type="button" class="btn ghost" data-fa-act="pdf">Enregistrer en PDF</button><button type="button" class="btn ghost" data-fa-act="modifier">Modifier</button></div>
        <button type="button" class="link fa-suppr" data-fa-act="supprimer">Supprimer cette facture</button>`
      : `<button type="button" class="btn full" data-fa-act="enregistrer">Enregistrer et imprimer</button>
        <div class="rc-2"><button type="button" class="btn ghost" data-fa-act="enregistrer-pdf">Enregistrer en PDF</button><button type="button" class="btn ghost" data-out-go="outfactnew">Modifier</button></div>`}
    </div>
    <p class="tiny out-foot">${f ? 'Une facture enregistrée garde son numéro : elle peut être réimprimée ou corrigée, jamais renumérotée.' : 'Le numéro est attribué à l’enregistrement. Une facture enregistrée peut être réimprimée, jamais renumérotée.'}</p>
  </main>`;
};

PAGES.outfacthote = function () {
  const h = hote();
  return top('Informations de l’hôte', 'outfact') + `<main class="out fa">
    <p class="out-lock">${svg('lock', 18)}<span>Gardé dans vos données privées (Drive). Ces informations n’apparaissent jamais dans le code public de l’appli.</span></p>
    <section class="card imp-form fa-form">
      ${[['nom', 'Nom de l’hébergement'], ['adresse', 'Adresse'], ['cp', 'Code postal et commune'], ['tel', 'Téléphone', 'tel'], ['mailD', 'E-mail · location en direct', 'email'], ['mailB', 'E-mail · Booking et Airbnb', 'email'], ['siret', 'SIRET / SIREN (facultatif)']]
        .map(([k, l, t]) => `<label class="f">${l}<input type="${t || 'text'}" data-fa-h="${k}" value="${escH(h[k] || '')}"></label>`).join('')}
      <span class="f" style="margin-top:12px">Taxe de séjour sur les factures en direct</span>
      <div class="fa-seg" role="group"><button type="button" class="${h.taxe !== 'detaillee' ? 'on' : ''}" data-fa-taxe="incluse">Incluse</button><button type="button" class="${h.taxe === 'detaillee' ? 'on' : ''}" data-fa-taxe="detaillee">Détaillée</button></div>
      <p class="tiny" style="margin:6px 0 0">« Incluse » : « ménage et taxe de séjour inclus » (comme aujourd’hui). « Détaillée » : la taxe sur une ligne à part — à choisir selon la réponse de la mairie.</p>
    </section>
    <p class="tiny out-foot">Chaque champ est enregistré dès que vous le quittez.</p>
  </main>`;
};

/* ---------- Remplir depuis le récapitulatif ---------- */
function choisirSejour() {
  const l = (state.recap?.sejours || []).filter(s => s.type !== 'Rapport' && !/annul/i.test(s.type)).sort((a, b) => b.arrivee.localeCompare(a.arrivee)).slice(0, 40);
  if (!l.length) { toast('Aucun séjour détaillé dans le récapitulatif : ajoutez-y d’abord les relevés Booking ou le CSV Airbnb.', 4500); return; }
  const deja = new Set(S().liste.map(f => f.canal + '|' + f.dIn + '|' + f.dOut));
  openSheet('Choisir un séjour', `<div class="fa-choix">${l.map((s, i) => { const c = s.plateforme === 'Airbnb' ? 'airbnb' : 'booking';
      return `<button type="button" class="row-item" data-act="fa-sej-${i}"><span class="grow"><span class="t" style="display:block">${fd(s.arrivee)} → ${fd(s.depart)} · ${escH(s.client || 'client non indiqué')}</span><span class="s" style="display:block">${s.plateforme} · net ${eur(s.net)}${deja.has(c + '|' + s.arrivee + '|' + s.depart) ? ' · <b>déjà facturé</b>' : ''}</span></span>${svg('r', 18)}</button>`; }).join('')}</div>`,
    '<button type="button" class="btn ghost" style="flex:1" data-act="close">Annuler</button>',
    Object.fromEntries(l.map((s, i) => [`fa-sej-${i}`, () => {
      Object.assign(V.brouillon, { canal: s.plateforme === 'Airbnb' ? 'airbnb' : 'booking', client: s.client || '', ref: /^\w{6,}$/.test(s.reference || '') && !/^Rapport|^csv |^versement /.test(s.reference) ? s.reference : '', dIn: s.arrivee, dOut: s.depart, net: String(s.net).replace('.', ','), dPay: s.paiement || '' });
      closeSheet(); render();
    }])));
}

/* ---------- Enregistrer, imprimer ---------- */
function verifier(o) {
  if (!o.client.trim()) return 'Indiquez le nom du client.';
  if (nuits(o) < 1) return 'Vérifiez les dates d’arrivée et de départ.';
  if (!(num(o.net) > 0)) return 'Indiquez le montant.';
  if (!o.emis) return 'Indiquez la date de la facture.';
  if (o.canal === 'directe' && hote().taxe === 'detaillee' && num(o.taxe) >= num(o.net)) return 'La taxe de séjour doit être plus petite que le montant total.';
  return '';
}
function imprimer(f, pdf) {
  const pa = document.getElementById('printArea');
  pa.innerHTML = `<div class="fa-print">${facture(f, f.num)}</div>`;
  if (pdf) toast('Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF ».', 5000);
  const fin = () => { pa.innerHTML = ''; removeEventListener('afterprint', fin); };
  addEventListener('afterprint', fin);
  setTimeout(() => window.print(), pdf ? 600 : 150);
}
function enregistrer(pdf) {
  const o = V.brouillon, err = verifier(o); if (err) { toast(err, 3500); ui.page = 'outfactnew'; render(); return; }
  const cle = cleMois(o.emis), numero = fmtNum(cle, prochainNum(cle));
  const f = { num: numero, ...o, net: num(o.net), taxe: num(o.taxe), occ: Number(o.occ) || 1, cree: new Date().toISOString() };
  S().liste.push(f); save();
  V.brouillon = null; V.voir = numero; ui.page = 'outfactvoir'; render(); scrollTo(0, 0);
  toast('Facture ' + numero + ' enregistrée.', 3000);
  imprimer(f, pdf);
}

/* ---------- Événements ---------- */
document.addEventListener('click', e => {
  const c = e.target.closest('[data-fa-canal]');
  if (c) { V.brouillon.canal = c.dataset.faCanal; render(); return; }
  const tx = e.target.closest('[data-fa-taxe]');
  if (tx) { if (hote().taxe !== tx.dataset.faTaxe) { hote().taxe = tx.dataset.faTaxe; save(); } render(); return; }
  const v = e.target.closest('[data-fa-voir]');
  if (v) { V.voir = v.dataset.faVoir; ui.tab = 'plus'; ui.page = 'outfactvoir'; render(); scrollTo(0, 0); return; }
  const a = e.target.closest('[data-fa-act]'); if (!a) return;
  const act = a.dataset.faAct;
  if (act === 'nouvelle') { V.brouillon = vide(); V.edite = null; V.voir = null; ui.page = 'outfactnew'; render(); scrollTo(0, 0); }
  else if (act === 'recap') choisirSejour();
  else if (act === 'annuler') { V.brouillon = null; V.edite = null; ui.page = V.voir ? 'outfactvoir' : 'outfact'; render(); scrollTo(0, 0); }
  else if (act === 'voir') {
    const o = V.brouillon, err = verifier(o); if (err) { toast(err, 3500); return; }
    if (V.edite) {                                   // correction d'une facture déjà enregistrée : même numéro
      const f = S().liste.find(x => x.num === V.edite);
      Object.assign(f, { ...o, emis: f.emis, net: num(o.net), taxe: num(o.taxe), occ: Number(o.occ) || 1, modifie: new Date().toISOString() }); save();
      V.voir = V.edite; V.edite = null; V.brouillon = null; toast('Facture ' + f.num + ' corrigée.', 3000);
    } else V.voir = null;
    ui.page = 'outfactvoir'; render(); scrollTo(0, 0);
  }
  else if (act === 'enregistrer' || act === 'enregistrer-pdf') enregistrer(act === 'enregistrer-pdf');
  else if (act === 'imprimer' || act === 'pdf') { const f = S().liste.find(x => x.num === V.voir); if (f) imprimer(f, act === 'pdf'); }
  else if (act === 'modifier') { const f = S().liste.find(x => x.num === V.voir); if (!f) return; V.edite = f.num; V.brouillon = { ...vide(), ...f, net: String(f.net).replace('.', ','), taxe: f.taxe ? String(f.taxe).replace('.', ',') : '' }; ui.page = 'outfactnew'; render(); scrollTo(0, 0); }
  else if (act === 'supprimer') {
    const n = V.voir; if (!n || !confirm(`Supprimer ${n} ?\nSeulement si elle n’a pas été remise au client.`)) return;
    S().liste = S().liste.filter(x => x.num !== n); save(); V.voir = null; ui.page = 'outfact'; render(); toast(n + ' supprimée.');
  }
  else if (act === 'numero') {
    const cle = cleMois(today());
    openSheet('Numérotation', `<div class="imp-form fa-form"><p class="tiny" style="margin:0 0 8px">Les factures sont numérotées FACT-AAAA-MM-NNN, en repartant de 001 chaque mois. Si des factures ont été faites ailleurs ce mois-ci, indiquez le dernier numéro utilisé.</p>
      <label class="f">Mois<input type="month" id="faMois" value="${cle}"></label><label class="f">Dernier n° utilisé<input type="number" min="0" id="faDernier" value="${S().lastUsed[cle] || 0}"></label>
      <p class="tiny" style="margin:8px 0 0">Prochain numéro : <b id="faProchain">${fmtNum(cle, prochainNum(cle))}</b></p></div>`,
      '<button type="button" class="btn ghost" style="flex:1" data-act="close">Annuler</button><button type="button" class="btn" style="flex:1" data-act="fa-num">Enregistrer</button>',
      { 'fa-num': () => { const m = document.getElementById('faMois').value, d = Math.max(0, parseInt(document.getElementById('faDernier').value, 10) || 0); if (m) { S().lastUsed[m] = d; save(); } closeSheet(); toast('Numérotation enregistrée.'); render(); } });
  }
});
document.addEventListener('input', e => {
  const el = e.target;
  if (el.matches('[data-fa-f]') && V.brouillon) { V.brouillon[el.dataset.faF] = el.value; if (['dIn', 'dOut'].includes(el.dataset.faF)) { const n = document.querySelector('.fa-form input[readonly]:not([value^="FACT"])'); if (n) n.value = nuits(V.brouillon); } }
});
document.addEventListener('change', async e => {
  const el = e.target;
  if (el.matches('[data-fa-f]') && V.brouillon) { V.brouillon[el.dataset.faF] = el.value; if (el.dataset.faF === 'emis' || el.type === 'date') render(); }
  else if (el.matches('[data-fa-h]')) { const k = el.dataset.faH, v = el.value.trim(); if ((hote()[k] || '') !== v) { hote()[k] = v; save(); toast('Enregistré.'); } }
  else if (el.matches('[data-fa-an]')) { V.an = el.value; render(); }
  else if (el.matches('[data-fa-json]')) {
    const file = el.files?.[0]; el.value = ''; if (!file) return;
    try {
      const d = JSON.parse(await file.text()); if (!Array.isArray(d.factures)) throw 0;
      const s = S(), ex = new Set(s.liste.map(f => f.num)); let n = 0;
      for (const f of d.factures) {
        if (!f?.num || ex.has(f.num)) continue;
        const o = f.data || {};
        s.liste.push({ num: f.num, canal: f.canal || o.canal || 'directe', emis: f.emis || o.dEmis || '', client: f.client || o.cNom || '', adr: o.cAdr || '', ref: o.cRef || '',
          dIn: f.dIn || o.dIn || '', dOut: f.dOut || o.dOut || '', occ: Number(o.occ) || 1, net: num(f.total ?? o.net), taxe: 0, mode: o.mode || MODES[0], dPay: o.dPay || '', reprise: 'v5' });
        n++;
      }
      for (const [k, v] of Object.entries(d.lastUsed || {})) if ((s.lastUsed[k] || 0) < v) s.lastUsed[k] = v;
      const st = d.settings || {}, h = s.hote;
      for (const [k, kk] of [['siret', 'siret'], ['tel', 'tel'], ['mailD', 'mailD'], ['mailB', 'mailB']]) if (!h[kk] && st[k]) h[kk] = st[k];
      save(); toast(n ? `${n} facture${n > 1 ? 's' : ''} reprise${n > 1 ? 's' : ''} de la sauvegarde.` : 'Toutes ces factures étaient déjà là.', 4000); render();
    } catch { toast('Ce fichier n’est pas une sauvegarde de l’éditeur de factures.', 4000); }
  }
});
window.__factures = { facture, V, S };

const css = `
.fa-alerte{display:flex;gap:10px;align-items:flex-start;background:#FFF1D6!important;color:var(--ink);font-size:13.5px;line-height:1.4;margin-bottom:12px}.fa-alerte>b{color:#9A5B00}.fa-alerte .link{font:inherit;font-weight:700;padding:0;color:var(--teal);text-decoration:underline}
.fa-sec-an{display:flex;align-items:center;gap:6px}.fa-sec-an select{font:inherit;font-weight:700;color:var(--teal);border:0;background:none;padding:0 2px;text-transform:none;letter-spacing:0}
.fa-reg{padding-top:4px}.fa-r{display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:10px 0;border-bottom:1px solid var(--line,#E3EFF0);font-size:13px;color:var(--ink)}.fa-r b{font-size:14.5px}.fa-r .n{text-align:right}.fa-r.tot{border-bottom:0;border-top:2px solid var(--ink)}
.fa-r .link{font:inherit;font-weight:700;color:var(--teal);padding:0}
.fa-form .f{display:block;margin-top:10px}.fa-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.fa-2n{grid-template-columns:1fr 1.25fr}.fa-2n input[readonly]{font-size:14px;padding-left:8px;padding-right:4px}.fa-form .tiny{color:var(--ink);font-size:13px}
.fa-seg{display:flex;border:1.5px solid var(--teal);border-radius:12px;overflow:hidden;margin-top:6px}.fa-seg button{flex:1;border:0;background:none;padding:11px 4px;font:inherit;font-weight:700;color:var(--teal);cursor:pointer}.fa-seg button.on{background:var(--teal);color:#fff}
.fa-apercu{background:#fff;border-radius:6px;box-shadow:0 2px 12px rgba(18,52,59,.18);padding:16px 14px;margin:0 0 14px;overflow:hidden}
.fa-doc{font-family:Arial,Helvetica,sans-serif;color:#111;font-size:11px;line-height:1.45}
.fa-top{text-align:right}.fa-t{font-size:15px;font-weight:700}.fa-c{font-size:11px}.fa-top div{margin:2px 0}.fa-rule{border-top:1.5px solid #000;margin:10px 0 12px}
.fa-parties{display:grid;grid-template-columns:1fr 1fr;border:1px solid #999}.fa-parties>div{padding:8px 10px;overflow-wrap:anywhere}.fa-parties>div+div{border-left:1px solid #999}.fa-parties b{display:block;margin-bottom:3px}
.fa-sec{font-weight:700;margin:14px 0 4px}.fa-list{margin:0;padding:0;list-style:none}.fa-list li::before{content:"• "}
table.fa-tab{width:100%;border-collapse:collapse;margin-top:12px}.fa-tab th,.fa-tab td{border:1px solid #999;padding:6px 8px;vertical-align:top}.fa-tab th{background:#eee;text-align:left}
.fa-tab .r{text-align:right;white-space:nowrap}.fa-tab .c{text-align:center;white-space:nowrap}.fa-tab tr.tot td{font-weight:700}.fa-tab tr.tot td.blank{border:0}
.fa-rgpd{border:1px solid #999;padding:8px 10px;margin-top:14px;font-size:.88em}.fa-sign{margin-top:22px;font-style:italic}
.fa-suppr{display:block;margin:4px auto 0;font-size:14px;color:#B42318}.fa-choix{display:flex;flex-direction:column}
@media print{#printArea .fa-print{padding:16mm 15mm}#printArea .fa-doc{font-size:10.5pt}#printArea .fa-t{font-size:20pt}#printArea .fa-c{font-size:11pt}}
`;
const st = document.createElement('style'); st.id = 'fa-css'; st.textContent = css; document.head.appendChild(st);
})();
