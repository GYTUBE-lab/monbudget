/* Mon Budget v2 — données et calculs
   Montants en centimes (entiers). Données séparées de la version actuelle. */
'use strict';
/* Édition : nom, stockage et fichier Drive propres (défini dans edition.js) */
const ED = Object.assign({ name: 'Mon Budget', key: 'mon-budget-v2', drive: 'data-v2', file: 'Mon Budget v2 - données.json', token: 'mon-budget-gtoken', v1: true }, window.EDITION || {});
const KEY = ED.key, V1KEY = 'mon-budget-v1', V2KEY = KEY;
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
const pad = n => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const thisMonth = () => today().slice(0, 7);
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MONTHS_S = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const monthLabel = ym => { const [y, m] = ym.split('-').map(Number); const s = MONTHS[m - 1]; return s[0].toUpperCase() + s.slice(1) + ' ' + y; };
const addMonths = (ym, n) => { const [y, m] = ym.split('-').map(Number); const d = new Date(y, m - 1 + n, 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1); };
const monthIndex = ym => { const [y, m] = ym.split('-').map(Number); return y * 12 + m - 1; };
const lastDay = ym => { const [y, m] = ym.split('-').map(Number); return new Date(y, m, 0).getDate(); };
const clampDay = (ym, day) => ym + '-' + pad(Math.min(Math.max(1, day || 1), lastDay(ym)));
const endOfMonth = ym => ym + '-' + pad(lastDay(ym));
const dateFR = d => d ? d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4) : '';
const dayShort = d => ({ d: Number(d.slice(8, 10)), m: MONTHS_S[Number(d.slice(5, 7)) - 1] });
const validDate = d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(new Date(d + 'T12:00:00'));
const validMonth = m => typeof m === 'string' && /^\d{4}-\d{2}$/.test(m);
const fmt = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
const fmt0 = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const money = c => fmt.format((c || 0) / 100);
const moneyR = c => fmt0.format(Math.round((c || 0) / 100));
const signed = (c, type) => (type === 'income' ? '+' : '−') + money(c).replace('-', '');
function parseAmount(v) {
  if (typeof v === 'number') return Math.round(v * 100);
  let s = String(v || '').replace(/[\s  €]/g, '').replace(/^\+/, '');
  if (!s) return NaN;
  if (s.includes(',') && s.includes('.')) s = s.lastIndexOf(',') > s.lastIndexOf('.') ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
  else s = s.replace(',', '.');
  if (!/^-?\d+(\.\d{0,2})?\d*$/.test(s)) return NaN;
  return Math.round(parseFloat(s) * 100);
}
const amountInput = c => c ? (c / 100).toFixed(2).replace('.', ',') : '';
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/* ---------- Catégories proposées ---------- */
const SYSTEM = { transfer: 'Virements', settlement: 'Carte différée' };
const TODO_CAT = 'À catégoriser', OFF_CAT = 'Hors budget';
const PRESET = [
  ['Alimentation', 'perso', 'out', ['Supermarché', 'Marché / primeur', 'Boulangerie', 'Boucherie / poissonnerie', 'Restaurant', 'Plats à emporter']],
  ['Logement', 'perso', 'out', ['Loyer ou crédit immobilier', 'Charges de copropriété', 'Travaux']],
  ['Énergie et eau', 'perso', 'out', ['Électricité', 'Gaz', 'Eau', 'Bois / fioul']],
  ['Voiture & transport', 'perso', 'out', ['Carburant', 'Entretien / réparations', 'Contrôle technique', 'Péage / parking', 'Transports en commun']],
  ['Assurances', 'perso', 'out', ['Habitation', 'Auto', 'Prévoyance / vie']],
  ['Santé et mutuelle', 'perso', 'out', ['Médecin', 'Pharmacie', 'Dentiste', 'Optique', 'Mutuelle']],
  ['Téléphone et internet', 'perso', 'out', ['Box internet', 'Mobile']],
  ['Abonnements', 'perso', 'out', ['TV / streaming', 'Presse', 'Logiciels']],
  ['Entretien de la maison', 'perso', 'out', ['Bricolage', 'Jardin', 'Réparations', 'Produits ménagers']],
  ['Hygiène et soins', 'perso', 'out', ['Coiffeur', 'Produits d’hygiène']],
  ['Achats', 'perso', 'out', ['Vêtements', 'Maison / déco', 'Électroménager']],
  ['Loisirs et passions', 'perso', 'out', ['Sorties', 'Sport', 'Culture', 'Jardinage']],
  ['Vacances et voyages', 'perso', 'out', ['Transport', 'Hébergement', 'Activités']],
  ['Animaux', 'perso', 'out', ['Nourriture', 'Vétérinaire']],
  ['Cadeaux et dons', 'perso', 'out', ['Cadeaux', 'Dons à des associations']],
  ['Expédition', 'perso', 'out', ['La Poste / Colissimo', 'Chronopost', 'UPS', 'DHL', 'Mondial Relay', 'Relais Colis', 'Emballages']],
  ['Crédits', 'perso', 'out', ['Crédit consommation', 'Crédit auto']],
  ['Impôts', 'perso', 'out', ['Impôt sur le revenu', 'Taxe foncière']],
  ['Frais bancaires', 'perso', 'out', ['Cotisation carte', 'Agios', 'Commissions']],
  ['Pension', 'perso', 'in', ['Retraite de base', 'Retraite complémentaire']],
  ['Salaire', 'perso', 'in', []],
  ['Revenus divers', 'perso', 'in', ['Remboursements Sécu / mutuelle', 'Aides (CAF…)', 'Intérêts d’épargne', 'Remboursement d’impôt']],
  ['Bungalow · Revenus', 'bungalow', 'in', ['Location en direct', 'Booking', 'Airbnb', 'Ménage facturé', 'Taxe de séjour encaissée']],
  ['Bungalow · Commissions', 'bungalow', 'out', ['Commission Booking', 'Commission Airbnb', 'Frais de paiement']],
  ['Bungalow · Charges', 'bungalow', 'out', ['Ménage / blanchisserie', 'Linge et consommables', 'Électricité / eau', 'Internet', 'Assurance', 'Entretien / réparations', 'Équipement / mobilier', 'Annonces / photos', 'Taxe de séjour reversée', 'Taxe foncière (part bungalow)', 'CFE / comptable']],
  ['Ventes diverses', 'ventes', 'in', ['Objets d’occasion', 'Plantes', 'Vide-grenier / brocante', 'Leboncoin / Vinted']],
  ['Ventes · Frais', 'ventes', 'out', ['Frais de plateforme', 'Envois / emballages', 'Achat de plants, pots, terreau', 'Emplacement de brocante']],
  ['Autres', 'perso', 'out', []]
];
const CHANNELS = ['Location en direct', 'Airbnb', 'Booking'];
const presetCategories = () => [...PRESET.map(([name, group, kind, subs]) => ({ name, group, kind, subs: [...subs], hidden: false })), { name: SYSTEM.transfer, group: 'perso', kind: 'out', subs: [], hidden: true }, { name: SYSTEM.settlement, group: 'perso', kind: 'out', subs: [], hidden: true }];
/* ---------- Profil : catégories adaptées à chaque utilisateur ---------- */
const PROFILE_OPTS = {
  income: [['salaire', 'Salaire'], ['retraite', 'Retraite / pension'], ['rsa', 'RSA / prime d’activité'], ['chomage', 'Chômage (France Travail)'], ['indep', 'Indépendant / auto-entrepreneur']],
  activity: [['saison', 'Location saisonnière (bungalow, gîte…)'], ['longue', 'Location à l’année'], ['ventes', 'Ventes (occasion, plantes, artisanat…)']],
  home: [['animaux', 'Animaux'], ['voiture', 'Voiture'], ['moto', 'Moto / scooter']]
};
const presetRows = test => PRESET.filter(([n, g]) => test(n, g));
const PACKS = {
  salaire: [['Salaire', 'perso', 'in', ['Salaire net', 'Primes', 'Heures supplémentaires']], ['Frais professionnels', 'perso', 'out', ['Repas', 'Déplacements', 'Tenue / matériel']]],
  retraite: [['Pension', 'perso', 'in', ['Retraite de base', 'Retraite complémentaire', 'Pension de réversion']]],
  rsa: [['RSA et prime d’activité', 'perso', 'in', ['RSA', 'Prime d’activité']]],
  chomage: [['Allocation chômage', 'perso', 'in', ['ARE (France Travail)', 'Aide à la formation']]],
  caf: [['Allocations CAF', 'perso', 'in', ['Allocations familiales', 'Aide au logement (APL)', 'AAH', 'Autres aides']]],
  alim: [['Pension alimentaire', 'perso', 'in', []]],
  indep: [['Revenus d’indépendant', 'perso', 'in', ['Factures clients', 'Ventes']], ['Charges professionnelles', 'perso', 'out', ['URSSAF / cotisations', 'Matériel', 'Déplacements', 'Comptable / banque pro']]],
  saison: presetRows((n, g) => g === 'bungalow'),
  longue: [['Location · Loyers perçus', 'location', 'in', ['Loyers', 'Charges récupérées']], ['Location · Charges', 'location', 'out', ['Taxe foncière', 'Travaux', 'Assurance propriétaire', 'Gestion / agence', 'Copropriété']]],
  ventes: presetRows((n, g) => g === 'ventes'),
  enfants: [['Enfants', 'perso', 'out', ['Cantine', 'Garde / crèche', 'École / fournitures', 'Activités', 'Vêtements enfants']]],
  animaux: presetRows(n => n === 'Animaux'),
  voiture: presetRows(n => n === 'Voiture & transport'),
  moto: [['Moto', 'perso', 'out', ['Carburant', 'Assurance', 'Entretien / réparations', 'Équipement (casque, blouson…)', 'Carte grise / contrôle', 'Parking / péage', 'Crédit / location']]]
};
const PACK_GROUPS = { saison: { id: 'bungalow', name: 'Location saisonnière', tab: true }, longue: { id: 'location', name: 'Location à l’année', tab: true }, ventes: { id: 'ventes', name: 'Ventes diverses', tab: false } };
const IN_PACKS = new Set(Object.values(PACKS).flat().map(r => r[0]));
/* mode 'replace' (nouveau budget) : seulement les catégories utiles ; mode 'add' : ajoute ce qui manque, n'enlève rien */
function applyProfile(keys, mode) {
  const rows = [];
  const base = PRESET.filter(([n]) => !IN_PACKS.has(n) && n !== 'Salaire' && n !== 'Pension');
  if (mode === 'replace') rows.push(...base.filter(r => r[0] !== 'Autres'));
  for (const k of keys) rows.push(...(PACKS[k] || []));
  if (mode === 'replace' && !keys.includes('voiture')) rows.push(['Transport', 'perso', 'out', ['Transports en commun', 'Taxi / VTC', 'Vélo / trottinette', 'Train / avion']]);
  if (mode === 'replace') rows.push(['Autres', 'perso', 'out', []]);
  const mk = ([name, group, kind, subs]) => ({ name, group, kind, subs: [...subs], hidden: false });
  let added = 0;
  if (mode === 'replace') {
    const sys = presetCategories().filter(c => Object.values(SYSTEM).includes(c.name));
    state.categories = [{ name: TODO_CAT, group: 'perso', kind: 'out', subs: [], hidden: false }, ...rows.map(mk), { name: OFF_CAT, group: 'perso', kind: 'both', subs: ['Avance / prêt à un proche', 'Remboursement d’un proche', 'Achat pour quelqu’un', 'Correction'], hidden: false }, ...sys];
    state.groups = [{ id: 'perso', name: 'Vie courante', tab: false }, ...keys.filter(k => PACK_GROUPS[k]).map(k => ({ ...PACK_GROUPS[k] }))];
    added = rows.length;
  } else {
    for (const r of rows) { const c = catByName(r[0]); if (!c) { state.categories.splice(Math.max(0, state.categories.findIndex(x => x.name === 'Autres')), 0, mk(r)); added++; } else if (c.hidden) { c.hidden = false; added++; } }
    for (const k of keys) if (PACK_GROUPS[k] && !groupById(PACK_GROUPS[k].id)) state.groups.push({ ...PACK_GROUPS[k] });
  }
  state.profile = [...new Set([...(mode === 'add' ? state.profile || [] : []), ...keys])];
  return added;
}
/* Groupes de catégories : « Vie courante » (fixe) + groupes libres. tab = suivi à part (onglet sur l'accueil, hors « Personnel ») */
const DEFAULT_GROUPS = () => [{ id: 'perso', name: 'Vie courante', tab: false }, { id: 'bungalow', name: 'Bungalow', tab: true }, { id: 'ventes', name: 'Ventes diverses', tab: false }];
const groupsList = () => state.groups || DEFAULT_GROUPS();
const groupById = id => groupsList().find(g => g.id === id);
const groupName = id => groupById(id)?.name || 'Vie courante';
const tabGroups = () => groupsList().filter(g => g.tab && g.id !== 'perso');
/* Le bungalow n'apparaît (menu +, Bilan) que si l'utilisateur le suit à part (Réglages › Groupes › « Suivi à part ») */
const hasBungalow = () => !!groupById('bungalow')?.tab;
/* view : 'all' | 'perso' (tout sauf les groupes suivis à part) | id d'un groupe */
function inView(category, view) {
  if (!view || view === 'all') return true;
  const g = groupOf(category);
  if (view === 'perso') return !groupById(g)?.tab || g === 'perso';
  return g === view;
}
const guessGroup = n => /^bungalow/i.test(n) ? 'bungalow' : /^ventes?/i.test(n) ? 'ventes' : 'perso';

/* ---------- État ---------- */
const blank = () => ({ v: 2, groups: DEFAULT_GROUPS(), accounts: [], transactions: [], schedules: [], loans: [], categories: presetCategories(), budgets: {}, imports: [], settings: { bungalowRates: { Airbnb: 15, Booking: 17 } }, createdAt: today() });
let state;
/* Réparation : un « virement » dont les deux côtés sont sur le même compte (ou dont un côté manque) redevient une opération normale */
function repairTransfers(s) {
  const by = new Map();
  for (const t of s.transactions || []) if (t.transferId) { if (!by.has(t.transferId)) by.set(t.transferId, []); by.get(t.transferId).push(t); }
  const drop = new Set(); let n = 0;
  for (const legs of by.values()) {
    const accs = new Set(legs.map(t => t.account));
    if (legs.length === 2 && accs.size === 2) continue;
    // garde le côté dépense (débit réel du compte), retire l'autre côté
    const keep = legs.find(t => t.type === 'expense') || legs[0];
    for (const t of legs) if (t !== keep && accs.size === 1) drop.add(t.id);
    delete keep.transferId; delete keep.treatment;
    keep.category = TODO_CAT; keep.subcategory = ''; keep.payment = keep.payment === 'transfer' ? 'card' : keep.payment;
    keep.note = 'Corrigé : virement vers le même compte annulé';
    n++;
  }
  if (drop.size) s.transactions = s.transactions.filter(t => !drop.has(t.id));
  if (n) s._repaired = n;
}
function validate(s) {
  if (!s || typeof s !== 'object' || s.v !== 2) throw Error('Ce fichier n’est pas une sauvegarde de ' + ED.name + '.');
  for (const k of ['accounts', 'transactions', 'schedules', 'categories', 'imports']) { s[k] ||= []; if (!Array.isArray(s[k])) throw Error('Sauvegarde invalide (' + k + ').'); }
  if (!Array.isArray(s.groups) || !s.groups.length) s.groups = DEFAULT_GROUPS();
  repairTransfers(s);
  if (Array.isArray(s.categories) && !s.categories.some(c => c.name === TODO_CAT)) s.categories.unshift({ name: TODO_CAT, group: 'perso', kind: 'out', subs: [], hidden: false });
  if (Array.isArray(s.categories) && !s.categories.some(c => c.name === OFF_CAT)) s.categories.push({ name: OFF_CAT, group: 'perso', kind: 'both', subs: ['Avance / prêt à un proche', 'Remboursement d’un proche', 'Achat pour quelqu’un', 'Correction'], hidden: false });
  if (!Array.isArray(s.rules)) s.rules = [];
  if (!Array.isArray(s.loans)) s.loans = [];
  if (!Array.isArray(s.stores)) s.stores = [];
  if (!s.cash || typeof s.cash !== 'object' || Array.isArray(s.cash)) s.cash = {};
  if (!Array.isArray(s.cashCounts)) s.cashCounts = [];
  if (!s.prices || typeof s.prices !== 'object' || Array.isArray(s.prices)) s.prices = {};
  if (s.cart && (typeof s.cart !== 'object' || !Array.isArray(s.cart.items))) s.cart = null;
  if (!s.checks || typeof s.checks !== 'object' || Array.isArray(s.checks)) s.checks = {};
  if (!s.groups.some(g => g.id === 'perso')) s.groups.unshift({ id: 'perso', name: 'Vie courante', tab: false });
  s.budgets ||= {}; s.settings ||= {}; s.settings.bungalowRates ||= { Airbnb: 15, Booking: 17 };
  for (const a of s.accounts) if (!a || typeof a.id !== 'string' || typeof a.name !== 'string') throw Error('Compte invalide.');
  const ids = new Set(s.accounts.map(a => a.id));
  for (const t of s.transactions) {
    if (!t || typeof t.id !== 'string' || !['income', 'expense'].includes(t.type) || !validDate(t.date) || !Number.isSafeInteger(t.amount) || t.amount <= 0 || typeof t.label !== 'string' || typeof t.category !== 'string') throw Error('Opération invalide : ' + (t?.label || '?'));
    if (!ids.has(t.account)) throw Error('Opération liée à un compte inconnu : ' + t.label);
    if (t.payment === 'deferred' && !validDate(t.dueDate)) throw Error('Achat différé sans date de débit : ' + t.label);
  }
  for (const r of s.schedules) if (!r || typeof r.id !== 'string' || !Number.isSafeInteger(r.amount) || !validMonth(r.start) || !ids.has(r.account) || (r.type === 'transfer' && !ids.has(r.toAccount))) throw Error('Échéance invalide : ' + (r?.label || '?'));
  for (const name of [...new Set([...s.transactions.flatMap(t => [t.category, ...(t.splits || []).map(l => l.category)]), ...s.schedules.map(r => r.category)])])
    if (name && !s.categories.some(c => c.name === name)) s.categories.push({ name, group: guessGroup(name), kind: 'out', subs: [], hidden: false });
  return s;
}
function load() {
  try {
    let raw = localStorage.getItem(KEY);
    state = raw ? validate(JSON.parse(raw)) : blank();
  }
  catch (e) { console.error(e); state = blank(); state._loadError = e.message; }
}
let onSavedHook = null;
let saveCount = 0;
function save(opts = {}) {
  saveCount++;
  /* Le navigateur réserve environ 5 Mo par site (Safari sur iPhone), quelle que soit la place libre sur l'appareil.
     Les données du jour passent d'abord ; les copies de secours (historique, avant fusion, annulation de purge) cèdent leur place si besoin. */
  const txt = JSON.stringify(state), put = (k, v) => localStorage.setItem(k, v), del = k => { try { localStorage.removeItem(k); } catch { } };
  let ok = false, prev = null, libere = false;
  try { prev = localStorage.getItem(KEY); } catch { }
  try { put(KEY, txt); ok = true; } catch {
    for (const k of [KEY + '-purge', KEY + '-before-merge', KEY + '-history']) { del(k); libere = true; try { put(KEY, txt); ok = true; break; } catch { } }
  }
  if (ok && prev && prev !== txt && !opts.noHistory) {
    let h = []; try { h = JSON.parse(localStorage.getItem(KEY + '-history') || '[]'); } catch { }
    h.unshift({ at: new Date().toISOString(), data: prev }); h = h.slice(0, 5);
    while (h.length) { try { put(KEY + '-history', JSON.stringify(h)); break; } catch { h.pop(); } }
    if (!h.length) del(KEY + '-history');
  }
  if (ok && !opts.fromDrive) { try { put(KEY + '-savedAt', String(Date.now())); } catch { } }
  if (ok && libere) console.info('Mon Budget : copies de secours locales réduites pour faire de la place.');
  if (!ok) alert('Enregistrement impossible sur cet appareil : l’espace que le navigateur réserve à Mon Budget est plein (environ 5 Mo, même si l’appareil a de la place), ou la navigation privée est active. Vos données restent dans Google Drive si la synchronisation est active ; faites aussi une sauvegarde depuis Réglages › Sauvegardes.');
  if (onSavedHook && !opts.silent) onSavedHook();
}
const isEmptyState = s => !s?.transactions?.length && !s?.accounts?.length && !s?.schedules?.length;

/* ---------- Comptes ---------- */
const accountById = id => state.accounts.find(a => a.id === id);
const activeAccounts = () => state.accounts.filter(a => !a.archived);
const accName = id => accountById(id)?.name || 'Compte';
const isDeferredAcc = a => a && a.card === 'differee';
/* Libellé bancaire d'un achat par carte (pas le débit mensuel « facture carte ») */
const CARD_LINE = /^(carte|cb|paiement (par )?(carte|cb)|achat (par )?(carte|cb)|carte bancaire)\b(?!.*\b(facture|releve|total des|debit mensuel)\b)/;
function dueDateFor(acc, date) { return clampDay(addMonths(date.slice(0, 7), 1), acc?.debitDay || 10); }
function defaultAccountId() {
  const d = state.settings.defaultAccount;
  if (d && accountById(d) && !accountById(d).archived) return d;
  return (activeAccounts().find(a => a.type === 'courant') || activeAccounts()[0])?.id || '';
}
function makeAccount(f) {
  const name = String(f.name || '').trim();
  if (!name || name.length > 60) throw Error('Donnez un nom au compte (60 caractères maximum).');
  if (state.accounts.some(a => a.id !== f.id && norm(a.name) === norm(name))) throw Error('Un compte porte déjà ce nom.');
  const opening = f.opening === '' || f.opening == null ? null : parseAmount(f.opening);
  if (opening !== null && isNaN(opening)) throw Error('Solde de départ incorrect.');
  if (!validDate(f.start)) throw Error('Date du solde incorrecte.');
  const debitDay = Math.min(31, Math.max(1, parseInt(f.debitDay, 10) || 10));
  return { id: f.id || 'acc-' + uid(), name, bank: String(f.bank || '').trim().slice(0, 60), type: ['courant', 'epargne', 'especes'].includes(f.type) ? f.type : 'courant', card: ['immediate', 'differee', 'aucune'].includes(f.card) ? f.card : 'immediate', debitDay, opening, start: f.start, archived: !!f.archived, match: String(f.match || '').replace(/\s+/g, ' ').trim().slice(0, 200) };
}
/* Virements entre mes comptes : mots qui désignent un compte dans les libellés de la banque */
function accountKeywords(a) {
  const k = String(a.match || '').split(/[,;]/).map(x => norm(x).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim()).filter(x => x.length >= 3);
  const n = norm(a.name).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  if (n.length >= 4 && !/^compte( principal| courant)?$/.test(n)) k.push(n);
  if (a.type === 'especes' && activeAccounts().find(x => x.type === 'especes') === a) k.push('retrait dab', 'ret dab', 'retrait especes', 'retrait d especes', 'retrait distributeur');  // retraits au distributeur → caisse principale
  return k;
}
function transferTarget(label, accId) {
  const l = ' ' + norm(label).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ') + ' ';
  for (const a of activeAccounts()) if (a.id !== accId && accountKeywords(a).some(k => l.includes(' ' + k + ' '))) return a.id;
  return '';
}
/* Retrouve un côté de virement déjà saisi (à la main, ou par l'import de l'autre compte) */
function findTransferLeg(accId, type, amount, date, used = new Set()) {
  return state.transactions.filter(t => t.treatment === 'transfer' && t.account === accId && t.type === type && t.amount === amount && !t.bankLabel && !t.importId && !used.has(t.id) && Math.abs(new Date(t.date) - new Date(date)) <= 6 * 864e5)
    .sort((a, b) => Math.abs(new Date(a.date) - new Date(date)) - Math.abs(new Date(b.date) - new Date(date)))[0] || null;
}
/* Transforme une opération (ex. importée) en virement entre mes comptes */
function convertToTransfer(t, otherAcc) {
  if (!otherAcc || otherAcc === t.account) throw Error('Choisissez l’autre compte.');
  const otherType = t.type === 'income' ? 'expense' : 'income';
  const leg = findTransferLeg(otherAcc, otherType, t.amount, t.date);
  const from = t.type === 'expense' ? t.account : otherAcc, to = t.type === 'expense' ? otherAcc : t.account;
  const transferId = leg?.transferId && !state.transactions.some(x => x.transferId === leg.transferId && x.id !== leg.id) ? leg.transferId : uid();
  Object.assign(t, { category: SYSTEM.transfer, treatment: 'transfer', payment: 'transfer', transferId, note: 'De ' + accName(from) + ' vers ' + accName(to) });
  delete t.subcategory; delete t.splits; delete t.budgetMonth; delete t.dueDate;
  if (t.importId) t.bankLabel = t.label;
  if (leg) { leg.transferId = transferId; return 'linked'; }
  state.transactions.push({ id: uid(), transferId, account: otherAcc, type: otherType, date: t.date, amount: t.amount, label: t.label, category: SYSTEM.transfer, treatment: 'transfer', payment: 'transfer', note: t.note, _at: Date.now() });
  return 'created';
}

/* ---------- Opérations ---------- */
const isPlanned = t => t.status === 'planned';
const inBudget = t => !isPlanned(t) && t.treatment !== 'transfer' && t.treatment !== 'settlement';
const budgetMonthOf = t => t.budgetMonth || t.date.slice(0, 7);
const cashDate = t => t.payment === 'deferred' ? (t.dueDate || t.date) : t.date;
const cashDelta = t => t.treatment === 'settlement' ? 0 : (t.type === 'income' ? t.amount : -t.amount);
const parts = t => t.splits?.length ? t.splits.map(l => ({ category: l.category, subcategory: l.subcategory || '', amount: l.amount })) : [{ category: t.category, subcategory: t.subcategory || '', amount: t.amount }];
const catByName = n => state.categories.find(c => c.name === n);
const groupOf = n => { const g = catByName(n)?.group || guessGroup(n); return groupById(g) ? g : 'perso'; };
/* Pointage : coché quand l'opération figure sur le relevé. Gardé à part ({ id: date }) : l'opération n'est pas modifiée.
   Une ligne importée du relevé est pointée d'office. */
const isChecked = t => !!(t.importId || state.checks?.[t.id]);
function toggleCheck(id) { state.checks ||= {}; if (state.checks[id]) delete state.checks[id]; else state.checks[id] = today(); }
function checkedBalance(accId, at = today()) {
  const a = accountById(accId); if (!a || a.opening == null) return null;
  let b = a.opening; for (const t of state.transactions) if (t.account === accId && !isPlanned(t) && isChecked(t)) { const d = cashDate(t); if (d >= a.start && d <= at) b += cashDelta(t); }
  return b;
}
function balance(accId, at = today()) {
  const a = accountById(accId); if (!a || a.opening == null) return null;
  let b = a.opening;
  for (const t of state.transactions) if (t.account === accId && !isPlanned(t)) { const d = cashDate(t); if (d >= a.start && d <= at) b += cashDelta(t); }
  return b;
}
function holdings(at = today(), accFilter = '') {
  let total = 0, missing = 0;
  for (const a of activeAccounts()) { if (accFilter && a.id !== accFilter) continue; const b = balance(a.id, at); if (b === null) missing++; else total += b; }
  return { total, missing };
}
/* Revenus / dépenses du mois, par groupe (tout | perso | bungalow) */
function monthTotals(month, group = 'all', acc = '') {
  const r = { income: 0, expense: 0, byCat: {}, bySub: {} };
  for (const t of state.transactions) {
    if (!inBudget(t) || budgetMonthOf(t) !== month || (acc && t.account !== acc)) continue;
    for (const p of parts(t)) {
      if (p.category === OFF_CAT || !inView(p.category, group)) continue;
      r[t.type] += p.amount;
      const k = t.type + '|' + p.category; r.byCat[k] = (r.byCat[k] || 0) + p.amount;
      const ks = k + '|' + p.subcategory; r.bySub[ks] = (r.bySub[ks] || 0) + p.amount;
    }
  }
  return r;
}
function monthTx(month, acc = '') {
  return state.transactions.filter(t => (t.date.startsWith(month) || (t.budgetMonth === month && !t.date.startsWith(month))) && (!acc || t.account === acc))
    .sort((a, b) => b.date.localeCompare(a.date) || (b._at || 0) - (a._at || 0));
}

/* ---------- Devine la catégorie d'après le libellé ---------- */
const NOISE = /\b(cb|carte|paiement|prlv|prelevement|sepa|vir|virement|inst|recu|emis|achat|du|le|la|les|de|des|fr|sas|sarl|x\d+|\d{2}[\/.]\d{2}([\/.]\d{2,4})?|\d+)\b/g;
const labelKey = s => norm(s).replace(/[^a-z0-9 ]/g, ' ').replace(NOISE, ' ').replace(/\s+/g, ' ').trim().split(' ').slice(0, 2).join(' ');
const firstWord = k => k.split(' ')[0] || '';
function labelScore(a, b) {
  const ka = labelKey(a), kb = labelKey(b); if (!ka || !kb) return 0;
  if (ka === kb) return 3;
  if (Math.min(ka.length, kb.length) >= 3 && (ka.startsWith(kb) || kb.startsWith(ka))) return 2;
  const fa = firstWord(ka), fb = firstWord(kb);
  return fa.length >= 3 && fa === fb ? 1 : 0;
}
/* ---------- Règles de classement (« toujours classer … en … ») ---------- */
const ruleText = s => norm(s).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
/* une règle correspond si tous ses mots sont dans le libellé (dans n'importe quel ordre) */
const ruleMatches = (m, label) => { const w = ruleText(m).split(' ').filter(Boolean), l = ' ' + ruleText(label) + ' '; return !!w.length && w.every(x => l.includes(' ' + x + ' ')); };
function ruleFor(label, type, amount) {
  let best = null;
  for (const r of state.rules || []) { const m = ruleText(r.match); if (m && ruleMatches(m, label) && (!r.amount || r.amount === amount) && (!r.type || !type || r.type === type) && catByName(r.category) && (!best || m.length > ruleText(best.match).length)) best = r; }
  return best;
}
function addRule(match, category, subcategory, type, amount) {
  const m = ruleText(match); if (!m) return null;
  state.rules ||= [];
  let r = state.rules.find(x => ruleText(x.match) === m && (x.type || '') === (type || '') && (x.amount || 0) === (amount || 0));
  if (r) Object.assign(r, { category, subcategory: subcategory || '' }); else { r = { id: uid(), match: m.toUpperCase(), category, subcategory: subcategory || '', type: type || '' }; if (amount) r.amount = amount; state.rules.push(r); }
  return r;
}
/* Libellé générique (PRELEVEMENT SEPA, CARTE, VIREMENT…) : il ne dit pas qui est payé, seul le montant permet de reconnaître l'opération */
const isGeneric = l => !!ruleText(l) && !labelKey(l);
/* Proposition de règle pour un libellé : mot-clé, et montant exact si le libellé est générique */
const ruleProposal = (label, amount) => labelKey(label) ? { match: ruleWords(label).toUpperCase(), amount: 0 } : isGeneric(label) && amount ? { match: ruleText(label).toUpperCase(), amount } : null;
const ruleProposalText = p => '« ' + p.match + ' »' + (p.amount ? ' de ' + money(p.amount) : '');
/* Mot-clé proposé pour une règle : le libellé sans les mots bancaires (PRLV, CB, VIR…), 2 mots au plus */
/* « Réservation M. Martin » → règle sur « RESERVATION » : on coupe avant Monsieur / Madame / M. … (le nom change à chaque fois) */
const beforeCivility = l => String(l || '').replace(/(^|[\s.,;:-])(monsieur|madame|mademoiselle|mr|mme|mlle|m)\b.*$/i, '').trim();
const ruleWords = l => labelKey(beforeCivility(l)) || labelKey(l);
const ruleKey = l => ruleWords(l).toUpperCase();
/* ---------- Regroupement en grandes catégories ---------- */
const MERGE_PLAN = [
  ['Logement & énergie', ['Logement', 'Énergie et eau', 'Entretien de la maison']],
  ['Transport', ['Voiture & transport']],
  ['Santé', ['Santé et mutuelle', 'Hygiène et soins']],
  ['Assurances & banque', ['Assurances', 'Frais bancaires']],
  ['Abonnements & télécom', ['Téléphone et internet', 'Abonnements']],
  ['Achats & cadeaux', ['Achats', 'Cadeaux et dons']],
  ['Loisirs & vacances', ['Loisirs et passions', 'Vacances et voyages']]
];
function mergeCategories(target, sources) {
  const srcs = sources.map(catByName).filter(Boolean); if (!srcs.length) return 0;
  let T = catByName(target);
  if (!T) { T = { name: target, group: srcs[0].group, kind: srcs[0].kind, subs: [], hidden: false }; state.categories.splice(state.categories.indexOf(srcs[0]), 0, T); }
  const addSub = x => { if (x && !T.subs.some(y => norm(y) === norm(x))) T.subs.push(x); };
  for (const c of srcs) if (c !== T) (c.subs || []).forEach(addSub);
  let n = 0;
  const fix = o => { if (o && sources.includes(o.category) && o.category !== target) { const ns = o.subcategory || o.category; o.category = target; o.subcategory = ns; addSub(ns); n++; } };
  for (const t of state.transactions) { fix(t); for (const l of t.splits || []) fix(l); }
  for (const s of state.schedules) fix(s);
  for (const r of state.rules || []) fix(r);
  for (const c of srcs) if (c !== T && state.budgets[c.name] != null) { state.budgets[target] = (state.budgets[target] || 0) + state.budgets[c.name]; delete state.budgets[c.name]; }
  state.categories = state.categories.filter(c => c === T || !srcs.includes(c));
  return n;
}
function guessCategory(label, type, amount) {
  const rule = ruleFor(label, type, amount); if (rule) return { category: rule.category, subcategory: rule.subcategory || '', rule: true };
  if (isGeneric(label)) { // même libellé générique et même montant qu'une opération déjà classée
    if (!amount) return null;
    const k = ruleText(label), prev = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).find(t => t.type === type && t.amount === amount && !t.treatment && !t.splits?.length && ![TODO_CAT, 'Autres'].includes(t.category) && ruleText(t.label) === k);
    return prev ? { category: prev.category, subcategory: prev.subcategory || '', sameAmount: true } : null;
  }
  let best = null, bestScore = 0;
  const pool = [...state.transactions.filter(t => t.treatment !== 'transfer' && t.treatment !== 'settlement' && t.category !== 'Autres' && t.category !== TODO_CAT), ...state.schedules.map(s => ({ ...s, date: s.start + '-01' }))];
  for (const t of pool) {
    if (type && t.type !== type) continue;
    const sc = labelScore(label, t.label);
    if (sc > bestScore || (sc && sc === bestScore && t.date > best.date)) { best = t; bestScore = sc; }
  }
  if (best) return { category: best.category, subcategory: best.subcategory || '' };
  /* Dernier recours : transporteurs connus → Expédition (si cette catégorie existe chez vous) */
  if (type !== 'income' && catByName('Expédition')) { const n = ' ' + norm(label) + ' '; for (const [re, sub] of [[/la poste|colissimo|affranchissement/, 'La Poste / Colissimo'], [/chronopost/, 'Chronopost'], [/\bups\b/, 'UPS'], [/\bdhl\b/, 'DHL'], [/mondial ?relay/, 'Mondial Relay'], [/relais ?colis/, 'Relais Colis']]) if (re.test(n)) return { category: 'Expédition', subcategory: (catByName('Expédition').subs || []).includes(sub) ? sub : '' }; }
  return null;
}
function recentLabels(type, n = 40) {
  const seen = new Map();
  for (const t of [...state.transactions].sort((a, b) => b.date.localeCompare(a.date))) {
    if (t.treatment === 'transfer' || t.treatment === 'settlement' || (type && t.type !== type)) continue;
    const k = norm(t.label); if (!seen.has(k)) seen.set(k, t.label); if (seen.size >= n) break;
  }
  return [...seen.values()];
}
function topCategories(type, n = 4) {
  const count = {};
  for (const t of state.transactions.slice(-400)) if (t.type === type && inBudget(t)) count[t.category] = (count[t.category] || 0) + 1;
  const visible = visibleCategories(type).map(c => c.name);
  return Object.keys(count).filter(c => visible.includes(c)).sort((a, b) => count[b] - count[a]).slice(0, n);
}
function visibleCategories(type) {
  const want = type === 'income' ? 'in' : 'out';
  const list = state.categories.filter(c => !c.hidden && !Object.values(SYSTEM).includes(c.name));
  return [...list.filter(c => c.kind === want), ...list.filter(c => c.kind !== want)];
}

/* ---------- Échéances (récurrences) ---------- */
function occurrences(s, month) {
  if (s.custom?.length) return s.custom.filter(x => x.date.startsWith(month)).map(x => ({ date: x.date, amount: x.amount }));
  if (month < s.start || (s.end && month > s.end)) return [];
  if ((monthIndex(month) - monthIndex(s.start)) % (s.every || 1) !== 0) return [];
  return [...new Set(schedDays(s).map(d => clampDay(month, d)))].map(date => ({ date, amount: s.amount }));
}
const schedDays = s => (s.days?.length ? s.days : [s.day || 1]).map(Number).sort((a, b) => a - b);
const daysLabel = s => { if (s.custom?.length) return s.custom.length + ' date' + (s.custom.length > 1 ? 's' : '') + ' précise' + (s.custom.length > 1 ? 's' : ''); const d = schedDays(s); return d.length === 1 ? 'le ' + d[0] : 'les ' + d.slice(0, -1).join(', ') + ' et ' + d[d.length - 1]; };
/* Une opération correspond à une occurrence : même mois si un seul jour, même date sinon */
const sameOcc = (s, t, date) => t.recurringId === s.id && (schedDays(s).length > 1 || s.custom?.length ? (t.recurringDate || t.date) === date : (t.recurringDate || t.date).slice(0, 7) === date.slice(0, 7)) && (s.type !== 'transfer' || t.type === 'expense');
const isDone = (s, date) => state.transactions.some(t => sameOcc(s, t, date) && !isPlanned(t));
const plannedFor = (s, date) => state.transactions.find(t => sameOcc(s, t, date) && isPlanned(t));
const isSkipped = (s, date) => (s.skip || []).includes(date) || ((s.skip || []).includes(date.slice(0, 7)) && schedDays(s).length === 1 && !s.custom?.length);
/* Liste de ce qui reste à passer dans le mois */
/* Opération prévue saisie à la main qui double une échéance (même compte, même montant, ±3 jours) :
   affichée une seule fois, sur la ligne de l'échéance. La saisie n'est pas modifiée tant qu'on ne la confirme pas. */
function twinFor(s, o, taken) {
  return state.transactions.find(t => isPlanned(t) && !t.recurringId && !taken.has(t.id) && t.amount === o.amount && Math.abs(new Date(t.date) - new Date(o.date)) <= 3 * 864e5 &&
    (s.type === 'transfer'
      ? t.type === 'expense' && t.account === s.account && (t.transferId ? !s.toAccount || state.transactions.some(x => x.transferId === t.transferId && x.id !== t.id && x.account === s.toAccount) : t.treatment === 'transfer' || t.category === SYSTEM.transfer || /virement|epargne|livret/.test(norm(t.label)))
      : t.type === s.type && t.account === s.account && t.treatment !== 'transfer'));
}
/* Ce qui est encore prévu pour un mois (échéances non passées et opérations prévues), hors virements entre mes comptes */
function plannedTotals(m, g = 'all', acc = '') {
  const r = { income: 0, expense: 0, byCat: {} };
  if (m < thisMonth()) return r;
  const add = d => {
    if (d.type === 'transfer' || d.tx?.treatment === 'transfer' || d.tx?.treatment === 'settlement') return;
    const ps = d.tx?.splits?.length ? d.tx.splits.map(l => ({ category: l.category, amount: l.amount })) : [{ category: d.category, amount: d.amount }];
    for (const q of ps) { if (q.category === OFF_CAT || !inView(q.category, g)) continue; r[d.type] += q.amount; const k = d.type + '|' + q.category; r.byCat[k] = (r.byCat[k] || 0) + q.amount; }
  };
  for (const d of dueList(m, acc)) if (!d.sched?.nextMonthBudget && !(d.tx?.budgetMonth && d.tx.budgetMonth !== m)) add(d);
  const pm = addMonths(m, -1); if (pm >= thisMonth()) for (const d of dueList(pm, acc)) if (d.sched?.nextMonthBudget) add(d);
  return r;
}
function dueList(month, acc = '') {
  const out = [], taken = new Set();
  for (const s of state.schedules) {
    if (s.paused || (acc && s.account !== acc && s.toAccount !== acc)) continue;
    for (const o of occurrences(s, month)) {
      if (isSkipped(s, o.date) || isDone(s, o.date)) continue;
      let p = plannedFor(s, o.date), twin = false;
      if (!p && (p = twinFor(s, o, taken))) { twin = true; taken.add(p.id); if (p.transferId) for (const x of state.transactions) if (x.transferId === p.transferId) taken.add(x.id); }
      out.push({ key: 's:' + s.id + ':' + o.date, sched: s, tx: p, twin, occDate: o.date, date: p?.date || o.date, amount: p?.amount || o.amount, type: s.type, label: schedLabel(s, o.date), account: s.account, toAccount: s.toAccount, category: s.type === 'transfer' ? SYSTEM.transfer : s.category });
    }
  }
  for (const t of state.transactions) if (isPlanned(t) && !t.recurringId && !taken.has(t.id) && t.date.startsWith(month) && (!acc || t.account === acc))
    out.push({ key: 't:' + t.id, tx: t, date: t.date, amount: t.amount, type: t.type, label: t.label, account: t.account, category: t.category });
  return out.sort((a, b) => a.date.localeCompare(b.date));
}
function doneList(month, acc = '') {
  return state.transactions.filter(t => t.recurringId && !isPlanned(t) && (t.recurringDate || t.date).startsWith(month) && (!acc || t.account === acc)).sort((a, b) => a.date.localeCompare(b.date));
}
/* Débits de carte différée tombant dans le mois */
/* Montant d'un achat carte différée dans le débit (un remboursement sur la carte vient en déduction) */
const defAmt = t => t.type === 'income' ? -t.amount : t.amount;
function cardDues(month, acc = '') {
  const map = new Map();
  for (const t of state.transactions) {
    if (t.payment !== 'deferred' || isPlanned(t) || !t.dueDate?.startsWith(month) || (acc && t.account !== acc)) continue;
    const k = t.account + '|' + t.dueDate; const e = map.get(k) || { account: t.account, date: t.dueDate, amount: 0, count: 0 };
    e.amount += defAmt(t); e.count++; map.set(k, e);
  }
  return [...map.values()].sort((a, b) => a.date.localeCompare(b.date));
}
function pendingDeferred(acc = '') {
  const t0 = today();
  return state.transactions.filter(t => t.payment === 'deferred' && !isPlanned(t) && t.dueDate > t0 && (!acc || t.account === acc)).sort((a, b) => b.date.localeCompare(a.date));
}
/* Solde prévu en fin de mois (mois courant ou futur) */
function forecast(month, acc = '') { return forecastAt(endOfMonth(month), acc); }
/* Solde prévu à une date précise (échéances et carte différée comprises) */
function forecastAt(end, acc = '') {
  const month = end.slice(0, 7), cur = thisMonth();
  let total = 0, missing = 0;
  for (const a of activeAccounts()) { if (acc && a.id !== acc) continue; const b = balance(a.id, end); if (b === null) missing++; else total += b; }
  const has = id => { const a = accountById(id); return a && a.opening != null && !a.archived && (!acc || id === acc); };
  for (let m = cur; m <= month; m = addMonths(m, 1)) {
    for (const d of dueList(m)) {
      if (d.type === 'transfer') { if (d.date <= end) { if (has(d.account)) total -= d.amount; if (has(d.toAccount)) total += d.amount; } continue; }
      if (!has(d.account)) continue;
      const s = d.sched, a = accountById(d.account);
      const sign = d.type === 'income' ? 1 : -1;
      let cd = d.tx ? cashDate(d.tx) : d.date;
      if (!d.tx && s && s.payment === 'card' && isDeferredAcc(a)) cd = dueDateFor(a, d.date);
      if (cd <= end) total += sign * d.amount;
    }
    if (monthIndex(month) - monthIndex(m) > 24) break;
  }
  return { total, missing };
}
/* Mouvements d'argent d'un mois (mois courant : ce qui reste à passer ; mois à venir : tout le mois),
   comptés le jour où l'argent quitte ou arrive sur le compte, exactement comme forecastAt.
   Ainsi : fin du mois précédent (ou solde d'aujourd'hui) + net = fin du mois prévue. Ne modifie aucune donnée. */
function monthFlows(m, acc = '') {
  const cur = thisMonth(), hi = endOfMonth(m), lo = m === cur ? null : endOfMonth(addMonths(m, -1)), t0 = today();
  const r = { dep: 0, nDep: 0, card: 0, rev: 0, nRev: 0, trOut: 0, trIn: 0, net: 0, cardFrom: new Set(), cardDebits: new Set(), nCardSched: 0, cardSched: 0 };
  const has = id => { const a = accountById(id); return a && a.opening != null && !a.archived && (!acc || id === acc); };
  const inWin = d => d <= hi && (lo === null || d > lo);
  for (let mm = cur; mm <= m; mm = addMonths(mm, 1)) {
    for (const d of dueList(mm)) {
      if (d.type === 'transfer') { if (inWin(d.date)) { if (has(d.account)) r.trOut += d.amount; if (has(d.toAccount)) r.trIn += d.amount; } continue; }
      if (!has(d.account)) continue;
      const s = d.sched, a = accountById(d.account);
      let cd = d.tx ? cashDate(d.tx) : d.date, isCard = !!d.tx && d.tx.payment === 'deferred';
      if (!d.tx && s && s.payment === 'card' && isDeferredAcc(a)) { cd = dueDateFor(a, d.date); isCard = true; }
      if (!inWin(cd)) continue;
      if (isCard) { r.card += d.type === 'income' ? -d.amount : d.amount; r.cardFrom.add(d.date.slice(0, 7)); r.cardDebits.add(cd); if (!d.tx) { r.nCardSched++; r.cardSched += d.type === 'income' ? -d.amount : d.amount; } }
      else if (d.type === 'income') { r.rev += d.amount; r.nRev++; } else { r.dep += d.amount; r.nDep++; }
    }
    if (monthIndex(m) - monthIndex(mm) > 24) break;
  }
  const low = lo === null ? t0 : lo; // opérations réelles : après aujourd'hui (mois courant) ou après la fin du mois précédent
  for (const a of activeAccounts()) {
    if (!has(a.id)) continue;
    for (const t of state.transactions) {
      if (t.account !== a.id || isPlanned(t)) continue;
      const d = cashDate(t); if (!(d >= a.start) || d <= low || d > hi) continue;
      const v = cashDelta(t); if (!v) continue;
      if (t.treatment === 'transfer') { if (v < 0) r.trOut -= v; else r.trIn += v; }
      else if (t.payment === 'deferred') { r.card -= v; r.cardFrom.add(t.date.slice(0, 7)); r.cardDebits.add(d); }
      else if (v > 0) { r.rev += v; r.nRev++; } else { r.dep -= v; r.nDep++; }
    }
  }
  r.net = r.rev - r.dep - r.card + r.trIn - r.trOut;
  return r;
}
/* Accueil : l'argent du mois SUR LE COMPTE (entrées / sorties comptées le jour où elles passent sur le compte).
   La carte différée compte le mois de son prélèvement (achats de novembre → sorties de décembre).
   Déjà passé = opérations réelles jusqu'à aujourd'hui ; à venir = le reste (échéances, carte différée à débiter). Ne modifie rien. */
function cashMonth(m, g = 'all', acc = '') {
  const cur = thisMonth(), t0 = today(), lo = endOfMonth(addMonths(m, -1)), hi = endOfMonth(m), nx = endOfMonth(addMonths(m, 1));
  const r = { inDone: 0, outDone: 0, inNext: 0, outNext: 0, card: 0, cardDates: new Set(), cardFrom: new Set(), nextCard: 0, nextCardDates: new Set(), cardItems: [], nextCardItems: [] };
  const accOk = id => { const a = accountById(id); return a && !a.archived && (!acc || id === acc); };
  const share = (cat, splits, amount) => splits?.length ? splits.filter(l => inView(l.category, g)).reduce((x, l) => x + l.amount, 0) : (inView(cat, g) ? amount : 0);
  const add = (v, done) => { if (v > 0) { if (done) r.inDone += v; else r.inNext += v; } else if (v < 0) { if (done) r.outDone -= v; else r.outNext -= v; } };
  for (const t of state.transactions) {
    if (isPlanned(t) || t.treatment === 'settlement' || !accOk(t.account)) continue;
    const d = cashDate(t);
    if (t.payment === 'deferred' && t.date.startsWith(m) && d > hi && d <= nx) { const v = share(t.category, t.splits, t.amount) * (t.type === 'income' ? -1 : 1); if (v) { r.nextCard += v; r.nextCardDates.add(d); r.nextCardItems.push({ date: t.date, debit: d, label: t.label, category: t.category, amount: v, id: t.id }); } }
    if (d <= lo || d > hi) continue;
    let v;
    if (t.treatment === 'transfer') { if (!acc) continue; v = cashDelta(t); }
    else v = share(t.category, t.splits, t.amount) * (t.type === 'income' ? 1 : -1);
    if (!v) continue;
    add(v, d <= t0);
    if (t.payment === 'deferred') { r.card -= v; r.cardDates.add(d); r.cardFrom.add(t.date.slice(0, 7)); r.cardItems.push({ date: t.date, debit: d, label: t.label, category: t.category, amount: -v, id: t.id }); }
  }
  if (m >= cur) for (let mm = cur; mm <= addMonths(m, 1); mm = addMonths(mm, 1)) {
    for (const d of dueList(mm)) {
      if (d.type === 'transfer') { if (!acc || d.date <= lo || d.date > hi) continue; if (d.account === acc) add(-d.amount, false); if (d.toAccount === acc) add(d.amount, false); continue; }
      if (!accOk(d.account)) continue;
      const s = d.sched, a = accountById(d.account);
      let cd = d.tx ? cashDate(d.tx) : d.date, isCard = !!d.tx && d.tx.payment === 'deferred';
      if (!d.tx && s && s.payment === 'card' && isDeferredAcc(a)) { cd = dueDateFor(a, d.date); isCard = true; }
      const v = share(d.category, d.tx?.splits, d.amount) * (d.type === 'income' ? 1 : -1); if (!v) continue;
      if (isCard && d.date.startsWith(m) && cd > hi && cd <= nx) { r.nextCard -= v; r.nextCardDates.add(cd); r.nextCardItems.push({ date: d.date, debit: cd, label: d.label, category: d.category, amount: -v, planned: true }); }
      if (cd <= lo || cd > hi || mm > m) continue;
      add(v, false);
      if (isCard) { r.card -= v; r.cardDates.add(cd); r.cardFrom.add(d.date.slice(0, 7)); r.cardItems.push({ date: d.date, debit: cd, label: d.label, category: d.category, amount: -v, planned: true }); }
    }
  }
  r.in = r.inDone + r.inNext; r.out = r.outDone + r.outNext; r.net = r.in - r.out;
  r.end = m < cur ? holdings(hi, acc).total : forecast(m, acc).total;
  return r;
}
const prevDay = d => { const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() - 1); return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate()); };
/* Prochain revenu prévu (échéance) après aujourd'hui */
function nextIncome(acc = '', from = today()) {
  for (let m = from.slice(0, 7), i = 0; i < 3; i++, m = addMonths(m, 1)) {
    const l = dueList(m, acc).filter(d => d.type === 'income' && d.date > from && (!acc || d.account === acc));
    if (l.length) return l[0];
  }
  return null;
}
/* Revenu principal à venir : le plus gros revenu prévu dans les 40 prochains jours (ex. la pension de fin de mois) */
function mainIncome(acc = '', from = today()) {
  const lim = new Date(new Date(from + 'T12:00:00').getTime() + 40 * 864e5).toISOString().slice(0, 10); let best = null;
  for (let m = from.slice(0, 7), i = 0; i < 3; i++, m = addMonths(m, 1))
    for (const d of dueList(m, acc)) if (d.type === 'income' && d.date > from && d.date <= lim && (!acc || d.account === acc) && (!best || d.amount > best.amount || (d.amount === best.amount && d.date < best.date))) best = d;
  return best;
}
/* Revenus / dépenses encore prévus (pas encore passés) qui comptent pour le budget du mois */
function monthPlanned(month, group = 'all', acc = '') {
  const r = { income: 0, expense: 0 };
  const add = d => {
    if (d.type === 'transfer' || (acc && d.account !== acc)) return;
    if (d.category === OFF_CAT || !inView(d.category, group)) return;
    r[d.type] += d.amount;
  };
  for (const d of dueList(month, acc)) if (!d.sched?.nextMonthBudget && !(d.tx?.budgetMonth && d.tx.budgetMonth !== month)) add(d);
  for (const d of dueList(addMonths(month, -1), acc)) if (d.sched?.nextMonthBudget) add(d);
  return r;
}

/* ---------- Création d'opérations ---------- */
function buildTx(f) {
  const acc = accountById(f.account); if (!acc) throw Error('Choisissez un compte.');
  const amount = typeof f.amount === 'number' ? f.amount : parseAmount(f.amount);
  if (!Number.isSafeInteger(amount) || amount <= 0) throw Error('Indiquez un montant supérieur à zéro.');
  if (!validDate(f.date)) throw Error('Date incorrecte.');
  const label = String(f.label || '').trim().slice(0, 100); if (!label) throw Error('Indiquez un libellé (où / quoi ?).');
  const category = f.category || 'Autres';
  const t = { id: f.id || uid(), account: acc.id, type: f.type === 'income' ? 'income' : 'expense', date: f.date, amount, label, category, _at: Date.now() };
  if (f.subcategory) t.subcategory = f.subcategory;
  if (f.note) t.note = String(f.note).slice(0, 500);
  const pay = f.payment || 'card';
  if (t.type === 'expense' && pay === 'card' && isDeferredAcc(acc)) { t.payment = 'deferred'; t.dueDate = f.dueDate && validDate(f.dueDate) ? f.dueDate : dueDateFor(acc, t.date); }
  else t.payment = pay === 'cardNow' ? 'card' : pay;
  if (f.planned) t.status = 'planned';
  if (f.budgetMonth && validMonth(f.budgetMonth) && f.budgetMonth !== t.date.slice(0, 7)) t.budgetMonth = f.budgetMonth;
  if (f.splits?.length) {
    const sum = f.splits.reduce((a, l) => a + l.amount, 0);
    if (sum !== amount) throw Error('Le détail fait ' + money(sum) + ' au lieu de ' + money(amount) + '.');
    t.splits = f.splits; t.category = f.splits[0].category; t.subcategory = f.splits[0].subcategory || undefined;
  }
  for (const k of ['recurringId', 'recurringDate', 'importId', 'groupId', 'treatment', 'transferId', 'chequeNumber', 'bankLabel', 'store']) if (f[k]) t[k] = f[k];
  if (t.type === 'income') { const g = typeof f.gross === 'number' ? f.gross : parseAmount(f.gross || ''); if (g && g > amount) t.gross = g; } // prix payé par le client (location via plateforme)
  return t;
}
/* Location via Airbnb / Booking : le montant = la somme réellement reçue ; la commission se déduit du prix client */
const PLATFORMS = ['Airbnb', 'Booking'];
const commissionOf = t => t.type === 'income' && t.gross > t.amount ? t.gross - t.amount : 0;
const isRentIncome = (cat, sub) => cat === 'Bungalow · Revenus' && sub !== 'Location en direct' && sub !== 'Ménage facturé' && sub !== 'Taxe de séjour encaissée';
function upsertTx(t) { const i = state.transactions.findIndex(x => x.id === t.id); if (i >= 0) state.transactions[i] = t; else state.transactions.push(t); }
function deleteTx(id) {
  const t = state.transactions.find(x => x.id === id); if (!t) return;
  const ids = new Set([id]);
  if (t.transferId) state.transactions.filter(x => x.transferId === t.transferId).forEach(x => ids.add(x.id));
  state.transactions = state.transactions.filter(x => !ids.has(x.id));
}
function createTransfer(from, to, date, amount, label) {
  if (!from || !to || from === to) throw Error('Choisissez deux comptes différents.');
  if (!validDate(date) || !Number.isSafeInteger(amount) || amount <= 0) throw Error('Montant ou date incorrect.');
  const transferId = uid(), out = [];
  for (const [account, type] of [[from, 'expense'], [to, 'income']]) {
    const t = { id: uid(), transferId, account, type, date, amount, label: label || 'Virement entre mes comptes', category: SYSTEM.transfer, treatment: 'transfer', payment: 'transfer', note: 'De ' + accName(from) + ' vers ' + accName(to), _at: Date.now() };
    state.transactions.push(t); out.push(t);
  }
  return out;
}
function confirmDue(d, amount, date) {
  if (d.tx && d.twin && d.sched.type === 'transfer' && !d.tx.transferId) { state.transactions = state.transactions.filter(x => x !== d.tx); d = { ...d, tx: null, twin: false }; } // simple dépense « virement » → vrai virement vers l'épargne
  if (d.tx && d.twin) { const legs = d.tx.transferId ? state.transactions.filter(x => x.transferId === d.tx.transferId) : [d.tx]; for (const x of legs) { delete x.status; x.amount = amount; if (date) x.date = date; x.recurringId = d.sched.id; x.recurringDate = d.occDate; if (x.payment === 'deferred') x.dueDate = dueDateFor(accountById(x.account), x.date); } return d.tx; }
  if (d.tx) { d.tx.status = undefined; delete d.tx.status; d.tx.amount = amount; if (date) { d.tx.date = date; if (d.tx.payment === 'deferred') d.tx.dueDate = dueDateFor(accountById(d.tx.account), date); } return d.tx; }
  const s = d.sched;
  if (s.type === 'transfer') { const ts = createTransfer(s.account, s.toAccount, date || d.date, amount, s.label); ts.forEach(t => { t.recurringId = s.id; t.recurringDate = d.date; }); return ts[0]; }
  const t = buildTx({ account: s.account, type: s.type, date: date || d.date, amount, label: schedLabel(s, d.date), note: s.note, category: s.category, subcategory: s.subcategory, payment: s.payment || 'directDebit', splits: s.splits?.length && s.amount === amount ? s.splits : undefined, recurringId: s.id, recurringDate: d.date, budgetMonth: s.nextMonthBudget ? addMonths(d.date.slice(0, 7), 1) : undefined });
  state.transactions.push(t); return t;
}

/* ---------- Prêts, crédits et achats en plusieurs fois ----------
   Seule la mensualité réellement payée compte dans le budget du mois.
   loan  : { id, kind:'loan', name, account, schedId, remaining, refDate, end?, borrowed?, closed?, closeAmount? }
   split : { id, kind:'split', name, account, schedId, total, n, closed?, closeAmount? }  (échéance à dates précises) */
const loanSched = l => state.schedules.find(s => s.id === l.schedId) || null;
const schedLabel = (s, date) => { if (!s.splitN || !s.custom?.length) return s.label; const i = s.custom.findIndex(x => x.date === date); return i >= 0 ? s.label + ' ' + (i + 1) + '/' + s.splitN : s.label; };
/* Occurrences pas encore payées, à partir du mois en cours */
function openOcc(s, untilMonth, max = 600) {
  const out = []; if (!s || s.paused) return out;
  if (s.custom?.length) return s.custom.filter(x => !isDone(s, x.date) && !isSkipped(s, x.date)).slice(0, max);
  let m = today().slice(0, 7);
  for (let i = 0; i < 600 && out.length < max; i++, m = addMonths(m, 1)) {
    if (untilMonth && m > untilMonth) break; if (s.end && m > s.end) break;
    for (const o of occurrences(s, m)) if (!isDone(s, o.date) && !isSkipped(s, o.date)) out.push(o);
  }
  return out.slice(0, max);
}
function loanInfo(l) {
  const s = loanSched(l), t0 = today(), soldNow = !!(l.closed && l.closed <= t0);
  if (l.kind === 'debt' || l.kind === 'owed') return debtInfo(l, s);
  if (l.kind === 'split') {
    const left = openOcc(s), sum = left.reduce((a, x) => a + x.amount, 0);
    const rem = soldNow ? 0 : l.closed ? (l.closeAmount ?? sum) : sum, n = soldNow || l.closed ? 0 : left.length;
    return { rem, n, monthly: s?.amount || 0, total: l.total, pct: l.total ? Math.min(100, Math.round((l.total - rem) / l.total * 100)) : null, end: s?.custom?.at(-1)?.date || '', next: left[0] || null, done: !rem && !n };
  }
  const paid = s ? state.transactions.filter(t => t.recurringId === s.id && !isPlanned(t) && t.date > l.refDate).reduce((a, t) => a + t.amount, 0) : 0;
  let rem = Math.max(0, (l.remaining || 0) - paid);
  if (l.closed) rem = soldNow ? 0 : (l.closeAmount ?? rem);
  const monthly = s?.amount || 0;
  let n = 0, end = l.end || '';
  if (rem > 0 && !l.closed && s) {
    if (l.end) n = openOcc(s, l.end).length;
    else if (monthly) { n = Math.ceil(rem / monthly); end = openOcc(s, '', n).at(-1)?.date.slice(0, 7) || ''; }
  }
  return { rem, n, monthly, total: l.borrowed || 0, pct: l.borrowed ? Math.max(0, Math.min(100, Math.round((l.borrowed - rem) / l.borrowed * 100))) : null, end, next: s ? openOcc(s, '', 1)[0] || null : null, done: soldNow };
}
/* ---------- Dettes envers une personne ou un organisme (kind 'debt') et argent prêté (kind 'owed') ----------
   Reste = montant de départ + pénalités ajoutées − paiements faits (opérations liées). Les pénalités ne sont pas des
   opérations : elles augmentent seulement le reste. Les paiements sont de vraies opérations (comptées dans le budget). */
const debtFees = l => (l.events || []).filter(e => e.type === 'fee').reduce((a, e) => a + (e.amount || 0), 0);
const debtPays = l => state.transactions.filter(t => (t.debtId === l.id || (l.schedId && t.recurringId === l.schedId)) && !isPlanned(t));
function debtInfo(l, s = loanSched(l)) {
  const base = (l.total || 0) + debtFees(l), paid = debtPays(l).reduce((a, t) => a + t.amount, 0), rem = Math.max(0, base - paid);
  const monthly = l.agree?.mode === 'monthly' ? (l.agree.amount || 0) : 0;
  let n = 0, end = '';
  if (rem > 0 && monthly) { n = Math.ceil(rem / monthly); end = s ? (openOcc(s, '', n).at(-1)?.date || '') : addMonths(thisMonth(), n - 1); }
  else if (rem > 0 && l.agree?.mode === 'once') end = l.agree.date || '';
  return { rem, n, monthly, total: base, paid, fees: debtFees(l), pct: base ? Math.min(100, Math.round(paid / base * 100)) : null, end, next: rem > 0 && s ? openOcc(s, '', 1)[0] || null : null, done: base > 0 && rem === 0 };
}
/* L'échéance d'un accord mensuel s'arrête quand la dette est payée (fin recalculée après chaque paiement ou pénalité) */
function syncDebtSched(l) {
  const s = loanSched(l); if (!s) return;
  const i = debtInfo(l, s), m0 = thisMonth();
  if (l.agree?.mode !== 'monthly' || i.rem <= 0) { s.end = s.custom ? s.end : (debtPays(l).some(t => t.recurringId === s.id && t.date.slice(0, 7) === m0) ? m0 : addMonths(m0, -1)); if (s.end < s.start) s.end = s.start; return; }
  const e0 = s.end; delete s.end;
  const occ = openOcc(s, '', Math.ceil(i.rem / (s.amount || 1)));
  s.end = occ.at(-1)?.date.slice(0, 7) || e0 || m0;
}
/* Mensualité minimale de chaque dette en cours, pour le plan et la « part des revenus » */
function debtItems() {
  return (state.loans || []).filter(l => l.kind !== 'owed').map(l => ({ l, i: loanInfo(l) })).filter(x => !x.i.done && x.i.rem > 0 && !(x.l.closed))
    .map(x => ({ id: x.l.id, name: x.l.name, kind: x.l.kind || 'loan', bal: x.i.rem, rate: Math.max(0, Number(x.l.rate) || 0) / 1200, min: x.l.kind === 'split' ? (x.i.next?.amount || x.i.monthly || 0) : (x.i.monthly || 0) }));
}
/* Plan de remboursement : chaque mois on paie les minimums, puis la somme en plus (et les mensualités des dettes finies)
   va sur une seule dette : la plus petite (« small ») ou la plus chère (« rate »). Estimation, mois par mois. */
function debtPlan(extra = 0, method = 'small') {
  const items = debtItems();
  const pick = (a, b) => method === 'rate' ? (b.rate - a.rate) || (a.bal - b.bal) : (a.bal - b.bal) || (b.rate - a.rate);
  const run = E => {
    const d = items.map(x => ({ ...x, done: false })); let m = 0, interest = 0; const finish = {};
    while (d.some(x => x.bal > 0) && m < 600) {
      const before = d.reduce((a, x) => a + x.bal, 0); m++;
      for (const x of d) if (x.bal > 0) { const it = Math.round(x.bal * x.rate); interest += it; x.bal += it; }
      let pool = E + d.filter(x => x.done).reduce((a, x) => a + x.min, 0);
      for (const x of d) if (x.bal > 0) { const p = Math.min(x.min, x.bal); x.bal -= p; pool += x.min - p; }
      for (const x of d.filter(y => y.bal > 0).sort(pick)) { if (pool <= 0) break; const p = Math.min(pool, x.bal); x.bal -= p; pool -= p; }
      for (const x of d) if (x.bal <= 0 && !x.done) { x.done = true; finish[x.id] = m; }
      if (d.reduce((a, x) => a + x.bal, 0) >= before) return { months: null, interest, finish, stuck: d.filter(x => x.bal > 0).map(x => x.name) };
    }
    return { months: d.some(x => x.bal > 0) ? null : m, interest, finish, stuck: [] };
  };
  const order = [...items].sort(pick);
  return { items, order, plan: run(extra), base: run(0) };
}
/* Part des revenus qui part en crédits : mensualités en cours ÷ revenus moyens des 3 derniers mois */
function debtShare() {
  const mins = debtItems().reduce((a, x) => a + x.min, 0); let inc = 0, k = 0;
  for (let j = 1; j <= 3; j++) { const v = monthTotals(addMonths(thisMonth(), -j)).income; if (v > 0) { inc += v; k++; } }
  const income = k ? Math.round(inc / k) : 0;
  return { mins, income, pct: income ? Math.round(mins / income * 100) : null };
}
/* Solder : une seule opération, hors budget sauf si demandé ; les mensualités suivantes s'arrêtent */
function closeLoan(l, o) {
  const s = loanSched(l);
  const t = buildTx({ type: 'expense', account: o.account, date: o.date, amount: o.amount, label: 'Solde ' + l.name, category: o.inBudget ? (s?.category || 'Crédits') : OFF_CAT, subcategory: o.inBudget ? (s?.subcategory || '') : '', payment: 'directDebit', planned: o.date > today(), note: l.kind === 'split' ? 'Reste payé en une fois' : 'Remboursement anticipé' });
  t.loanId = l.id; state.transactions.push(t);
  if (s) {
    if (s.custom?.length) { s.custom = s.custom.filter(x => isDone(s, x.date)); if (!s.custom.length) s.paused = true; else s.end = s.custom.at(-1).date.slice(0, 7); }
    else {
      const m = o.date.slice(0, 7), paidThisMonth = state.transactions.some(x => x.recurringId === s.id && (x.recurringDate || x.date).startsWith(m));
      const end = paidThisMonth || !schedDays(s).some(d => clampDay(m, d) > o.date) ? m : addMonths(m, -1);
      s.end = end; if (end < s.start) s.paused = true;
    }
  }
  l.closed = o.date; l.closeAmount = o.amount; l.closeTx = t.id;
  return t;
}
/* Plan d'un achat en plusieurs fois : la dernière mensualité absorbe l'arrondi */
function splitPlan(total, n, per, start) {
  if (!validDate(start) || !(n >= 2)) return [];
  const p = per > 0 ? per : Math.round(total / n), last = per > 0 ? per : total - p * (n - 1), ym = start.slice(0, 7), day = Number(start.slice(8));
  return Array.from({ length: n }, (_, k) => ({ date: clampDay(addMonths(ym, k), day), amount: k === n - 1 ? last : p }));
}

/* ---------- Enseigne (3e niveau : Achats › Achat en ligne › Amazon) ----------
   Déduite du libellé et du détail pour l'affichage ; enregistrée seulement si on la saisit soi-même. */
const STORES = [['Amazon', /amazon|amzn/], ['Cdiscount', /cdiscount/], ['Microsoft', /microsoft|xbox/], ['Google', /google/], ['Apple', /apple\.com|\bapple\b|itunes/], ['PayPal', /paypal/],
  ['Fnac', /\bfnac\b/], ['Darty', /\bdarty\b/], ['Boulanger', /\bboulanger\b/], ['Ikea', /\bikea\b/], ['Decathlon', /decathlon/], ['Leroy Merlin', /leroy ?merlin/], ['Castorama', /castorama/], ['Temu', /\btemu\b/], ['Shein', /\bshein\b/], ['AliExpress', /aliexpress/], ['Vinted', /vinted/], ['Leboncoin', /leboncoin/],
  ['Leclerc', /leclerc/], ['Carrefour', /carrefour/], ['Lidl', /\blidl\b/], ['Auchan', /auchan/], ['Intermarché', /intermarche/], ['Super U', /super ?u\b|hyper ?u\b|\bu express/], ['Aldi', /\baldi\b/], ['Casino', /\bcasino\b/], ['Monoprix', /monoprix/], ['Picard', /picard/],
  ['TotalEnergies', /totalenergies|\btotal\b(?!\s*(\d|des\b|du\b|de\b|:|€))/], ['Esso', /\besso\b/], ['BP', /\bbp\b/], ['Shell', /\bshell\b/],
  ['Netflix', /netflix/], ['Spotify', /spotify/], ['Deezer', /deezer|dezzer/], ['Disney+', /disney/], ['Canal+', /canal ?\+|canalplus/],
  ['Orange', /\borange\b/], ['SFR', /\bsfr\b/], ['Free', /\bfree mobile|\bfree\b/], ['Bouygues', /bouygues/], ['EDF', /\bedf\b/], ['Engie', /engie/], ['Oney', /\boney\b/], ['Cofidis', /cofidis/],
  ['La Poste', /la poste|colissimo/], ['Chronopost', /chronopost/], ['UPS', /\bups\b/], ['DHL', /\bdhl\b/], ['Mondial Relay', /mondial ?relay/], ['Relais Colis', /relais ?colis/], ['GLS', /\bgls\b/], ['FedEx', /fedex/]];
/* Vos enseignes (privées, dans vos données) : nom + mots du relevé, reconnues avant la liste fournie */
const storeWords = st => String(st.words || '').split(',').map(w => norm(w).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
function storeGuess(t) {
  const n = ' ' + norm((t.label || '') + ' ' + (t.note || '')).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ') + ' ';
  for (const st of state.stores || []) for (const w of storeWords(st)) if (n.includes(' ' + w + ' ')) return st.name;
  const n2 = ' ' + norm((t.label || '') + ' ' + (t.note || '')) + ' ';
  for (const [name, re] of STORES) if (re.test(n2)) return name; return '';
}
/* Mot à retenir pour une opération : le libellé sans les mots bancaires, sinon le détail du relevé */
function storeLearnWord(label, note) { const k = ruleWords(label); if (k) return k.toUpperCase(); const d = String(note || '').match(/D[ée]tail\s*:\s*([^·]+)/i); return d ? (ruleWords(d[1]) || '').toUpperCase() : ''; }
function learnStore(name, word) {
  name = String(name || '').trim(); word = String(word || '').trim(); if (!name || !word) return null;
  state.stores ||= []; let st = state.stores.find(x => norm(x.name) === norm(name));
  if (!st) { st = { id: uid(), name, words: '' }; state.stores.push(st); }
  if (!storeWords(st).includes(norm(word).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim())) st.words = [st.words, word].filter(Boolean).join(', ');
  return st;
}
const storeOf = t => t.store || storeGuess(t);

/* ---------- Noms harmonisés : le nom = l'enseigne (à qui j'ai payé) ; le moyen de paiement est à part ---------- */
const VIA_NAMES = ['PayPal', 'Oney', 'Floa', 'Cofidis', 'Alma', 'Klarna', 'Cetelem', 'Sofinco', 'Franfinance', 'Younited', 'Scalapay'];
const VIA_RE = /\b(paypal|oney|floa|cofidis|alma|klarna|cetelem|sofinco|franfinance|younited|scalapay)\b/;
const GENERIC_LBL = /^(carte|cb|paiement|achat|prlv|prelevement|vir|virement|retrait|dab|pret|echeance|facture|operation|\d+ ?x)\b/;
const titleCase = s => String(s).toLowerCase().replace(/(^|[\s\-'’])([a-zà-ÿ])/g, (m, a, b) => a + b.toUpperCase());
const detailOf = t => { const m = String(t.note || '').match(/D[ée]tail\s*:\s*([^·]+)/i); return m ? m[1].trim() : ''; };
/* Enseigne reconnue dans un texte (vos enseignes d'abord), sans les organismes de paiement (PayPal, Oney…) */
function storeIn(text) {
  const n = ' ' + norm(text).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ') + ' ';
  for (const st of state.stores || []) if (!VIA_RE.test(norm(st.name))) for (const w of storeWords(st)) if (n.includes(' ' + w + ' ')) return st.name;
  for (const [name, re] of STORES) if (!VIA_RE.test(norm(name)) && re.test(' ' + norm(text) + ' ')) return name;
  return '';
}
/* Nom proposé pour une opération, ou '' si le nom actuel convient */
function nameFor(t) {
  if (t.treatment === 'transfer' || t.treatment === 'settlement' || t.transferId) return '';
  const cur = String(t.label || ''), raw = t.bankLabel || cur, n = norm(raw);
  const bankish = GENERIC_LBL.test(n) || VIA_RE.test(n) || (cur === cur.toUpperCase() && /[A-Z]/.test(cur));
  if (!bankish) return '';
  const det = detailOf(t);
  let name = det ? storeIn(det) : '';
  if (!name && det) { const k = ruleWords(det); if (k && !VIA_RE.test(k) && !GENERIC_LBL.test(k)) name = titleCase(k); }
  if (!name) name = storeIn(raw);
  if (!name) return '';
  const frac = (cur.match(/\b(\d+)\s*\/\s*(\d+)\s*$/) || [])[0];
  if (frac && !name.includes('/')) name += ' ' + frac.replace(/\s/g, '');
  return norm(name) === norm(cur) ? '' : name;
}
const harmonizeList = () => state.transactions.filter(t => !t.nameOk && !isPlanned(t)).map(t => ({ t, name: nameFor(t) })).filter(x => x.name).sort((a, b) => b.t.date.localeCompare(a.t.date));
function applyNames(rows, learn) {
  for (const { t, name } of rows) { if (!t.bankLabel) t.bankLabel = t.label; t.label = name; if (learn) { const w = storeLearnWord(t.bankLabel, t.note); if (w && !VIA_RE.test(norm(w))) learnStore(name.replace(/\s+\d+\/\d+$/, ''), w); } }
}

/* ---------- Caisse d'espèces : contenu en billets/pièces, rendu de monnaie, comptages ---------- */
const DENOMS = [20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2, 1];
const denLabel = c => c >= 100 ? c / 100 + ' €' : (c / 100).toFixed(2).replace('.', ',') + ' €';
const cashAccounts = () => activeAccounts().filter(a => a.type === 'especes');
const cashContent = accId => ({ ...(state.cash?.[accId]?.den || {}) });
const denTotal = den => Object.entries(den || {}).reduce((t, [k, n]) => t + Number(k) * n, 0);
function setCashContent(accId, den) { state.cash ||= {}; const d = {}; for (const k of DENOMS) if (den[k] > 0) d[k] = den[k]; state.cash[accId] = { den: d, at: today() }; }
function moveCash(accId, plus = {}, minus = {}) { const den = cashContent(accId); for (const [k, n] of Object.entries(plus)) den[k] = (den[k] || 0) + n; for (const [k, n] of Object.entries(minus)) den[k] = Math.max(0, (den[k] || 0) - n); setCashContent(accId, den); }
/* Rendu : la combinaison la plus simple avec ce qu'il y a dans la caisse ; sinon sans limite (signalé) */
function changeFor(amount, den = null) {
  if (amount <= 0) return { ok: amount === 0, exact: true, pieces: {} };
  const solve = av => { const fail = new Set(); const go = (i, rem) => { if (!rem) return {}; if (i >= DENOMS.length) return null; const key = i + ':' + rem; if (fail.has(key)) return null; const d = DENOMS[i], max = Math.min(av ? (av[d] || 0) : Infinity, Math.floor(rem / d)); for (let n = max; n >= 0; n--) { const r = go(i + 1, rem - n * d); if (r) { if (n) r[d] = n; return r; } } fail.add(key); return null; }; return go(0, amount); };
  const hasDen = den && denTotal(den) > 0, r = hasDen ? solve(den) : null;
  return r ? { ok: true, exact: true, pieces: r } : { ok: true, exact: !hasDen, pieces: solve(null) || {} };
}
/* Astuce « faire l'appoint » : un petit complément pour rendre un seul billet ou une seule pièce */
function appointTip(change, den = null) {
  if (change <= 0) return null;
  const n = Object.values(changeFor(change, den).pieces).reduce((a, b) => a + b, 0); if (n <= 1) return null;
  for (const d of [...DENOMS].reverse()) if (d > change && d - change <= 500 && (!den || !denTotal(den) || den[d] > 0)) return { extra: d - change, give: d };
  return null;
}
/* Comptage : enregistre le contenu réel, l'écart, et ajuste si demandé (une opération « Écart de caisse ») */
function recordCount(accId, den, adjust) {
  const counted = denTotal(den), expected = balance(accId) || 0, diff = counted - expected;
  const rec = { id: uid(), account: accId, date: today(), counted, expected, diff };
  if (adjust && diff) { const t = buildTx({ type: diff < 0 ? 'expense' : 'income', account: accId, date: today(), amount: Math.abs(diff), label: 'Écart de caisse', category: catByName('Autres') ? 'Autres' : TODO_CAT, payment: 'cash', note: 'Comptage du ' + dateFR(today()) + ' : compté ' + money(counted) + ', attendu ' + money(expected) }); state.transactions.push(t); rec.adjTx = t.id; }
  setCashContent(accId, den); (state.cashCounts ||= []).push(rec); return rec;
}

/* ---------- Lecture d'un ticket de caisse (texte, PDF ou image lus sur l'appareil) ----------
   Seuls les articles et montants sont gardés : fidélité, carte, codes et numéros sont ignorés. */
const TK_SKIP = /total|a payer|net a payer|sous[ -]?total|tva|\bht\b|\bttc\b|carte|\bcb\b|visa|mastercard|especes|rendu|monnaie|paye|paiement|fidelit|cagnotte|solde|avantage carte|ticket|merci|\btel\b|telephone|siret|horaire|\blun\b|\bdim\b|caisse|magasin|n° |numero|transaction|autoris|client|qte x|montant|produit|article(s)? :|nb art|cumul|vous venez|obtenu/;
function parseTicketText(text) {
  const items = []; let total = 0, pending = '', done = false, wantTotal = false;
  const num = v => Math.round(parseFloat(String(v).replace(',', '.')) * 100);
  for (const raw of String(text || '').split(/\r?\n/)) {
    if (done) break;                                                                      // après le total : paiement, fidélité, TVA… ignorés
    const line = raw.replace(/€|\bEUR\b|\bEUROS?\b/gi, ' ').replace(/[ \t]+/g, ' ').trim().replace(/^(?:\*+\s*x?\s*\*?\s*|x\s+(?=[A-Z]{3}))/i, '');
    if (!line) continue;
    if (/^>>|^-{3,}|^={3,}/.test(line)) { pending = ''; continue; }                        // rayons « >> EPICERIE », séparateurs
    const n = norm(line);
    if (/\b0\d(?:[ .]\d{2}){4}\b|\b0\d{9}\b/.test(line) && !/[a-z]{3}.*\d[.,]\d{2}\s*$/i.test(line.replace(/\b0\d(?:[ .]\d{2}){4}\b/, ''))) { pending = ''; continue; }   // numéro de téléphone (01.60.58.51.35)
    const am = line.match(/(?<![\d.,])(-?\d{1,4}[.,]\d{2})\s*(?:[A-Z]{1,2}|\*|\d{1,2})?[^\w€]{0,3}$/);              // montant en fin de ligne, code TVA éventuel après
    if (wantTotal && am && !/[a-z]{3}/i.test(line.slice(0, am.index))) { total = Math.abs(num(am[1])); done = true; continue; }   // montant du total sur la ligne suivante
    if ((/total|a payer|net a payer|montant du\b|montant =/.test(n)) && !/sous[ -]?total|total (?:eligible|tva|vign|ht\b|remise|econom|des remises|fidel)|tot\.|total sur|montant (?:ht|tva)/.test(n)) { if (am) { total = Math.abs(num(am[1])); done = true; } else wantTotal = true; continue; }
    wantTotal = false;
    if (!am) { pending = !TK_SKIP.test(n) && /[a-zA-Z]{3}/.test(line) ? line : ''; continue; } // libellé sur une ligne, quantité × prix sur la suivante
    const remise = /remise|reduc|promo|bon d|coupon|avantage|offre/.test(n) || /^-/.test(am[1]);
    if (TK_SKIP.test(n) && !remise) { pending = ''; continue; }
    let label = line.slice(0, am.index).trim();
    label = label.replace(/^\d{1,2}(?:[.,]\d{1,2})?\s*%\s*/, '').replace(/^[A-D]\s+(?=\S{2})/, '').replace(/^V\d\s+/, '').replace(/^\*+\s*/, '');
    const q = label.match(/(?:^|\s)(\d{1,3}(?:[.,]\d{1,3})?)\s*[xX*]\s*(\d{1,4}[.,]\d{2})$/); let qty = 1;
    if (q) { qty = Math.round(parseFloat(q[1].replace(',', '.'))) || 1; label = label.slice(0, q.index).trim(); }
    label = label.replace(/\s+\d{1,3}(?:[.,]\d{1,3})?\s*[xX*]?$/, '').replace(/[.\s]+$/, '').trim();
    if ((!/[a-zA-Z]{2}/.test(label) || /^\d+(?:[.,]\d+)?\s*(?:kg|g|l|cl)\b|^\d+(?:[.,]\d+)?\s*[xX*]\s*\d/i.test(label)) && pending) label = pending.replace(/^V\d\s+/, '').replace(/^\*+\s*/, '');   // « 1,200 kg x 2,49 €/kg » sous le nom de l'article
    pending = '';
    if (!label || !/[a-zA-Z]{2}/.test(label)) continue;
    let amount = num(am[1]);
    if (amount < 0 || /remise|reduc|promo|bon d|coupon|avantage|offre/.test(norm(label))) { const prev = items[items.length - 1]; if (prev) prev.amount = Math.max(0, prev.amount - Math.abs(amount)); else items.push({ label: 'Remise', amount: -Math.abs(amount), qty: 1 }); continue; }
    items.push({ label, amount, qty });
  }
  /* Articles identiques regroupés : « SARD CBLE H OLIVE ×3 » */
  const map = new Map();
  for (const it of items) { const k = norm(it.label); const e = map.get(k); if (e) { e.amount += it.amount; e.qty += it.qty; } else map.set(k, { ...it }); }
  const out = [...map.values()].filter(i => i.amount !== 0);
  return { items: out, total, sum: out.reduce((a, i) => a + i.amount, 0) };
}
const TK_CATS = [
  ['Hygiène et soins', /shamp|savon|gel douche|douche|dentif|brosse a dent|deo|deodor|coton|rasoir|mouchoir|papier toil|\bpq\b|couche|lingette|creme (?:hydrat|visage|main|corps|solaire|de jour|de nuit|anti)|parfum|maquill|serviette hyg|protege|soin/],
  ['Entretien de la maison', /lessive|javel|eponge|sac poub|poubelle|essuie|sopalin|vaisselle|nettoy|detach|adouciss|ampoule|\bpile|aluminium|\balu\b|film etir|wc |canard|desodor|insectic|allume/],
  ['Animaux', /croquette|patee|litiere|\bchat\b|\bchien\b|friskies|felix|whiskas|pedigree|sheba|purina/],
];
const ticketCategory = (label, fallback) => { const n = norm(label); for (const [c, re] of TK_CATS) if (re.test(n) && catByName(c)) return c; return fallback; };
function loadScriptOnce(src) { return new Promise((ok, ko) => { if (document.querySelector('script[src="' + src + '"]')) return ok(); const el = document.createElement('script'); el.src = src; el.onload = () => ok(); el.onerror = () => ko(Error('Chargement impossible (connexion ?)')); document.head.appendChild(el); }); }
/* Photo d'un ticket papier : agrandie, en gris, contraste étiré, puis noir et blanc (bien meilleur sur papier thermique) */
async function ticketCanvas(file, th) {
  const bmp = await createImageBitmap(file), scale = Math.min(2.5, 1800 / bmp.width), w = Math.round(bmp.width * scale), h = Math.round(bmp.height * scale);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(bmp, 0, 0, w, h);
  const img = x.getImageData(0, 0, w, h), d = img.data, hist = new Uint32Array(256), L = new Uint8ClampedArray(w * h);
  for (let i = 0, j = 0; i < d.length; i += 4, j++) { const v = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) | 0; L[j] = v; hist[v]++; }
  let lo = 0, hi = 255, acc = 0; const n = w * h; for (let v = 0; v < 256; v++) { acc += hist[v]; if (acc > n * 0.01) { lo = v; break; } } acc = 0; for (let v = 255; v >= 0; v--) { acc += hist[v]; if (acc > n * 0.01) { hi = v; break; } }
  const k = 255 / Math.max(1, hi - lo);
  for (let i = 0, j = 0; i < d.length; i += 4, j++) { let v = (L[j] - lo) * k; if (th) v = v < th ? 0 : 255; d[i] = d[i + 1] = d[i + 2] = v; }
  x.putImageData(img, 0, 0); return c;
}
async function ticketFromImage(file, onProgress) {
  await loadScriptOnce('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');
  const TH = [170, 150, 190, 0]; let pass = 0; const w = await window.Tesseract.createWorker('fra', 1, { logger: m => { if (m.status === 'recognizing text' && onProgress) onProgress(Math.round((pass + m.progress) / TH.length * 100)); } });
  try {
    await w.setParameters({ tessedit_pageseg_mode: '6' });
    let best = null; const gap = r => (r.total ? Math.abs(r.total - r.sum) : 1e9) - r.items.length / 1000;
    for (; pass < TH.length; pass++) {                                   // plusieurs réglages de contraste : on garde celui dont la somme tombe juste
      const t = (await w.recognize(await ticketCanvas(file, TH[pass]))).data.text || '', r = parseTicketText(t);
      if (!best || gap(r) < best.g) best = { t, g: gap(r) };
      if (r.items.length && r.total && r.total === r.sum) break;
    }
    return best.t;
  } finally { await w.terminate(); }
}
const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';
async function ticketFromPDF(file, onProgress) {
  let pdfjs;   // la copie de pdf.js livrée avec l'appli (marche hors connexion), sinon celle en ligne
  if (window.__chargerPdf) pdfjs = (await window.__chargerPdf()).pdfjs; else { pdfjs = await import(PDFJS + 'pdf.min.mjs'); pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs'; }
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise; const lines = [];
  for (let i = 1; i <= Math.min(doc.numPages, 6); i++) {
    const tc = await (await doc.getPage(i)).getTextContent(), rows = [];
    for (const it of tc.items) { if (!it.str || !it.str.trim()) continue; const y = it.transform[5], x = it.transform[4]; let r = rows.find(r => Math.abs(r.y - y) < 3); if (!r) rows.push(r = { y, parts: [] }); r.parts.push({ x, s: it.str }); }
    rows.sort((a, b) => b.y - a.y).forEach(r => lines.push(r.parts.sort((a, b) => a.x - b.x).map(p => p.s.trim()).join('  ')));
  }
  /* PDF sans texte (ticket scanné, ou PDF masqué, enregistré en images) : chaque page est dessinée puis lue comme une photo */
  if (!lines.join('').replace(/\s/g, '').length) {
    const out = [];
    for (let i = 1; i <= Math.min(doc.numPages, 3); i++) {
      const page = await doc.getPage(i), v1 = page.getViewport({ scale: 1 }), sc = Math.min(1400 / v1.width, Math.sqrt(9e6 / (v1.width * v1.height)) * 1.0), vp = page.getViewport({ scale: sc });
      const cv = document.createElement('canvas'); cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
      await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
      const blob = await new Promise(ok => cv.toBlob(ok, 'image/png'));
      out.push(await ticketFromImage(blob, onProgress));
    }
    return out.join('\n');
  }
  return lines.join('\n');
}

/* ---------- Conversion depuis la version actuelle (v1) ---------- */
function convertV1(s1) {
  if (!s1 || !Array.isArray(s1.transactions)) throw Error('Données de la version actuelle illisibles.');
  const s = blank(); s.createdAt = today();
  const tx1 = s1.transactions;
  const ids = [...new Set(['main', ...Object.keys(s1.accounts || {}), ...tx1.map(t => t.account || 'main'), ...(s1.recurring || []).map(r => r.account)])].filter(Boolean);
  const kindMap = { current: 'courant', savings: 'epargne', cash: 'especes', revolut: 'courant' };
  for (const id of ids) {
    const c = (s1.accounts || {})[id] || {};
    if (id === 'second' && !c.name && !tx1.some(t => t.account === 'second') && c.opening == null) continue;
    const def = tx1.filter(t => (t.account || 'main') === id && t.payment === 'deferred' && t.dueDate);
    const days = {}; def.forEach(t => { const d = Number(t.dueDate.slice(8, 10)); days[d] = (days[d] || 0) + 1; });
    const debitDay = Number(Object.keys(days).sort((a, b) => days[b] - days[a])[0]) || 10;
    const type = kindMap[c.kind] || (id === 'second' ? 'courant' : 'courant');
    const hasDeferredRec = (s1.recurring || []).some(r => r.account === id && r.payment === 'deferred');
    s.accounts.push({ id, name: c.name || (id === 'main' ? 'Compte principal' : id === 'second' ? 'Second compte' : 'Compte'), bank: c.kind === 'revolut' ? (c.name || '') : '', type, card: def.length || hasDeferredRec ? 'differee' : type === 'courant' ? 'immediate' : 'aucune', debitDay, opening: Number.isSafeInteger(c.opening) ? c.opening : null, start: validDate(c.start) ? c.start : '2026-01-01', archived: false });
  }
  for (const t of tx1) {
    const n = { id: t.id, account: t.account || 'main', type: t.type, date: t.date, amount: t.amount, label: t.label || '(sans libellé)', category: t.category, payment: t.payment || 'immediate', _at: 0 };
    for (const k of ['subcategory', 'note', 'dueDate', 'treatment', 'status', 'budgetMonth', 'transferId', 'recurringId', 'recurringDate', 'importId', 'chequeNumber']) if (t[k] !== undefined && t[k] !== '' && t[k] !== null) n[k] = t[k];
    if (t.splits?.length) n.splits = t.splits.map(l => ({ label: l.label, category: l.category, subcategory: l.subcategory || '', amount: l.amount }));
    if (n.treatment === 'normal') delete n.treatment;
    if (n.status === 'realized') delete n.status;
    if (n.treatment === 'settlement') n.category = SYSTEM.settlement;
    if (n.treatment === 'transfer') n.category = SYSTEM.transfer;
    if (n.payment === 'deferred' && !validDate(n.dueDate)) n.payment = 'card';
    s.transactions.push(n);
  }
  const amountAt = (r, date) => [...(r.amountChanges || [])].sort((a, b) => a.date.localeCompare(b.date)).filter(x => x.date <= date).reduce((v, x) => x.amount, r.amount);
  const payMap = { immediate: 'directDebit', card: 'card', deferred: 'card', directDebit: 'directDebit', transfer: 'transfer', cheque: 'cheque', cash: 'cash' };
  for (const r of s1.recurring || []) {
    const n = { id: r.id, label: r.label, amount: amountAt(r, today()), type: r.type, account: r.account || 'main', category: r.category, subcategory: r.subcategory || '', payment: payMap[r.payment] || 'directDebit', day: r.day || 1, every: 1, start: (validDate(r.startDate) ? r.startDate : '2026-01-01').slice(0, 7), end: validDate(r.endDate) ? r.endDate.slice(0, 7) : '', nextMonthBudget: r.budgetOffset === 1, skip: [] };
    if (r.splits?.length) n.splits = r.splits.map(l => ({ label: l.label, category: l.category, subcategory: l.subcategory || '', amount: l.amount }));
    if (r.schedule?.length) n.custom = r.schedule.map(x => ({ date: x.date, amount: x.amount }));
    if (r.detail) n.note = r.detail;
    s.schedules.push(n);
  }
  /* Catégories : proposées + celles utilisées, en respectant les catégories masquées */
  const hidden = new Set((s1.lists?.hiddenCategories || []).map(norm));
  const used = new Set([...s.transactions.flatMap(t => [t.category, ...(t.splits || []).map(l => l.category)]), ...s.schedules.map(r => r.category), ...Object.keys(s1.budgets || {}).filter(c => s1.budgets[c] > 0)]);
  for (const name of used) if (name && !s.categories.some(c => c.name === name)) s.categories.push({ name, group: guessGroup(name), kind: s.transactions.some(t => t.category === name && t.type === 'income') ? 'in' : 'out', subs: [], hidden: hidden.has(norm(name)) && !s.transactions.some(t => t.category === name && t.date >= addMonths(thisMonth(), -3)) });
  for (const x of s1.lists?.subcategories || []) { const c = s.categories.find(c => c.name === x.category); if (c && !c.subs.some(v => norm(v) === norm(x.name))) c.subs.push(x.name); }
  for (const t of s.transactions) for (const p of parts(t)) { const c = s.categories.find(c => c.name === p.category); if (c && p.subcategory && !c.subs.some(v => norm(v) === norm(p.subcategory))) c.subs.push(p.subcategory); }
  for (const [c, v] of Object.entries(s1.budgets || {})) if (Number.isSafeInteger(v) && v > 0) s.budgets[c] = v;
  s.imports = (s1.imports || []).map(b => ({ id: b.id || uid(), name: b.name, account: b.account, ids: b.ids || [], at: b.at || '' }));
  const main = s.accounts.find(a => a.id === 'main'); if (main) s.settings.defaultAccount = 'main';
  s.convertedFromV1 = new Date().toISOString();
  return validate(s);
}
function readV1Local() {
  if (!ED.v1) return null; try { const raw = localStorage.getItem(V1KEY); if (!raw) return null; const s = JSON.parse(raw); return s?.transactions ? s : null; } catch { return null; } }

/* ---------- Import CSV du relevé bancaire ---------- */
function parseCSV(text) {
  text = text.replace(/^﻿/, '');
  const first = text.split(/\r?\n/).slice(0, 15).join('\n');
  const delim = [';', ',', '\t'].map(d => [d, (first.match(new RegExp(d === '\t' ? '\t' : '\\' + d, 'g')) || []).length]).sort((a, b) => b[1] - a[1])[0][0];
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
    else if (ch === '"') q = true;
    else if (ch === delim) { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(c => c.trim()));
}
function csvDate(v) {
  v = String(v || '').trim();
  let m = v.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})/); if (m) { const y = m[3].length === 2 ? '20' + m[3] : m[3]; return y + '-' + pad(m[2]) + '-' + pad(m[1]); }
  m = v.match(/^(\d{4})-(\d{2})-(\d{2})/); if (m) return m[1] + '-' + m[2] + '-' + m[3];
  return '';
}
/* Reconnaît la banque d'après les colonnes du fichier (ex. Revolut) et retrouve le compte correspondant */
function csvBankGuess(text) {
  const head = norm(String(text).split(/\r?\n/).slice(0, 3).join(' '));
  if (/started date/.test(head) && /completed date/.test(head) && /product/.test(head)) return 'revolut';
  return '';
}
const accountForBank = bank => bank ? activeAccounts().find(a => norm(a.bank + ' ' + a.name).includes(bank)) || null : null;
function analyseCSV(text, accId, opt = {}) {
  const rows = parseCSV(text);
  const find = (hdr, words) => hdr.findIndex(h => words.some(w => norm(h).includes(w)));
  let hi = -1, hdr = [];
  for (let i = 0; i < Math.min(rows.length, 30); i++) { const h = rows[i].map(norm); if (h.some(c => c.includes('date')) && h.some(c => /montant|debit|credit|amount|somme/.test(c))) { hi = i; hdr = rows[i]; break; } }
  if (hi < 0) throw Error('Colonnes non reconnues. Il faut au moins une colonne « Date » et une colonne « Montant », ou « Débit » et « Crédit ».');
  const cDate = (() => { const p = hdr.findIndex(h => /^date( de l.?operation| operation)?$/.test(norm(h))); return p >= 0 ? p : find(hdr, ['date']); })();
  /* Colonne du libellé : jamais une colonne de date ni de référence (ex. « Date de l'opération ») */
  const okLbl = h => !/date|reference|\bref\b|montant|categorie/.test(norm(h));
  const cLabel = (() => { for (const w of ['libelle', 'intitule', 'description', 'type de l', 'type d operation', 'operation', 'beneficiaire', 'nature', 'detail']) { const i = hdr.findIndex(h => okLbl(h) && norm(h).replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').includes(w)); if (i >= 0) return i; } return -1; })();
  const cDetails = hdr.map((h, i) => i).filter(i => i !== cLabel && /detail|commentaire|complement/.test(norm(hdr[i])));
  const cAmount = hdr.findIndex(h => /^(montant|amount|somme)/.test(norm(h)) && !/devise|currency/.test(norm(h)));
  const cDebit = find(hdr, ['debit']), cCredit = find(hdr, ['credit']);
  const cState = find(hdr, ['etat', 'state', 'statut']), cCur = find(hdr, ['devise', 'currency']);
  const cCat = hdr.findIndex(h => /^categorie|^category/.test(norm(h)));
  const cType = hdr.findIndex(h => /^type$/.test(norm(h)));   // Revolut : CARD_PAYMENT, TRANSFER, ATM, TOPUP…
  if (cAmount < 0 && (cDebit < 0 || cCredit < 0)) throw Error('Colonne de montant introuvable (« Montant », ou « Débit » et « Crédit »).');
  const acc = accountById(accId); const items = []; let skipped = 0;
  for (const r of rows.slice(hi + 1)) {
    const date = csvDate(r[cDate]); if (!date) { skipped++; continue; }
    if (cState >= 0 && r[cState] && !/termin|complet|valid/i.test(r[cState])) { skipped++; continue; }
    if (cCur >= 0 && r[cCur] && !/eur/i.test(r[cCur])) { skipped++; continue; }
    let v;
    if (cAmount >= 0) v = parseAmount(r[cAmount]);
    else { const d = parseAmount(r[cDebit]), c = parseAmount(r[cCredit]); v = (!isNaN(c) && c ? Math.abs(c) : 0) - (!isNaN(d) && d ? Math.abs(d) : 0); }
    if (isNaN(v) || v === 0) { skipped++; continue; }
    const label = (cLabel >= 0 ? r[cLabel] : '').replace(/\s+/g, ' ').trim() || 'Opération importée';
    const type = v > 0 ? 'income' : 'expense', amount = Math.abs(v);
    const dup = state.transactions.some(t => t.account === accId && t.date === date && t.amount === amount && t.type === type && (norm(t.label) === norm(label) || norm(t.bankLabel || '') === norm(label)))
      || state.transactions.some(t => t.fromTicket && !t.bankLabel && t.account === accId && t.amount === amount && t.type === type && Math.abs((new Date(t.date) - new Date(date)) / 864e5) <= 3);   // dépense créée depuis un ticket : déjà là
    const det = cDetails.map(i => (r[i] || '').replace(/\s+/g, ' ').trim()).filter(Boolean).join(' · ');
    const g = guessCategory(label, type, amount) || (det ? guessCategory(label + ' ' + det, type, amount) : null);
    const bankCat = cCat >= 0 ? (r[cCat] || '').trim() : '';
    const known = bankCat && state.categories.find(c => norm(c.name) === norm(bankCat));
    /* Moyen de paiement d'après la banque : type Revolut, ou « Carte : … » dans le détail */
    const tp = cType >= 0 ? norm(r[cType] || '') : '';
    const pay = /card_payment|card payment|paiement par carte|^atm$|retrait/.test(tp) || /\bcarte\s?:/.test(norm(det)) ? 'card' : /transfer|virement|topup|top-up|exchange|rechargement/.test(tp) ? 'transfer' : '';
    items.push({ date, label, type, amount, dup, pay, category: g?.category || known?.name || TODO_CAT, subcategory: g?.subcategory || '', note: [det ? 'Détail : ' + det : '', !g && bankCat && !known ? 'Catégorie banque : ' + bankCat : ''].filter(Boolean).join(' · ') });
  }
  /* Déjà saisie à la main (ou échéance cochée) : même compte, même montant, date proche (±4 j), libellé libre.
     L'opération existante n'est pas modifiée ; la ligne de la banque est simplement ignorée. */
  const usedMan = new Set(), DAY = 864e5;
  for (const it of items) {
    if (it.dup) continue;
    const cands = state.transactions.filter(t => !usedMan.has(t.id) && !t.importId && !isPlanned(t) && t.account === accId && t.type === it.type && t.amount === it.amount && t.treatment !== 'settlement' && Math.abs(new Date(t.date) - new Date(it.date)) <= 4 * DAY)
      .sort((a, b) => Math.abs(new Date(a.date) - new Date(it.date)) - Math.abs(new Date(b.date) - new Date(it.date)));
    if (cands[0]) { usedMan.add(cands[0].id); it.manual = cands[0]; }  // pointée à l'enregistrement de l'import
  }
  /* Rapproche les lignes des échéances prévues (évite de les compter deux fois) */
  const used = new Set();
  for (const it of items) {
    if (it.dup || it.manual) continue;
    const m = it.date.slice(0, 7);
    const cands = [...dueList(m, accId), ...dueList(addMonths(m, -1), accId), ...dueList(addMonths(m, 1), accId)]
      .filter(d => !used.has(d.key) && (d.type === 'transfer'
        ? ((it.type === 'expense' && d.account === accId) || (it.type === 'income' && d.toAccount === accId)) && Math.abs(new Date(d.date) - new Date(it.date)) <= 6 * 864e5 && d.amount === it.amount
        : d.type === it.type && Math.abs(new Date(d.date) - new Date(it.date)) <= 12 * 864e5 && (d.amount === it.amount || Math.abs(d.amount - it.amount) <= d.amount * 0.25) && (labelScore(it.label, d.label) > 0 || (d.sched?.match && labelScore(it.label, d.sched.match) > 0) || ((!labelKey(it.label) || !labelKey(d.sched?.match || d.label)) && d.amount === it.amount && Math.abs(new Date(d.date) - new Date(it.date)) <= 5 * 864e5))))
      .sort((a, b) => Math.abs(a.amount - it.amount) - Math.abs(b.amount - it.amount));
    if (cands[0]) { const d = cands[0]; used.add(d.key); it.due = d; it.category = d.category; it.subcategory = d.sched?.subcategory || d.tx?.subcategory || ''; }
  }
  /* Virements entre mes comptes : déjà saisis (à la main ou import de l'autre compte), ou reconnus par les mots du compte */
  const usedLegs = new Set();
  for (const it of items) {
    if (opt.card || it.dup || it.manual || it.due) continue;                            // relevé de carte : pas de virements
    const leg = findTransferLeg(accId, it.type, it.amount, it.date, usedLegs);
    const other = leg && state.transactions.find(x => x.transferId === leg.transferId && x.id !== leg.id);
    if (leg) { usedLegs.add(leg.id); it.leg = leg; it.category = SYSTEM.transfer; it.transferAcc = other?.account || ''; continue; }
    const to = transferTarget(it.label, accId);
    if (to) { it.transferAcc = to; it.category = SYSTEM.transfer; it.subcategory = ''; }
  }
  /* Repère le débit global de la carte différée (déjà compté via les achats) */
  if (!opt.card && isDeferredAcc(acc)) for (const it of items) {
    if (it.type !== 'expense' || it.dup || it.manual || it.due || it.transferAcc || it.leg) continue;
    const near = cardDues(it.date.slice(0, 7), accId).concat(cardDues(addMonths(it.date.slice(0, 7), -1), accId)).find(d => Math.abs(d.amount - it.amount) <= 1 && Math.abs(new Date(d.date) - new Date(it.date)) <= 8 * 864e5);
    if (near) { it.settlement = true; it.category = SYSTEM.settlement; it.note = 'Débit global de la carte (' + near.count + ' achats déjà saisis)'; }
  }
  return { items, skipped };
}
function commitImport(name, accId, items, opt = {}) {
  const batch = { id: uid(), name, account: accId, card: !!opt.card, ids: [], restore: [], checked: [], at: new Date().toISOString() };
  for (const it of items) {
    if (it.manual && !state.checks?.[it.manual.id]) { (state.checks ||= {})[it.manual.id] = today(); batch.checked.push(it.manual.id); }
    if (it.dup || it.manual) continue;
    if (it.due) {
      const d = it.due;
      if (d.sched && d.type !== 'transfer' && it.amount !== d.amount) (batch.changed ||= []).push({ label: d.label, from: d.amount, to: it.amount });
      if (d.tx && !d.twin) { batch.restore.push(JSON.parse(JSON.stringify(d.tx))); delete d.tx.status; d.tx.amount = it.amount; d.tx.date = it.date; d.tx.importId = batch.id; if (d.tx.payment === 'deferred') d.tx.dueDate = dueDateFor(accountById(d.tx.account), it.date); }
      else if (d.twin) { const legs = d.tx.transferId ? state.transactions.filter(x => x.transferId === d.tx.transferId) : [d.tx], old = new Set(legs.map(x => x.id)); legs.forEach(x => batch.restore.push(JSON.parse(JSON.stringify(x)))); const t = confirmDue(d, it.amount, it.date); const now = t.transferId ? state.transactions.filter(x => x.transferId === t.transferId) : [t]; now.forEach(x => { x.importId = batch.id; if (!old.has(x.id)) batch.ids.push(x.id); }); }
      else { const t = confirmDue(d, it.amount, it.date); const all = t.transferId ? state.transactions.filter(x => x.transferId === t.transferId) : [t]; all.forEach(x => { x.importId = batch.id; batch.ids.push(x.id); }); }
      continue;
    }
    if (it.leg) { if (!state.checks?.[it.leg.id]) { (state.checks ||= {})[it.leg.id] = today(); batch.checked.push(it.leg.id); } continue; }  // virement déjà saisi : gardé tel quel, seulement pointé
    if (it.transferAcc) {
      const ts = it.type === 'expense' ? createTransfer(accId, it.transferAcc, it.date, it.amount, it.label) : createTransfer(it.transferAcc, accId, it.date, it.amount, it.label);
      ts.forEach(x => { x.importId = batch.id; batch.ids.push(x.id); if (x.account === accId) x.bankLabel = it.label; });
      continue;
    }
    const t = { id: uid(), account: accId, type: it.type, date: it.date, amount: it.amount, label: it.label, category: it.category, payment: it.type === 'income' ? 'transfer' : 'directDebit', importId: batch.id, _at: Date.now() };
    if (opt.card) { t.payment = 'deferred'; t.dueDate = dueDateFor(accountById(accId), it.date); }   // ligne du relevé de carte : achat débité le 10 suivant
    else if (it.pay === 'transfer') t.payment = 'transfer';
    else if (t.type === 'expense' && !it.settlement && (it.pay === 'card' || CARD_LINE.test(norm(it.label)))) { // achat par carte vu sur le relevé du compte
      if (isDeferredAcc(accountById(accId))) { t.payment = 'deferred'; t.dueDate = dueDateFor(accountById(accId), it.date); } else t.payment = 'card'; }
    if (it.subcategory) t.subcategory = it.subcategory;
    if (it.note) t.note = it.note;
    if (it.settlement) t.treatment = 'settlement';
    { const nm = nameFor(t); if (nm) { t.bankLabel = t.label; t.label = nm; } }   // nom = l'enseigne ; le libellé de la banque reste gardé pour relier les imports
    state.transactions.push(t); batch.ids.push(t.id);
  }
  state.imports.unshift(batch); state.imports = state.imports.slice(0, 30);
  return batch;
}
/* ---------- Abonnements : ce qu'ils coûtent par mois, et ceux qui ne sont pas encore programmés ---------- */
function schedMonthly(s) {
  if (s.paused || (s.end && s.end < thisMonth())) return 0;
  if (s.custom?.length) { const lim = addMonths(thisMonth(), 12); return Math.round(s.custom.filter(x => x.date.slice(0, 7) >= thisMonth() && x.date.slice(0, 7) < lim).reduce((a, x) => a + x.amount, 0) / 12); }
  return Math.round(s.amount * schedDays(s).length / (s.every || 1));
}
function subsTotal() {
  const l = state.schedules.filter(s => s.type === 'expense' && norm(s.category || '') === 'abonnements' && schedMonthly(s) > 0);
  const m = l.reduce((a, s) => a + schedMonthly(s), 0); return { n: l.length, month: m, year: m * 12 };
}
const schedLike = (acc, amount, label, cat, sub) => state.schedules.find(s => !s.paused && s.type === 'expense' && s.account === acc && Math.abs(s.amount - amount) <= Math.max(100, s.amount * 0.1) &&
  (labelScore(s.label, label) > 0 || (s.match && labelScore(s.match, label) > 0) || (sub && s.subcategory === sub && s.category === cat)));
/* Déjà prévu ailleurs ? Une échéance (même en pause ou terminée, avec dates au choix ou en plusieurs fois) ou un crédit / une dette de « Mes dettes » */
function dejaProgramme(t) {
  const d = Number(t.date.slice(8)), lab = t.bankLabel || t.label, sc = (x, y) => x && y && labelScore(x, y) > 0;
  for (const s of state.schedules) {
    if (s.type !== 'expense') continue;
    const nom = sc(s.label, t.label) || sc(s.label, lab) || sc(s.match, lab) || sc(s.match, t.label);
    const amts = s.custom?.length ? s.custom.map(x => x.amount) : [s.amount], pres = a => Math.abs(a - t.amount) <= Math.max(100, a * 0.1);
    const jours = s.custom?.length ? s.custom.map(x => Number(x.date.slice(8))) : schedDays(s);
    if (nom && amts.some(pres)) return true;                                                                         // même nom, montant proche (même sur un autre compte)
    if (s.account === t.account && amts.some(a => Math.abs(a - t.amount) <= 1) && jours.some(j => Math.abs(j - d) <= 3)) return true; // même montant, même jour
    if (t.subcategory && s.subcategory === t.subcategory && s.category === t.category && amts.some(pres)) return true;
  }
  const dans = (nom, x) => { const n = labelKey(nom); return n && n.length >= 3 && x && (labelKey(x) || '').includes(n); };
  return (state.loans || []).some(l => sc(l.name, t.label) || sc(l.name, lab) || sc(l.name, t.subcategory) || dans(l.name, t.label) || dans(l.name, t.subcategory));
}
/* Dépenses qui reviennent chaque mois (même compte, même nom, même montant à 10 % près) sans échéance */
function findRecurring() {
  const from = addMonths(thisMonth(), -12), groups = new Map();
  for (const t of state.transactions) {
    if (t.type !== 'expense' || t.recurringId || t.debtId || t.loanId || isPlanned(t) || t.transferId || t.treatment === 'transfer' || t.treatment === 'settlement' || t.date.slice(0, 7) < from) continue;
    const k = labelKey(t.label) || (t.subcategory ? 'sub:' + norm(t.subcategory) : ''); if (!k) continue;
    const g = groups.get(t.account + '|' + k) || []; g.push(t); groups.set(t.account + '|' + k, g);
  }
  const out = [];
  for (const g of groups.values()) {
    g.sort((a, b) => a.date.localeCompare(b.date));
    const clusters = [];
    for (const t of g) { const c = clusters.find(c => Math.abs(c.ref - t.amount) <= Math.max(100, c.ref * 0.1)); if (c) { c.items.push(t); c.ref = t.amount; } else clusters.push({ ref: t.amount, items: [t] }); }
    for (const c of clusters) {
      const months = [...new Set(c.items.map(t => t.date.slice(0, 7)))].sort(), abo = norm(c.items[c.items.length - 1].category || '') === 'abonnements';
      if (months.length < (abo ? 2 : 3)) continue;                                            // hors abonnements : 3 mois de suite (2 pleins d'essence ne font pas un abonnement)
      if (months.length !== c.items.length) continue;                                         // plusieurs fois le même mois : pas un abonnement
      const last = c.items[c.items.length - 1]; if (last.date.slice(0, 7) < addMonths(thisMonth(), -2)) continue; // arrêté depuis longtemps
      const gaps = months.slice(1).map((m, i) => monthIndex(m) - monthIndex(months[i])); if (gaps.some(x => x !== 1)) continue;
      if (schedLike(last.account, last.amount, last.label, last.category, last.subcategory) || c.items.some(dejaProgramme)) continue;
      const generic = !labelKey(last.label) && last.subcategory;
      out.push({ key: last.id, account: last.account, label: generic ? last.subcategory : last.label, match: last.bankLabel || last.label, amount: last.amount, day: Number(last.date.slice(8)), category: last.category, subcategory: last.subcategory || '',
        payment: last.payment === 'deferred' ? 'card' : last.payment, months: months.length, last: last.date, subs: norm(last.category || '') === 'abonnements' });
    }
  }
  return out.sort((a, b) => b.subs - a.subs || b.amount - a.amount);
}
/* Abonnement qui n'est plus prélevé : les 2 derniers mois couverts par l'import de la banque ne le contiennent pas */
function stoppedSubs() {
  const out = [], lastImp = {};
  for (const t of state.transactions) if (t.importId && (!lastImp[t.account] || t.date > lastImp[t.account])) lastImp[t.account] = t.date;
  for (const s of state.schedules) {
    if (s.type !== 'expense' || s.custom?.length || (s.every || 1) !== 1 || norm(s.category || '') !== 'abonnements' || (s.end && s.end < thisMonth())) continue;
    const li = lastImp[s.account]; if (!li) continue;
    const limit = new Date(new Date(li) - 3 * 864e5).toISOString().slice(0, 10), occ = [];
    for (let m = s.start, k = 0; m <= li.slice(0, 7) && k < 36; m = addMonths(m, 1), k++) for (const o of occurrences(s, m)) if (o.date <= limit && !isSkipped(s, o.date)) occ.push(o.date);
    if (occ.length < 2) continue;
    const [a, b] = occ.slice(-2); if (isDone(s, a) || isDone(s, b)) continue;
    if (s.stillOn === b) continue;                                                         // déjà répondu « il continue » pour ce mois
    const paid = occ.filter(d => isDone(s, d)), lastPaid = paid[paid.length - 1];
    out.push({ s, missing: [a, b], end: lastPaid ? lastPaid.slice(0, 7) : addMonths(a.slice(0, 7), -1) });
  }
  return out;
}
function programRecurring(list) {
  for (const r of list) state.schedules.push({ id: uid(), label: r.label, match: r.match, amount: r.amount, type: 'expense', account: r.account, category: r.category, subcategory: r.subcategory, payment: r.payment || 'directDebit', day: r.day, every: 1, start: addMonths(r.last.slice(0, 7), 1), end: '', nextMonthBudget: false, skip: [] });
}
/* Effacer des opérations choisies (catégories, règles, comptes, échéances, prêts, budgets ne sont jamais touchés) */
const hasTicket = t => !!(t.splits?.length || t.groupId);
function purgeCandidates(o) {
  const base = state.transactions.filter(t => {
    if (o.what === 'manual' && t.importId) return false;
    if (o.what === 'imported' && !t.importId) return false;
    if (o.acc && t.account !== o.acc) return false;
    if (o.from && t.date < o.from) return false;
    if (o.to && t.date > o.to) return false;
    if (o.keepPlanned && isPlanned(t)) return false;
    if (o.keepDeferred && (t.payment === 'deferred' || t.treatment === 'settlement')) return false;
    if (o.keepTransfer && t.treatment === 'transfer') return false;
    if (o.keepChecked && state.checks?.[t.id]) return false;
    if (o.keepTicket && hasTicket(t)) return false;
    return true;
  });
  const ids = new Set(base.map(t => t.id));                                          // un virement part avec ses deux côtés
  for (const t of base) if (t.transferId) for (const x of state.transactions) if (x.transferId === t.transferId) ids.add(x.id);
  return state.transactions.filter(t => ids.has(t.id));
}
function purgeTx(list, session = '') {
  const ids = new Set(list.map(t => t.id)), chk = {};
  for (const id of ids) if (state.checks?.[id]) { chk[id] = state.checks[id]; delete state.checks[id]; }
  let prev = null; if (session) try { prev = JSON.parse(localStorage.getItem(KEY + '-purge') || 'null'); } catch { }
  const same = prev && prev.session === session;                                       // suppressions d'une même séance : annulables ensemble
  const undo = { at: new Date().toISOString(), session, txs: [...(same ? prev.txs : []), ...JSON.parse(JSON.stringify(list))], chk: { ...(same ? prev.chk : {}), ...chk } };
  try { localStorage.setItem(KEY + '-purge', JSON.stringify(undo)); } catch { }
  state.transactions = state.transactions.filter(t => !ids.has(t.id));
  return ids.size;
}
function undoPurge() {
  let u = null; try { u = JSON.parse(localStorage.getItem(KEY + '-purge') || 'null'); } catch { }
  if (!u) return 0; const have = new Set(state.transactions.map(t => t.id)); let n = 0;
  for (const t of u.txs) if (!have.has(t.id)) { state.transactions.push(t); n++; }
  Object.assign(state.checks ||= {}, u.chk || {}); try { localStorage.removeItem(KEY + '-purge'); } catch { }
  return n;
}
function undoImport(id) {
  const b = state.imports.find(x => x.id === id); if (!b) return 0;
  const ids = new Set(b.ids); const n = state.transactions.filter(t => ids.has(t.id)).length;
  state.transactions = state.transactions.filter(t => !ids.has(t.id));
  for (const id of b.checked || []) delete state.checks?.[id];
  for (const old of b.restore || []) { const i = state.transactions.findIndex(t => t.id === old.id); if (i >= 0) state.transactions[i] = old; else state.transactions.push(old); }
  state.imports = state.imports.filter(x => x.id !== id);
  return n + (b.restore || []).length;
}
function exportCSV() {
  const rows = [['Date', 'Compte', 'Type', 'Libellé', 'Catégorie', 'Sous-catégorie', 'Montant', 'Paiement', 'Débit carte', 'Statut', 'Note']];
  for (const t of [...state.transactions].sort((a, b) => a.date.localeCompare(b.date)))
    rows.push([dateFR(t.date), accName(t.account), t.treatment === 'transfer' ? 'Virement' : t.type === 'income' ? 'Revenu' : 'Dépense', t.label, t.category, t.subcategory || '', ((t.type === 'income' ? 1 : -1) * t.amount / 100).toFixed(2).replace('.', ','), t.payment || '', t.dueDate ? dateFR(t.dueDate) : '', isPlanned(t) ? 'Prévue' : '', t.note || '']);
  return '﻿' + rows.map(r => r.map(c => /[;"\n]/.test(String(c)) ? '"' + String(c).replace(/"/g, '""') + '"' : c).join(';')).join('\r\n');
}
function download(name, content, type) {
  const blob = new Blob([content], { type }); const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
load();

/* ---------- Saisie à la voix : « 64 euros 30 Intermarché carte » ---------- */
const SPOKEN_HINTS = [
  [/\b(courses?|supermarche|hypermarche|epicerie)\b/, 'Alimentation', 'Supermarché'], [/\b(boulangerie|pain|baguette)\b/, 'Alimentation', 'Boulangerie'], [/\b(restaurant|resto|brasserie|pizzeria)\b/, 'Alimentation', 'Restaurant'],
  [/\b(marche|primeur|legumes|fruits)\b/, 'Alimentation', 'Marché / primeur'], [/\b(essence|carburant|gasoil|gazole|diesel|plein)\b/, 'Voiture & transport', 'Carburant'], [/\b(peage|parking|stationnement)\b/, 'Voiture & transport', 'Péage / parking'],
  [/\b(la poste|colissimo|lettre recommandee|affranchissement)\b/, 'Expédition', 'La Poste / Colissimo'], [/\bchronopost\b/, 'Expédition', 'Chronopost'], [/\bups\b/, 'Expédition', 'UPS'], [/\bdhl\b/, 'Expédition', 'DHL'], [/mondial ?relay/, 'Expédition', 'Mondial Relay'], [/relais ?colis/, 'Expédition', 'Relais Colis'],
  [/\b(garage|vidange|pneus?)\b/, 'Voiture & transport', 'Entretien / réparations'], [/\b(pharmacie|medicaments?)\b/, 'Santé et mutuelle', 'Pharmacie'], [/\b(medecin|docteur|consultation)\b/, 'Santé et mutuelle', 'Médecin'],
  [/\b(dentiste)\b/, 'Santé et mutuelle', 'Dentiste'], [/\b(coiffeur|coiffure)\b/, 'Hygiène et soins', 'Coiffeur'], [/\b(cinema|theatre|concert|musee)\b/, 'Loisirs et passions', 'Sorties'],
  [/\b(bricolage|quincaillerie)\b/, 'Entretien de la maison', 'Bricolage'], [/\b(jardinerie|jardin)\b/, 'Entretien de la maison', 'Jardin'], [/\b(vetements?|chaussures?)\b/, 'Achats', 'Vêtements'],
  [/\b(veterinaire)\b/, 'Animaux', 'Vétérinaire'], [/\b(croquettes)\b/, 'Animaux', 'Nourriture'], [/\b(cadeau)\b/, 'Cadeaux et dons', 'Cadeaux'],
  [/\b(electricite|edf)\b/, 'Énergie et eau', 'Électricité'], [/\b(gaz)\b/, 'Énergie et eau', 'Gaz'], [/\b(pension|retraite)\b/, 'Pension', ''], [/\b(salaire|paie)\b/, 'Salaire', ''],
  [/\b(airbnb)\b/, 'Bungalow · Revenus', 'Airbnb'], [/\b(booking)\b/, 'Bungalow · Revenus', 'Booking'], [/\b(plantes?|boutures?)\b/, 'Ventes diverses', 'Plantes'], [/\b(vide.grenier|brocante)\b/, 'Ventes diverses', 'Vide-grenier / brocante']
];
const MONTH_WORDS = ['janvier', 'fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet', 'aout', 'septembre', 'octobre', 'novembre', 'decembre'];
const shiftDate = (d, n) => { const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate()); };
/* Échéance dictée : « EDF 85 euros le 5 de chaque mois », « salaire 2100 euros le 28 »,
   « virement 150 euros vers le livret le 30 », « crédit 49,13 le 10 pendant 12 mois », « assurance 300 euros par an le 15 » */
function parseScheduleSpoken(text) {
  let raw = ' ' + String(text || '').trim() + ' ';
  const r = { text: String(text || '').trim() };
  const n0 = norm(raw);
  // fréquence
  if (/trimestr|tous les (3|trois) mois/.test(n0)) r.every = 3;
  else if (/\b(par an|chaque annee|tous les ans|annuel|annuelle|une fois par an)\b/.test(n0)) r.every = 12;
  else if (/\b(chaque mois|tous les mois|par mois|mensuel|mensuelle)\b/.test(n0)) r.every = 1;
  raw = raw.replace(/\b(de )?(chaque|tous les|toutes les|par|une fois par) ?(mois|trimestre|ann[ée]e|ans?|3 mois|trois mois)\b|\b(trimestriel|annuel|mensuel)(le)?s?\b/gi, ' ');
  // nombre de fois : « pendant 12 mois », « 10 fois », « 4 mensualités »
  const c = raw.match(/\b(?:pendant )?(\d{1,3}) ?(fois|mensualit[ée]s|[ée]ch[ée]ances|mois)\b/i);
  if (c) { r.count = Number(c[1]); raw = raw.replace(c[0], ' '); }
  // jours : « le 5 », « le 1er et le 28 », « les 1 et 15 »
  const d = raw.match(/\s(?:le|les) (1er|premier|\d{1,2}(?![\d.,]))((?:\s*(?:,|et)\s*(?:le )?(?:1er|premier|\d{1,2}(?![\d.,])))*)(?!\s*(?:€|euros?))/i);
  if (d) {
    const days = (d[1] + ' ' + d[2]).match(/\d{1,2}|1er|premier/gi).map(x => /^(1er|premier)$/i.test(x) ? 1 : Number(x)).filter(x => x >= 1 && x <= 31);
    if (days.length) { r.days = [...new Set(days)].sort((a, b) => a - b); raw = raw.replace(d[0], ' '); }
  }
  // virement vers un de mes comptes
  const n1 = ' ' + norm(raw).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ') + ' ';
  const toAcc = activeAccounts().find(a => accountKeywords(a).some(k => n1.includes(' ' + k + ' ')) || n1.includes(' ' + norm(a.name) + ' '));
  if (/\b(virement|epargne|mettre de cote)\b/.test(n1) && toAcc) { r.type = 'transfer'; r.toAccount = toAcc.id; }
  const p = parseSpoken(raw.replace(/\s+/g, ' ').trim(), 'expense');
  if (p.amount) r.amount = p.amount;
  if (r.type !== 'transfer') { if (p.type) r.type = p.type; if (p.category) { r.category = p.category; r.subcategory = p.subcategory || ''; } }
  let label = p.label || '';
  if (r.type === 'transfer') { label = label.split(' ').filter(w => !accountKeywords(toAcc).some(k => k.split(' ').includes(norm(w))) && !/^(virement|vers|sur|le|la|mon|ma)$/i.test(norm(w))).join(' '); if (!label) label = 'Épargne'; }
  if (label) r.label = label.replace(/^./, x => x.toUpperCase());
  if (!r.category && r.type !== 'transfer' && label) { // « crédit » → Crédits, « loyer » → Logement › Loyer… (nom de catégorie d'abord, puis sous-catégorie)
    const w = norm(label).split(' ').filter(x => x.length >= 4), hit = t => norm(t).split(/\W+/).some(z => z.length >= 4 && w.some(y => z.startsWith(y) || y.startsWith(z)));
    const cats = state.categories.filter(c => !c.hidden && c.name !== TODO_CAT && !Object.values(SYSTEM).includes(c.name));
    const c1 = cats.find(c => hit(c.name));
    if (c1) { r.category = c1.name; r.subcategory = (c1.subs || []).find(hit) || ''; }
    else for (const c of cats) { const sub = (c.subs || []).find(hit); if (sub) { r.category = c.name; r.subcategory = sub; break; } }
  }
  return r;
}
function parseSpoken(text, type) {
  const raw = String(text || '').trim(); let s = ' ' + norm(raw).replace(/€/g, ' euros ').replace(/\s+/g, ' ') + ' ';
  const r = { text: raw };
  /* Type */
  if (/\b(recu|revenu|rentree|rembourse(ment)?|vendu|vente|pension|salaire|retraite|airbnb|booking|loyer recu)\b/.test(s) && !/\b(depense|achete|paye)\b/.test(s)) r.type = 'income';
  else if (/\b(depense|achat|achete|paye)\b/.test(s)) r.type = 'expense';
  /* Date */
  const t0 = today();
  if (/\bavant[ -]hier\b/.test(s)) { r.date = shiftDate(t0, -2); s = s.replace(/\bavant[ -]hier\b/, ' '); }
  else if (/\bhier\b/.test(s)) { r.date = shiftDate(t0, -1); s = s.replace(/\bhier\b/, ' '); }
  else if (/\baujourd ?hui\b/.test(s)) { r.date = t0; s = s.replace(/\baujourd ?hui\b/, ' '); }
  else {
    const m = s.match(/\ble (\d{1,2}|1er|premier)(?: (janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre))?\b/);
    if (m) {
      const day = /^(1er|premier)$/.test(m[1]) ? 1 : Number(m[1]);
      if (day >= 1 && day <= 31) {
        let ym = m[2] ? t0.slice(0, 4) + '-' + pad(MONTH_WORDS.indexOf(m[2]) + 1) : t0.slice(0, 7);
        let d = clampDay(ym, day); if (d > t0) { ym = m[2] ? (Number(ym.slice(0, 4)) - 1) + ym.slice(4) : addMonths(ym, -1); d = clampDay(ym, day); }
        r.date = d; s = s.replace(m[0], ' ');
      }
    }
  }
  /* Montant : « 64 euros 30 », « 64,30 », « 2 100 euros », « 12 euros et 50 centimes » */
  s = s.replace(/(\d)\s(\d{3})\b/g, '$1$2');
  let m = s.match(/(\d+)(?:[.,](\d{1,2}))?\s*euros?(?:\s*(?:et\s*)?(\d{1,2})(?:\s*centimes?)?\b)?/);
  if (!m) m = s.match(/(\d+)(?:[.,](\d{1,2}))?/);
  if (m) { const cents = m[2] || m[3] || ''; r.amount = Number(m[1]) * 100 + (cents ? Number(cents.padEnd(2, '0')) : 0); s = s.replace(m[0], ' '); }
  /* Paiement */
  const pays = [[/\bcarte (a debit )?differee?\b/, 'card'], [/\bcarte (a debit )?immediate?\b|\bdebit immediat\b/, 'cardNow'], [/\b(carte|cb|carte bleue|carte bancaire)\b/, 'card'], [/\b(especes|liquide|cash)\b/, 'cash'], [/\bcheque\b/, 'cheque'], [/\b(prelevement|preleve)\b/, 'directDebit'], [/\bvirement\b/, 'transfer']];
  for (const [re, v] of pays) if (re.test(s)) { r.payment = v; s = s.replace(re, ' '); break; }
  if (r.payment === 'transfer' && (r.type || type) !== 'income') r.payment = 'directDebit';
  /* Catégorie citée par son nom, puis indices */
  const plain = s;
  for (const c of state.categories) { if (c.hidden || Object.values(SYSTEM).includes(c.name)) continue; const sub = c.subs.find(x => norm(x).length > 3 && plain.includes(' ' + norm(x) + ' ')); if (sub) { r.category = c.name; r.subcategory = sub; break; } if (plain.includes(' ' + norm(c.name) + ' ')) { r.category = c.name; break; } }
  if (!r.category) for (const [re, c, sub] of SPOKEN_HINTS) if (re.test(plain) && catByName(c)) { r.category = c; r.subcategory = sub; break; }
  /* Libellé : ce qui reste, sans les petits mots */
  const words = raw.replace(/€/g, ' ').split(/\s+/).filter(w => { const n = norm(w).replace(/[^a-z0-9]/g, ''); return n && s.includes(' ' + n + ' ') && !/^(euros?|et|centimes?|a|au|aux|chez|pour|de|du|des|la|le|les|un|une|en|par|avec|depense|achat|achete|paye|payee|recu|revenu|j|ai|je|d)$/.test(n) && !/^\d+$/.test(n); });
  if (words.length) r.label = words.join(' ').replace(/^./, c => c.toUpperCase()).slice(0, 100);
  if (!r.category && r.label) { const g = guessCategory(r.label, r.type || type); if (g) { r.category = g.category; r.subcategory = g.subcategory; } }
  return r;
}
