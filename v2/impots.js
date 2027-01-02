/* ---------- Mon Budget v2 · Aide impôts : écrans ----------
   Réglages › Mes impôts : 4 étapes (Mon profil, Mes documents, Estimer mon impôt, Ce que je recopie).
   Données : state.impots (sauvegardé, synchronisé avec le Drive et exporté avec le reste).
   Ce module ne modifie jamais les opérations, comptes, échéances ou budgets.
   Le calcul est fait par impots-calcul.js. C'est une aide, pas un conseil fiscal. */
'use strict';
(function () {
const C = window.ImpotsCalcul;
if (!C) return;

/* Données de la maquette (exemple inventé), figées : utilisées seulement en mode démonstration. */
const deepFreeze = o => { Object.values(o).forEach(v => { if (v && typeof v === 'object') deepFreeze(v); }); return Object.freeze(o); };
const INITIAL_IMPOTS_DATA = deepFreeze({
  foyer: { situation: 'celibataire', naissance: 1952, residence: 'hexagone', enfants: 0, caseW: true },
  situations: { retraite: true, meuble: true, aideDom: true, dons: true, combattant: true },
  revenus: { pensions1AS: 25330, meuble: { classe: false, airbnb: 0, booking: 0, direct: 11840 } },
  reductions: { aideDom7DB: 1200, premiereAnnee7DQ: true, dons7UF: 150 },
  pas: {},
  avisPrecedent: { impot: 842, taux: 3.2, rfr: 24610 },
  docs: {}
});
window.INITIAL_IMPOTS_DATA = INITIAL_IMPOTS_DATA;

/* ---------- Mots du glossaire ---------- */
const GLOSS = {
  '5ng': ['5NG / 5NH (cases)', 'Les endroits de la déclaration complémentaire (2042 C PRO) où l’on écrit les recettes d’un meublé de tourisme : 5NG s’il est classé, 5NH sinon.'],
  abat: ['Abattement (50 % ou 30 %)', 'La part des recettes considérée comme vos frais : 50 % pour un meublé classé, 30 % sinon. Sur 10 000 €, 5 000 € (classé) ou 7 000 € (non classé) sont imposés.'],
  credit: ['Crédit d’impôt', 'Une somme retirée de l’impôt, et remboursée si elle dépasse l’impôt. Exemple : l’aide à domicile.'],
  decote: ['Décote', 'Une réduction automatique pour les petits impôts. Rien à remplir.'],
  demipart: ['Demi-part', 'Une part en plus dans le calcul, qui baisse l’impôt. Exemple : carte du combattant après 74 ans.'],
  meubleclasse: ['Meublé classé', 'Un meublé noté de 1 à 5 étoiles après la visite d’un organisme accrédité ou agréé. La décision est valable 5 ans et donne 50 % d’abattement au lieu de 30 %, avec un plafond de 77 700 € au lieu de 15 000 €. La démarche est expliquée dans « Faire classer mon meublé ».'],
  taxesejour: ['Taxe de séjour', 'Payée par le voyageur pour chaque nuit, collectée par la plateforme ou le loueur, puis reversée à la commune. Pour un meublé non classé : un pourcentage (1 à 5 %) du prix de la nuit par personne ; gratuit pour les mineurs. Ce n’est pas une recette : elle ne se déclare pas aux impôts.'],
  sie: ['SIE (service des impôts des entreprises)', 'Le service des impôts qui s’occupe des activités professionnelles, dont la location meublée, même pour un particulier : régime simple ou réel, numéro SIRET, cotisation foncière des entreprises (CFE). On contacte celui du lieu du logement, par la messagerie de l’espace professionnel sur impots.gouv.fr, par téléphone ou sur place. Ses réponses sont gratuites.'],
  sip: ['SIP (service des impôts des particuliers)', 'Le service des impôts pour la déclaration de revenus, l’avis d’impôt et le prélèvement à la source. On le contacte par la messagerie de l’espace particulier sur impots.gouv.fr, par téléphone ou sur place.'],
  regimereel: ['Régime réel', 'Le régime qui remplace le régime simple après deux années de suite au-dessus du plafond : on déduit les vraies dépenses et l’amortissement du logement, avec une déclaration 2031 et ses annexes 2033 à envoyer par internet.'],
  microbic: ['Micro-BIC', 'Le régime le plus simple pour une location meublée : on déclare les recettes, les impôts retirent l’abattement. Jusqu’à 77 700 € pour un meublé classé, 15 000 € sinon.'],
  net: ['Net versé', 'Ce que la plateforme vous a vraiment versé, après sa commission. Sert au budget, pas à la déclaration.'],
  ps: ['Prélèvements sociaux', 'Une taxe qui s’ajoute à l’impôt sur les revenus de location : 18,6 % de la part imposée. Exemple : 10 000 € de recettes non classées, 7 000 € imposés, environ 1 302 €.'],
  brut: ['Recettes brutes', 'Tout ce que le voyageur a payé pour le séjour, ménage compris, avant la commission, sans la taxe de séjour. C’est ce montant qu’on déclare.'],
  reduction: ['Réduction d’impôt', 'Une somme retirée de l’impôt, jamais remboursée au-delà. Exemple : les dons.'],
  rfr: ['Revenu fiscal de référence', 'Un chiffre de l’avis d’impôt, utilisé pour les aides et la taxe foncière.'],
  pas: ['Prélèvement à la source', 'L’impôt pris chaque mois sur la retraite ou le salaire. En fin de calcul, il est déduit de l’impôt de l’année.'],
  tmi: ['Taux marginal', 'Le taux de la tranche la plus haute atteinte : c’est ce que coûterait 100 € de revenu en plus.'],
  qf: ['Quotient familial', 'Le revenu est divisé par le nombre de parts avant d’appliquer le barème. L’avantage des demi-parts en plus est plafonné.'],
  vl: ['Versement libératoire', 'Une option demandée à l’Urssaf par une auto-entrepreneuse : l’impôt est payé au fil de l’année, avec les cotisations (1,7 % du chiffre d’affaires pour le ménage). Le chiffre d’affaires se déclare quand même, en case 5TB, mais il n’est pas imposé une deuxième fois. Il compte seulement pour le taux appliqué aux autres revenus. Sans l’option : case 5KP, 50 % d’abattement. Attention : on paie ces 1,7 % même quand on n’est pas imposable.'],
  pfu: ['Taux forfaitaire de 12,8 %', 'Le taux appliqué par défaut aux dividendes et intérêts. Cocher 2OP les fait passer au barème : c’est parfois moins cher.']
};
const g = (key, txt) => `<button type="button" class="imp-g" data-imp-g="${key}">${txt}</button>`;

/* ---------- Nature fiscale des catégories de revenus de Mon Budget ---------- */
const NATURES = [['', 'Ne pas compter'], ['retraite', 'Retraite, pension'], ['salaire', 'Salaire'], ['cesu', 'Salaire de particuliers (CESU)'], ['chomage', 'Chômage'], ['rsa', 'RSA, prime d’activité (non imposable)'], ['micro', 'Auto-entreprise (prestations, ménage…)'], ['meuble', 'Location meublée de tourisme'], ['foncier', 'Location vide'], ['placements', 'Dividendes, intérêts']];
function devinerNature(c) {
  const n = (c.name + ' ' + (c.subs || []).join(' ')).toLowerCase();
  if (c.group === 'bungalow' || /airbnb|booking|location meubl|bungalow|g[iî]te/.test(n)) return 'meuble';
  if (/retrait|pension/.test(n)) return 'retraite';
  if (/ch[oô]mage|\bare\b|france travail|p[oô]le emploi/.test(n)) return 'chomage';
  if (/\brsa\b|prime d.activit|\bcaf\b|alloc.* famil/.test(n)) return 'rsa';
  if (/cesu|particulier employeur/.test(n)) return 'cesu';
  if (/auto.?entrepr|micro|m[ée]nage|prestation/.test(n)) return 'micro';
  if (/salaire|paie|\bpaye\b/.test(n)) return 'salaire';
  if (/loyer|location vide/.test(n)) return 'foncier';
  if (/dividende|int[ée]r[êe]ts?\b|placement/.test(n)) return 'placements';
  return '';
}
const catsRevenus = () => (state.categories || []).filter(c => c.kind === 'in' || c.kind === 'both' || (state.transactions || []).some(t => t.type === 'income' && t.category === c.name));
function natures() { const s = store(); s.natures ||= {}; for (const c of catsRevenus()) if (!(c.name in s.natures)) s.natures[c.name] = devinerNature(c); return s.natures; }
const SIT_DE = { retraite: 'retraite', salaire: 'salaires', cesu: 'salaires', chomage: 'chomage', rsa: 'rsa', micro: 'micro', meuble: 'meuble', foncier: 'foncier', placements: 'placements' };
/* Profil impôts configuré automatiquement d'après les revenus utilisés dans Mon Budget (l'utilisateur peut décocher). */
function autoConfig(d) {
  if (ui.impDemo) return;
  const nat = natures(), used = new Set();
  for (const t of state.transactions || []) if (t.type === 'income' && nat[t.category]) used.add(nat[t.category]);
  d.situations ||= {}; d.auto ||= {};
  let n = 0;
  if (!hasBungalow()) used.delete('meuble');   // Bungalow non « Suivi à part » : pas de location meublée proposée
  for (const k of used) { const sit = SIT_DE[k]; if (sit && d.auto[sit] !== true) { d.situations[sit] = true; d.auto[sit] = true; n++; } }
  if (n) save();
}

/* ---------- Données ---------- */
const anneeDefaut = () => new Date().getFullYear();   // l'appli sert surtout à suivre l'année en cours ; l'année passée reste au choix
function store() {
  if (!state.impots || typeof state.impots !== 'object') state.impots = { v: 1, annees: {} };
  state.impots.annees ||= {};
  return state.impots;
}
const an = () => { const st = store(); return Number(ui.impAn || (st.anneeChoisieEn === new Date().getFullYear() ? st.annee : 0) || anneeDefaut()); };   // un choix d'année ne vaut que pour l'année civile où il a été fait
const blankAnnee = () => ({ foyer: {}, situations: {}, revenus: { meuble: {} }, charges: {}, reductions: {}, pas: {}, docs: {}, avisPrecedent: {} });
/* Une nouvelle année reprend le profil de la plus récente année précédente : foyer, revenus et dépenses cochés,
   classement, versement libératoire. Les montants, documents et prélèvements repartent de zéro. */
function nouvelleAnnee(s, k) {
  const y = blankAnnee(), prev = Object.keys(s.annees || {}).filter(x => Number(x) < Number(k)).sort().pop();
  if (!prev) return y;
  const p = s.annees[prev];
  y.foyer = clone(p.foyer); y.situations = clone(p.situations);
  if (p.revenus?.meuble && 'classe' in p.revenus.meuble) y.revenus.meuble.classe = p.revenus.meuble.classe;
  if (p.revenus?.micro?.vl != null) y.revenus.micro = { vl: p.revenus.micro.vl };
  y.reprisDe = prev;
  return y;
}
function saved() { const s = store(); const k = String(an()); if (!s.annees[k]) s.annees[k] = nouvelleAnnee(s, k); const y = s.annees[k]; for (const [kk, v] of Object.entries(blankAnnee())) if (!y[kk] || typeof y[kk] !== 'object') y[kk] = v; y.revenus.meuble ||= {}; return y; }
const clone = o => JSON.parse(JSON.stringify(o || {}));
/* Pour le récapitulatif des relevés : lire et reporter les recettes brutes Airbnb / Booking d'une année (après confirmation) */
window.ImpotsAPI = {
  meuble(k) { const y = state.impots?.annees?.[String(k)]; return { airbnb: y?.revenus?.meuble?.airbnb ?? '', booking: y?.revenus?.meuble?.booking ?? '' }; },
  reporter(k, vals) {
    const s = store(); k = String(k); if (!s.annees[k]) s.annees[k] = nouvelleAnnee(s, k);
    const y = s.annees[k]; for (const [kk, v] of Object.entries(blankAnnee())) if (!y[kk] || typeof y[kk] !== 'object') y[kk] = v;
    y.revenus.meuble ||= {}; y.situations ||= {};
    for (const [p, v] of Object.entries(vals)) if (v != null) y.revenus.meuble[p] = Math.round(v * 100) / 100;
    y.situations.meuble = true; save();
  }
};
function cur() {                                   // ce qui est affiché et modifié
  if (ui.impDemo) return ui.impDemoData ||= clone(INITIAL_IMPOTS_DATA);
  if (ui.impSim) return ui.impSimData ||= clone(saved());
  return saved();
}
const ref = () => (ui.impDemo ? INITIAL_IMPOTS_DATA : saved());   // référence pour surligner les changements
const getP = (o, path) => path.split('.').reduce((a, k) => (a == null ? undefined : a[k]), o);
function setP(o, path, v) { const ks = path.split('.'); let a = o; ks.slice(0, -1).forEach(k => { if (!a[k] || typeof a[k] !== 'object') a[k] = {}; a = a[k]; }); a[ks[ks.length - 1]] = v; }
const persist = () => { if (!ui.impDemo && !ui.impSim) save(); };
const eur = v => (Math.round(C.num(v)) || 0).toLocaleString('fr-FR') + ' €';
const eurS = v => { const n = Math.round(C.num(v)); return (n < 0 ? '<span class="imp-sign">−</span>' : '') + Math.abs(n).toLocaleString('fr-FR') + ' €'; };   // signe à part : le montant n’est pas recoloré en rouge

/* ---------- Petits morceaux d'interface ---------- */
const SVG = {
  doc: '<path d="M6 3h9l3 3v15H6z"/><path d="M9 10h6M9 14h6M9 18h3"/><path d="M15 3v3h3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2"/>',
  back: '<path d="M15 5l-7 7 7 7"/>', check: '<path d="M5 12l5 5 9-10"/>', print: '<path d="M7 9V3h10v6"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 14h10v7H7z"/>'
};
const svg = (k, s = 20, c = 'currentColor') => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${SVG[k]}</svg>`;
const top = (title, backTo) => `<div class="page-top"><div class="row"><button class="back" ${backTo ? `data-imp-go="${backTo}"` : 'data-act="back"'} aria-label="Retour">${svg('back', 20)}</button><h1>${title}</h1></div></div>`;
function banner() {
  if (ui.impDemo) return `<div class="imp-banner demo"><b>Mode démonstration</b> : données de la maquette (inventées). Rien n’est enregistré. <button type="button" class="link" data-imp-act="demo-reset">Réinitialiser aux données de la maquette</button> · <button type="button" class="link" data-imp-act="demo-off">Quitter</button></div>`;
  if (ui.impSim) return `<div class="imp-banner sim"><b>Simulation</b> : vos essais ne sont pas enregistrés. Les champs modifiés sont surlignés. <button type="button" class="link" data-imp-act="sim-keep">Garder ces valeurs</button> · <button type="button" class="link" data-imp-act="sim-off">Revenir aux valeurs enregistrées</button></div>`;
  return '';
}
function field(path, label, opts = {}) {
  const sh = suiviHint(path); if (sh) opts = { ...opts, hint: opts.hint ? `${opts.hint} ${sh}` : sh };
  const v = getP(cur(), path), changed = (ui.impDemo || ui.impSim) && String(v ?? '') !== String(getP(ref(), path) ?? '');
  const cls = changed ? ' imp-changed' : '';
  if (opts.type === 'check') return `<label class="imp-chk${cls}"><input type="checkbox" data-imp-f="${path}" ${v === true ? 'checked' : ''}><span>${label}${opts.hint ? `<span class="tiny" style="display:block">${opts.hint}</span>` : ''}</span></label>`;
  if (opts.type === 'select') return `<label class="f${cls}"><span>${label}</span><select data-imp-f="${path}" data-imp-kind="${opts.kind || 'text'}">${opts.options.map(([k, t]) => `<option value="${esc(k)}" ${String(v ?? '') === String(k) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>${opts.hint ? `<span class="tiny">${opts.hint}</span>` : ''}</label>`;
  return `<label class="f${cls}"><span>${label}</span><input type="text" inputmode="decimal" autocomplete="off" data-imp-f="${path}" value="${esc(v ?? '')}" placeholder="${opts.ph || '0'}">${opts.hint ? `<span class="tiny">${opts.hint}</span>` : ''}</label>`;
}
const yearSelect = () => { const now = new Date().getFullYear(); const ys = [now - 2, now - 1, now].filter(y => y >= 2025); return `<label class="f imp-year">Déclaration de<select data-imp-act="year">${ys.map(y => `<option value="${y}" ${y === an() ? 'selected' : ''}>${y + 1} · revenus ${y}</option>`).join('')}</select></label>`; };

/* Carte du combattant : la demi-part suppose plus de 74 ans. La question n’apparaît qu’à partir de cet âge,
   ou si la case est déjà cochée (rien n’est caché ni effacé). Sans année de naissance, elle reste masquée. */
const naissanceManque = d => { const f = d.foyer || {}, couple = ['marie', 'pacse'].includes(f.situation);
  return !(C.num(f.naissance) > 1900) || (couple && !(C.num(f.naissanceConjoint) > 1900)); };
const noteNaissance = d => naissanceManque(d) ? `<p class="imp-note warn">L’année de naissance est obligatoire : elle change le calcul (abattement après 65 ans, carte du combattant). <button type="button" class="link" data-imp-go="impprofil">La remplir dans Mon profil ›</button></p>` : '';
function montrerCombattant(d, couple) {
  const f = d.foyer || {}, n1 = C.num(f.naissance), n2 = couple ? C.num(f.naissanceConjoint) : 0;
  if (couple ? f.caseS === true : f.caseW === true) return true;
  return Math.max(n1 > 1900 ? an() - n1 : 0, n2 > 1900 ? an() - n2 : 0) > 74;
}

/* ---------- Étapes : état d'avancement ---------- */
function docsList(d) {
  const s = d.situations || {}, dom = String(d.foyer?.residence || '').startsWith('dom'), out = [];
  const add = (k, doc, org, how) => out.push({ k, doc, org, how });
  if (s.retraite) { add('ret-base', 'Retraite de base : montant imposable', dom ? 'CGSS (outre-mer)' : 'Assurance retraite (Carsat)', 'Espace personnel › « Consulter le montant déclaré à l’administration fiscale »'); add('ret-compl', 'Retraite complémentaire : attestation fiscale', 'Agirc-Arrco', 'Espace personnel › Mes services › Mes attestations fiscales'); }
  if (s.chomage) add('chomage', 'Chômage : attestation fiscale', 'France Travail', 'Espace personnel › Mes attestations');
  if (s.salaires) add('salaires', 'Salaires : montant imposable (CESU : attestation fiscale salarié)', 'Employeur, ou Urssaf Cesu pour les particuliers employeurs', 'Bulletins de paie de décembre, ou cesu.urssaf.fr › espace salarié');
  if (s.micro) add('micro', 'Auto-entreprise : chiffre d’affaires de l’année', 'Urssaf (autoentrepreneur.urssaf.fr)', 'Total des déclarations mensuelles ou trimestrielles');
  if (s.aideDom) add('aide', 'Aide à domicile : attestation annuelle', 'Urssaf (Cesu) ou l’organisme', 'Compte Cesu › « Mon avantage fiscal », ou attestation remise avant le 31 mars');
  if (s.dons) add('dons', 'Dons : reçus fiscaux', 'Chaque association', 'À demander si non reçus');
  if (s.placements) add('ifu', 'Dividendes, intérêts : IFU', 'La banque', 'Début d’année ou espace client');
  if (s.meuble) { add('airbnb', 'Récapitulatif annuel Airbnb (brut)', 'Airbnb', 'Compte hôte, en janvier'); add('booking', 'Récapitulatif annuel Booking (brut)', 'Booking', 'Extranet, rubrique finances'); if (d.revenus?.meuble?.classe !== false) add('classement', 'Décision de classement du meublé', 'Organisme qui a classé le logement', 'À conserver, valable 5 ans'); }
  if (s.ehpad) add('ehpad', 'Attestation annuelle des frais d’hébergement', 'L’établissement', 'Administration de l’établissement');
  if (s.syndicat) add('syndicat', 'Cotisations syndicales : attestation annuelle', 'Le syndicat', 'Envoyée en début d’année, ou à demander à la section');
  if (s.garde) add('garde', 'Frais de garde : attestation annuelle', 'Crèche, assistante maternelle ou centre de loisirs', 'À demander à la structure ; montant des aides sur caf.fr');
  if (s.per) add('per', 'Épargne retraite : attestation des versements', 'La banque ou l’assureur du PER', 'Espace client, rubrique documents fiscaux');
  if (s.pensionAlim) add('pension', 'Pension alimentaire : preuves des versements', 'Ma banque', 'Relevés de compte, jugement s’il y en a un');
  if (s.combattant) add('combattant', 'Carte du combattant', 'ONaCVG', 'Service départemental');
  if (s.invalidite) add('cmi', 'Carte mobilité inclusion « invalidité »', 'MDPH', 'Dossier de demande');
  add('avis', 'Avis d’impôt et déclaration (PDF)', 'Finances publiques', 'Espace en ligne › Documents, une fois par an');
  return out;
}
function etapes(d) {
  const profil = !!d.foyer?.situation && !naissanceManque(d);
  const docs = docsList(d), recus = docs.filter(x => d.docs?.[x.k]).length;
  const r = entreeDe(d).revenus, m = r.meuble || {};
  const montants = ['pensions1AS', 'pensions1BS', 'salaires1AJ', 'salaires1BJ', 'foncier4BE', 'dividendes2DC', 'interets2TR'].some(k => C.num(r[k]) > 0) || ['airbnb', 'booking', 'direct'].some(k => C.num(m[k]) > 0);
  return [
    { id: 'impprofil', n: 1, t: 'Mon profil', s: 'Âge, où j’habite, situation de famille, revenus et dépenses', done: profil, icon: 'user' },
    { id: 'impdocs', n: 2, t: 'Mes documents', s: `${recus} sur ${docs.length} reçus`, done: recus === docs.length, icon: 'doc' },
    { id: 'impcalc', n: 3, t: 'Estimer mon impôt', s: 'Les montants, le calcul pas à pas, les « Et si… ? »', done: montants, icon: 'calc' },
    { id: 'imprecap', n: 4, t: 'Ce que je recopie', s: 'Les cases et montants pour la déclaration', done: montants && profil, icon: 'copy' }
  ];
}

/* ---------- Page : Mes impôts ---------- */
PAGES.impots = function () {
  autoConfig(saved()); suivreOperations();
  const d = cur(), st = etapes(d), done = st.filter(x => x.done).length, next = st.find(x => !x.done) || st[3];
  const { provisoire: prov, reglesDe } = C.anneeParams(an());
  return top('Mes impôts') + `<main class="imp">${banner()}
    ${yearSelect()}
    ${prov ? `<p class="imp-note warn">Les règles des revenus ${an()} ne sont pas encore publiées : l’estimation utilise celles des revenus ${reglesDe}, à revérifier au printemps.</p>` : ''}
    <section class="card"><div class="head"><b>${done} étape${done > 1 ? 's' : ''} sur 4 terminée${done > 1 ? 's' : ''}</b><span class="tiny">Déclaration en avril–mai</span></div><div class="imp-bar"><i style="width:${done * 25}%"></i></div></section>
    <div class="imp-steps">${st.map(x => `<button type="button" class="imp-step ${x.done ? 'done' : x === next ? 'now' : ''}" data-act="page" data-page="${x.id}"><span class="imp-num">${x.done ? svg('check', 16, '#fff') : x.n}</span><span class="grow"><b>${x.t}</b><span>${esc(x.s)}</span></span><span class="imp-st">${x.done ? 'Fait' : x === next ? 'À faire' : 'Ensuite'}</span></button>`).join('')}</div>
    <button class="btn full" data-act="page" data-page="${next.id}">Continuer : ${next.t}</button>
    <div class="sec">Essayer et sauvegarder</div>
    <section class="card list">
      ${ui.impDemo ? '' : `<button class="row-item" data-imp-act="demo-on"><span class="grow"><span class="t" style="display:block">Essayer avec l’exemple de la maquette</span><span class="s" style="display:block">Des données inventées, rien n’est enregistré</span></span>${ic('r', 18)}</button>`}
      <button class="row-item" data-imp-go="impgloss"><span class="grow"><span class="t" style="display:block">Glossaire</span><span class="s" style="display:block">Les mots des impôts expliqués simplement</span></span>${ic('r', 18)}</button>
      <button class="row-item" data-imp-act="export"><span class="grow"><span class="t" style="display:block">Exporter mes données impôts (.json)</span><span class="s" style="display:block">Elles sont aussi dans la sauvegarde générale et le Drive</span></span>${ic('r', 18)}</button>
      <label class="row-item" style="cursor:pointer"><span class="grow"><span class="t" style="display:block">Importer des données impôts (.json)</span><span class="s" style="display:block">Remplace seulement la partie impôts</span></span><input type="file" accept=".json,application/json" data-imp-import hidden>${ic('r', 18)}</label>
    </section>
    <p class="tiny imp-disc">Une aide pour comprendre et vérifier, pas un conseil fiscal. Seul l’avis d’impôt fait foi. Vos opérations ne sont jamais modifiées par cette rubrique.</p></main>`;
};

/* ---------- Taxe de séjour du bungalow (sources : economie.gouv.fr, collectivites-locales.gouv.fr ; informations affichées par le loueur) ---------- */
const tauxTS = d => { const t = C.num(d.revenus?.meuble?.tauxTS); return t > 0 && t <= 5 ? t : 5; };
const estimTS = d => Math.round(C.num(d.revenus?.meuble?.direct) * tauxTS(d) / (100 + tauxTS(d)));   // prix TTC → part de taxe, tous majeurs
PAGES.imptaxe = function () {
  const d = cur(), t = tauxTS(d), fr = v => Number(v).toLocaleString('fr-FR', { maximumFractionDigits: 2 });
  const ex = (prix, n, a) => { const h = prix / (1 + t / 100 * a / n); return { h, tax: prix - h, parAdulte: a ? (prix - h) / a : 0 }; };
  const e1 = ex(100, 2, 2), e2 = ex(120, 3, 2);
  return top('Taxe de séjour', 'impcalc') + `<main class="imp">${banner()}
    <section class="card"><p style="margin:0">Le <b>voyageur</b> paie la taxe de séjour, pour chaque nuit. Celui qui encaisse le paiement la <b>collecte</b>, puis la <b>reverse</b> à la commune.</p></section>
    <div class="sec">Pour le bungalow</div><section class="card imp-form">
      ${field('revenus.meuble.tauxTS', 'Taux de la commune pour un meublé non classé (%)', { ph: '5', hint: 'Entre 1 % et 5 % selon la commune. Le bungalow affiche 5 %.' })}
      <ul class="imp-deps">
        <li>${svg('check', 16)}<span><b>Taux :</b> ${fr(t)} % du prix hors taxe de la nuitée, par personne.</span></li>
        <li>${svg('check', 16)}<span><b>Exonération :</b> gratuit pour les mineurs (moins de 18 ans).</span></li>
        <li>${svg('check', 16)}<span><b>Plafond :</b> le montant ne peut pas dépasser le tarif maximal voté par la commune.</span></li>
        <li>${svg('check', 16)}<span><b>Airbnb et Booking :</b> la taxe est collectée lors de la réservation en ligne. Les montants collectés sont déclarés chaque mois à la mairie, avec les relevés des plateformes.</span></li>
        <li>${svg('check', 16)}<span><b>En direct :</b> la taxe est comprise dans le prix affiché, sans supplément. Elle est encaissée avec le séjour et doit être reversée à la mairie.</span></li>
      </ul>
    </section>
    <div class="sec">Calculer la part de taxe d’un prix tout compris</div><section class="card imp-form">
      <p class="imp-txt">Exemple 1 : 100 € la nuit pour 2 adultes → ${fr(e1.h)} € de location et ${fr(e1.tax)} € de taxe (${fr(e1.parAdulte)} € par adulte).</p>
      <p class="imp-txt">Exemple 2 : 120 € la nuit pour 2 adultes et 1 enfant → ${fr(e2.h)} € de location et ${fr(e2.tax)} € de taxe (l’enfant ne paie pas, mais compte pour diviser le prix par personne).</p>
      <p class="imp-txt">Si tous les voyageurs sont majeurs, la taxe représente ${fr(t / (100 + t) * 100)} % du prix tout compris. C’est ce qu’utilise le bouton « Estimer » dans « Estimer mon impôt ».</p>
    </section>
    <div class="sec">À savoir</div><section class="card imp-form">
      <p class="imp-txt"><b>Sur le contrat ou le reçu</b> d’un séjour en direct : quand la commune applique la taxe « au réel », sa part doit apparaître à part, par exemple « dont taxe de séjour : 23,81 € ». Si la commune applique un forfait, on écrit « taxe de séjour forfaitaire comprise ».</p>
      <p class="imp-txt"><b>Pour les impôts</b>, la taxe n’est pas une recette : la part comprise dans le prix du direct se retire du total déclaré (case « dont taxe de séjour »). Pour Airbnb et Booking, ne comptez pas non plus la taxe collectée par la plateforme (voir « Où trouver ce montant ? »).</p>
      <p class="imp-txt"><b>À vérifier auprès de la mairie :</b> une taxe additionnelle départementale (10 %) s’ajoute-t-elle ? À quel rythme reverser la taxe des séjours en direct ? Et sur Booking, la collecte automatique est-elle bien activée dans l’extranet ?</p>
    </section>
  </main>`;
};

/* ---------- Page : Faire classer mon meublé (sources : Atout France, entreprises.gouv.fr, impots.gouv.fr, service-public.fr) ---------- */
PAGES.impclasse = function () {
  const d = cur(), m = d.revenus?.meuble || {}, p = C.anneeParams(an()).p;
  const etape = (n, t, x) => `<div class="imp-step-x"><span class="imp-num">${n}</span><div><b>${t}</b><p>${x}</p></div></div>`;
  const fr = v => Number(v).toLocaleString('fr-FR');
  return top('Faire classer mon meublé', 'impprofil') + `<main class="imp">${banner()}
    <section class="card"><p style="margin:0">Le classement donne au meublé de <b>1 à 5 étoiles</b>. Il est <b>volontaire</b> et vaut <b>5 ans</b>. Ce n’est pas la déclaration en mairie, ni le numéro d’enregistrement : c’est une démarche à part.</p></section>
    <div class="sec">Ce que ça change</div><section class="card imp-form">
      <div class="imp-cmp"><div><span>Non classé</span><b>30 % d’abattement</b><span class="imp-txt">régime simple jusqu’à ${fr(p.meuble.nonClasse.plafond)} €</span></div><div><span>Classé</span><b>50 % d’abattement</b><span class="imp-txt">régime simple jusqu’à ${fr(p.meuble.classe.plafond)} €</span></div></div>
      <p class="imp-txt">Exemple : sur 10 000 € de recettes, 7 000 € sont imposés sans classement, 5 000 € avec. Les ${g('ps', 'prélèvements sociaux')} baissent d’autant.</p>
      <p class="imp-txt">Taxe de séjour : avec étoiles, un tarif fixe par nuit et par personne selon le nombre d’étoiles ; sans classement, un pourcentage du prix de la nuit (entre 1 et 5 %, fixé par la commune).</p>
      <p class="imp-txt">Les étoiles peuvent aussi être affichées sur Airbnb et Booking.</p>
    </section>
    <div class="sec">Les étapes</div><section class="card imp-form">
      ${etape(1, 'Choisir un organisme de contrôle', 'Un organisme <b>accrédité</b> par le COFRAC ou <b>agréé</b>. La liste officielle est sur le site d’Atout France (classement.atout-france.fr). Pour la Guadeloupe, l’office de tourisme ou le Comité du tourisme des îles de Guadeloupe peut indiquer ceux qui se déplacent aux Saintes.')}
      ${etape(2, 'Demander la visite et un devis', 'Le prix est libre : souvent entre 150 € et 350 € en métropole, selon la taille du logement, plus le déplacement. Pour une île, demandez le prix total avant d’accepter. On indique le nombre d’étoiles visé.')}
      ${etape(3, 'Préparer le logement', 'Le meublé est noté tel qu’il est le jour de la visite, sur une grille de plus d’une centaine de critères : équipements, services aux clients, accessibilité et environnement. Surface minimale : 9 m² avec cuisine séparée, ou 12 m² avec un coin cuisine, pour un logement d’une pièce. La grille complète est publiée par Atout France.')}
      ${etape(4, 'La visite', 'Elle dure environ une heure, en présence de la personne qui loue ou de quelqu’un qui la représente.')}
      ${etape(5, 'Le certificat de visite', 'Dans le mois qui suit, l’organisme envoie le rapport, la grille remplie et la proposition de classement. On a 15 jours pour la refuser ; sans refus, le classement est acquis.')}
      ${etape(6, 'Après le classement', 'Garder la <b>décision de classement</b> (elle peut être demandée par les impôts). Prévenir la mairie (taxe de séjour au tarif des étoiles), mettre à jour les annonces Airbnb et Booking, puis choisir « Oui » à « Mon meublé est-il classé ? » dans Mon profil.')}
    </section>
    <div class="sec">À savoir</div><section class="card imp-form">
      <p class="imp-txt">Le classement se renouvelle tous les 5 ans, avec une nouvelle visite.</p>
      <p class="imp-txt">Si le classement arrive en cours d’année, demandez au ${g('sie', 'service des impôts des entreprises (SIE)')} à partir de quand il compte pour la déclaration.</p>
      <p class="imp-txt">Pour décider : comparez le prix de la visite (pour 5 ans) avec ce que le classement ferait gagner chaque année, dans « Estimer mon impôt » › « Et si… ? ».</p>
    </section>
    <button class="btn full" data-imp-go="impcalc">Voir ce que ça changerait pour moi</button>
  </main>`;
};

/* ---------- Page : Mon profil ---------- */
PAGES.impprofil = function () {
  autoConfig(saved());
  const d = cur(), couple = ['marie', 'pacse'].includes(d.foyer?.situation);
  const yrs = [['', 'Choisir l’année']]; for (let y = new Date().getFullYear() - 18; y >= 1920; y--) yrs.push([String(y), String(y)]);
  const sit = (k, t, hint) => field('situations.' + k, t, { type: 'check', hint });
  return top('Mon profil', 'impots') + `<main class="imp">${banner()}${d.reprisDe && !ui.impDemo ? `<p class="imp-note">Profil repris de ${d.reprisDe} : vérifiez qu’il est toujours juste. Les montants repartent de janvier.</p>` : ''}
    <div class="sec">Mon foyer au 31 décembre ${an()}</div><section class="card imp-form">
      ${field('foyer.naissance', 'Mon année de naissance <span class="imp-req">obligatoire</span>', { type: 'select', options: yrs, hint: C.num(d.foyer?.naissance) > 1900 ? '' : '<span class="imp-req">À remplir : elle change le calcul.</span>' })}
      ${field('foyer.situation', 'Ma situation de famille', { type: 'select', options: [['', '—'], ['celibataire', 'Célibataire'], ['marie', 'Marié(e)'], ['pacse', 'Pacsé(e)'], ['divorce', 'Divorcé(e) ou séparé(e)'], ['veuf', 'Veuf(ve)']] })}
      ${couple ? field('foyer.naissanceConjoint', 'Année de naissance du conjoint <span class="imp-req">obligatoire</span>', { type: 'select', options: yrs, hint: C.num(d.foyer?.naissanceConjoint) > 1900 ? '' : '<span class="imp-req">À remplir : elle change le calcul.</span>' }) : ''}
      ${field('foyer.enfants', 'Enfants à charge', { ph: '0' })}
      ${field('foyer.residence', 'Où j’habite', { type: 'select', options: [['hexagone', 'Hexagone (métropole)'], ['dom30', 'Guadeloupe, Martinique, La Réunion'], ['dom40', 'Guyane, Mayotte']], hint: 'En outre-mer, l’impôt est réduit automatiquement (30 % ou 40 %).' })}
    </section>
    <div class="sec">Mes revenus</div><section class="card imp-form">
      ${sit('retraite', 'Retraite, pension')}${sit('salaires', 'Salaire (y compris CESU)')}${sit('chomage', 'Chômage')}${sit('rsa', 'RSA, prime d’activité', 'Non imposables : rien à déclarer.')}
      ${sit('micro', 'Auto-entreprise (ménage, prestations…)')}
      ${d.situations?.micro ? field('revenus.micro.vl', `J’ai opté pour le ${g('vl', 'versement libératoire')} de l’impôt (Urssaf)`, { type: 'check', hint: 'Si vous ne savez pas, regardez vos déclarations Urssaf : l’impôt y est alors payé chaque mois ou trimestre.' }) : ''}
      ${sit('meuble', 'Location meublée de tourisme (bungalow…)')}
      ${d.situations?.meuble ? field('revenus.meuble.classe', `Mon meublé est-il ${g('meubleclasse', 'classé')} ?`, { type: 'select', kind: 'bool', options: [['', 'Je ne sais pas'], ['true', 'Oui, j’ai la décision de classement'], ['false', 'Non']], hint: 'Avec « Je ne sais pas », le calcul montre les deux cas. <button type="button" class="link" data-imp-go="impclasse">Comment faire classer mon meublé ?</button>' }) : ''}
      ${sit('foncier', 'Location vide (non meublée)')}${sit('placements', 'Dividendes, intérêts')}
    </section>
    ${ui.impDemo ? '' : `<div class="sec">Mes revenus dans Mon Budget</div><section class="card imp-form">
      <p class="tiny" style="margin:0">Chaque catégorie de revenus indique ce qu’elle représente pour les impôts. L’appli l’a devinée d’après le nom : corrigez si besoin. Le profil se coche ensuite tout seul.</p>
      ${catsRevenus().map(c => `<label class="f">${esc(c.name)}<select data-imp-nat="${esc(c.name)}">${NATURES.map(([k, t]) => `<option value="${k}" ${natures()[c.name] === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`).join('') || '<p class="tiny">Aucune catégorie de revenus.</p>'}
    </section>`}
    <div class="sec">Mes dépenses qui réduisent l’impôt</div><section class="card imp-form">
      ${(() => { const ch = DEP_LISTE.filter(([k]) => d.situations?.[k]); return ch.length ? `<ul class="imp-deps">${ch.map(([, t]) => `<li>${svg('check', 16)}<span>${t}</span></li>`).join('')}</ul>` : '<p class="tiny" style="margin:0">Aucune dépense choisie pour l’instant.</p>'; })()}
      <button type="button" class="btn ghost full" data-imp-act="depenses">${DEP_LISTE.some(([k]) => d.situations?.[k]) ? 'Modifier mes dépenses' : 'Choisir mes dépenses'}</button>
    </section>
    <div class="sec">Situation · ${g('demipart', 'demi-part')}</div><section class="card imp-form">
      ${montrerCombattant(d, couple) ? (couple ? field('foyer.caseS', 'Carte du combattant, l’un de nous a plus de 74 ans (case S)', { type: 'check' }) : field('foyer.caseW', 'Carte du combattant, plus de 74 ans (case W)', { type: 'check' })) : ''}
      ${field('foyer.caseP', 'Carte d’invalidité (case P)', { type: 'check' })}${couple ? field('foyer.caseF', 'Carte d’invalidité du conjoint (case F)', { type: 'check' }) : ''}
      ${couple ? '' : field('foyer.caseL', 'Je vis seul(e) et j’ai élevé seul(e) un enfant 5 ans (case L)', { type: 'check' })}
      ${couple ? '' : field('foyer.caseT', 'Parent isolé avec enfant à charge (case T)', { type: 'check' })}
      <p class="tiny" style="margin:4px 0 0">Une seule demi-part de ce type par personne seule, même si plusieurs situations y donnent droit.</p>
    </section>
    <button class="btn full" data-act="page" data-page="impdocs">Suivant : Mes documents</button></main>`;
};

/* ---------- Page : Mes documents ---------- */
PAGES.impdocs = function () {
  const d = cur(), list = docsList(d), recus = list.filter(x => d.docs?.[x.k]).length;
  return top('Mes documents', 'impots') + `<main class="imp">${banner()}
    <section class="card"><div class="head"><b>${recus} sur ${list.length} reçus</b><span class="tiny">D’après votre profil</span></div><div class="imp-bar"><i style="width:${list.length ? Math.round(recus / list.length * 100) : 0}%"></i></div></section>
    <div class="imp-docs">${list.map(x => { const lu = d.docs?.[x.k] && typeof d.docs[x.k] === 'object' ? d.docs[x.k] : null, lisible = LISIBLES[x.k];
      return `<div class="imp-doc"><span class="grow"><b>${esc(x.doc)}</b><span>${esc(x.org)}</span><span class="tiny">${esc(x.how)}</span>
        ${lu?.lu ? `<span class="imp-lu">✓ Lu le ${esc(lu.lu.split('-').reverse().join('/'))}${lu.resume ? ' · ' + esc(lu.resume) : ''}</span>` : ''}
        ${lisible ? `<label class="btn ghost imp-pdf"${ui.impDemo || ui.impSim ? ' aria-disabled="true"' : ''}><input type="file" accept="application/pdf,.pdf" data-imp-pdf="${x.k}" hidden ${ui.impDemo || ui.impSim ? 'disabled' : ''}>${lu?.lu ? 'Relire un PDF' : 'Importer le PDF'}</label>` : ''}</span>
        <label class="imp-recu"><input type="checkbox" data-imp-f="docs.${x.k}" ${d.docs?.[x.k] ? 'checked' : ''}>Reçu</label></div>`; }).join('')}</div>
    <p class="tiny" style="margin:8px 4px">Une seule connexion par an au site des impôts : télécharger l’avis et la déclaration. ${ui.impDemo || ui.impSim ? `L’import des PDF enregistre de vrais montants : il n’est pas possible pendant ${ui.impSim ? 'une simulation' : 'la démonstration'}. <button type="button" class="link" data-imp-act="${ui.impSim ? 'sim-off' : 'demo-off'}">${ui.impSim ? 'Quitter la simulation' : 'Quitter la démonstration'}</button> pour importer.` : 'Les attestations de retraite et de chômage et l’avis d’impôt peuvent être lus : touchez « Importer le PDF ». La lecture se fait sur cet appareil ; le PDF n’est pas gardé, seuls les montants que vous confirmez le sont.'}</p>
    <button class="btn full" data-act="page" data-page="impcalc">Suivant : Estimer mon impôt</button></main>`;
};

/* ---------- Lire les PDF des documents (sur l'appareil ; le PDF n'est jamais gardé) ----------
   Les montants trouvés sont proposés, l'utilisateur choisit et confirme ; rien n'est reporté sans son accord. */
/* Revenus déclarés lus sur l'avis : [champ, libellé, mots qui les annoncent] */
const AVIS_REV = [['pensions1AS', 'Pensions, retraites (1AS)', [[/pensions?|retraites?|rentes/, 5]]], ['salaires1AJ', 'Salaires (1AJ)', [[/salaires|traitements/, 5]]],
  ['chomage1AP', 'Chômage (1AP)', [[/chomage|allocations? d'aide/, 5]]], ['dividendes2DC', 'Dividendes (2DC)', [[/dividendes|revenus distribues/, 5]]], ['interets2TR', 'Intérêts (2TR)', [[/interets|produits de placement/, 5]]]];
const LISIBLES = { 'ret-base': 'retraite', 'ret-compl': 'retraite', chomage: 'chomage', avis: 'avis' };
const MT_RE = /(-?\d{1,3}(?:[ \u00a0\u202f.]\d{3})+(?:,\d{2})?|-?\d+(?:,\d{2})?)\s*(?:€|euros?\b)?/g;
const nombre = t => Number(String(t).replace(/[ \u00a0\u202f.]/g, '').replace(',', '.')) || 0;
function candidats(txt, motsBons, motsMauvais) {
  const out = [];
  for (const l of txt.split('\n')) {
    const n = normL(l); if (!/\d/.test(l) || motsMauvais.test(n)) continue;
    let score = 0; motsBons.forEach(([re, pts]) => { if (re.test(n)) score += pts; }); if (!score) continue;
    for (const m of l.matchAll(MT_RE)) { const v = nombre(m[1]); if (v >= 10 && !/^(19|20)\d\d$/.test(m[1].replace(/\D/g, ''))) out.push({ v, score, ligne: l.trim().slice(0, 90) }); }
  }
  const vu = new Set(); return out.sort((a, b) => b.score - a.score || b.v - a.v).filter(c => !vu.has(c.v) && vu.add(c.v)).slice(0, 6);
}
const normL = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function anneeDuDoc(txt) { const m = normL(txt).match(/(?:revenus?|annee|au titre de(?: l'annee)?)\s*(?:de\s*)?(20\d\d)/); return m ? m[1] : null; }
function lireDoc(k, txt) {
  if (LISIBLES[k] === 'avis') {
    const n = normL(txt), g = re => { const m = n.match(re); return m ? m[1] : null; };
    return { type: 'avis', an: g(/revenus (?:de )?(20\d\d)/), rfr: g(/revenu fiscal de reference[^\d]{0,40}(\d[\d \u00a0\u202f.]*\d)/), parts: g(/nombre de parts[^\d]{0,20}(\d+(?:[,.]\d+)?)/),
      impot: g(/(?:impot sur le revenu net|impot net|total de votre imposition nette|montant de votre impot|impot sur le revenu du)[^\d-]{0,60}(-?\d[\d \u00a0\u202f.]*(?:,\d\d)?)/),
      taux: g(/taux (?:personnalise |de prelevement a la source |de prelevement )[^%\d]{0,60}(\d+(?:[,.]\d+)?)\s*%/) || g(/taux[^%\d]{0,40}(\d+(?:[,.]\d+)?)\s*%/),
      revenus: Object.fromEntries(AVIS_REV.map(([k, , bons]) => [k, candidats(txt, bons, /abattement|deduction|deductible|10 ?%|csg|global|net imposable|revenu fiscal|imposition|impot|taux|prelevement/)[0]?.v || 0])) };
  }
  const bons = LISIBLES[k] === 'chomage' ? [[/imposable/, 5], [/a declarer|declare/, 4], [/montant|total/, 1], [/allocation|are\b/, 1]]
    : [[/net imposable|montant imposable/, 6], [/imposable/, 4], [/a declarer|declare a l'administration|montant declare/, 5], [/total|annuel|montant/, 1]];
  return { type: 'montant', an: anneeDuDoc(txt), cands: candidats(txt, bons, /brut|csg|crds|casa|prelevement a la source|retenue|taux|cotisation/) };
}
async function importerDoc(k, file) {
  if (!file) return;
  if (!window.__textePdf) { toast('Lecture des PDF indisponible.'); return; }
  toast('Lecture du PDF…', 2000);
  let txt = '';
  try { txt = await window.__textePdf(file); } catch (e) { console.error(e); toast('Ce PDF n’a pas pu être lu.', 3500); return; }
  if (!txt.trim()) { toast('Ce PDF n’a pas de texte lisible (copie masquée ou scannée) : cochez simplement « Reçu ».', 4500); return; }
  const r = lireDoc(k, txt), d = saved(), y = String(an()), couple = ['marie', 'pacse'].includes(d.foyer?.situation);
  const diffAn = r.type !== 'avis' && r.an && r.an !== y ? `<p class="imp-alerte">Ce document semble porter sur ${esc(r.an)}, alors que vous êtes sur l’année ${y}.</p>` : '';
  if (r.type === 'avis') {
    const champs = [['rfr', 'Revenu fiscal de référence (€)'], ['parts', 'Nombre de parts'], ['impot', 'Impôt sur le revenu (€)'], ['taux', 'Taux de prélèvement à la source (%)']];
    if (!champs.some(([c]) => r[c])) { toast('Aucun montant reconnu dans ce PDF : cochez « Reçu » et saisissez les montants à la main.', 4500); return; }
    openSheet('Avis d’impôt lu', `<div class="imp-lecture">${diffAn}<p class="tiny">Vérifiez et corrigez si besoin. Ces chiffres servent de repère « avis de l’an dernier » et pour le prélèvement à la source.</p>
      ${champs.map(([c, l]) => `<label class="f">${l}<input id="impAv-${c}" inputmode="decimal" value="${esc((r[c] || '').replace(/[ \u00a0\u202f]/g, ' ').trim())}" placeholder="non trouvé"></label>`).join('')}
      ${AVIS_REV.some(([k]) => r.revenus[k]) ? `<p class="f" style="margin-top:12px">Revenus déclarés${r.an ? ' pour ' + esc(r.an) : ''}, lus sur l’avis</p>
        ${AVIS_REV.filter(([k]) => r.revenus[k]).map(([k, l]) => `<label class="f">${l}<input id="impRv-${k}" inputmode="decimal" value="${Math.round(r.revenus[k])}"></label>`).join('')}
        <p class="tiny">Pour un couple, l’avis additionne les deux déclarants : corrigez ensuite la répartition (1AS / 1BS…).</p>
        ${r.an && r.an !== y ? `<label class="imp-chk"><input type="checkbox" id="impRvAn" checked><span>Remplir l’année ${esc(r.an)} avec ces montants, pour comparer</span></label>` : ''}
        <label class="imp-chk"><input type="checkbox" id="impRvDep"><span>Point de départ pour ${y} : mettre ces montants dans les cases encore vides (les montants suivis depuis vos opérations ou déjà saisis ne changent pas)</span></label>` : ''}</div>`,
      '<button type="button" class="btn ghost" style="flex:1" data-act="close">Annuler</button><button type="button" class="btn" style="flex:1" data-act="imp-avis-ok">Enregistrer</button>',
      { 'imp-avis-ok': () => { const v = c => document.getElementById('impAv-' + c).value.trim(), dd = saved();
          dd.avisPrecedent = { ...(dd.avisPrecedent || {}), rfr: nombre(v('rfr')) || undefined, parts: nombre(v('parts')) || undefined, impot: v('impot') ? nombre(v('impot')) : undefined, taux: v('taux') ? nombre(v('taux')) : undefined, an: r.an || undefined };
          if (v('taux')) { dd.pas ||= {}; dd.pas.taux = nombre(v('taux')); }
          const rv = Object.fromEntries(AVIS_REV.map(([k]) => [k, nombre(document.getElementById('impRv-' + k)?.value || 0)]).filter(([, x]) => x > 0));
          if (Object.keys(rv).length) dd.avisPrecedent.revenus = rv;
          const remplir = (yy, seulVides) => { let n = 0; yy.manuel ||= {}; const ops = fromOperations();
            for (const [k, x] of Object.entries(rv)) { const path = 'revenus.' + k, nat = Object.keys(SUIVI).find(z => SUIVI[z] === path);
              if (seulVides && (C.num(getP(yy, path)) > 0 || (nat && ops[nat] > 0 && !yy.manuel[path]))) continue;
              setP(yy, path, String(x)); yy.manuel[path] = true; n++; }
            return n; };
          let msg = [];
          if (r.an && r.an !== y && document.getElementById('impRvAn')?.checked) { const s2 = store(), neuve = !s2.annees[r.an]; if (neuve) s2.annees[r.an] = nouvelleAnnee(s2, r.an); const y2 = s2.annees[r.an];
            if (neuve && !Object.keys(y2.foyer || {}).length) { y2.foyer = JSON.parse(JSON.stringify(dd.foyer || {})); y2.situations = JSON.parse(JSON.stringify(dd.situations || {})); y2.reprisDe = y; }   // même profil que l'année affichée
            for (const [kk, vv] of Object.entries(blankAnnee())) if (!y2[kk] || typeof y2[kk] !== 'object') y2[kk] = vv;
            const n2 = remplir(y2, true); if (n2) msg.push(`${n2} montant${n2 > 1 ? 's' : ''} mis dans l’année ${r.an}`); }
          if (document.getElementById('impRvDep')?.checked) { const n3 = remplir(dd, true); msg.push(n3 ? `${n3} case${n3 > 1 ? 's' : ''} vide${n3 > 1 ? 's' : ''} remplie${n3 > 1 ? 's' : ''} pour ${y}` : `aucune case vide à remplir pour ${y}`); }
          dd.docs.avis = { recu: true, lu: today(), resume: [v('rfr') && 'RFR ' + eur(nombre(v('rfr'))), v('impot') && 'impôt ' + eur(nombre(v('impot'))), v('taux') && 'taux ' + String(nombre(v('taux'))).replace('.', ',') + ' %'].filter(Boolean).join(' · ') };
          save(); closeSheet(); toast('Avis d’impôt enregistré' + (msg.length ? ' : ' + msg.join(', ') : '') + '.', 4500); render(); } });
    return;
  }
  if (!r.cands.length) { toast('Aucun montant imposable reconnu dans ce PDF : cochez « Reçu » et saisissez le montant à la main.', 4500); return; }
  const nat = LISIBLES[k], qui = couple ? `<span class="f" style="margin-top:10px">Pour</span><div class="imp-seg"><label><input type="radio" name="impQui" value="1" checked> Vous</label><label><input type="radio" name="impQui" value="2"> Votre conjoint</label></div>` : '';
  openSheet('Montant lu dans le PDF', `<div class="imp-lecture">${diffAn}<p class="tiny">Choisissez le montant imposable de l’année (vérifiez sur le document) :</p>
    ${r.cands.map((c, i) => `<label class="imp-cand"><input type="radio" name="impCand" value="${c.v}" ${i ? '' : 'checked'}><span><b>${eur(c.v)}</b><span class="tiny">${esc(c.ligne)}</span></span></label>`).join('')}
    <label class="imp-cand"><input type="radio" name="impCand" value="autre"><span><b>Autre montant</b><input id="impAutre" inputmode="decimal" placeholder="Saisir le montant" style="margin-top:4px"></span></label>${qui}
    <p class="tiny">${nat === 'retraite' ? 'Retraite de base et complémentaire s’additionnent dans la case des pensions (1AS, ou 1BS pour le conjoint).' : 'Le montant va dans la case du chômage (1AP, ou 1BP pour le conjoint).'} Le montant suivi depuis vos opérations est alors remplacé par celui du document.</p></div>`,
    '<button type="button" class="btn ghost" style="flex:1" data-act="close">Annuler</button><button type="button" class="btn" style="flex:1" data-act="imp-doc-ok">Reporter</button>',
    { 'imp-doc-ok': () => {
        const sel = document.querySelector('input[name="impCand"]:checked')?.value, v = sel === 'autre' ? nombre(document.getElementById('impAutre').value) : Number(sel);
        if (!(v > 0)) { toast('Indiquez un montant.'); return; }
        const p = document.querySelector('input[name="impQui"]:checked')?.value || '1', dd = saved();
        dd.docs[k] = { recu: true, lu: today(), montant: v, pour: p, resume: eur(v) + (couple ? (p === '2' ? ' · conjoint' : ' · vous') : '') };
        const caseP = nat === 'retraite' ? (p === '2' ? 'revenus.pensions1BS' : 'revenus.pensions1AS') : (p === '2' ? 'revenus.chomage1BP' : 'revenus.chomage1AP');
        const total = nat === 'retraite' ? ['ret-base', 'ret-compl'].reduce((a, kk) => a + ((dd.docs[kk]?.pour || '1') === p && dd.docs[kk]?.montant ? dd.docs[kk].montant : 0), 0) : v;
        setP(dd, caseP, String(Math.round(total))); dd.manuel ||= {}; dd.manuel[caseP] = true;
        save(); closeSheet(); toast(`${eur(total)} reporté dans ${caseP.endsWith('S') ? 'les pensions' : 'le chômage'} (${caseP.slice(-3)}).`, 3500); render(); } });
}

/* ---------- Reprendre les montants des opérations (lecture seule) ---------- */
function fromOperations() {
  const y = String(an()), nat = natures(), tot = { retraite: 0, salaire: 0, cesu: 0, chomage: 0, rsa: 0, micro: 0, foncier: 0, placements: 0, airbnb: 0, booking: 0, direct: 0, aide: 0, dons: 0 };
  for (const t of state.transactions || []) {
    if (!t.date || t.date.slice(0, 4) !== y) continue;
    const grp = catByName(t.category)?.group, txt = `${t.category} ${t.subcategory || ''} ${t.label}`.toLowerCase(), k0 = t.type === 'income' ? nat[t.category] : '';
    if (k0 === 'meuble') { const k = /airbnb/.test(txt) ? 'airbnb' : /booking/.test(txt) ? 'booking' : 'direct'; tot[k] += t.amount; }
    else if (k0) tot[k0] += t.amount;
    else if (t.type === 'expense' && /domicile|m[ée]nage|jardin|cesu/.test(txt) && grp !== 'bungalow') tot.aide += t.amount;
    else if (t.type === 'expense' && /\bdons?\b|association/.test(txt)) tot.dons += t.amount;
  }
  for (const k in tot) tot[k] = Math.round(tot[k] / 100);
  return tot;
}

/* ---------- Suivi de l'année en cours : revenus repris de Mon Budget depuis janvier ----------
   À chaque ouverture, les revenus réguliers sont recalculés d'après les opérations de l'année.
   Un montant modifié à la main n'est plus touché (d.manuel) ; un bouton permet d'y revenir.
   La location n'est jamais reprise (Mon Budget garde le net, la déclaration demande le brut). */
const SUIVI = { retraite: 'revenus.pensions1AS', salaire: 'revenus.salaires1AJ', cesu: 'revenus.salPart1AA', chomage: 'revenus.chomage1AP', rsa: 'revenus.rsa', micro: 'revenus.micro.ca', foncier: 'revenus.foncier4BE' };
const SUIVI_PATHS = Object.values(SUIVI);
const suiviActif = () => an() === new Date().getFullYear() && !ui.impDemo && !ui.impSim;
function suivreOperations() {
  if (!suiviActif()) return;
  const d = saved(), t = fromOperations(); d.manuel ||= {}; d.autoVals ||= {}; let change = false;
  for (const [nat, path] of Object.entries(SUIVI)) {
    if (d.manuel[path]) continue;
    const v = getP(d, path), last = d.autoVals[path], nv = t[nat] > 0 ? t[nat] : '';
    if (v !== undefined && v !== null && v !== '' && String(v) !== String(last ?? '') && String(v) !== String(nv)) { d.manuel[path] = true; change = true; continue; }   // saisi avant le suivi : on le garde
    if (String(v ?? '') !== String(nv)) { setP(d, path, nv); change = true; }
    if (String(last ?? '') !== String(nv)) { d.autoVals[path] = nv; change = true; }
  }
  if (change) save();
}
function suiviHint(path) {
  if (!SUIVI_PATHS.includes(path) || !suiviActif()) return '';
  const d = saved(), nat = Object.keys(SUIVI).find(k => SUIVI[k] === path);
  if (d.manuel?.[path]) { const t = fromOperations()[nat]; return `Montant saisi à la main.${t > 0 ? ` <button type="button" class="link" data-imp-act="resuivre" data-imp-path="${path}">Reprendre Mon Budget (${eur(t)})</button>` : ''}`; }
  return `Repris de Mon Budget : opérations depuis le 1er janvier, mis à jour à chaque saisie.`;
}

/* Recettes du meublé des deux années précédentes : reprises des montants saisis dans le module pour ces années,
   une seule fois par case (une case vidée à la main reste vide). */
function remplirAnterieures() {
  if (ui.impDemo || ui.impSim) return;
  const st = store(), d = saved(), m = d.revenus.meuble ||= {}; d.antRempli ||= {}; let change = false;
  [['recettesN1', 1], ['recettesN2', 2]].forEach(([k, n]) => {
    if (d.antRempli[k] || String(m[k] ?? '') !== '') return;
    const pm = st.annees?.[String(an() - n)]?.revenus?.meuble, t = pm ? C.num(pm.airbnb) + C.num(pm.booking) + C.num(pm.direct) : 0;
    if (t > 0) { m[k] = Math.round(t); d.antRempli[k] = an() - n; change = true; }
  });
  if (change) save();
}

/* ---------- Estimation en cours d'année : projection sur 12 mois (année en cours seulement) ----------
   Les revenus réguliers et le prélèvement à la source sont ramenés à 12 mois ; la location reçoit les
   réservations prévues, saisies à la main ; les dépenses et les placements restent ceux saisis.
   « Ce que je recopie » n'utilise jamais la projection. */
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const projPossible = () => an() === new Date().getFullYear();
const projMois = d => { const v = Math.floor(C.num(d.projection?.mois)); return v >= 1 && v <= 12 ? v : Math.max(1, new Date().getMonth()); };
const projJanvier = () => projPossible() && new Date().getMonth() === 0;
const projActive = d => projPossible() && !projJanvier() && d.projection?.on === true;
function projeter(e, d) {
  const f = 12 / projMois(d), x = v => (C.num(v) ? Math.round(C.num(v) * f) : v);
  const rev = { ...e.revenus }, pas = { ...(e.pas || {}) };
  ['pensions1AS', 'pensions1BS', 'salaires1AJ', 'salaires1BJ', 'fraisReels1AK', 'fraisReels1BK', 'salPart1AA', 'salPart1BA', 'chomage1AP', 'chomage1BP', 'rsa', 'foncier4BE'].forEach(k => { if (k in rev) rev[k] = x(rev[k]); });
  if (rev.micro) rev.micro = { ...rev.micro, ca: x(rev.micro.ca) };
  if (rev.meuble) rev.meuble = { ...rev.meuble, prevu: C.num(d.projection?.prevu) };
  ['retenue8HV', 'acomptes8HW'].forEach(k => { pas[k] = x(pas[k]); });
  return { ...e, revenus: rev, pas };
}
const entreeCalc = d => (projActive(d) ? projeter(entreeDe(d), d) : entreeDe(d));
function projCarte(d) {
  if (!projPossible()) return '';
  if (projJanvier()) return `<div class="sec">Estimation en cours d’année</div><section class="card"><p class="tiny" style="margin:0">Pas encore de mois complet : la projection sera utile à partir de février.</p></section>`;
  const on = projActive(d), mo = projMois(d), m = d.revenus?.meuble || {}, s = d.situations || {};
  if (on && !d.projection.mois) d.projection.mois = String(mo);   // le choix affiché = celui utilisé
  const reste = 12 - mo, n1 = C.num(m.recettesN1);
  return `<div class="sec">Estimation en cours d’année</div><section class="card imp-form">
    ${field('projection.on', `Projeter sur toute l’année ${an()}`, { type: 'check', hint: 'Pour estimer l’impôt avant la fin de l’année : les montants saisis sont complétés jusqu’au 31 décembre.' })}
    ${on ? `${field('projection.mois', 'Mes montants vont jusqu’à fin', { type: 'select', options: MOIS.map((t, i) => [String(i + 1), t]) })}
      <p class="tiny" style="margin:0">Retraite, salaire, chômage et auto-entreprise sont ramenés à 12 mois (× ${String(Math.round(12 / mo * 100) / 100).replace('.', ',')}), comme le prélèvement à la source. Les dépenses et les placements restent ceux saisis.</p>
      ${s.meuble && reste > 0 ? field('projection.prevu', `Location : réservations prévues d’ici le 31 décembre (brut)`, { hint: `Le prix total des séjours déjà réservés ou attendus après fin ${MOIS[mo - 1]}.${n1 ? ` <button type="button" class="link" data-imp-act="proj-n1">Estimer d’après ${an() - 1}</button> (${eur(Math.round(n1 * reste / 12))} : ${reste} mois sur 12 de ${eur(n1)}, sans tenir compte des saisons)` : ''}` }) : ''}` : ''}
  </section>`;
}

/* ---------- « Où trouver ce montant ? » : pas à pas Airbnb, Booking, direct (sources : aide Airbnb, aide partenaires Booking) ---------- */
function ouTrouver(k) {
  const y = an(), e = (n, t) => `<div class="imp-step-x"><span class="imp-num">${n}</span><div><p style="margin:0;color:var(--ink);font-size:15px">${t}</p></div></div>`;
  const avert = '<p class="imp-txt">Les plateformes changent parfois le nom de leurs menus. Si un nom ne correspond pas, cherchez « revenus » ou « relevés » dans leur centre d’aide.</p>';
  const P = {
    airbnb: ['Airbnb : trouver le brut', [
      'Sur un ordinateur de préférence, connectez-vous à airbnb.fr avec le compte hôte du bungalow.',
      'Cliquez sur <b>Menu</b> (en haut à droite), puis sur <b>Revenus</b>.',
      `Choisissez <b>Payés</b>, puis filtrez : dates du <b>1er janvier au 31 décembre ${y}</b>, et l’annonce du bungalow.`,
      'Relevez le total des <b>revenus bruts</b> : c’est ce que les voyageurs ont payé pour le logement, ménage compris, <b>avant</b> les frais de service d’Airbnb. Ne prenez pas le « total net » versé sur le compte.',
      'Si une ligne <b>Ajustements</b> ou <b>Régularisations</b> apparaît (annulation, remboursement), tenez-en compte et gardez une trace.',
      'Pour garder un justificatif : <b>Exporter CSV</b> sur la même page, ou <b>Rapports</b> › <b>Créer un rapport</b> › <b>Obtenir le rapport PDF</b>.',
      'En janvier, Airbnb envoie aussi un e-mail avec les revenus bruts transmis aux impôts : comparez avec votre montant.'
    ], 'La taxe de séjour collectée par Airbnb pour la commune n’est pas une recette : elle ne se déclare pas.'],
    booking: ['Booking : trouver le brut', [
      'Sur un ordinateur de préférence, connectez-vous à l’extranet Booking (admin.booking.com). Un code de vérification est envoyé par SMS ou dans l’application Pulse.',
      'Ouvrez l’onglet <b>Finances</b>, puis <b>Relevés de réservation</b>.',
      `Ouvrez ou téléchargez les relevés de <b>chaque mois de ${y}</b>.`,
      'Additionnez le <b>montant total</b> des séjours : le prix payé par le voyageur, ménage compris, <b>avant</b> la commission de Booking. Ne prenez pas le montant versé sur le compte après commission.',
      'Ne comptez pas les réservations annulées sans paiement. La commission apparaît à part, dans <b>Finances</b> › <b>Factures</b> : elle ne se déduit pas.',
      'Gardez les relevés téléchargés comme justificatif.'
    ], 'La taxe de séjour n’est pas une recette : si elle figure dans le total, retirez-la.'],
    direct: ['En direct : trouver le total', [
      'Rassemblez les contrats de location et les reçus des séjours en direct de l’année.',
      `Additionnez tout ce que les voyageurs ont payé du 1er janvier au 31 décembre ${y} : nuits, ménage et autres frais.`,
      'Sans plateforme, il n’y a pas de commission : le brut est le montant encaissé.',
      'Si le prix affiché inclut la taxe de séjour, gardez le prix tout compris : la part de taxe s’indique dans la case juste en dessous, et l’appli la retire.'
    ], 'La taxe de séjour revient à la commune : ce n’est pas une recette.'],
  }[k];
  if (!P) return;
  let extra = '';
  if (k === 'direct') { const t = fromOperations().direct; if (t > 0) extra = `<p class="imp-note">Dans Mon Budget, les recettes du bungalow de ${y} qui ne citent ni Airbnb ni Booking totalisent <b>${eur(t)}</b>. Si elles correspondent bien aux séjours en direct, sans retenue, vous pouvez recopier ce montant.</p>`; }
  openSheet(P[0], P[1].map((t, i) => e(i + 1, t)).join('') + (P[2] ? `<p class="imp-txt"><b>À savoir :</b> ${P[2]}</p>` : '') + extra + avert,
    '<button type="button" class="btn full" data-act="close">J’ai compris</button>');
}

/* ---------- Page : Estimer mon impôt ---------- */
/* Dépenses qui réduisent l'impôt : choisies dans une fenêtre. Un montant ne compte que si sa dépense est choisie
   (les montants d'une dépense décochée restent enregistrés, ils ne sont simplement plus comptés). */
const DEPENSES = [
  ['À la maison', [
    ['aideDom', 'Je paie une aide à domicile', 'Ménage, jardinage, aide aux personnes, garde d’enfant chez moi. Crédit d’impôt de 50 %.', ['reductions', 'aideDom7DB', 'aideDom7DR', 'premiereAnnee7DQ', 'invalide7DG']],
    ['ehpad', 'Hébergement en établissement (EHPAD)', 'Pour vous ou un membre du foyer : réduction de 25 %. Aider un parent qui ne vit pas chez vous relève de la pension alimentaire.', ['reductions', 'ehpad7CD', 'ehpad7CE']]]],
  ['Dons et cotisations', [
    ['dons', 'Dons aux associations', 'Réduction de 66 %, ou 75 % pour l’aide aux personnes en difficulté.', ['reductions', 'dons7UD', 'dons7UQ', 'dons7UF']],
    ['syndicat', 'Cotisations syndicales', 'Salariés et retraités. Crédit de 66 %, remboursé même sans impôt à payer.', ['reductions', 'syndic7AC', 'syndic7AE']]]],
  ['Enfants', [
    ['garde', 'Garde d’un enfant de moins de 6 ans hors de chez moi', 'Crèche, assistante maternelle, centre de loisirs. Crédit de 50 %, jusqu’à 3 500 € par enfant.', ['reductions', 'garde7GA', 'gardeNb'], 'enfants'],
    ['scolarite', 'Enfants au collège, au lycée ou dans le supérieur', '61 €, 153 € ou 183 € par enfant. Aucun justificatif à fournir.', ['reductions', 'scolCollege7EA', 'scolLycee7EC', 'scolSup7EF'], 'enfants']]],
  ['Autres', [
    ['pensionAlim', 'Pension alimentaire versée', 'À un enfant majeur, à un parent dans le besoin, ou après un divorce. Elle se retire du revenu.', ['charges', 'pensionAlim6GU']],
    ['per', 'Versements sur un plan d’épargne retraite (PER)', 'Ils se retirent du revenu, dans la limite du plafond indiqué sur l’avis d’impôt.', ['charges', 'per6NS', 'per6NT', 'plafondPer1', 'plafondPer2']]]]
];
const DEP_LISTE = DEPENSES.flatMap(([, l]) => l);
/* Revenus : même règle. Un revenu décoché dans le profil n'est plus compté ; son montant reste enregistré. */
const REVENUS_SIT = { retraite: ['pensions1AS', 'pensions1BS'], salaires: ['salaires1AJ', 'salaires1BJ', 'fraisReels1AK', 'fraisReels1BK', 'salPart1AA', 'salPart1BA'],
  chomage: ['chomage1AP', 'chomage1BP'], rsa: ['rsa'], micro: ['micro'], meuble: ['meuble'], foncier: ['foncier4BE'], placements: ['dividendes2DC', 'interets2TR', 'option2OP', 'pfuDeja2CK'] };
const entreeDe = d => {
  const s = d.situations || {}, red = { ...(d.reductions || {}) }, ch = { ...(d.charges || {}) }, rev = { ...(d.revenus || {}) };
  DEP_LISTE.forEach(([k, , , [bloc, ...champs]]) => { if (!s[k]) champs.forEach(c => { delete (bloc === 'charges' ? ch : red)[c]; }); });
  Object.entries(REVENUS_SIT).forEach(([k, champs]) => { if (!s[k]) champs.forEach(c => { delete rev[c]; }); });
  /* Exception d'un an (loi de finances 2027, art. 7) : foyer déjà retraité et moins de 61 € d'impôt sur les revenus de l'année d'avant,
     d'après l'avis enregistré. Un avis d'une autre année ne compte pas. */
  const av = d.avisPrecedent || {}, connu = av.impot !== undefined && av.impot !== '' && (!av.an || Number(av.an) === an() - 1);
  const retraiteAvant = !av.revenus || C.num(av.revenus.pensions1AS) + C.num(av.revenus.pensions1BS) > 0;
  const exceptionPensions = connu && C.num(av.impot) < 61 && retraiteAvant;
  return { foyer: d.foyer, revenus: rev, charges: ch, reductions: red, pas: d.pas, exceptionPensions };
};
function depensesSheet() {
  const d = cur(), s = d.situations || {}, enfants = C.num(d.foyer?.enfants) > 0;
  const body = DEPENSES.map(([titre, l]) => {
    const vis = l.filter(([k, , , , cond]) => cond !== 'enfants' || enfants || s[k]);
    return vis.length ? `<div class="sec" style="margin:4px 0 -4px">${titre}</div>${vis.map(([k, t, x]) => `<label class="imp-chk imp-dep"><input type="checkbox" name="dep-${k}" ${s[k] ? 'checked' : ''}><span>${t}<span class="tiny" style="display:block;font-weight:500">${x}</span></span></label>`).join('')}` : '';
  }).join('') + (enfants ? '' : '<p class="imp-txt">La garde d’enfant et la scolarité s’affichent si vous indiquez des enfants à charge dans le profil.</p>');
  const foot = `<button type="button" class="btn ghost" style="flex:1" data-act="close">Annuler</button><button type="button" class="btn" style="flex:1" data-act="imp-dep-ok">Valider</button>`;
  openSheet('Mes dépenses qui réduisent l’impôt', `<p class="imp-txt">Cochez ce que vous avez payé dans l’année. Les montants se remplissent ensuite dans « Estimer mon impôt ».</p>${body}`, foot, {
    'imp-dep-ok': () => {
      const f = sf(), cible = cur(); cible.situations ||= {};
      DEP_LISTE.forEach(([k]) => { const el = f.elements['dep-' + k]; if (el) cible.situations[k] = el.checked; });
      persist(); closeSheet(); render();
      toast(ui.impDemo || ui.impSim ? 'Choix appliqués à l’essai, rien n’est enregistré.' : 'Dépenses enregistrées.');
    }
  });
}
function resultCard(r, titre) {
  return `<section class="imp-res"><span>${titre}</span><b>${esc(r.soldeTexte)}</b><span>Impôt sur le revenu ${eurS(r.impotNet)}${r.ps ? ` · ${g('ps', 'prélèvements sociaux')} ${eur(r.ps)}` : ''} · ${g('tmi', 'taux marginal')} ${Math.round(r.tmi * 100)} %</span></section>`;
}
PAGES.impcalc = function () {
  autoConfig(saved()); suivreOperations(); remplirAnterieures();
  const d = cur(), s = d.situations || {}, couple = ['marie', 'pacse'].includes(d.foyer?.situation), m = d.revenus?.meuble || {};
  const E = entreeCalc(d), mm = E.revenus.meuble || {}, proj = projActive(d);
  const r = C.calculer(E, an());
  const inconnu = s.meuble && (m.classe == null || m.classe === '');
  const cmp = inconnu ? [true, false].map(c => C.calculer({ ...E, revenus: { ...E.revenus, meuble: { ...mm, classe: c } } }, an())) : null;
  /* « Et si… ? » : le résultat sans une source de location (direct, Airbnb, Booking), pour décider de la garder */
  const sansSource = [['direct', 'Sans la location en direct', 'Le direct rapporte'], ['airbnb', 'Sans Airbnb', 'Airbnb rapporte'], ['booking', 'Sans Booking', 'Booking rapporte']]
    .filter(([k]) => s.meuble && C.num(m[k]) > 0)
    .map(([k, titre, phrase]) => ({ k, titre, phrase, r: C.calculer({ ...E, revenus: { ...E.revenus, meuble: { ...mm, [k]: 0 } } }, an()) }));
  const siClasse = s.meuble && m.classe === false && r.recettesMeuble > 0 ? C.calculer({ ...E, revenus: { ...E.revenus, meuble: { ...mm, classe: true } } }, an()) : null;
  const e0 = E, plusDons = C.calculer({ ...e0, reductions: { ...e0.reductions, dons7UF: C.num(e0.reductions.dons7UF) + 200 } }, an());
  const lvl = { erreur: 'Erreur', attention: 'À vérifier', conseil: 'Piste', info: 'Info' };
  return top('Estimer mon impôt', 'impots') + `<main class="imp">${banner()}${noteNaissance(d)}
    ${resultCard(r, `${proj ? `Estimation sur toute l’année ${an()} (montants jusqu’à fin ${MOIS[projMois(d) - 1]})` : `Revenus ${an()}`}${r.provisoire ? ' · règles ' + r.reglesDe + ' provisoires' : r.statut ? ' · ' + r.statut : ''} · ${String(r.parts).replace('.', ',')} part${r.parts > 1 ? 's' : ''}`)}
    ${d.avisPrecedent?.impot ? `<p class="tiny" style="margin:6px 4px">Avis de l’an dernier : ${eur(d.avisPrecedent.impot)} d’impôt · ${g('rfr', 'revenu fiscal de référence')} ${eur(d.avisPrecedent.rfr)}</p>` : ''}
    ${!ui.impDemo && !ui.impSim ? `<div class="imp-row2"><button class="btn ghost" data-imp-act="sim-on">Faire une simulation</button><button class="btn ghost" data-imp-act="prefill">Reprendre mes opérations</button></div>` : ''}
    <div class="sec">Mes montants de l’année</div><section class="card imp-form">
      ${s.retraite ? field('revenus.pensions1AS', 'Retraites et pensions (1AS)') + (couple ? field('revenus.pensions1BS', 'Retraites du conjoint (1BS)') : '') : ''}
      ${s.salaires ? field('revenus.salaires1AJ', 'Salaires (1AJ)') + field('revenus.fraisReels1AK', 'Frais réels, si plus avantageux (1AK)') + (couple ? field('revenus.salaires1BJ', 'Salaires du conjoint (1BJ)') : '') : ''}
      ${s.chomage ? field('revenus.chomage1AP', 'Allocations chômage (1AP)', { hint: 'Pré-rempli par les impôts : comparez avec l’attestation France Travail.' }) : ''}
      ${s.salaires ? field('revenus.salPart1AA', 'Salaires de particuliers employeurs, CESU (1AA)') : ''}
      ${s.micro ? field('revenus.micro.ca', `Auto-entreprise : chiffre d’affaires de l’année (${d.revenus?.micro?.vl === true ? '5TB' : '5KP'})`, { hint: 'Le total déclaré à l’Urssaf, avant toute déduction.' }) : ''}
      ${s.rsa ? field('revenus.rsa', 'RSA, prime d’activité (pour information)', { hint: 'Non imposables : ce montant n’entre pas dans le calcul.' }) : ''}
      ${s.foncier ? field('revenus.foncier4BE', 'Location vide : loyers (4BE)') : ''}
      ${s.placements ? field('revenus.dividendes2DC', 'Dividendes (2DC)') + field('revenus.interets2TR', 'Intérêts (2TR)') + field('revenus.pfuDeja2CK', 'Acompte de 12,8 % déjà prélevé par la banque (2CK)') + field('revenus.option2OP', `Imposer au barème plutôt qu’au ${g('pfu', 'taux de 12,8 %')} (2OP)`, { type: 'check' }) : ''}
      ${!s.retraite && !s.salaires && !s.chomage && !s.micro && !s.rsa && !s.foncier && !s.placements ? `<p class="tiny" style="margin:0">${s.meuble ? 'Seule la location est cochée dans « Mon profil » : ses montants sont juste en dessous.' : 'Cochez vos revenus dans « Mon profil ».'}</p>` : ''}
    </section>
    ${s.meuble ? `<div class="sec">Location meublée · ${g('brut', 'recettes brutes')}</div><section class="card imp-form">
      <p class="tiny" style="margin:0"><b>À saisir à la main</b> : Mon Budget garde ce qui a été versé (le ${g('net', 'net')}), alors que la déclaration demande le ${g('brut', 'brut')}. « Reprendre mes opérations » ne remplit pas ces cases.</p>${field('revenus.meuble.airbnb', 'Airbnb : brut du récapitulatif annuel', { hint: '<button type="button" class="link" data-imp-act="ou" data-imp-ou="airbnb">Où trouver ce montant ?</button>' })}${field('revenus.meuble.booking', 'Booking : brut du récapitulatif annuel', { hint: '<button type="button" class="link" data-imp-act="ou" data-imp-ou="booking">Où trouver ce montant ?</button>' })}${field('revenus.meuble.direct', 'En direct : total payé par les voyageurs', { hint: 'Tout ce que les voyageurs en direct ont payé dans l’année, ménage compris (et taxe de séjour, si le prix l’inclut). <button type="button" class="link" data-imp-act="ou" data-imp-ou="direct">Où trouver ce montant ?</button>' })}${C.num(m.direct) > 0 ? field('revenus.meuble.taxeDirect', 'Dont taxe de séjour comprise dans ce prix', { hint: `Encaissée pour la commune : elle ne se déclare pas et sera retirée. <button type="button" class="link" data-imp-act="ts-estimer">Estimer à ${tauxTS(d)} % : ${eur(estimTS(d))}</button> (voyageurs tous majeurs ; avec des enfants, la taxe est plus faible) · <button type="button" class="link" data-imp-go="imptaxe">La taxe de séjour, comment ça marche ?</button>` }) : ''}
      <p class="tiny" style="margin:0">On déclare le brut (ménage compris), pas le ${g('net', 'net versé')}. Case ${g('5ng', m.classe === true ? '5NG' : m.classe === false ? '5NH' : '5NG ou 5NH')}, ${g('microbic', 'régime micro-BIC')}.</p>
      ${r.plafondMeuble ? `<div class="imp-bar"><i style="width:${Math.min(100, Math.round(r.recettesMeuble / r.plafondMeuble * 100))}%"></i></div><p class="tiny" style="margin:0">${eur(r.recettesMeuble)} sur ${eur(r.plafondMeuble)} (plafond du régime simple)</p>` : ''}
      ${r.plafondMeuble && (r.recettesMeuble > r.plafondMeuble * 0.8 || String(m.recettesN1 ?? '') !== '' || String(m.recettesN2 ?? '') !== '') ? `<p class="tiny" style="margin:4px 0 0"><b>Le régime simple ne s’arrête qu’après deux années de suite au-dessus du plafond</b> (ensuite, c’est le ${g('regimereel', 'régime réel')} ; en cas de doute, le ${g('sie', 'SIE')} répond gratuitement). Indiquez les recettes brutes des années précédentes (toutes plateformes) pour le vérifier :</p>${field('revenus.meuble.recettesN1', `Recettes brutes de ${an() - 1}`, { ph: '', hint: saved().antRempli?.recettesN1 ? `Reprises de vos montants ${an() - 1} dans ce module.` : '' })}${field('revenus.meuble.recettesN2', `Recettes brutes de ${an() - 2}`, { ph: '', hint: saved().antRempli?.recettesN2 ? `Reprises de vos montants ${an() - 2} dans ce module.` : '' })}` : ''}
      ${m.classe !== true ? `<button type="button" class="btn ghost full" data-imp-go="impclasse">Comment faire classer mon meublé ?</button>` : ''}
    </section>` : ''}
    ${DEP_LISTE.some(([k]) => s[k]) ? `<div class="sec">Dépenses qui réduisent l’impôt</div><section class="card imp-form">
      ${s.aideDom ? field('reductions.aideDom7DB', `Aide à domicile payée (7DB) · ${g('credit', 'crédit d’impôt')}`) + field('reductions.aideDom7DR', 'Aides reçues pour l’aide à domicile (7DR)') + field('reductions.premiereAnnee7DQ', 'Première année d’emploi à domicile (7DQ)', { type: 'check' }) : ''}
      ${s.dons ? field('reductions.dons7UD', 'Dons aux personnes en difficulté, 1er janv. au 13 oct. (7UD)') + field('reductions.dons7UQ', 'Dons aux personnes en difficulté, à partir du 14 oct. (7UQ)') + field('reductions.dons7UF', `Autres dons (7UF) · ${g('reduction', 'réduction d’impôt')}`) : ''}
      ${s.ehpad ? field('reductions.ehpad7CD', 'Frais d’hébergement en établissement (7CD)') : ''}
      ${s.syndicat ? field('reductions.syndic7AC', `Cotisations syndicales${couple ? ', déclarant 1' : ''} (7AC) · ${g('credit', 'crédit d’impôt')}`, { hint: 'Le total de l’année, sur l’attestation du syndicat.' }) + (couple ? field('reductions.syndic7AE', 'Cotisations syndicales, conjoint (7AE)') : '') : ''}
      ${s.garde ? field('reductions.garde7GA', 'Frais de garde hors de chez moi (7GA)', { hint: 'Après déduction des aides de la CAF (complément de libre choix du mode de garde).' }) + field('reductions.gardeNb', 'Nombre d’enfants gardés', { ph: '1' }) : ''}
      ${s.scolarite ? field('reductions.scolCollege7EA', 'Enfants au collège (7EA)', { ph: '0' }) + field('reductions.scolLycee7EC', 'Enfants au lycée (7EC)', { ph: '0' }) + field('reductions.scolSup7EF', 'Enfants dans le supérieur (7EF)', { ph: '0' }) : ''}
      ${s.pensionAlim ? field('charges.pensionAlim6GU', 'Pension alimentaire versée (6GU)', { hint: 'Montant versé dans l’année. Pour un enfant majeur, il existe un plafond par enfant.' }) : ''}
      ${s.per ? field('charges.per6NS', `Versements sur un PER${couple ? ', déclarant 1' : ''} (6NS)`) + field('charges.plafondPer1', 'Plafond indiqué sur l’avis d’impôt', { ph: '4637', hint: 'Rubrique « Plafond épargne retraite » de l’avis. Sans avis : 4 637 € pour les versements de 2025.' }) + (couple ? field('charges.per6NT', 'Versements sur un PER, conjoint (6NT)') + field('charges.plafondPer2', 'Plafond du conjoint (avis d’impôt)', { ph: '4637' }) : '') : ''}
    </section>` : ''}
    <div class="sec">${g('pas', 'Prélèvement à la source')} déjà payé</div><section class="card imp-form">
      ${field('pas.retenue8HV', 'Retenue sur la retraite ou le salaire (8HV)', { hint: 'Elle figure sur l’attestation de la caisse ou de l’employeur.' })}${field('pas.acomptes8HW', 'Acomptes payés (8HW)')}${field('pas.avance8EA', 'Avance reçue en janvier (8EA)')}
      <p class="tiny" style="margin:0">Une question sur le prélèvement, le taux ou l’avis d’impôt : le ${g('sip', 'SIP')}, par la messagerie de l’espace particulier.</p>
    </section>
    ${projCarte(d)}
    <div class="sec">Le calcul, étape par étape${proj ? ' (projection)' : ''}</div>
    <section class="card imp-lines">${r.lignes.map(l => `<div class="imp-line ${l.total ? 'tot' : ''} ${l.montant < 0 ? 'imp-minus' : ''}"><span>${esc(l.libelle)}${l.note ? `<span class="tiny${l.alerte ? ' imp-alerte' : ''}" style="display:block">${esc(l.note)}</span>` : ''}</span><b>${l.cle === 'parts' ? String(l.montant).replace('.', ',') : eurS(l.montant)}</b></div>`).join('')}</section>
    <div class="sec">Vérification et audit</div>
    <section class="card imp-audit">${r.alertes.length ? r.alertes.map(a => `<p class="imp-al ${a.niveau}"><b>${lvl[a.niveau] || 'Info'}</b> ${esc(a.texte)}</p>`).join('') : '<p class="tiny" style="margin:0">Aucune incohérence détectée.</p>'}</section>
    <div class="sec">Et si… ?</div><section class="card imp-whatif">
      ${cmp ? `<div class="imp-cmp"><div><span>Classé (5NG, 50 %)</span><b>${esc(cmp[0].soldeTexte)}</b></div><div><span>Non classé (5NH, 30 %)</span><b>${esc(cmp[1].soldeTexte)}</b></div></div><p class="tiny" style="margin:6px 0 10px">Différence : ${eur(Math.abs(cmp[1].solde - cmp[0].solde))} par an. Vérifiez la décision de classement, puis répondez dans « Mon profil ».</p>` : ''}
      ${siClasse ? `<div class="imp-line"><span>Si le meublé était classé (simulation seulement)</span><b>${esc(siClasse.soldeTexte)}</b></div><p class="tiny" style="margin:0 0 8px">Le classement ferait environ ${eur(Math.max(0, r.solde - siClasse.solde))} de moins par an, à comparer au prix de la visite (valable 5 ans). <button type="button" class="link" data-imp-go="impclasse">Comment faire classer ›</button></p>` : ''}
      ${sansSource.map(x => `<div class="imp-line"><span>${x.titre} (simulation seulement)</span><b>${esc(x.r.soldeTexte)}</b></div><p class="tiny" style="margin:0 0 8px">${x.phrase} ${eur(m[x.k])} de recettes${x.k === 'direct' ? '' : ' brutes'} et ajoute environ ${eur(Math.max(0, r.solde - x.r.solde))} d’impôt et de prélèvements.</p>`).join('')}
      <div class="imp-line"><span>200 € de dons en plus (7UF)</span><b>${eurS(plusDons.solde - r.solde)}</b></div>
      ${r.comparaisonRCM ? `<div class="imp-line"><span>${r.comparaisonRCM.option ? 'Sans' : 'Avec'} l’option 2OP</span><b>${eurS(r.comparaisonRCM.autre - r.comparaisonRCM.actuel)}</b></div>` : ''}
    </section>
    <a class="btn ghost full" href="https://simulateur-ir-ifi.impots.gouv.fr/" target="_blank" rel="noopener">Vérifier sur le simulateur officiel ↗</a>
    <button class="btn full" data-act="page" data-page="imprecap" style="margin-top:10px">Suivant : Ce que je recopie</button></main>`;
};

/* ---------- Page : Ce que je recopie ---------- */
function recapHTML(d, r, forPrint) {
  const cs = C.cases(entreeDe(d)), by = {};
  cs.forEach(x => (by[x.formulaire] ||= []).push(x));
  const rows = Object.entries(by).map(([f, xs]) => `<h2>${f === '2042' ? 'Déclaration principale (2042)' : f === '2042 C PRO' ? 'Déclaration complémentaire (2042 C PRO)' : 'Réductions et crédits (2042 RICI)'}</h2>
    <table class="${forPrint ? 'pr-t' : 't imp-t'}"><tr><th>Case</th><th>Ce que c’est</th><th class="n">À reporter</th></tr>${xs.map(x => `<tr><td><b>${x.case}</b></td><td>${esc(x.libelle)}</td><td class="n">${typeof x.valeur === 'number' ? eur(x.valeur) : 'cocher'}</td></tr>`).join('')}</table>`).join('');
  return rows || '<p class="empty">Rien à reporter pour l’instant : remplissez les étapes précédentes.</p>';
}
PAGES.imprecap = function () {
  suivreOperations();
  const d = cur(), r = C.calculer(entreeDe(d), an());
  return top('Ce que je recopie', 'impots') + `<main class="imp">${banner()}${noteNaissance(d)}${projActive(d) ? '<p class="imp-note warn">Ici, les cases reprennent les montants saisis, sans la projection sur l’année : à la déclaration, on recopie les montants réels.</p>' : ''}
    ${resultCard(r, `Estimation · revenus ${an()}`)}
    <section class="card imp-recap">${recapHTML(d, r, false)}</section>
    <p class="tiny" style="margin:8px 4px">Les cases sont celles de la déclaration des revenus 2025. Vérifiez les formulaires de l’année avant de recopier. Les montants pré-remplis par les impôts sont à comparer, pas à retaper.</p>
    <button class="btn full" data-imp-act="print">${svg('print', 18)} Imprimer ou enregistrer en PDF</button></main>`;
};

/* ---------- Page : Glossaire ---------- */
PAGES.impgloss = function () {
  const q = (ui.impGlossQ || '').toLowerCase();
  const items = Object.entries(GLOSS).sort((a, b) => a[1][0].localeCompare(b[1][0], 'fr')).filter(([, [t, x]]) => !q || (t + ' ' + x).toLowerCase().includes(q));
  return top('Glossaire', 'impots') + `<main class="imp">
    <label class="f"><span class="tiny">Les mots des impôts et de la location, expliqués simplement.</span><input type="search" data-imp-gq placeholder="Chercher un mot…" value="${esc(ui.impGlossQ || '')}"></label>
    <div class="imp-docs" style="margin-top:10px">${items.map(([, [t, x]]) => `<div class="imp-doc"><span class="grow"><b>${esc(t)}</b><span>${esc(x)}</span></span></div>`).join('') || '<p class="empty">Aucun mot trouvé.</p>'}</div></main>`;
};

/* ---------- Bulle du glossaire ---------- */
function closeBubble() { document.querySelector('.imp-bubble')?.remove(); }
function openBubble(btn) {
  closeBubble();
  const [t, x] = GLOSS[btn.dataset.impG] || []; if (!t) return;
  const b = document.createElement('div'); b.className = 'imp-bubble'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', t);
  b.innerHTML = `<div class="imp-bh"><b>${esc(t)}</b><button type="button" aria-label="Fermer" data-imp-bclose>×</button></div><p>${esc(x)}</p><button type="button" class="link" data-imp-go="impgloss">Voir tout le glossaire ›</button>`;
  document.body.appendChild(b);
  const r = btn.getBoundingClientRect(), w = Math.min(320, innerWidth - 24);
  b.style.width = w + 'px'; b.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + 'px'; b.style.top = (r.bottom + scrollY + 8) + 'px';
}
addEventListener('scroll', closeBubble, { passive: true });

/* ---------- Événements ---------- */
document.addEventListener('click', e => {
  const gb = e.target.closest('[data-imp-g]'); if (gb) { e.preventDefault(); openBubble(gb); return; }
  if (e.target.closest('[data-imp-bclose]') || (!e.target.closest('.imp-bubble') && document.querySelector('.imp-bubble'))) closeBubble();
  const go = e.target.closest('[data-imp-go]'); if (go) { closeBubble(); ui.tab = 'plus'; ui.page = go.dataset.impGo; render(); scrollTo(0, 0); return; }
  const a = e.target.closest('[data-imp-act]'); if (!a || a.tagName === 'SELECT') return;
  const act = a.dataset.impAct;
  if (act === 'demo-on') { ui.impDemo = true; ui.impSim = false; ui.impDemoData = clone(INITIAL_IMPOTS_DATA); }
  else if (act === 'demo-off') { ui.impDemo = false; ui.impDemoData = null; }
  else if (act === 'demo-reset') { ui.impDemoData = clone(INITIAL_IMPOTS_DATA); toast('Données de la maquette rétablies.'); }
  else if (act === 'sim-on') { ui.impSim = true; ui.impSimData = clone(saved()); }
  else if (act === 'sim-off') { ui.impSim = false; ui.impSimData = null; }
  else if (act === 'sim-keep') { const y = store(); y.annees[String(an())] = clone(ui.impSimData); ui.impSim = false; ui.impSimData = null; save(); toast('Valeurs enregistrées.'); }
  else if (act === 'prefill') {
    const t = fromOperations(), d = saved(); let n = 0;
    const put = (path, v) => { if (v > 0) { setP(d, path, v); n++; } };
    put('revenus.pensions1AS', t.retraite); put('revenus.salaires1AJ', t.salaire); put('revenus.salPart1AA', t.cesu); put('revenus.chomage1AP', t.chomage); put('revenus.rsa', t.rsa); put('revenus.micro.ca', t.micro); put('revenus.foncier4BE', t.foncier); put('reductions.aideDom7DB', t.aide); put('reductions.dons7UF', t.dons);
    if (t.retraite) d.situations.retraite = true; if (t.direct || t.airbnb || t.booking) d.situations.meuble = true; if (t.aide) d.situations.aideDom = true; if (t.dons) d.situations.dons = true;
    save(); toast(n ? `${n} montant(s) repris de vos opérations ${an()}. Vérifiez-les.` + (t.airbnb || t.booking ? ' Location : les recettes se saisissent à la main (le brut, pas le net enregistré dans Mon Budget).' : '') : `Aucune opération ${an()} reconnue.`, 5000);
  }
  else if (act === 'export') { download(`${ED.key}-impots-${today()}.json`, JSON.stringify({ monBudgetImpots: 1, exporteLe: today(), impots: store() }, null, 1), 'application/json'); return; }
  else if (act === 'depenses') { depensesSheet(); return; }
  else if (act === 'ou') { ouTrouver(a.dataset.impOu); return; }
  else if (act === 'ts-estimer') { const d = cur(); d.revenus.meuble ||= {}; d.revenus.meuble.taxeDirect = estimTS(d); persist(); }
  else if (act === 'resuivre') { const d = saved(); if (d.manuel) delete d.manuel[a.dataset.impPath]; if (d.autoVals) delete d.autoVals[a.dataset.impPath]; setP(d, a.dataset.impPath, ''); save(); suivreOperations(); }
  else if (act === 'proj-n1') { const d = cur(); d.projection ||= {}; d.projection.prevu = Math.round(C.num(d.revenus?.meuble?.recettesN1) * (12 - projMois(d)) / 12); persist(); }
  else if (act === 'print') { const d = cur(), r = C.calculer(entreeDe(d), an()); const pa = $('#printArea'); pa.innerHTML = `<div class="pr-head"><h1>Mes impôts · revenus ${an()}</h1></div><p class="pr-sub">Estimation : ${esc(r.soldeTexte)}. Une aide, pas un conseil fiscal : seul l’avis d’impôt fait foi.</p>${recapHTML(d, r, true)}`; setTimeout(() => window.print(), 250); return; }
  render();
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.matches('[data-imp-act="year"]')) { ui.impAn = Number(el.value); store().annee = ui.impAn; store().anneeChoisieEn = new Date().getFullYear(); persist(); render(); return; }
  if (el.matches('[data-imp-import]') && el.files[0]) {
    el.files[0].text().then(txt => { try { const j = JSON.parse(txt); const imp = j.impots || j; if (!imp || typeof imp !== 'object' || typeof imp.annees !== 'object') throw Error(); if (!confirm('Remplacer vos données impôts par celles du fichier ? Vos opérations ne changent pas.')) return; state.impots = imp; save(); render(); toast('Données impôts importées.'); } catch { alert('Ce fichier ne contient pas de données impôts de Mon Budget.'); } });
    return;
  }
  if (el.matches('[data-imp-pdf]')) { const f = el.files?.[0], k = el.dataset.impPdf; el.value = ''; importerDoc(k, f); return; }
  if (el.dataset.impNat != null) { natures()[el.dataset.impNat] = el.value; const d = saved(); d.auto = {}; autoConfig(d); save(); render(); return; }
  const path = el.dataset.impF; if (!path) return;
  let v;
  if (el.type === 'checkbox') v = el.checked;
  else if (el.dataset.impKind === 'bool') v = el.value === '' ? null : el.value === 'true';
  else v = el.value.trim();
  setP(cur(), path, v);
  if (SUIVI_PATHS.includes(path) && suiviActif()) { const d = saved(); d.manuel ||= {}; d.manuel[path] = true; }
  persist(); render();
});
document.addEventListener('input', e => { if (e.target.matches('[data-imp-gq]')) { ui.impGlossQ = e.target.value; const pos = e.target.selectionStart; render(); const i = document.querySelector('[data-imp-gq]'); if (i) { i.focus(); i.setSelectionRange(pos, pos); } } });

/* ---------- Rappel sur l'accueil, d'avril à juin ---------- */
const REM_KEY = () => ED.key + '-impots-rappel';
const prevMounted = window.lookMounted;
window.lookMounted = () => {
  prevMounted?.();
  if (ui.tab !== 'home' || document.querySelector('#app .imp-rem')) return;
  const mo = new Date().getMonth() + 1; if (mo < 4 || mo > 6) return;
  try { if (localStorage.getItem(REM_KEY()) === today()) return; } catch {}
  const main = document.querySelector('#app main'); if (!main) return;
  main.insertAdjacentHTML('afterbegin', `<section class="imp-rem" role="status">${svg('doc', 26)}<span class="grow"><b>C’est le moment de la déclaration</b><span>Vérifiez vos montants ${new Date().getFullYear() - 1} avant de déclarer.</span><button class="btn" data-act="page" data-page="impots">Ouvrir Mes impôts</button></span><button type="button" class="mood-close" data-imp-remclose aria-label="Fermer pour aujourd’hui">×</button></section>`);
};
document.addEventListener('click', e => { if (e.target.closest('[data-imp-remclose]')) { try { localStorage.setItem(REM_KEY(), today()); } catch {} e.target.closest('.imp-rem')?.remove(); } });

/* ---------- Styles du module (préfixe imp-) ---------- */
const css = `
.imp .imp-year{margin:0 0 10px}.imp-note{margin:0 0 10px;padding:10px 12px;border-radius:12px;font-size:13.5px}.imp-note.warn{background:var(--warn-l);color:var(--warn)}.imp-deps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}.imp-deps li{display:flex;gap:8px;align-items:flex-start;font-weight:600;font-size:15px}.imp-deps svg{flex:none;margin-top:2px;color:var(--teal)}.imp-dep{padding:4px 0}.imp-line .imp-alerte{color:var(--danger);font-weight:700;margin-top:2px}.imp-step-x{display:flex;gap:12px;align-items:flex-start}.imp-step-x .imp-num{flex:none}.imp-step-x p{margin:2px 0 0;font-size:14.5px;line-height:1.45;color:var(--ink)}.imp-txt{margin:0;font-size:14.5px;line-height:1.45;color:var(--ink)}.imp .tiny,#sheet .imp-dep .tiny{color:var(--ink)!important;font-size:13.5px;line-height:1.4;font-weight:500}.imp .imp-alerte{color:var(--danger)!important}.imp .imp-req{color:var(--warn)!important}.imp-req{color:var(--warn);font-weight:700;font-size:12px;margin-left:6px}.imp-note .link{display:inline;padding:0;font-size:13.5px}
.imp-bar{height:8px;border-radius:99px;background:var(--teal-l);overflow:hidden;margin:8px 0 4px}.imp-bar i{display:block;height:100%;background:var(--teal);border-radius:99px}
.imp-steps{display:flex;flex-direction:column;gap:8px;margin:12px 0}
.imp-step{display:flex;align-items:center;gap:12px;min-height:76px;border:2px solid var(--line);border-radius:18px;background:#fff;padding:10px 12px;text-align:left;font:inherit;color:var(--ink);cursor:pointer}
.imp-step.now{border-color:#F4A58C}.imp-step .grow{flex:1;min-width:0}.imp-step b{display:block;font-size:16px}.imp-step .grow>span{display:block;font-size:13px;color:var(--muted);line-height:1.35}
.imp-num{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:#9DBFC4;color:#fff;font:800 16px Outfit,sans-serif}.imp-step.now .imp-num{background:var(--teal)}.imp-step.done .imp-num{background:var(--pos)}
.imp-st{flex:none;font-size:12px;font-weight:800;padding:3px 9px;border-radius:99px;color:var(--muted)}.imp-step.done .imp-st{background:var(--pos-l);color:var(--pos)}.imp-step.now .imp-st{background:#FDEBE4;color:var(--ink)}
.imp-form{display:flex;flex-direction:column;gap:12px}.imp-chk{display:flex;gap:10px;align-items:flex-start;font-size:15px;font-weight:600;min-height:28px;cursor:pointer}.imp-chk input{width:22px;height:22px;margin:0;flex:none;accent-color:var(--teal)}
.imp-changed{background:#FFF4D6;border-radius:10px;box-shadow:0 0 0 6px #FFF4D6}
.imp-banner{margin:0 0 10px;padding:10px 12px;border-radius:12px;font-size:13.5px;line-height:1.45}.imp-banner.demo{background:#E7E1F6;color:#2E2363}.imp-banner.sim{background:var(--warn-l);color:var(--warn)}
.imp-docs{display:flex;flex-direction:column;gap:8px}.imp-doc{display:flex;gap:12px;align-items:flex-start;background:#fff;border-radius:16px;padding:12px 14px;cursor:pointer}.imp-doc .grow{flex:1;min-width:0}.imp-doc b{display:block;font-size:15px}.imp-doc .grow>span{display:block;font-size:13px;line-height:1.4}
.imp-lu{display:block;margin-top:4px;font-size:13px;font-weight:700;color:#0E6B4F}.imp-pdf{display:inline-flex!important;align-items:center;justify-content:center;margin-top:8px;min-height:38px;padding:0 14px;font-size:14px;cursor:pointer}.imp-pdf[aria-disabled]{opacity:.5;pointer-events:none}.imp-lecture{display:flex;flex-direction:column;gap:8px}.imp-lecture .tiny{color:var(--ink)!important;font-size:13.5px;margin:0}.imp-lecture .f{display:block}.imp-cand{display:flex;gap:10px;align-items:flex-start;padding:10px;border:1.5px solid var(--line,#D6E9EB);border-radius:12px;cursor:pointer}.imp-cand>span{display:flex;flex-direction:column;flex:1}.imp-cand input[type=radio]{margin-top:3px;accent-color:var(--teal)}.imp-seg{display:flex;gap:16px}.imp-alerte{margin:0;padding:9px 11px;border-radius:10px;background:#FFF1D6;color:var(--ink);font-size:13.5px}.imp-recu{flex:none;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px;font-weight:700;min-width:52px;min-height:44px}.imp-recu input{width:22px;height:22px;margin:0;accent-color:var(--teal)}
.imp-res{display:flex;flex-direction:column;gap:2px;background:var(--teal);color:#fff;border-radius:18px;padding:14px 16px;margin:0 0 6px}.imp-res>span{font-size:13px;opacity:.92}.imp-res b{font:800 26px Outfit,sans-serif;line-height:1.15}.imp-res .imp-g{color:#fff;text-decoration-color:#fff}
.imp-row2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}.imp-row2 .btn{min-height:46px;font-size:14px;padding:0 8px}
.imp-lines{padding:4px 16px}.imp-line{display:flex;gap:10px;justify-content:space-between;align-items:baseline;padding:9px 0;border-bottom:1px solid var(--line);font-size:14px}.imp-line:last-child{border-bottom:0}.imp-line b{white-space:nowrap}.imp-line.imp-minus b{color:var(--pos)}.imp-line.tot{font-weight:700;background:var(--teal-l);margin:0 -16px;padding:9px 16px}
.imp-audit{display:flex;flex-direction:column;gap:8px}.imp-al{margin:0;padding:8px 10px;border-radius:10px;font-size:13.5px;line-height:1.4}.imp-al b{margin-right:4px}.imp-al.erreur{background:#fde4dc;color:#7a1d10}.imp-al.attention{background:var(--warn-l);color:var(--warn)}.imp-al.conseil{background:var(--pos-l);color:#0b4f3a}.imp-al.info{background:#eef2f2;color:var(--ink)}
.imp-cmp{display:grid;grid-template-columns:1fr 1fr;gap:6px}.imp-cmp>div{background:var(--teal-l);border-radius:12px;padding:10px}.imp-cmp span{display:block;font-size:12px;font-weight:700;color:var(--muted)}.imp-cmp b{font-size:14px}
.imp-t td,.imp-t th{padding:8px 6px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}.imp-t .n{text-align:right;white-space:nowrap}.imp-recap h2{font:700 15px Outfit,sans-serif;margin:12px 0 4px}.imp-recap h2:first-child{margin-top:0}
.imp-g{border:0;background:none;padding:0;font:inherit;color:inherit;text-decoration:underline dotted var(--teal);text-decoration-thickness:2px;text-underline-offset:3px;cursor:help}
.imp-bubble{position:absolute;z-index:60;background:#fff;color:var(--ink);border-radius:16px;box-shadow:0 10px 30px rgba(14,59,67,.25);padding:12px 14px;font-size:14px;line-height:1.45}.imp-bubble p{margin:4px 0 8px}.imp-bh{display:flex;align-items:center;gap:8px}.imp-bh b{flex:1;font-size:16px}.imp-bh button{width:44px;height:44px;margin:-10px -10px -10px 0;border:0;background:none;font:700 20px 'DM Sans',sans-serif;color:var(--muted)}
.imp-rem{display:flex;gap:10px;align-items:flex-start;background:#fff;border:2px solid #F4A58C;border-radius:20px;padding:12px 6px 12px 12px;margin:0 0 12px}.imp-rem .grow{flex:1}.imp-rem b{display:block;font:700 16px Outfit,sans-serif}.imp-rem .grow>span{display:block;font-size:13.5px;margin:2px 0 8px}.imp-rem .btn{min-height:44px;font-size:14px}
.imp-disc{margin:12px 4px}`;
const st = document.createElement('style'); st.id = 'imp-css'; st.textContent = css; document.head.appendChild(st);
})();
