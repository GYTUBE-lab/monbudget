/* Mon Budget — écrans et saisie */
'use strict';
const I = (d, s = 22, w = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = {
  coins: '<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v4c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M9 14v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-4c0-1.6-2.5-2.9-5.6-3"/>',
  ptag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  atm: '<rect x="4" y="3" width="16" height="10" rx="2"/><path d="M8 17h8M10 21h4M12 6v4M10 8l2 2 2-2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  print: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
  home: '<path d="M3 10.5 12 4l9 6.5V20H3z"/>', list: '<path d="M8 7h13M8 12h13M8 17h13M3.5 7h.01M3.5 12h.01M3.5 17h.01"/>', plus: '<path d="M12 5v14M5 12h14"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', dots: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
  l: '<path d="m15 18-6-6 6-6"/>', r: '<path d="m9 18 6-6-6-6"/>', down: '<path d="m6 9 6 6 6-6"/>', check: '<path d="m5 12 5 5 9-10"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
  card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>', bank: '<path d="M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18M12 3l9 5H3z"/>',
  cloud: '<path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.8A6 6 0 0 0 4.5 12 3.5 3.5 0 0 0 6 19z"/>', dl: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', up: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
  tag: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', house: '<path d="M3 10.5 12 4l9 6.5"/><path d="M5 9.5V20h14V9.5"/>',
  transfer: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>', leaf: '<path d="M7 21c0-5 2-9 5-11M12 10c4 0 7-3 7-7-4 0-7 3-7 7z"/>', help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6M12 17h.01"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.2a1 1 0 0 0 1 .8h9.7a1 1 0 0 0 1-.8L21 7H6"/>',
  minus: '<path d="M5 12h14"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m14 6 4 4"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'
};
const ic = (n, s, w) => I(IC[n], s, w);
/* ---------- Classification : icônes et couleurs des catégories ---------- */
const CI = {
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.2a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 7H6"/>',
  fork: '<path d="M7 3v7a2 2 0 0 0 2 2v9M5 3v5M9 3v5M17 21V3c-2 1-3.5 4-3.5 8H17"/>',
  house: '<path d="M3 11 12 4l9 7"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  car: '<path d="M3 16v-3.5L5 7h14l2 5.5V16z"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/><path d="M3 12h18"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  heart: '<path d="M12 20s-7.5-4.6-9-9.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 9 3.8C19.5 15.4 12 20 12 20z"/><path d="M7 12h2.5l1.5-2.5 2 5 1.5-2.5H17"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r=".8"/>',
  play: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
  tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  sparkle: '<path d="M12 3c.8 4.4 2.6 6.2 7 7-4.4.8-6.2 2.6-7 7-.8-4.4-2.6-6.2-7-7 4.4-.8 6.2-2.6 7-7z"/><path d="M19 17v4M17 19h4"/>',
  bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  fun: '<path d="M8 21h8M12 14v7M4 3h16l-8 11z"/><path d="M15 7.5a3 3 0 1 0 2-5"/>',
  plane: '<path d="M21 3 3 10.5l7 2.5 2.5 7z"/><path d="m10 13 4-4"/>',
  paw: '<circle cx="6.5" cy="10" r="1.7"/><circle cx="10" cy="5.8" r="1.7"/><circle cx="14" cy="5.8" r="1.7"/><circle cx="17.5" cy="10" r="1.7"/><path d="M8 18c0-3 1.8-5.5 4-5.5s4 2.5 4 5.5a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8C10 4 7 3 6.5 5S9 8 12 8zM12 8c2-4 5-5 5.5-3S15 8 12 8z"/>',
  coins: '<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v4c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M9 14v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-4c0-1.6-2.5-2.9-5.6-3"/>',
  scale: '<path d="M12 3v18M7 21h10M4 7h16"/><path d="M7 7l-3.5 7a3.5 3.5 0 0 0 7 0zM17 7l-3.5 7a3.5 3.5 0 0 0 7 0z"/>',
  bank: '<path d="M3 10h18L12 4zM5.5 10v8M10 10v8M14 10v8M18.5 10v8M3 20.5h18"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M16 13h2M3 9.5h14a3 3 0 0 0 3-3"/>',
  arrowin: '<path d="M12 3v12M6.5 9.5 12 15l5.5-5.5M4 20h16"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  umbrella: '<path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v7a2 2 0 0 0 4 0"/>',
  percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  leaf: '<path d="M5 20c0-9 6-15 15-15 0 9-6 15-15 15z"/><path d="M5 20l9-9"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
  piggy: '<path d="M4.5 11.5A6.5 5.5 0 0 1 16 7.5l3-1-.6 3.2A5.5 5.5 0 0 1 20 12.5V15h-2l-1.2 3H14v-2H9.5v2h-3l-1-3A3.6 3.6 0 0 1 3 12z"/><path d="M15 11h.01"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m14 6 4 4"/>',
  moto: '<circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M5.5 16.5 9 10h5l4.5 6.5M14 10l-1.5-3H10M15 7h3"/>',
  off: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
  dots: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  transfer: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
  card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
  baby: '<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/>',
  book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 19.5V21.5"/>'
};
const PALETTE = ['#E8912D', '#E4572E', '#D95B73', '#D963B5', '#9B4DCA', '#5B5BD6', '#3D7DD8', '#1F9BB8', '#138A8A', '#3E9D4F', '#A0673A', '#D9A400', '#7A8691'];
const CAT_RULES = [
  [/categoriser/, 'pen', '#8A94A0'], [/bungalow.*revenu/, 'sun', '#E8912D'], [/commission/, 'percent', '#7A8691'], [/bungalow/, 'umbrella', '#1F9BB8'],
  [/vente.*frais/, 'tag', '#A0673A'], [/vente|occasion/, 'tag', '#3E9D4F'], [/aliment|courses|supermarch/, 'cart', '#E8912D'], [/restau/, 'fork', '#E8912D'],
  [/logement|loyer|immobil/, 'house', '#3D7DD8'], [/energie|eau|electri|gaz/, 'bolt', '#D9A400'], [/voiture|transport|carbur|auto\b/, 'car', '#D95B73'],
  [/moto|scooter/, 'moto', '#D95B73'], [/assurance/, 'shield', '#5B5BD6'], [/sante|mutuelle|pharma|medec/, 'heart', '#D963B5'], [/telephone|internet|mobile/, 'wifi', '#1F9BB8'],
  [/abonnement|streaming/, 'play', '#9B4DCA'], [/entretien|maison|bricol|travaux/, 'tool', '#A0673A'], [/hygiene|soin|coiff|beaute/, 'sparkle', '#D963B5'],
  [/achat|vetement|shopping/, 'bag', '#E4572E'], [/loisir|sortie|sport|passion/, 'fun', '#9B4DCA'], [/vacance|voyage/, 'plane', '#1F9BB8'],
  [/animau|veterin/, 'paw', '#A0673A'], [/cadeau|don\b|dons/, 'gift', '#D95B73'], [/credit|pret|emprunt/, 'coins', '#7A5AC8'], [/impot|taxe/, 'scale', '#138A8A'],
  [/expedition|poste|colis/, 'gift', '#B5651D'], [/frais bancaire|banque|cotisation/, 'bank', '#3B4BA8'], [/pension|salaire|retraite/, 'wallet', '#3E9D4F'], [/rsa|allocation|caf|chomage|alimentaire|independant/, 'wallet', '#3E9D4F'], [/professionnel/, 'bag', '#5B5BD6'], [/location.*charges/, 'tool', '#A0673A'], [/location/, 'house', '#E8912D'], [/revenu|rembours|aide/, 'arrowin', '#3E9D4F'],
  [/epargne|livret/, 'piggy', '#3E9D4F'], [/enfant|bebe|creche/, 'baby', '#E8912D'], [/ecole|etude|livre|culture/, 'book', '#5B5BD6'], [/plante|jardin/, 'leaf', '#3E9D4F'],
  [/hors budget/, 'off', '#C0392B'], [/virement/, 'transfer', '#7A8691'], [/carte differee/, 'card', '#7A8691'], [/autre/, 'dots', '#7A8691']
];
function catLook(name) {
  const c = catByName(name) || {}, n = norm(name || '');
  const r = CAT_RULES.find(([re]) => re.test(n));
  let h = 0; for (const ch of n) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return { icon: CI[c.icon] ? c.icon : r ? r[1] : 'tag', color: c.color || (r ? r[2] : PALETTE[h % PALETTE.length]) };
}
const cico = (name, sm = false, look) => { const l = look || catLook(name); return `<span class="cico${sm ? ' sm' : ''}" style="--c:${l.color}">${I(CI[l.icon], sm ? 13 : 19, 2)}</span>`; };
const txIcon = t => t.treatment === 'transfer' ? cico('', false, { icon: 'transfer', color: '#7A8691' }) : t.treatment === 'settlement' ? cico('', false, { icon: 'card', color: '#7A8691' }) : t.splits?.length > 1 ? cico('', false, { icon: 'dots', color: '#138A8A' }) : cico(t.category);
const todoTx = () => state.transactions.filter(t => !isPlanned(t) && t.treatment !== 'transfer' && t.treatment !== 'settlement' && (t.category === TODO_CAT || t.splits?.some(l => l.category === TODO_CAT))).sort((a, b) => b.date.localeCompare(a.date));

/* ---------- Sélecteur de catégorie (fenêtre à part, la saisie en cours reste ouverte) ---------- */
function catPicker(o) {
  const d = $('#catpick'), want = o.type === 'income' ? 'in' : 'out';
  let q = '', open = o.cat && catByName(o.cat)?.subs?.length ? o.cat : '', both = false;
  const cats = () => state.categories.filter(c => !c.hidden && c.name !== TODO_CAT && c.name !== OFF_CAT && !Object.values(SYSTEM).includes(c.name) && (both || c.kind === want || c.kind === 'both'));
  const row = (c, s, label, sub) => `<button type="button" class="cp-row" data-cp="pick" data-c="${esc(c)}" data-s="${esc(s)}" aria-current="${o.cat === c && (o.sub || '') === s}">${label}</button>`;
  const catRow = c => {
    const l = catLook(c.name), subs = c.subs || [];
    if (!subs.length) return row(c.name, '', `${cico(c.name)}<span class="grow">${esc(c.name)}</span>${o.cat === c.name ? I(IC.check, 18, 2.4) : ''}`);
    const isOpen = open === c.name;
    return `<button type="button" class="cp-row" data-cp="open" data-c="${esc(c.name)}" aria-expanded="${isOpen}" aria-current="${o.cat === c.name}">${cico(c.name)}<span class="grow">${esc(c.name)}${o.cat === c.name && o.sub ? `<span class="s">${esc(o.sub)}</span>` : ''}</span>${I(isOpen ? IC.down : IC.r, 18, 2)}</button>`
      + (isOpen ? `<div class="cp-subs" style="--c:${l.color}">${row(c.name, '', '<span class="grow">Toute la catégorie</span>')}${subs.map(s => row(c.name, s, `<span class="grow">${esc(s)}</span>${o.cat === c.name && o.sub === s ? I(IC.check, 18, 2.4) : ''}`)).join('')}</div>` : '');
  };
  const draw = () => {
    const nq = norm(q.trim()); let h = '';
    if (nq) {
      const hits = [];
      for (const c of cats()) { if (norm(c.name).includes(nq)) hits.push([c.name, '']); for (const s of c.subs || []) if (norm(s).includes(nq)) hits.push([c.name, s]); }
      h = hits.slice(0, 80).map(([c, s]) => row(c, s, `${cico(c)}<span class="grow">${esc(s || c)}${s ? `<span class="s">${esc(c)}</span>` : ''}</span>`)).join('') || '<p class="empty">Aucune catégorie trouvée.</p>';
    } else {
      const rec = []; const seen = new Set();
      for (const t of [...state.transactions].sort((a, b) => b.date.localeCompare(a.date))) {
        if (rec.length >= 5) break;
        if (t.type !== o.type && !(o.type === 'expense' && t.type === 'expense') || t.treatment || [TODO_CAT, 'Autres', ...Object.values(SYSTEM)].includes(t.category) || !catByName(t.category) || catByName(t.category).hidden) continue;
        const k = t.category + '|' + (t.subcategory || ''); if (!seen.has(k)) { seen.add(k); rec.push([t.category, t.subcategory || '']); }
      }
      if (rec.length) h += `<div class="cp-sec" style="padding-top:4px">Récentes</div>` + rec.map(([c, s]) => row(c, s, `${cico(c)}<span class="grow">${esc(s || c)}${s ? `<span class="s">${esc(c)}</span>` : ''}</span>${o.cat === c && (o.sub || '') === s ? I(IC.check, 18, 2.4) : ''}`)).join('');
      h += `<div class="cp-sec">Spéciales</div>`;
      if (o.todo !== false) h += row(TODO_CAT, '', `${cico(TODO_CAT)}<span class="grow">${TODO_CAT}<span class="s">À classer plus tard</span></span>`);
      if (catByName(OFF_CAT)) h += catRow(catByName(OFF_CAT)).replace('</span>' + I(IC.r, 18, 2), '<span class="s">Compte sur le solde, pas dans le budget</span></span>' + I(IC.r, 18, 2));
      for (const g of groupsList()) { const cs = cats().filter(c => groupOf(c.name) === g.id); if (cs.length) h += `<div class="cp-sec">${esc(g.name)}</div>` + cs.map(catRow).join(''); }
      h += `<button type="button" class="cp-row" data-cp="both" style="color:var(--teal);font-weight:700;justify-content:center">${both ? 'Masquer' : 'Voir aussi'} les catégories de ${want === 'in' ? 'dépenses' : 'revenus'}</button>`;
    }
    d.querySelector('.cp-list').innerHTML = h;
  };
  d.innerHTML = `<div class="sheet-in"><div class="sheet-head"><h2>${o.title || 'Catégorie de l’opération'}</h2><button class="x" type="button" data-cp="close" aria-label="Fermer">${I(IC.x, 20, 2.2)}</button></div>${o.head || ''}
    <label class="cp-search">${I(IC.search, 18)}<span class="visually-hidden">Rechercher une catégorie</span><input type="search" id="cpQ" placeholder="Rechercher (ex. pharmacie, essence…)" autocomplete="off"></label>
    <div class="sheet-body cp-list"></div>${o.foot || ''}</div>`;
  draw();
  d.oninput = e => { if (e.target.id === 'cpQ') { q = e.target.value; draw(); } };
  d.onclick = e => {
    if (e.target === d) return d.close();
    const b = e.target.closest('[data-cp]'); if (!b) return;
    const k = b.dataset.cp;
    if (k === 'close') return d.close();
    if (k === 'both') { both = !both; return draw(); }
    if (k === 'open') { open = open === b.dataset.c ? '' : b.dataset.c; draw(); b.scrollIntoView?.({ block: 'nearest' }); return; }
    if (k === 'pick') { if (!o.onPick(b.dataset.c, b.dataset.s || '')) d.close(); return; }
    o.acts?.[k]?.(b);
  };
  if (!d.open) d.showModal();
  d.querySelector('.cp-list').scrollTop = 0;
}

/* ---------- Règles de classement ---------- */
function rulesSheet() {
  const rules = [...(state.rules || [])].sort((a, b) => a.match.localeCompare(b.match));
  const body = `<p class="small" style="margin:0">Une règle classe automatiquement une opération dont le libellé contient le mot-clé, à l’import du relevé et à la saisie.</p>`
    + (rules.length ? `<div class="card list" style="padding:0 14px">${rules.map(r => `<button type="button" class="row-item" data-act="rule-edit" data-id="${esc(r.id)}">${cico(r.category)}<span class="grow"><span class="t" style="display:block">« ${esc(r.match)} »${r.amount ? ' · ' + money(r.amount) : ''}</span><span class="s" style="display:block">→ ${esc(r.category)}${r.subcategory ? ' › ' + esc(r.subcategory) : ''}${r.type ? ' · ' + (r.type === 'income' ? 'revenus' : 'dépenses') : ''}</span></span>${ic('r', 18)}</button>`).join('')}</div>` : '<p class="empty">Aucune règle pour l’instant. Elles se créent en classant vos opérations (case « Toujours classer… »), ou ici.</p>')
    + (todoTx().length ? `<button type="button" class="btn ghost full" data-act="rule-apply">Appliquer les règles aux ${todoTx().length} opération(s) à catégoriser</button>` : '');
  openSheet('Règles de classement', body, `<button class="btn full" data-act="rule-new">${ic('plus', 18)} Nouvelle règle</button>`, {
    'rule-edit': b => ruleForm(state.rules.find(r => r.id === b.dataset.id)),
    'rule-new': () => ruleForm(null),
    'rule-apply': () => { let n = 0; for (const t of todoTx()) { const r = ruleFor(t.label, t.type, t.amount); if (r && !t.splits?.length) { t.category = r.category; t.subcategory = r.subcategory || ''; n++; } } save(); render(); rulesSheet(); toast(n ? n + ' opération(s) classée(s)' : 'Aucune ne correspond à une règle'); }
  });
}
function storesSheet() {
  const L = [...(state.stores || [])].sort((a, b) => a.name.localeCompare(b.name));
  const body = `<p class="small" style="margin:0">Une enseigne s’affiche après la sous-catégorie (Achats › Achat en ligne › <b>Amazon</b>). Elle est reconnue d’après les mots du relevé. Vos enseignes restent privées (vos données, votre Google Drive).</p>`
    + (L.length ? `<div class="card list" style="padding:0 14px">${L.map(st => `<button type="button" class="row-item" data-act="store-edit" data-id="${esc(st.id)}"><span class="ico">${ic('card', 18)}</span><span class="grow"><span class="t" style="display:block">${esc(st.name)}</span><span class="s" style="display:block">${esc(st.words || '—')}</span></span>${ic('r', 16)}</button>`).join('')}</div>` : '<p class="empty">Aucune enseigne ajoutée pour l’instant.</p>')
    + `<details class="more"><summary>Reconnues d’office (${STORES.length}) ${ic('down', 18)}</summary><p class="tiny" style="margin:6px 0 0">${STORES.map(x => esc(x[0])).join(' · ')}</p></details>`;
  openSheet('Enseignes', body, `<button class="btn full" data-act="store-new">${ic('plus', 18)} Ajouter une enseigne</button>`, {
    'store-edit': b => storeForm(state.stores.find(x => x.id === b.dataset.id)), 'store-new': () => storeForm(null)
  });
}
function storeForm(st) {
  const body = `<label class="f">Nom de l’enseigne<input name="name" value="${esc(st?.name || '')}" placeholder="Ex. Vinted, Boulangerie Martin"></label>
  <label class="f">Mots du relevé <span class="tiny" style="font-weight:500">· séparés par des virgules</span><input name="words" value="${esc(st?.words || '')}" placeholder="Ex. VINTED, VNTD"></label>
  <p class="tiny" style="margin:0">Une opération dont le libellé ou le détail contient l’un de ces mots affichera cette enseigne. Vos opérations ne sont pas modifiées.</p>`;
  openSheet(st ? 'Modifier l’enseigne' : 'Nouvelle enseigne', body, (st ? `<button class="btn danger" data-act="del" aria-label="Supprimer">${ic('trash', 18)}</button>` : '') + `<button class="btn full" data-act="save">Enregistrer</button>`, {
    save: () => { const e = sf().elements, name = e.name.value.trim(); if (!name) return alert('Indiquez le nom de l’enseigne.'); if (!e.words.value.trim()) return alert('Indiquez au moins un mot du relevé.'); state.stores ||= []; const other = state.stores.find(x => x !== st && norm(x.name) === norm(name)); if (other) { other.words = [other.words, e.words.value.trim()].filter(Boolean).join(', '); if (st) state.stores = state.stores.filter(x => x !== st); } else if (st) Object.assign(st, { name, words: e.words.value.trim() }); else state.stores.push({ id: uid(), name, words: e.words.value.trim() }); save(); render(); storesSheet(); toast('Enseigne enregistrée'); },
    del: () => { if (!confirm('Supprimer l’enseigne « ' + st.name + ' » ?\nVos opérations ne sont pas modifiées.')) return; state.stores = state.stores.filter(x => x !== st); save(); render(); storesSheet(); }
  });
}
function ruleForm(r) {
  const R = r ? { ...r } : { match: '', category: '', subcategory: '', type: 'expense' };
  const drawCat = () => { $('#ruleCat').innerHTML = R.category ? `${cico(R.category)}<span class="grow"><span class="t">${esc(R.category)}</span><span class="s">${esc(R.subcategory || 'Toute la catégorie')}</span></span><span class="link">Changer</span>` : `${cico(TODO_CAT)}<span class="grow"><span class="t">Choisir la catégorie</span></span>`; };
  const count = () => { const m = ruleText(val('match')); const n = m ? state.transactions.filter(t => !t.treatment && ruleMatches(m, t.label)).length : 0; $('#ruleCount').textContent = m ? n + ' opération(s) déjà enregistrée(s) contiennent ce mot-clé.' : ''; };
  openSheet(r ? 'Modifier la règle' : 'Nouvelle règle', `<label class="f">Le libellé contient<input name="match" value="${esc(R.match)}" placeholder="Ex. PHARMACIE, LECLERC, EDF" autocomplete="off" style="text-transform:uppercase"></label><p class="tiny" id="ruleCount" style="margin:-6px 0 0"></p>
    <label class="f">Montant exact <span class="tiny" style="font-weight:500">· facultatif, utile pour un libellé comme « PRELEVEMENT SEPA »</span><input name="ramount" inputmode="decimal" value="${R.amount ? amountInput(R.amount) : ''}" placeholder="Tous les montants"></label>
    <fieldset><legend>Pour</legend><div class="seg light">${[['expense', 'Dépenses'], ['income', 'Revenus'], ['', 'Les deux']].map(([v, l]) => `<button type="button" data-group="rtype" data-v="${v}" aria-pressed="${(R.type || '') === v}">${l}</button>`).join('')}</div></fieldset>
    <fieldset><legend>Classer en</legend><button type="button" class="cp-field" id="ruleCat" data-act="rule-cat"></button></fieldset>
    ${r ? '<label class="toggle"><input type="checkbox" name="reapply"> Reclasser aussi les opérations déjà enregistrées qui contiennent ce mot-clé</label>' : '<label class="toggle"><input type="checkbox" name="reapply" checked> Classer aussi les opérations « À catégoriser » qui contiennent ce mot-clé</label>'}`,
    (r ? `<button class="btn danger" data-act="del" aria-label="Supprimer la règle">${ic('trash', 18)}</button>` : '') + `<button class="btn full" data-act="save">Enregistrer</button>`, {
    'rule-cat': () => catPicker({ type: getPressed('rtype') || 'expense', cat: R.category, sub: R.subcategory, todo: false, onPick: (c, s) => { R.category = c; R.subcategory = s; drawCat(); } }),
    save: () => { const m = ruleText(val('match')); if (!m) return alert('Indiquez un mot-clé.'); if (!R.category) return alert('Choisissez la catégorie.');
      const typ = getPressed('rtype') || '', am = parseAmount(val('ramount')) || 0;
      if (r) { const x = state.rules.find(y => y.id === r.id); Object.assign(x, { match: m.toUpperCase(), category: R.category, subcategory: R.subcategory || '', type: typ }); if (am) x.amount = am; else delete x.amount; }
      else addRule(m, R.category, R.subcategory, typ, am);
      let n = 0;
      if (sf().elements.reapply.checked) for (const t of state.transactions) { if (t.treatment || t.splits?.length || (typ && t.type !== typ)) continue; if (!r && t.category !== TODO_CAT) continue; if (am && t.amount !== am) continue; if (ruleMatches(m, t.label)) { t.category = R.category; t.subcategory = R.subcategory || ''; n++; } }
      save(); render(); rulesSheet(); toast('Règle enregistrée' + (n ? ' · ' + n + ' opération(s) reclassée(s)' : '')); },
    del: () => { if (!confirm('Supprimer cette règle ? Les opérations déjà classées ne changent pas.')) return; state.rules = state.rules.filter(x => x.id !== r.id); save(); rulesSheet(); toast('Règle supprimée'); }
  }, { back: 'rules-back' });
  sheet.acts['rules-back'] = () => rulesSheet();
  drawCat(); count(); sheet.inputs.match = count;
}
/* ---------- Regrouper en grandes catégories ---------- */
function mergeSheet() {
  const used = name => state.transactions.reduce((n, t) => n + parts(t).filter(p => p.category === name).length, 0);
  const plan = MERGE_PLAN.map(([target, srcs]) => [target, srcs.filter(x => catByName(x) && x !== target)]).filter(([, s]) => s.length);
  if (!plan.length) return openSheet('Regrouper', '<p class="empty">Vos catégories sont déjà regroupées.</p>', '<button class="btn full" data-act="close">OK</button>', {});
  const body = `<p class="small" style="margin:0">Proposition : moins de catégories, plus faciles à parcourir. Les anciennes deviennent des <b>sous-catégories</b> : rien n’est perdu, vos opérations, échéances, règles et budgets suivent. Décochez ce que vous voulez garder tel quel.</p>`
    + plan.map(([target, srcs], i) => `<label class="split-card" style="display:flex;flex-direction:row;gap:12px;align-items:center;cursor:pointer"><input type="checkbox" name="m${i}" checked style="margin-top:8px">${cico(target)}<span class="grow"><span class="b" style="display:block">${esc(target)}</span><span class="tiny">← ${srcs.map(x => esc(x) + ' (' + used(x) + ')').join(', ')}</span></span></label>`).join('')
    + `<p class="tiny" style="margin:0">Vos autres catégories (dont les vôtres, ex. Impôts, Crédits, Bungalow…) ne changent pas. Le regroupement peut être annulé depuis la page Catégories.</p>`;
  openSheet('Regrouper les catégories', body, `<button class="btn full" data-act="go">Regrouper</button>`, {
    go: () => { const e = sf().elements, chosen = plan.filter((_, i) => e['m' + i].checked); if (!chosen.length) return closeSheet();
      try { localStorage.setItem(KEY + '-before-merge', JSON.stringify(state)); } catch {}
      let n = 0; for (const [t, s] of chosen) n += mergeCategories(t, s);
      save(); closeSheet(); render(); toast(chosen.length + ' regroupement(s) · ' + n + ' élément(s) reclassé(s)'); }
  });
}

/* Tri rapide des opérations « À catégoriser » (une par une, comme dans l'appli de la banque) */
function triage(i = 0) {
  const list = todoTx(), d = $('#catpick');
  if (!list.length) { if (d.open) d.close(); render(); toast('Tout est classé ✓'); return; }
  if (i >= list.length) { if (d.open) d.close(); render(); toast(list.length + ' opération' + (list.length > 1 ? 's' : '') + ' encore à classer'); return; }
  const t = list[i], rp = /[a-z]{3}/i.test(t.label.replace(/\d/g, '')) ? ruleProposal(t.label, t.amount) : null, key = labelKey(t.label) || (rp ? ruleText(t.label) : ''), vague = /\b(vir|virement|instantane|sepa|emis|recu)\b/.test(norm(t.label)), benef = x => norm(String(x.note || '').replace(/^d[ée]tail\s*:\s*/i, '').split('·')[0]).trim(), similar = key ? list.filter(x => x !== t && x.type === t.type && (!vague || benef(x) === benef(t)) && (labelKey(x.label) ? labelKey(x.label) === key : (rp?.amount ? ruleText(x.label) === key && x.amount === t.amount : false))) : [];
  const head = `<div class="cp-op"><div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline"><div style="min-width:0"><div class="b" style="font-size:17px">${esc(t.label)}</div><div class="small">${dateFR(t.date)} · ${esc(accName(t.account))}</div></div><div class="big ${t.type === 'income' ? 'pos' : 'neg'}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</div></div><div class="tiny" style="margin-top:4px">${i + 1} sur ${list.length} à classer${t.note ? ' · ' + esc(t.note) : ''}</div></div>`;
  const foot = `<div class="sheet-foot" style="flex-direction:column;gap:8px">${rp ? `<label class="toggle" style="margin:0"><input type="checkbox" id="cpRule"> Toujours classer ainsi les ${esc(ruleProposalText(rp))} (règle)</label>` : ''}${similar.length ? `<label class="toggle" style="margin:0"><input type="checkbox" id="cpSame" ${vague ? '' : 'checked'}> Classer pareil les ${similar.length} autre${similar.length > 1 ? 's' : ''} ${esc(ruleProposalText(rp || { match: key.toUpperCase() }))}</label>` : ''}<div style="display:flex;gap:10px"><button type="button" class="btn ghost" style="flex:0 0 auto;color:#B23A2A" data-cp="del" aria-label="Supprimer cette opération">${ic('trash', 18)} Supprimer</button><button type="button" class="btn ghost" style="flex:1" data-cp="skip">Passer</button><button type="button" class="btn ghost" style="flex:1" data-cp="stop">Terminer</button></div></div>`;
  const others = activeAccounts().filter(a => a.id !== t.account), canX = others.length && !t.transferId && t.treatment !== 'transfer' && t.treatment !== 'settlement' && !t.recurringId;
  const guessX = canX ? (others.find(a => accountKeywords(a).some(k => (' ' + norm(t.label + ' ' + (t.note || '')).replace(/[^a-z0-9 ]/g, ' ') + ' ').includes(' ' + k + ' '))) || others.find(a => /revolut/i.test(a.name) && /revofr/i.test(t.note || ''))) : null;
  const xfer = canX ? `<div class="cp-x"><span class="b">⇄ Virement ${t.type === 'income' ? 'depuis' : 'vers'} un de mes comptes ?</span><div style="display:flex;gap:8px;margin-top:6px"><select id="cpX" class="in" style="flex:1" aria-label="L’autre compte">${others.map(a => `<option value="${esc(a.id)}" ${guessX === a ? 'selected' : ''}>${t.type === 'income' ? 'Depuis ' : 'Vers '}${esc(a.name)}</option>`).join('')}</select><button type="button" class="btn ghost" data-cp="xfer" style="flex:0 0 auto">Oui</button></div><span class="tiny">Ce n’est ni une dépense ni un revenu : l’autre compte est mis à jour.</span></div>` : '';
  ui.triSession ||= uid();
  catPicker({ type: t.type, title: 'Classer l’opération', head: head + xfer, foot, todo: false,
    onPick: (c, s) => { const same = $('#cpSame')?.checked; if (rp && $('#cpRule')?.checked && c !== TODO_CAT && c !== OFF_CAT) addRule(rp.match, c, s, t.type, rp.amount); for (const x of [t, ...(same ? similar : [])]) { x.category = c; x.subcategory = s; if (x.splits) for (const l of x.splits) if (l.category === TODO_CAT) { l.category = c; l.subcategory = s; } } save(); render(); triage(i); return true; },
    acts: { xfer: () => { try { const r = convertToTransfer(t, $('#cpX').value); save(); toast(r === 'linked' ? 'Virement relié à l’autre compte' : 'Changé en virement vers ' + accName($('#cpX')?.value || '')); triage(i); } catch (err) { alert(err.message); } },
      skip: () => triage(i + 1), stop: () => { ui.triSession = null; d.close(); render(); },
      del: () => { if (!confirm('Supprimer « ' + t.label + ' » (' + (t.type === 'income' ? '+' : '−') + money(t.amount) + ' le ' + dateFR(t.date).slice(0, 5) + ') ?' + (t.transferId ? '\nLes deux côtés du virement seront supprimés.' : '') + '\nAnnulable dans Réglages › Sauvegardes.')) return; const L = state.transactions.filter(x => x.id === t.id || (t.transferId && x.transferId === t.transferId)); purgeTx(L, ui.triSession); save(); toast('Supprimée · annulable dans Réglages › Sauvegardes'); triage(i); } } });
}
/* Compte proposé dans les saisies : celui choisi en haut de l'écran, sinon le compte par défaut */
const formAcc = () => { const a = ui.acc && accountById(ui.acc); return a && !a.archived ? a.id : defaultAccountId(); };

/* ---------- État de l'interface ---------- */
const ui = { tab: 'home', page: null, month: thisMonth(), acc: '', group: 'all', ops: 'all', q: '', qMonth: '', year: new Date().getFullYear(), bilanGroup: 'all', onboard: null };
try { const g = localStorage.getItem(ED.key + '-ui-group'); if (g) ui.group = g; } catch {}
const toast = (msg, ms = 2600) => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), ms); };
const amtCls = t => t.treatment === 'transfer' || t.treatment === 'settlement' ? 'tiny' : t.type === 'income' ? 'pos' : 'neg';
const accOptions = (sel, all = false, archived = false) => (all ? `<option value="">Tous comptes</option>` : '') + state.accounts.filter(a => archived || !a.archived || a.id === sel).map(a => `<option value="${esc(a.id)}" ${a.id === sel ? 'selected' : ''}>${esc(a.name)}${a.archived ? ' (archivé)' : ''}</option>`).join('');
const catOptions = (sel, type) => { const groups = Object.fromEntries(groupsList().map(g => [g.id, g.name])); return Object.entries(groups).map(([g, l]) => { const cs = visibleCategories(type).filter(c => c.group === g || (g === 'perso' && !groups[c.group])); return cs.length ? `<optgroup label="${l}">${cs.map(c => `<option ${c.name === sel ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</optgroup>` : ''; }).join('') + (sel && !visibleCategories(type).some(c => c.name === sel) ? `<option selected>${esc(sel)}</option>` : ''); };
const monthNav = (light = false) => `<div class="month${light ? ' light' : ''}"><button data-act="month" data-d="-1" aria-label="Mois précédent">${ic('l', 16, 2.4)}</button><span>${esc(monthLabel(ui.month))}</span><button data-act="month" data-d="1" aria-label="Mois suivant">${ic('r', 16, 2.4)}</button></div>`;
const showAccounts = () => activeAccounts().length > 1;
/* Badge « comment c'est payé » : le nom de l'opération reste l'enseigne */
function payBadge(t) {
  if (t.treatment === 'transfer' || t.treatment === 'settlement' || t.transferId) return '';
  const s = t.recurringId && state.schedules.find(x => x.id === t.recurringId), via = t.via || s?.via;
  if (s?.splitN) return `<span class="pb nx">${s.splitN}X${via ? ' · ' + esc(via) : ''}</span>`;
  if (t.type === 'income') return '';
  const m = { deferred: 'Carte différée → ' + (t.dueDate ? dateFR(t.dueDate).slice(0, 5) : ''), card: isDeferredAcc(accountById(t.account)) ? 'Carte immédiate' : 'Carte', directDebit: 'Prélèvement', cash: 'Espèces', cheque: 'Chèque' }[t.payment];
  return m ? `<span class="pb">${m}</span>` : '';
}
const stp = n => `<span class="stp" aria-hidden="true">${n}</span>`;
function txRow(t, showDate = false) {
  const bits = [];
  if (isPlanned(t)) bits.push('<b>Prévue le ' + dateFR(t.date).slice(0, 5) + ' · pas encore passée</b>');
  else if (showDate) bits.push(dateFR(t.date));
  bits.push(t.treatment === 'transfer' ? 'Virement interne' : t.treatment === 'settlement' ? 'Débit global carte · déjà compté' : t.splits?.length ? 'Réparti · ' + t.splits.length + ' lignes' : esc(t.category) + (t.subcategory ? ' / ' + esc(t.subcategory) : ''));
  if (commissionOf(t)) bits.push('client ' + money(t.gross) + ' · commission ' + money(commissionOf(t)));
  if (t.note && t.treatment !== 'transfer' && t.treatment !== 'settlement') bits.push(esc(t.note));
  if (showAccounts()) bits.push(esc(accName(t.account)));
  { const st = storeOf(t); if (st && norm(st) !== norm(t.label).replace(/\s+\d+\/\d+$/, '') && t.treatment !== 'transfer' && t.treatment !== 'settlement') { if (bits.length) bits[0] += ' › <b>' + esc(st) + '</b>'; else bits.push('<b>' + esc(st) + '</b>'); } }
  if (isChecked(t)) bits.unshift('<span class="chk" title="Pointée avec le relevé">✓ pointée</span>');
  return `<button class="row-item" data-act="edit-tx" data-id="${esc(t.id)}">${txIcon(t)}<span class="grow"><span class="t" style="display:block">${esc(t.label)}</span><span class="s" style="display:block">${payBadge(t)}${payBadge(t) ? ' ' : ''}${bits.join(' · ')}</span></span><span class="amt ${amtCls(t)}"${isPlanned(t) ? ' style="opacity:.5"' : ''}>${t.type === 'income' ? '+' : '−'}${money(t.amount)}</span></button>`;
}

function pointRow(t) {
  const on = isChecked(t), auto = !!t.importId, pl = isPlanned(t);
  return `<div class="pt-row" style="display:flex;align-items:center;gap:4px"><button class="row-item" data-act="point" data-id="${esc(t.id)}" ${pl ? 'disabled style="opacity:.5;flex:1;min-width:0"' : 'style="flex:1;min-width:0"'} aria-pressed="${on}"><span class="pt ${on ? 'on' : ''}" aria-hidden="true">${on ? '✓' : ''}</span><span class="grow"><span class="t" style="display:block">${esc(t.label)}</span><span class="s" style="display:block">${dateFR(t.date).slice(0, 5)} · ${on ? (auto ? 'pointée (importée du relevé)' : 'pointée le ' + dateFR(state.checks[t.id]).slice(0, 5)) : pl ? 'prévue : pas encore passée' : 'à pointer'}${t.payment === 'deferred' ? ' · carte différée → ' + dateFR(t.dueDate).slice(0, 5) : ''}</span></span><span class="amt ${amtCls(t)}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</span></button><button class="x" data-act="point-del" data-id="${esc(t.id)}" aria-label="Supprimer ${esc(t.label)}" title="Supprimer" style="flex:0 0 auto;width:40px;height:40px;color:#B23A2A">${ic('trash', 18)}</button></div>`;
}

/* ---------- Rendu principal ---------- */
/* Tous les montants négatifs en rouge, partout (listes, fenêtres, totaux) : un nombre précédé de « − » */
const NEG_RE = /^\s*[−-]\s?\d/;
function redNegatives(root = document.body) {
  for (const el of root.querySelectorAll('span,b,strong,div,td,p,small,em')) {
    const f = el.firstChild; if (!f || f.nodeType !== 3 || !NEG_RE.test(f.nodeValue)) continue;
    if (el.closest('input,textarea,select,.den,.qtot')) continue; // .qtot : fond foncé, montants en blanc
    if (el.dataset.neg !== '1') { el.dataset.neg = '1'; el.classList.add('neg'); el.classList.remove('pos'); el.style.setProperty('color', 'var(--neg)', 'important'); }
  }
}
let negPending = false;
new MutationObserver(() => { if (negPending) return; negPending = true; requestAnimationFrame(() => { negPending = false; redNegatives(); }); }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
function render() {
  const app = $('#app');
  if (!state.accounts.length || ui.onboard) { document.body.classList.remove('t-due'); $('#tabs').hidden = true; app.innerHTML = welcome(); return; }
  $('#tabs').hidden = false; renderTabs();
  document.body.classList.toggle('t-due', ui.tab === 'due');
  document.body.classList.toggle('t-home', ui.tab === 'home');
  document.body.classList.toggle('t-plus', ui.tab === 'plus');
  let h = '';
  if (ui.tab === 'home') h = home();
  else if (ui.tab === 'ops') h = opsView();
  else if (ui.tab === 'due') h = dueView();
  else h = ui.page ? (PAGES[ui.page] || plusView)() : plusView();
  app.innerHTML = h;
  window.updateChip?.();
  window.coursesMounted?.();
  window.helpMounted?.();
  window.lookMounted?.();
  window.outilsMounted?.();
}
function renderTabs() {
  const b = (tab, icon, label) => `<button data-act="tab" data-tab="${tab}" ${ui.tab === tab ? 'aria-current="page"' : ''}>${ic(icon)}${label}</button>`;
  $('#tabs').innerHTML = `<div class="in">${b('home', 'home', 'Accueil')}${b('ops', 'list', 'Opérations')}<div><button class="plus" data-act="add" aria-label="Ajouter">${ic('plus', 26, 2.6)}</button></div>${b('due', 'cal', 'Échéances')}${b('plus', 'gear', 'Réglages')}</div>`;
}
const syncChip = () => `<button class="chip" id="syncChip" data-act="sync-chip" type="button">${ic('cloud', 16)} Google Drive</button>`;

/* ---------- Accueil ---------- */
function home() {
  if (ui.group !== 'all' && ui.group !== 'perso' && !tabGroups().some(x => x.id === ui.group)) ui.group = 'all';
  if (!tabGroups().length) ui.group = 'all'; // plus d'activité suivie à part : pas de vue « Personnel »
  const m = ui.month, acc = ui.acc, g = ui.group;
  const views = [['all', 'Tout'], ...(tabGroups().length ? [['perso', 'Personnel'], ...tabGroups().map(x => [x.id, x.name])] : [])];
  const seg = views.length > 1 ? views.map(([k, l]) => `<button data-act="group" data-g="${esc(k)}" aria-pressed="${g === k}">${esc(l)}</button>`).join('') : '';
  let h = `<header class="top"><div class="top-row"><h1 class="brand"><img src="../icons/colibri.png" alt="" width="58" height="38">Mon Budget</h1>${syncChip()}</div><div class="ctrls">${monthNav()}${showAccounts() ? `<label class="visually-hidden" for="accSel">Compte</label><select id="accSel" data-change="acc">${accOptions(acc, true)}</select>` : ''}</div>${seg ? `<div class="seg" role="group" aria-label="Vue">${seg}</div>` : ''}</header><main class="lift">`;
  h += g === 'bungalow' ? homeBungalow(m, acc) : homeMain(m, acc, g);
  return h + '</main>';
}
function homeMain(m, acc, g) {
  const tot = monthTotals(m, g, acc), hold = holdings(today(), acc), cur = thisMonth();
  const missingAcc = activeAccounts().filter(a => a.opening == null && (!acc || a.id === acc));
  let h = `<section class="card hero"><div class="label">${acc ? 'Solde · ' + esc(accName(acc)) : 'Total des avoirs'} · au ${dateFR(today()).slice(0, 5)}</div><div class="big num">${money(hold.total)}</div>`;
  if (missingAcc.length) h += `<div class="tiny" style="margin-top:4px">Solde de départ manquant : ${missingAcc.map(a => esc(a.name)).join(', ')} · <button class="link" data-act="page" data-page="accounts">Compléter</button></div>`;
  const pl0 = plannedTotals(m, g, acc);
  h += cashBlock(m, g, acc) + '</section>';
  /* Rappels */
  const due = dueList(m, acc).filter(d => d.date <= today() || m < cur);
  const cards = [...cardDues(m, acc), ...(m === cur ? cardDues(addMonths(m, 1), acc) : [])].filter(c => c.date >= today());
  const rows = [];
  for (const c of cards.slice(0, 2)) rows.push(`<button class="row-item" data-act="page" data-page="card"><span class="ico c">${ic('card', 18)}</span><span class="grow"><span class="t" style="display:block">Carte différée${showAccounts() ? ' · ' + esc(accName(c.account)) : ''}</span><span class="s" style="display:block">Débit automatique le ${dateFR(c.date).slice(0, 5)} · ${c.count} achat${c.count > 1 ? 's' : ''}</span></span><span class="amt neg">−${money(c.amount)}</span></button>`);
  { const n = todoTx().filter(t => !acc || t.account === acc).length; if (n) rows.push(`<button class="row-item" data-act="triage">${cico(TODO_CAT)}<span class="grow"><span class="t" style="display:block">${n} opération${n > 1 ? 's' : ''} à catégoriser</span><span class="s" style="display:block">Touchez pour les classer une par une</span></span>${ic('r', 18)}</button>`); }
  if (due.length) rows.push(`<button class="row-item" data-act="tab" data-tab="due"><span class="ico w">${ic('clock', 18)}</span><span class="grow"><span class="t" style="display:block">${due.length} échéance${due.length > 1 ? 's' : ''} à confirmer</span><span class="s" style="display:block">Un appui sur ✓ quand c’est passé sur le compte</span></span>${ic('r', 18)}</button>`);
  if (m >= cur) { let ni = m === cur ? mainIncome(acc) : mainIncome(acc, prevDay(m + '-01')); if (ni && !ni.date.startsWith(m)) ni = null; if (ni) { const f = forecastAt(prevDay(ni.date), acc); rows.push(`<button class="row-item" data-act="reste-info"><span class="ico g">${ic('clock', 18)}</span><span class="grow"><span class="t" style="display:block">Avant ${esc(ni.label)}</span><span class="s" style="display:block">Ce qui restera la veille du ${dateFR(ni.date).slice(0, 5)} (revenu principal, ${money(ni.amount)})</span></span><span class="amt ${f.total < 0 ? 'neg' : ''}">${money(f.total)}</span></button>`); } }
  // « Fin du mois prévue » : affichée dans le bloc du haut (« Sur le compte au … »)
  if (rows.length) h += `<section class="card list">${rows.join('')}</section>`;
  /* Enveloppes */
  const env = Object.entries(state.budgets).filter(([c, v]) => v > 0 && inView(c, g)).map(([c, v]) => ({ c, v, spent: tot.byCat['expense|' + c] || 0, plan: pl0.byCat['expense|' + c] || 0 })).sort((a, b) => b.spent / b.v - a.spent / a.v);
  if (env.length) h += `<section class="card"><div class="head" style="margin-bottom:10px"><h2>Enveloppes</h2><button class="link" data-act="page" data-page="budgets">Tout voir</button></div>${env.slice(0, 4).map(e => envRow(e)).join('')}</section>`;
  /* Dernières opérations */
  const ops = monthTx(m, acc).filter(t => !isPlanned(t)).filter(t => t.treatment === 'transfer' || inView(t.category, g)).slice(0, 6);
  h += `<section class="card list"><div class="head"><h2>Dernières opérations</h2><button class="link" data-act="tab" data-tab="ops">Tout voir</button></div>${ops.length ? ops.map(t => txRow(t, true)).join('') : `<p class="empty">Aucune opération en ${esc(monthLabel(m).toLowerCase())}. Touchez + pour en ajouter.</p>`}</section>`;
  return h;
}
/* Accueil : le mois sur le compte (entrées, sorties, carte différée au mois du prélèvement, solde de fin de mois) */
function cashBlock(m, g, acc) {
  const c = cashMonth(m, g, acc), cur = thisMonth(), mon = monthLabel(m).split(' ')[0], monL = mon.toLowerCase();
  const fr = ds => [...ds].sort().map(d => dateFR(d).slice(0, 5)).join(', ');
  const mname = ym => MONTHS[Number(ym.slice(5)) - 1];
  const bar = (done, all, cls) => all > 0 && m === cur ? `<div class="cm-bar ${cls}"><i style="width:${Math.min(100, Math.round(done / all * 100))}%"></i></div>` : '';
  const split = (done, next, a, b) => m !== cur || !next ? '' : `<div class="tiny">${moneyR(done)} ${a} · ${moneyR(next)} à venir</div>`;
  let h = `<div class="cm"><div class="cm-h">En ${esc(monL)}, sur le compte${g !== 'all' ? ' · ' + esc(g === 'perso' ? 'Personnel' : groupName(g)) : ''}</div>`;
  h += `<div class="cm-row"><span>Entrées</span><b class="pos num">+${moneyR(c.in)}</b></div>${bar(c.inDone, c.in, 'in')}${split(c.inDone, c.inNext, 'déjà reçus')}`;
  h += `<div class="cm-row" style="margin-top:10px"><span>Sorties</span><b class="num" style="color:var(--neg)">−${moneyR(c.out)}</b></div>${bar(c.outDone, c.out, 'out')}${split(c.outDone, c.outNext, 'déjà sortis')}`;
  if (c.card > 0) h += `<button type="button" class="cm-card cm-btn" data-act="card-detail" data-m="${m}" data-g="${esc(g)}" data-acc="${esc(acc || '')}" data-w="now" aria-label="Voir le détail de la carte différée">${ic('card', 16)}<span>dont <b>${money(c.card)}</b> de carte différée${c.cardFrom.size ? ' (achats de ' + esc([...c.cardFrom].sort().map(mname).join(' et ')) + ')' : ''}, <b>prélevés le ${fr(c.cardDates)}</b></span><span class="cm-chev" aria-hidden="true">›</span></button>`;
  h += `<div class="cm-tot"><span><b>${esc(mon)}</b> <span class="tiny">entrées − sorties</span></span><b class="num ${c.net < 0 ? 'neg' : 'pos'}">${c.net > 0 ? '+' : c.net < 0 ? '−' : ''}${moneyR(Math.abs(c.net))}</b></div>`;
  h += `<div class="cm-end"><b>Sur le compte au ${dateFR(endOfMonth(m)).slice(0, 5)}${m >= cur ? ' <span class="tiny">(prévu)</span>' : ''}</b><b class="num big2">${money(c.end)}</b></div>`;
  if (g !== 'all') { // vue Personnel (ou autre activité) : le solde, lui, est celui de tout le compte
    const all = cashMonth(m, 'all', acc), oi = all.in - c.in, oo = all.out - c.out;
    if (oi || oo) h += `<div class="tiny" style="margin-top:-2px">Tout le compte, ${esc(g === 'perso' ? tabGroups().map(x => x.name).join(', ') : 'Personnel')} compris : ${oi ? '+' + moneyR(oi) + ' d’entrées' : ''}${oi && oo ? ', ' : ''}${oo ? '−' + moneyR(oo) + ' de sorties' : ''}</div>`;
  }
  if (c.nextCard > 0) h += `<button type="button" class="cm-next cm-btn" data-act="card-detail" data-m="${m}" data-g="${esc(g)}" data-acc="${esc(acc || '')}" data-w="next" aria-label="Voir le détail des achats carte de ${esc(monL)}">${ic('r', 16)}<span>Achats carte de ${esc(monL)} : <b>${money(c.nextCard)}</b>, prélevés le ${fr(c.nextCardDates)} → comptés en <b>${esc(mname(addMonths(m, 1)))}</b></span><span class="cm-chev" aria-hidden="true">›</span></button>`;
  return h + '</div>';
}
/* Détail d'une ligne carte différée de l'accueil (lecture seule) */
function cardDetailSheet(m, g, acc, w) {
  const c = cashMonth(m, g, acc), items = (w === 'next' ? c.nextCardItems : c.cardItems).slice().sort((a, b) => a.date.localeCompare(b.date) || a.label.localeCompare(b.label));
  const tot = w === 'next' ? c.nextCard : c.card, MO = ym => MONTHS[Number(ym.slice(5)) - 1].toLowerCase();
  const from = [...new Set(items.map(i => i.date.slice(0, 7)))].sort().map(MO).join(' et ');
  const debits = [...new Set(items.map(i => i.debit))].sort().map(d => dateFR(d).slice(0, 5)).join(', ');
  const nP = items.filter(i => i.planned).length;
  const row = i => { const inner = `<span class="grow"><span class="t" style="display:block">${esc(i.label)}</span><span class="s" style="display:block">${dateFR(i.date).slice(0, 5)} · ${esc(i.category || '')}${i.planned ? ' · prévu (échéance)' : ''}</span></span><span class="amt ${i.amount < 0 ? 'pos' : 'neg'}">${i.amount < 0 ? '+' : '−'}${money(Math.abs(i.amount))}</span>`;
    return i.id ? `<button class="row-item" data-act="edit-tx" data-id="${esc(i.id)}">${inner}</button>` : `<div class="row-item">${inner}</div>`; };
  const body = `<div class="card" style="background:var(--bg);display:flex;justify-content:space-between;align-items:center;gap:8px"><span><b>${items.length} achat${items.length > 1 ? 's' : ''}${from ? ' de ' + esc(from) : ''}</b><span class="tiny" style="display:block">Prélevé${items.length > 1 ? 's' : ''} le ${debits}${g !== 'all' ? ' · vue ' + esc(g === 'perso' ? 'Personnel' : groupName(g)) : ''}</span></span><b class="neg num">−${money(tot)}</b></div>
    <div class="card list" style="padding:0">${items.map(row).join('')}</div>
    <p class="tiny" style="margin:0">${nP ? nP + ' ligne' + (nP > 1 ? 's' : '') + ' « prévu » : échéance payée par carte, pas encore passée. ' : ''}Touchez un achat pour l’ouvrir. Un remboursement sur la carte vient en déduction.</p>`;
  openSheet(w === 'next' ? 'Achats carte de ' + MO(m) : 'Carte différée prélevée en ' + MO(m), body, '', {});
}
function envRow(e) {
  const plan = e.plan || 0, all = e.spent + plan, pct = Math.min(100, Math.round(e.spent / e.v * 100)), ppct = Math.max(0, Math.min(100, Math.round(all / e.v * 100)) - pct), over = e.spent > e.v, overP = !over && all > e.v;
  return `<button class="row-item" style="flex-direction:column;align-items:stretch;gap:6px;border-top:0;padding:6px 0" data-act="budget" data-cat="${esc(e.c)}"><span class="head" style="font-size:14.5px"><span>${esc(e.c)}</span><span class="b ${over ? 'neg' : ''}">${moneyR(e.spent)} / ${moneyR(e.v)}</span></span><span class="bar"><i class="${over ? 'over' : ''}" style="width:${pct}%"></i>${ppct ? `<i class="plan${overP ? ' over' : ''}" style="width:${ppct}%"></i>` : ''}</span>${plan ? `<span class="prev">+ ${moneyR(plan)} prévu${overP ? ' · dépassera de ' + moneyR(all - e.v) : ' · resterait ' + moneyR(e.v - all)}</span>` : ''}${over ? `<span class="tiny neg">Dépassé de ${moneyR(e.spent - e.v)}</span>` : ''}</button>`;
}
function homeBungalow(m, acc) {
  const tot = monthTotals(m, 'bungalow', acc), y = m.slice(0, 4);
  const chan = CHANNELS.map(c => tot.bySub['income|Bungalow · Revenus|' + c] || 0);
  const otherInc = tot.income - chan.reduce((a, b) => a + b, 0);
  const comExp = tot.byCat['expense|Bungalow · Commissions'] || 0, chg = tot.expense - comExp;
  const com = comExp + state.transactions.filter(t => inBudget(t) && budgetMonthOf(t) === m && (!acc || t.account === acc) && groupOf(t.category) === 'bungalow').reduce((a, t) => a + commissionOf(t), 0);
  const stays = state.transactions.filter(t => inBudget(t) && budgetMonthOf(t) === m && t.category === 'Bungalow · Revenus' && CHANNELS.includes(t.subcategory) && (!acc || t.account === acc)).length;
  let yi = 0, ye = 0; for (let i = 1; i <= 12; i++) { const r = monthTotals(y + '-' + pad(i), 'bungalow', acc); yi += r.income; ye += r.expense; }
  const colors = ['#0e5b66', '#e0613c', '#8fc6c4'], base = Math.max(1, chan.reduce((a, b) => a + b, 0));
  let h = `<section class="card hero"><div class="head"><span class="label">Bénéfice bungalow · ${esc(monthLabel(m).toLowerCase())}</span>${stays ? `<span class="tiny b" style="background:var(--coral-l);color:#7c2d12;border-radius:99px;padding:4px 10px">${stays} séjour${stays > 1 ? 's' : ''}</span>` : ''}</div><div class="big num" style="margin:6px 0 10px">${money(tot.income - tot.expense)}</div>`;
  h += `<div class="stack" aria-hidden="true">${chan.map((v, i) => v ? `<i style="width:${v / base * 100}%;background:${colors[i]}"></i>` : '').join('')}</div>`;
  h += `<div class="grid3" style="margin-top:10px">${CHANNELS.map((c, i) => `<div><div class="tiny"><span class="dot" style="background:${colors[i]}"></span>${c === 'Location en direct' ? 'Direct' : c}</div><div class="b">${moneyR(chan[i])}</div></div>`).join('')}</div>`;
  h += `<div class="split small head"><span>Revenus réels ${moneyR(tot.income)}${otherInc ? ' (dont autres ' + moneyR(otherInc) + ')' : ''}</span><span>Charges −${moneyR(chg)}${com ? ' · commissions plateformes ' + moneyR(com) : ''}</span></div></section>`;
  h += `<section class="grid2"><div class="card"><div class="tiny">Revenus ${y}</div><div class="b pos num" style="font-size:20px">+${moneyR(yi)}</div></div><div class="card"><div class="tiny">Bénéfice ${y}</div><div class="b num" style="font-size:20px">${moneyR(yi - ye)}</div></div></section>`;
  h += `<div class="grid2"><button class="btn" data-act="form" data-form="bungalow">${ic('house', 18)} Revenu bungalow</button><button class="btn ghost" data-act="form" data-form="expense" data-cat="Bungalow · Charges">${ic('minus', 18)} Charge bungalow</button></div>`;
  const ops = monthTx(m, acc).filter(t => groupOf(t.category) === 'bungalow').slice(0, 8);
  h += `<section class="card list"><div class="head"><h2>Opérations bungalow</h2></div>${ops.length ? ops.map(t => txRow(t, true)).join('') : `<p class="empty">Aucune opération bungalow ce mois-ci.</p>`}</section>`;
  return h;
}

/* ---------- Opérations ---------- */
function opsView() {
  const q = norm(ui.q);
  // Que des chiffres (« 24 », « 24,9 ») : recherche par montant — 24 trouve 24,00 € à 24,99 €
  const qa = (ui.q || '').trim().replace(/\s|€/g, '').replace('.', ','), byAmount = /^\d+(,\d{0,2})?$/.test(qa);
  const amtHit = t => { const a = amountInput(t.amount); return qa.includes(',') ? a.startsWith(qa) : a.split(',')[0] === qa; };
  let list = q ? state.transactions.filter(t => (byAmount ? amtHit(t) : norm(t.label + ' ' + t.category + ' ' + (t.subcategory || '') + ' ' + (t.note || '') + ' ' + storeOf(t) + ' ' + payWords(t) + ' ' + amountInput(t.amount)).includes(q)) && (!ui.acc || t.account === ui.acc)).sort((a, b) => b.date.localeCompare(a.date)) : monthTx(ui.month, ui.acc);
  if (ui.ops === 'expense') list = list.filter(t => t.type === 'expense' && t.treatment !== 'transfer');
  if (ui.ops === 'income') list = list.filter(t => t.type === 'income' && t.treatment !== 'transfer');
  if (ui.ops === 'planned') list = list.filter(isPlanned);
  const isDef = t => t.payment === 'deferred' || t.treatment === 'settlement';
  if (ui.ops === 'deferred') list = list.filter(isDef);
  if (ui.ops === 'notdeferred') list = list.filter(t => t.type === 'expense' && t.treatment !== 'transfer' && !isDef(t));
  if (ui.ops === 'unchecked') list = list.filter(t => !isChecked(t) && !isPlanned(t));
  const todoSet = new Set(todoTx().map(t => t.id)); if (ui.ops === 'todo') list = list.filter(t => todoSet.has(t.id));
  // Recherche : mois des résultats, puis filtre sur le mois choisi (« Tout » = tous les mois)
  const qMonths = q ? [...new Set(list.map(t => t.date.slice(0, 7)))].sort().reverse() : [];
  ui._qMonths = qMonths;
  if (q && ui.qMonth) list = list.filter(t => t.date.slice(0, 7) === ui.qMonth);
  const shown = q ? list.slice(0, 300) : list;
  const nTodo = monthTx(ui.month, ui.acc).filter(t => todoSet.has(t.id)).length;
  const nPlanned = monthTx(ui.month, ui.acc).filter(isPlanned).length;
  const f = (k, l) => `<button class="pill s" data-act="ops-filter" data-f="${k}" aria-pressed="${ui.ops === k}">${l}</button>`;
  const hasDef = state.accounts.some(a => !a.archived && isDeferredAcc(a));
  const nUnchk = monthTx(ui.month, ui.acc).filter(t => !isChecked(t) && !isPlanned(t)).length;
  let h = `<div class="page-top"><div class="row"><h1>Opérations</h1><button class="x" data-act="point-mode" aria-pressed="${!!ui.point}" aria-label="Pointer les opérations avec le relevé" title="Pointer avec le relevé" style="${ui.point ? 'background:var(--teal);color:#fff' : ''}">${ic('check', 18)}</button><button class="x" data-act="print" aria-label="Imprimer ou enregistrer en PDF">${ic('print', 18)}</button><button class="x" data-act="export-csv" aria-label="Exporter en CSV">${ic('dl', 18)}</button></div>`;
  if (!q) h += `<div class="row">${monthNav()}${showAccounts() ? `<select data-change="acc" aria-label="Compte">${accOptions(ui.acc, true)}</select>` : ''}</div>`;
  h += `<label class="row" style="border:1px solid var(--field);border-radius:12px;padding:0 12px;height:46px;color:var(--muted)">${ic('search', 18)}<span class="visually-hidden">Rechercher</span><input id="q" data-input="q" value="${esc(ui.q)}" placeholder="Rechercher : libellé, catégorie, ou un montant (ex. 24)" style="flex:1;border:0;outline:none;font-size:16px;background:transparent;min-width:0" autocomplete="off">${ui.q ? `<button class="link" data-act="clear-q">Effacer</button>` : ''}</label>`;
  h += `<div class="pills">${f('all', 'Toutes')}${f('expense', 'Dépenses')}${f('income', 'Revenus')}${f('planned', 'Prévues' + (nPlanned ? ' · ' + nPlanned : ''))}${hasDef || ui.ops === 'deferred' ? f('deferred', 'Carte différée') : ''}${hasDef || ui.ops === 'notdeferred' ? f('notdeferred', 'Hors carte différée') : ''}${ui.point || ui.ops === 'unchecked' ? f('unchecked', 'Non pointées · ' + nUnchk) : ''}${nTodo || ui.ops === 'todo' ? f('todo', 'À classer · ' + nTodo) : ''}</div>${nTodo ? `<button class="btn ghost full" data-act="triage" style="margin-top:8px">${cico(TODO_CAT, true)} Classer ${todoTx().length > 1 ? 'les ' + todoTx().length + ' opérations' : 'l’opération'} à catégoriser</button>` : ''}</div><main>`;
  if (!q && !ui.point) { const hl = harmonizeList(); let off = ''; try { off = localStorage.getItem(ED.key + '-harmo-off') || ''; } catch { }
    if (hl.length && off !== String(hl.length)) h += `<section class="card" style="padding:10px 12px;display:flex;gap:10px;align-items:center;background:#fff6e5;border:1px solid #f0d49a"><span style="font-size:20px" aria-hidden="true">✨</span><span class="grow" style="font-size:13.5px"><b>${hl.length} nom${hl.length > 1 ? 's' : ''} à harmoniser</b><span class="tiny" style="display:block">${hl.slice(0, 3).map(x => '« ' + esc(x.t.label) + ' »').join(', ')}${hl.length > 3 ? '…' : ''}</span></span><button class="btn small" data-act="harmo">Voir</button><button class="x" data-act="harmo-off" data-v="${hl.length}" aria-label="Masquer" style="background:none">${ic('x', 16)}</button></section>`; }
  if (q) h += searchTotal(list, qMonths, byAmount ? ' · montant ' + (qa.includes(',') ? esc(qa) + '…' : 'de ' + esc(qa) + ',00 à ' + esc(qa) + ',99') + ' €' : '');
  if (ui.ops === 'deferred' && list.length) {
    const buys = list.filter(t => t.payment === 'deferred'), tot = buys.reduce((a, t) => a + (t.type === 'income' ? -t.amount : t.amount), 0), dues = [...new Set(buys.map(t => t.dueDate))].sort();
    h += `<section class="card head" style="padding:12px 16px;flex-wrap:wrap;gap:4px"><span><b>${buys.length} achat${buys.length > 1 ? 's' : ''} carte différée</b><span class="tiny" style="display:block">${dues.length ? 'Débité' + (dues.length > 1 ? 's les ' : ' le ') + dues.map(d => dateFR(d).slice(0, 5)).join(', ') : ''}${list.length > buys.length ? ' · + débit global de la carte' : ''}</span></span><b class="neg num">−${money(tot)}</b></section>`;
  }
  if (ui.ops === 'notdeferred' && !q && list.length) {
    const sum = l => l.reduce((a, t) => a + t.amount, 0), plan = list.filter(isPlanned);
    h += `<section class="card head" style="padding:12px 16px;flex-wrap:wrap;gap:4px"><span><b>${list.length} dépense${list.length > 1 ? 's' : ''} hors carte différée</b>${plan.length ? `<span class="tiny" style="display:block">dont ${plan.length} prévue${plan.length > 1 ? 's' : ''} : ${money(sum(plan))}</span>` : ''}</span><b class="neg num">−${money(sum(list))}</b></section>`;
  }
  if (ui.point) {
    const acc = ui.acc || (activeAccounts().length === 1 ? activeAccounts()[0].id : ''), cb = acc ? checkedBalance(acc) : null;
    h += `<section class="card" style="padding:12px 16px;border:2px solid var(--teal)"><b>Pointage avec le relevé</b><p class="tiny" style="margin:4px 0 0">Touchez une opération pour la pointer ✓ quand elle figure sur votre relevé bancaire (les lignes importées de la banque sont pointées d’office). Touchez à nouveau pour enlever le pointage (le pointage ne modifie pas l’opération). La corbeille supprime une opération en trop.</p>${acc ? `<div class="head" style="margin-top:8px"><span>Solde pointé · ${esc(accName(acc))}</span><b class="num">${cb == null ? '—' : money(cb)}</b></div><p class="tiny" style="margin:2px 0 0">À comparer avec le solde de votre relevé. S’ils diffèrent, regardez les opérations « Non pointées ».</p>` : `<p class="tiny b" style="margin:6px 0 0">Choisissez un compte en haut pour voir le solde pointé.</p>`}${ui.undoDel ? `<button class="btn ghost full" data-act="point-undo" style="margin-top:8px">↩ Annuler la suppression de « ${esc(ui.undoDel.txs[0].label)} »</button>` : ''}<button class="btn ghost full" data-act="point-mode" style="margin-top:8px">Terminer le pointage</button></section>`;
  }
  if (!list.length) return h + `<p class="empty">Aucune opération${q ? ' trouvée' : ' ce mois-ci'}.</p></main>`;
  const byDay = new Map(); for (const t of shown) { const k = t.date; if (!byDay.has(k)) byDay.set(k, []); byDay.get(k).push(t); }
  let curM = '';
  for (const [d, ts] of byDay) {
    const dt = new Date(d + 'T12:00:00');
    if (q && !ui.qMonth && d.slice(0, 7) !== curM) { curM = d.slice(0, 7); const ml = list.filter(t => t.date.slice(0, 7) === curM); h += `<div class="msec"><b>${esc(monthLabel(curM))}</b><span>${ml.length} · ${signedMoney(sumNet(ml))}</span></div>`; }
    h += `<div class="sec">${dt.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: q ? 'numeric' : undefined })}</div><section class="card list">${ts.map(t => ui.point ? pointRow(t) : txRow(t)).join('')}</section>`;
  }
  return h + '</main>';
}

/* Mots de « Payé avec », pour que la recherche trouve aussi le moyen de paiement (ex. « prélèvement ») */
const payWords = t => ({ deferred: 'Carte différée', card: 'Carte', directDebit: 'Prélèvement', cash: 'Espèces', cheque: 'Chèque', transfer: 'Virement' }[t.payment] || '');
/* ---------- Total d'une recherche (Opérations) ---------- */
const sumNet = L => L.reduce((a, t) => a + (t.type === 'income' ? t.amount : t.type === 'expense' ? -t.amount : 0), 0);
const signedMoney = c => (c < 0 ? '−' : c > 0 ? '+' : '') + money(Math.abs(c));
function searchTotal(list, months, extra) {
  const out = list.filter(t => t.type === 'expense').reduce((a, t) => a + t.amount, 0), inc = list.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0);
  const opts = [...new Set([...months, ...(ui.qMonth ? [ui.qMonth] : [])])].sort().reverse();
  return `<section class="card qtot" aria-label="Total de la recherche"><div class="qtot-h"><span>Total pour « ${esc(ui.q.trim())} »${extra}</span><span>${list.length} opération${list.length > 1 ? 's' : ''}</span></div>`
    + `<div class="qtot-big num">${signedMoney(inc - out)}</div>`
    + (out && inc ? `<div class="qtot-io"><span>Sorti<b class="num">${out ? '−' + money(out) : money(0)}</b></span><span>Rentré<b class="num">+${money(inc)}</b></span></div>` : '')
    + `<div class="qtot-m" role="group" aria-label="Choisir le mois"><button data-act="q-month" data-d="-1" aria-label="Mois précédent">${ic('l', 18, 2.4)}</button>`
    + `<select data-change="q-month" aria-label="Mois"><option value="" ${ui.qMonth ? '' : 'selected'}>Tous les mois</option>${opts.map(m => `<option value="${m}" ${m === ui.qMonth ? 'selected' : ''}>${esc(monthLabel(m))}</option>`).join('')}</select>`
    + `<button data-act="q-month" data-d="1" aria-label="Mois suivant">${ic('r', 18, 2.4)}</button><button class="qtot-all" data-act="q-month-all" aria-pressed="${!ui.qMonth}">Tout</button></div></section>`;
}

/* ---------- Échéances ---------- */
function dueView() {
  const m = ui.month, acc = ui.acc, cur = thisMonth(), t0 = today();
  const list = dueList(m, acc), past = list.filter(d => d.date <= t0 || m < cur), next = list.filter(d => !(d.date <= t0 || m < cur));
  /* Opérations ordinaires datées après aujourd'hui (saisies à l'avance) : déjà comptées dans les totaux, montrées dans « À venir » pour que la liste suive le total */
  const avance = m < cur ? [] : state.transactions.filter(t => !isPlanned(t) && !t.recurringId && t.treatment !== 'transfer' && t.treatment !== 'settlement' && (t.type === 'income' || t.type === 'expense') && t.date > t0 && t.date.startsWith(m) && (!acc || t.account === acc))
    .map(t => ({ key: 'f:' + t.id, tx: t, date: t.date, amount: t.amount, type: t.type, label: t.label, account: t.account, avance: true }));
  if (avance.length) { next.push(...avance); next.sort((a, b) => a.date.localeCompare(b.date)); }
  const cards = cardDues(m, acc), done = doneList(m, acc);
  const f = m >= cur ? forecast(m, acc) : null, hold = holdings(t0, acc);
  let h = `<header class="top flat"><div class="top-row"><h1>Échéances</h1>${showAccounts() ? `<select data-change="acc" aria-label="Compte" style="max-width:52%;flex:0 1 auto">${accOptions(acc, true)}</select>` : ''}</div><div class="ctrls">${monthNav()}</div>`;
  h += `<div class="grid2"><div style="background:var(--teal-d);border-radius:14px;padding:10px 12px"><div class="tiny" style="color:#cfe7e6">${m > cur ? 'Début du mois prévu' : 'Solde aujourd’hui'}</div><div class="num b" style="font-size:20px">${money(m > cur ? forecast(addMonths(m, -1), acc).total : hold.total)}</div></div><div style="background:#fff;color:var(--ink);border-radius:14px;padding:10px 12px"><div class="tiny">${f ? 'Fin du mois prévue' : 'Mois passé'}</div><div class="num b" style="font-size:20px">${f ? money(f.total) : '—'}</div></div></div></header><main style="padding-top:14px">`;
  const dueRow = (d, canCheck) => { const ds = dayShort(d.date); return `<div class="row-item"><span class="day"><b>${ds.d}</b>${ds.m}</span><button class="grow" data-act="due-open" data-key="${esc(d.key)}" style="border:0;background:none;text-align:left;padding:0;min-height:44px"><span class="t" style="display:block">${esc(d.label)}</span><span class="s" style="display:block">${d.sched?.note ? esc(d.sched.note) + ' · ' : ''}${d.type === 'transfer' ? 'Virement → ' + esc(accName(d.toAccount)) : (d.sched ? payLabel(d.sched.payment) : d.avance ? 'Saisie à l’avance · ' + payLabel(d.tx.payment) : 'Prévue') + (showAccounts() ? ' · ' + esc(accName(d.account)) : '')}${canCheck ? '' : ' · <b class="' + (d.type === 'income' ? 'pos' : d.type === 'transfer' ? '' : 'neg') + '">' + (d.type === 'income' ? '+' : d.type === 'transfer' ? '⇄ ' : '−') + money(d.amount) + '</b>'}</span></button>${canCheck ? `<span class="amt ${d.type === 'income' ? 'pos' : d.type === 'transfer' ? '' : 'neg'}" style="margin-right:2px">${d.type === 'income' ? '+' : d.type === 'transfer' ? '⇄ ' : '−'}${moneyR(d.amount)}</span><button class="check" data-act="due-ok" data-key="${esc(d.key)}" aria-label="Confirmer ${esc(d.label)}">${ic('check', 22, 2.6)}</button>` : ''}</div>`; };
  { // Total des échéances restantes du mois
    const rest = [...past, ...next], futCards = cards.filter(c => m > cur || c.date > t0);
    let dep = rest.filter(d => d.type === 'expense').reduce((x, d) => x + d.amount, 0), rev = rest.filter(d => d.type === 'income').reduce((x, d) => x + d.amount, 0);
    const trs = rest.filter(d => d.type === 'transfer');
    let trOut = trs.filter(d => !acc || d.account === acc).reduce((x, d) => x + d.amount, 0), trIn = acc ? trs.filter(d => d.toAccount === acc).reduce((x, d) => x + d.amount, 0) : 0;
    let card = futCards.reduce((x, c) => x + c.amount, 0), net = rev - dep - card + (acc ? trIn - trOut : 0);
    let nDep = rest.filter(d => d.type === 'expense').length, nRev = rest.filter(d => d.type === 'income').length;
    // Mois courant ou à venir : compté le jour où l'argent bouge (comme « Fin du mois prévue »), pour que les chiffres se suivent d'un mois à l'autre
    const fl = m >= cur ? monthFlows(m, acc) : null;
    if (fl) { dep = fl.dep; rev = fl.rev; card = fl.card; trOut = fl.trOut; trIn = acc ? fl.trIn : 0; net = fl.net; nDep = fl.nDep; nRev = fl.nRev; }
    const startM = m > cur ? forecast(addMonths(m, -1), acc).total : null;
    const doneNet = done.reduce((x, t) => x + (t.treatment === 'transfer' ? (acc ? (t.type === 'income' ? t.amount : -t.amount) : 0) : t.type === 'income' ? t.amount : -t.amount), 0);
    const kv = (k, v, cls = '', bold = false) => `<div class="kv${bold ? ' tot' : ''}"><span>${k}</span><span class="num ${cls}">${v}</span></div>`;
    if (fl ? (dep || card || rev || trOut || trIn) : (rest.length || futCards.length)) h += `<div class="sec${m === cur ? ' sec-reste' : ''}">Total ${m === cur ? 'restant ce mois-ci' : 'du mois'}</div><div class="kvbox">`
      + (dep ? kv(`Prélèvements et dépenses <span class="tiny">(${nDep})${card ? ' · hors carte différée' : ''}</span>`, '−' + money(dep), 'neg') : '')
      + (card ? kv(`Carte différée${fl && fl.cardFrom.size ? ` <span class="tiny">· achats de ${[...fl.cardFrom].sort().map(x => MONTHS[Number(x.slice(5)) - 1].toLowerCase()).join(' et ')}${fl.cardDebits.size ? ', prélevés le ' + [...fl.cardDebits].sort().map(x => dateFR(x).slice(0, 5)).join(', ') : ''}${fl.nCardSched ? ` · dont ${fl.nCardSched} échéance${fl.nCardSched > 1 ? 's' : ''} payée${fl.nCardSched > 1 ? 's' : ''} par carte (${money(fl.cardSched)})` : ''}</span>` : ''}`, '−' + money(card), 'neg') : '')
      + (rev ? kv(`Revenus <span class="tiny">(${nRev})</span>`, '+' + money(rev), 'pos') : '')
      + (trOut || trIn ? (acc ? (trOut ? kv('Virements vers mes comptes', '−' + money(trOut), 'neg') : '') + (trIn ? kv('Virements reçus de mes comptes', '+' + money(trIn), 'pos') : '') : kv('Virements entre mes comptes <span class="tiny">(sans effet sur le total)</span>', '⇄ ' + money(trOut))) : '')
      + kv('Total', (net > 0 ? '+' : '') + money(net), net < 0 ? 'neg' : 'pos', true)
      + (startM !== null && f ? kv('Début du mois prévu', money(startM)) + kv('Fin du mois prévue', money(f.total), '', true) : '')
      + (done.length ? `<div class="tiny" style="padding:0 0 8px">Déjà passées ce mois-ci : ${(doneNet > 0 ? '+' : '') + money(doneNet)} (${done.length})</div>` : '') + `</div>`;
  }
  if (past.length) h += `<div class="sec">Passées ? Touchez ✓ pour confirmer</div><section class="card list">${past.map(d => dueRow(d, true)).join('')}</section>`;
  if (next.length) h += `<div class="sec">À venir</div><section class="card list">${next.map(d => dueRow(d, false)).join('')}</section>`;
  for (const c of cards) { const ds = dayShort(c.date); h += `<button class="card row-item" data-act="page" data-page="card" style="background:var(--coral-l);border-radius:18px;padding:12px 14px"><span class="day" style="color:#7c2d12"><b style="color:#7c2d12">${ds.d}</b>${ds.m}</span><span class="grow"><span class="t" style="display:block">Carte différée${showAccounts() ? ' · ' + esc(accName(c.account)) : ''}</span><span class="s" style="display:block;color:#7c2d12">${c.date <= t0 ? 'Débitée' : 'Calculée seule'} · ${c.count} achat${c.count > 1 ? 's' : ''} du mois précédent</span></span><span class="amt neg">−${money(c.amount)}</span></button>`; }
  if (!past.length && !next.length && !cards.length) h += `<p class="empty">Rien de prévu ${ui.acc ? 'sur <b>' + esc(accName(ui.acc)) + '</b> ' : ''}ce mois-ci.<br>${ui.acc ? 'Chaque compte a ses propres échéances : « Nouvelle échéance » les ajoute à ce compte.' : 'Ajoutez vos prélèvements, crédits, salaire ou pension : ils apparaîtront chaque mois.'}</p>`;
  for (const x of stoppedSubs().filter(x => !ui.acc || x.s.account === ui.acc)) {
    const mm = x.missing.map(d => monthLabel(d.slice(0, 7)).split(' ')[0].toLowerCase()).join(' et ');
    h += `<div class="alert" style="flex-wrap:wrap;gap:10px">${ic('search', 20)}<span style="flex:1;min-width:200px"><b>${esc(x.s.label)}</b> n’a pas été prélevé en ${mm}. L’abonnement est-il arrêté ?</span><div style="display:flex;gap:8px;width:100%"><button class="btn sm" data-act="sub-stop" data-id="${esc(x.s.id)}" data-end="${x.end}" style="flex:1">Oui, arrêté</button><button class="btn sm ghost" data-act="sub-keep" data-id="${esc(x.s.id)}" data-m="${x.missing[1]}" style="flex:1">Non, il continue</button></div></div>`;
  }
  h += `<button class="btn dashed full" data-act="form" data-form="schedule">${ic('plus', 18, 2.4)} Nouvelle échéance</button>`;
  if (state.schedules.length) { const n = ui.acc ? state.schedules.filter(x => x.account === ui.acc || x.toAccount === ui.acc).length : state.schedules.length;
    h += `<button class="btn ghost full" data-act="sched-list">${ui.acc ? 'Échéances de ' + esc(accName(ui.acc)) + ' (' + n + ')' : 'Toutes mes échéances (' + n + ')'}</button>`; }
  { const rc = findRecurring().length; if (rc) h += `<button class="btn ghost full" data-act="subs-find">${ic('search', 18)} Trouver mes abonnements (${rc})</button>`; }
  if (done.length) h += `<details class="card more"><summary>Déjà passées ce mois-ci (${done.length}) ${ic('down', 18)}</summary><div>${done.map(t => txRow(t, true)).join('')}</div></details>`;
  return h + '</main>';
}
const payLabel = p => ({ directDebit: 'Prélèvement', card: 'Carte', transfer: 'Virement', cash: 'Espèces', cheque: 'Chèque', deferred: 'Carte différée', immediate: 'Prélèvement' }[p] || 'Prélèvement');

/* ---------- Plus ---------- */
function plusView() {
  const hold = holdings(); const pend = pendingDeferred().reduce((a, t) => a + defAmt(t), 0);
  const item = (page, icon, cls, t, s, right = ic('r', 18)) => `<button class="row-item" data-act="page" data-page="${page}"><span class="ico ${cls}">${ic(icon, 20)}</span><span class="grow"><span class="t" style="display:block">${t}</span><span class="s" style="display:block">${s}</span></span>${right}</button>`;
  return `<div class="page-top"><div class="row"><h1>Réglages</h1></div></div><main>
  <section class="card list">${item('accounts', 'bank', '', 'Mes comptes', 'Soldes, banques, cartes, prêts et crédits', `<span class="amt">${moneyR(hold.total)}</span>`)}${item('card', 'card', 'c', 'Carte à paiement différé', 'Achats en attente de débit', pend ? `<span class="amt neg">${moneyR(pend)}</span>` : ic('r', 18))}${item('debts', 'coins', 'c', 'Mes dettes', 'Crédits, 4X, retards, prêts entre proches') + item('budgets', 'chart', 'w', 'Budgets (enveloppes)', 'Limites par catégorie')}${item('bilan', 'chart', 'g', 'Bilan annuel', 'Mois par mois, perso et bungalow')}${item('impots', 'list', 'w', 'Mes impôts', 'Profil, documents, impôt estimé, ce que je recopie')}${item('outils', 'edit', 'g', 'Documents et outils', 'Masquer un PDF, relevés pour la mairie…')}${`<button class="row-item" data-act="harmo"><span class="ico g">${ic('ptag', 20)}</span><span class="grow"><span class="t" style="display:block">Harmoniser les noms</span><span class="s" style="display:block">Le nom = l’enseigne (TotalEnergies, Carrefour…)</span></span>${ic('r', 18)}</button>` + item('look', 'leaf', 'g', 'Apparence', state.settings.theme === 'creme' ? 'Thème Crème · colibri' : 'Thème Dégradés · colibri')}${item('courses', 'cart', '', 'Mode Courses', crCart()?.items?.length ? 'Panier en cours · ' + crCount() + ' article' + (crCount() > 1 ? 's' : '') : 'Scanner les articles, total et budget en direct', crCart()?.items?.length ? `<span class="amt">${moneyR(crTotal())}</span>` : ic('r', 18))}</section>
  <section class="card list">${item('cats', 'tag', '', 'Catégories', 'Catégories et sous-catégories')}${item('backup', 'cloud', 'g', 'Sauvegardes et Google Drive', 'Import du relevé bancaire, export, restauration')}</section>
  <section class="card list">${item('help', 'help', '', 'Aide', 'Comment ça marche')}<div class="row-item"><span class="ico">${ic('phone', 20)}</span><span class="grow"><span class="t" style="display:block">Mon Budget v2</span><span class="s" style="display:block">Version d’essai, données séparées de la version actuelle</span></span></div></section></main>`;
}
const subTop = (title, extra = '') => `<div class="page-top"><div class="row"><button class="back" data-act="back" aria-label="Retour">${ic('l', 20, 2.2)}</button><h1>${title}</h1>${extra}</div></div>`;
const PAGES = {
  accounts() {
    const hold = holdings(); const byBank = new Map();
    for (const a of activeAccounts()) { const k = a.bank || ''; if (!byBank.has(k)) byBank.set(k, []); byBank.get(k).push(a); }
    let h = subTop('Mes comptes') + `<main><section class="card" style="background:var(--teal);color:#fff"><div class="tiny" style="color:#cfe7e6">Total des avoirs · au ${dateFR(today())}</div><div class="big num">${money(hold.total)}</div><div class="tiny" style="color:#cfe7e6">Achats par carte différée non encore débités : ${money(pendingDeferred().reduce((a, t) => a + t.amount, 0))}</div></section>`;
    for (const [bank, accs] of byBank) {
      h += `<section class="card list"><div class="head"><h2>${esc(bank || 'Autres comptes')}</h2><span class="b">${moneyR(accs.reduce((s, a) => s + (balance(a.id) || 0), 0))}</span></div>`;
      for (const a of accs) { const b = balance(a.id); const p = pendingDeferred(a.id).reduce((s, t) => s + defAmt(t), 0); h += `<button class="row-item" data-act="form" data-form="account" data-id="${esc(a.id)}"><span class="grow"><span class="t" style="display:block">${esc(a.name)}${state.settings.defaultAccount === a.id ? ' <span class="tiny">· par défaut</span>' : ''}</span><span class="s" style="display:block">${({ courant: 'Courant', epargne: 'Épargne', especes: 'Espèces' })[a.type]}${a.card === 'differee' ? ' · carte différée (débit le ' + a.debitDay + ')' : a.card === 'immediate' ? ' · carte immédiate' : ''}${p ? ' · −' + moneyR(p) + ' à venir' : ''}</span></span><span class="amt">${b === null ? '<span class="tiny">Solde à saisir</span>' : money(b)}</span></button>`;
        if (a.type === 'especes') h += `<button class="row-item" data-act="form" data-form="cash" data-id="${esc(a.id)}" style="padding-left:28px"><span class="ico w">${I(CI.wallet, 18)}</span><span class="grow"><span class="t" style="display:block">Ouvrir la caisse</span><span class="s" style="display:block">Entrée, sortie, vente, retrait, comptage</span></span>${ic('r', 18)}</button>`;
        if (isDeferredAcc(a)) { const nx = pendingDeferred(a.id).map(t => t.dueDate).sort()[0]; h += `<button class="row-item" data-act="page" data-page="card" style="padding-left:28px"><span class="ico c">${ic('card', 18)}</span><span class="grow"><span class="t" style="display:block">Carte différée</span><span class="s" style="display:block">Encours à débiter${nx ? ' · prochain débit le ' + dateFR(nx).slice(0, 5) : ''} · achats, pointage, relevé de carte</span></span><span class="amt ${p > 0 ? 'neg' : ''}">${p ? '−' + money(p) : '0,00 €'}</span></button>`; }; }
      h += '</section>';
    }
    h += loansHTML();
    h += `<div class="grid2"><button class="btn" data-act="form" data-form="transfer">${ic('transfer', 18)} Virement</button><button class="btn ghost" data-act="form" data-form="account">${ic('plus', 18)} Ajouter un compte</button></div><button class="btn ghost full" data-act="loan-new">${ic('plus', 18)} Ajouter un prêt ou un crédit</button><p class="tiny" style="text-align:center;margin:0">Touchez un compte pour le renommer, régler sa carte, corriger son solde, l’archiver ou le supprimer.</p>`;
    const arch = state.accounts.filter(a => a.archived);
    if (arch.length) h += `<details class="card more"><summary>Comptes archivés (${arch.length}) ${ic('down', 18)}</summary><div>${arch.map(a => `<button class="row-item" data-act="form" data-form="account" data-id="${esc(a.id)}"><span class="grow t">${esc(a.name)}</span>${ic('r', 18)}</button>`).join('')}</div></details>`;
    return h + '</main>';
  },
  cash() {
    const a = accountById(ui.cashAcc) || cashAccounts()[0];
    if (!a) return subTop('Caisse') + `<main><p class="empty">Aucune caisse d’espèces.</p><button class="btn full" data-act="cash-create">${ic('plus', 18)} Créer une caisse (porte-monnaie)</button></main>`;
    const b = balance(a.id), den = cashContent(a.id), dt = denTotal(den), last = [...(state.cashCounts || [])].filter(c => c.account === a.id).sort((x, y) => y.date.localeCompare(x.date));
    const others = cashAccounts().filter(x => x.id !== a.id);
    let h = subTop(esc(a.name), others.length ? `<select class="x" style="width:auto;padding:0 10px" data-change="cash-acc" aria-label="Changer de caisse">${cashAccounts().map(x => `<option value="${esc(x.id)}" ${x.id === a.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>` : '') + '<main>';
    h += `<section class="card"><div class="tiny">Solde en espèces · ${esc(a.name)}</div><div class="big num ${b < 0 ? 'neg' : ''}">${b == null ? '—' : money(b)}</div>${dt ? `<p class="tiny" style="margin:6px 0 0">Contenu connu : ${DENOMS.filter(d => den[d]).map(d => den[d] + ' × ' + denLabel(d)).join(' · ')} = ${money(dt)}${b != null && dt !== b ? ' <b>(à recompter)</b>' : ''}</p>` : '<p class="tiny" style="margin:6px 0 0">Comptez la caisse une fois pour connaître les billets et pièces qu’elle contient (utile pour le rendu de monnaie).</p>'}${last[0] ? `<p class="tiny" style="margin:4px 0 0">Dernier comptage le ${dateFR(last[0].date)} · écart ${last[0].diff ? (last[0].diff > 0 ? '+' : '−') + money(Math.abs(last[0].diff)) + (last[0].adjTx ? ' ajusté' : ' noté') : 'aucun'}</p>` : ''}${b == null ? `<p class="alert" style="margin-top:8px">Solde de départ manquant : <button class="link" data-act="form" data-form="account" data-id="${esc(a.id)}">compléter</button></p>` : ''}</section>`;
    const qb = (f, c, t) => `<button class="btn" data-act="form" data-form="${f}" data-id="${esc(a.id)}" style="flex:1;min-height:58px;background:${c};color:#fff;border:0">${t}</button>`;
    h += `<div style="display:flex;gap:8px">${qb('cash-out', '#B23A2A', '− Sortie')}${qb('cash-in', '#137A55', '+ Entrée')}</div><div style="display:flex;gap:8px">${qb('sale', '#8C6E2A', '🏷 Vente')}${qb('atm', '#2C6A63', '🏧 Retrait')}${qb('cash-count', '#6E4B4A', '🔢 Compter')}</div><button class="btn ghost full" data-act="form" data-form="cash-deposit" data-id="${esc(a.id)}">Déposer des espèces à la banque</button>`;
    const L = state.transactions.filter(t => t.account === a.id && !isPlanned(t)).sort((x, y) => y.date.localeCompare(x.date) || (y._at || 0) - (x._at || 0)).slice(0, 25);
    h += `<section class="card list"><div class="head"><h2>Derniers mouvements</h2></div>${L.length ? L.map(t => txRow(t, true)).join('') : '<p class="empty">Aucun mouvement.</p>'}</section>`;
    if (last.length) h += `<details class="card more"><summary>Historique des comptages (${last.length}) ${ic('down', 18)}</summary><div>${last.slice(0, 20).map(c => `<div class="head small" style="padding:6px 0;border-top:1px solid var(--line)"><span>${dateFR(c.date)} · compté ${money(c.counted)} · attendu ${money(c.expected)}</span><b class="${c.diff < 0 ? 'neg' : c.diff > 0 ? 'pos' : ''}">${c.diff ? (c.diff > 0 ? '+' : '−') + money(Math.abs(c.diff)) : '0'}${c.adjTx ? ' ✓' : ''}</b></div>`).join('')}</div></details>`;
    return h + '</main>';
  },
  card() {
    const accs = activeAccounts().filter(isDeferredAcc);
    let h = subTop('Carte à paiement différé') + '<main>';
    if (!accs.length) return h + `<section class="card"><p style="margin:0 0 12px">Aucun de vos comptes n’a de carte à débit différé.</p><p class="small" style="margin:0 0 14px">Si votre carte est débitée une fois par mois, ouvrez le compte concerné et choisissez « Carte : Différée » avec le jour du débit. Vos achats par carte seront alors automatiquement débités ce jour-là.</p><button class="btn full" data-act="page" data-page="accounts">Mes comptes</button></section></main>`;
    for (const a of accs) {
      const pend = pendingDeferred(a.id), byDue = new Map(); pend.forEach(t => byDue.set(t.dueDate, (byDue.get(t.dueDate) || 0) + defAmt(t)));
      h += `<section class="card hero"><div class="label">À débiter · ${esc(a.name)}</div><div class="big num neg">${money(pend.reduce((s, t) => s + defAmt(t), 0))}</div>${[...byDue].sort().map(([d, v]) => `<div class="head split"><span>Débit du ${dateFR(d)}</span><span class="b">${money(v)}</span></div>`).join('')}<p class="tiny" style="margin:10px 0 0">Débit automatique le ${a.debitDay} de chaque mois. Rien à saisir : chaque achat « Carte » est ajouté au bon débit. Si vous importez le relevé, la ligne du débit global est reconnue et n’est pas comptée deux fois.<br><b>Un montant déjà débité ?</b> Touchez-le ci-dessous et choisissez « Carte immédiate ».</p></section>`;
      h += `<div class="sec">${pend.length} achat${pend.length > 1 ? 's' : ''} en attente</div><section class="card list">${pend.length ? pend.map(t => (ui.cardPoint ? pointRow(t) : txRow(t, true)) + (t.splits?.length ? `<div class="ticket">${t.splits.map(l => `<div class="head"><span>${esc(l.label && l.label !== l.category ? l.label + ' · ' : '')}${esc(l.category)}</span><span>${money(l.amount)}</span></div>`).join('')}<button class="link" data-act="detail-tx" data-id="${esc(t.id)}">Modifier le détail</button></div>` : `<div class="ticket"><button class="link" data-act="detail-tx" data-id="${esc(t.id)}">${ic('list', 14)} Détailler ce ticket</button></div>`)).join('') : '<p class="empty">Aucun achat en attente.</p>'}</section>`;
      /* Débits passés (6 derniers), pointage avec le relevé de carte, import du relevé de carte */
      const t0 = today(), past = new Map();
      for (const t of state.transactions) if (t.account === a.id && t.payment === 'deferred' && !isPlanned(t) && t.dueDate <= t0) { const e = past.get(t.dueDate) || []; e.push(t); past.set(t.dueDate, e); }
      const pastL = [...past].sort((x, y) => y[0].localeCompare(x[0])).slice(0, 6);
      if (pastL.length) h += `<div class="sec">Débits passés</div>` + pastL.map(([d, L]) => { const tot = L.reduce((s, t) => s + defAmt(t), 0), ck = L.filter(isChecked).length; return `<details class="card more"><summary><span><b>Débité le ${dateFR(d)}</b> · ${L.length} achat${L.length > 1 ? 's' : ''}${ck ? ' · ' + ck + ' pointé' + (ck > 1 ? 's' : '') : ''}</span><b class="neg num">−${money(tot)}</b></summary><div class="list">${L.sort((x, y) => y.date.localeCompare(x.date)).map(t => ui.cardPoint ? pointRow(t) : txRow(t, true)).join('')}</div></details>`; }).join('');
      h += `<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="margin:0">Relevé de la carte</h2><p class="small" style="margin:0">Pointez les achats avec le relevé de votre carte, ou importez ce relevé (CSV) : chaque ligne devient un achat carte différée débité le ${a.debitDay || 10} du mois suivant. Les achats déjà saisis et les échéances sont reconnus, sans doublon.</p>
        <button class="btn ${ui.cardPoint ? '' : 'ghost'} full" data-act="card-point">${ic('check', 18)} ${ui.cardPoint ? 'Terminer le pointage' : 'Pointer avec le relevé de carte'}</button>${ui.undoDel ? `<button class="btn ghost full" data-act="point-undo">↩ Annuler la suppression de « ${esc(ui.undoDel.txs[0].label)} »</button>` : ''}
        <label class="btn dashed full" style="cursor:pointer">${ic('up', 18)} Importer le relevé de carte (CSV)<input type="file" accept=".csv,text/csv,text/plain" data-change="import-card" data-acc="${esc(a.id)}" class="visually-hidden"></label></section>`;
    }
    return h + '</main>';
  },
  budgets() {
    const tot = monthTotals(ui.month, 'all'), plt = plannedTotals(ui.month, 'all');
    const rows = visibleCategories('expense').filter(c => c.kind === 'out').map(c => ({ c: c.name, v: state.budgets[c.name] || 0, spent: tot.byCat['expense|' + c.name] || 0, plan: plt.byCat['expense|' + c.name] || 0 })).filter(e => e.v > 0 || e.spent > 0);
    const withB = rows.filter(e => e.v > 0), without = rows.filter(e => !e.v);
    const sumB = withB.reduce((a, e) => a + e.v, 0), sumS = withB.reduce((a, e) => a + e.spent, 0);
    let h = subTop('Budgets') + `<main><div class="ctrls" style="justify-content:space-between">${monthNav(true)}<span class="small">Dépensé <b>${moneyR(sumS)}</b> / ${moneyR(sumB)}</span></div>`;
    h += withB.length ? `<section class="card">${withB.sort((a, b) => b.spent / b.v - a.spent / a.v).map(envRow).join('')}</section>` : `<section class="card"><p class="small" style="margin:0">Aucune enveloppe. Une enveloppe fixe une limite mensuelle à une catégorie (par exemple 400 € pour l’alimentation).</p></section>`;
    if (without.length) h += `<div class="sec">Sans limite ce mois-ci</div><section class="card list">${without.map(e => `<button class="row-item" data-act="budget" data-cat="${esc(e.c)}"><span class="grow t">${esc(e.c)}</span><span class="amt neg">−${moneyR(e.spent)}</span><span class="link">Limiter</span></button>`).join('')}</section>`;
    return h + `<button class="btn full" data-act="budget" data-cat="">${ic('plus', 18)} Nouvelle enveloppe</button></main>`;
  },
  bilan() {
    if (ui.bilanGroup === 'bungalow' && !hasBungalow()) ui.bilanGroup = 'all';
    const y = ui.year, g = ui.bilanGroup; const ms = []; let ti = 0, te = 0; const cats = {};
    for (let i = 1; i <= 12; i++) { const r = monthTotals(y + '-' + pad(i), g); ms.push(r); ti += r.income; te += r.expense; for (const [k, v] of Object.entries(r.byCat)) if (k.startsWith('expense|')) cats[k.slice(8)] = (cats[k.slice(8)] || 0) + v; }
    const max = Math.max(1, ...ms.flatMap(r => [r.income, r.expense]));
    const seg = ['all:Tout', 'perso:Perso', ...(hasBungalow() ? ['bungalow:Bungalow'] : [])].map(x => { const [k, l] = x.split(':'); return `<button data-act="bilan-group" data-g="${k}" aria-pressed="${g === k}">${l}</button>`; }).join('');
    let h = subTop('Bilan annuel') + `<main><div class="ctrls" style="justify-content:space-between"><div class="month" style="background:#fff"><button data-act="year" data-d="-1" aria-label="Année précédente" style="color:var(--ink)">${ic('l', 16, 2.4)}</button><span style="min-width:60px">${y}</span><button data-act="year" data-d="1" aria-label="Année suivante" style="color:var(--ink)">${ic('r', 16, 2.4)}</button></div><div class="seg light" style="flex:1;max-width:280px">${seg}</div></div>`;
    h += `<section class="card"><div class="small" style="display:flex;gap:14px;margin-bottom:8px"><span><span class="dot" style="background:var(--teal)"></span>Revenus</span><span><span class="dot" style="background:#f0a487"></span>Dépenses</span></div><div class="chart" role="img" aria-label="Revenus et dépenses par mois en ${y}">${ms.map(r => `<div><i style="height:${r.income / max * 100}%;background:var(--teal)"></i><i style="height:${r.expense / max * 100}%;background:#f0a487"></i></div>`).join('')}</div><div class="months" aria-hidden="true">${'JFMAMJJASOND'.split('').map(c => `<span>${c}</span>`).join('')}</div></section>`;
    h += `<section class="grid3"><div class="card" style="padding:12px"><div class="tiny">Revenus</div><div class="b pos">${moneyR(ti)}</div></div><div class="card" style="padding:12px"><div class="tiny">Dépenses</div><div class="b neg">${te ? '−' : ''}${moneyR(te)}</div></div><div class="card" style="padding:12px"><div class="tiny">Différence</div><div class="b ${ti - te < 0 ? 'neg' : ''}">${moneyR(ti - te)}</div></div></section>`;
    h += `<section class="card" style="padding:4px 16px"><table class="t"><thead><tr><th>Mois</th><th>Revenus</th><th>Dépenses</th><th>Écart</th></tr></thead><tbody>${ms.map((r, i) => r.income || r.expense ? `<tr><td>${esc(MONTHS[i][0].toUpperCase() + MONTHS[i].slice(1))}</td><td class="pos">${moneyR(r.income)}</td><td class="neg">${r.expense ? '−' : ''}${moneyR(r.expense)}</td><td class="b ${r.income - r.expense < 0 ? 'neg' : ''}">${moneyR(r.income - r.expense)}</td></tr>` : '').join('') || '<tr><td colspan="4" class="small">Aucune opération cette année.</td></tr>'}</tbody></table></section>`;
    const top = Object.entries(cats).sort((a, b) => b[1] - a[1]).slice(0, 10);
    if (top.length) h += `<section class="card list"><div class="head"><h2>Dépenses par catégorie</h2></div>${top.map(([c, v]) => `<div class="row-item"><span class="grow"><span class="t" style="display:block">${esc(c)}</span><span class="bar" style="display:block;margin-top:6px"><i style="width:${v / top[0][1] * 100}%"></i></span></span><span class="amt neg">−${moneyR(v)}</span></div>`).join('')}</section>`;
    /* Par enseigne : catégorie › sous-catégorie › enseigne */
    const st = new Map();
    for (const t of state.transactions) { if (t.type !== 'expense' || t.treatment === 'transfer' || !inBudget(t) || !budgetMonthOf(t).startsWith(String(y)) || (g !== 'all' && groupOf(t.category) !== g)) continue; const n = storeOf(t); if (!n) continue; const k = n + '|' + t.category + '|' + (t.subcategory || ''); const e = st.get(k) || { n, c: t.category, s: t.subcategory || '', v: 0, k: 0 }; e.v += t.amount; e.k++; st.set(k, e); }
    const stL = [...st.values()].sort((a, b) => b.v - a.v).slice(0, 15);
    if (stL.length) h += `<section class="card list"><div class="head"><h2>Dépenses par enseigne</h2></div>${stL.map(e => `<button class="row-item" data-act="store-search" data-q="${esc(e.n)}"><span class="grow"><span class="t" style="display:block">${esc(e.n)}</span><span class="s" style="display:block">${esc(e.c)}${e.s ? ' › ' + esc(e.s) : ''} · ${e.k} achat${e.k > 1 ? 's' : ''}</span><span class="bar" style="display:block;margin-top:6px"><i style="width:${e.v / stL[0].v * 100}%"></i></span></span><span class="amt neg">−${moneyR(e.v)}</span></button>`).join('')}</section>`;
    return h + '</main>';
  },
  cats() {
    const groups = Object.fromEntries(groupsList().map(g => [g.id, g.name]));
    let h = subTop('Catégories') + '<main>';
    h += `<button class="btn full" data-act="profile">${I(CI.baby, 18)} Adapter à mon profil (salaire, RSA, location…)</button><div class="grid2"><button class="btn ghost" data-act="rules">${I(CI.bolt, 18)} Règles (${(state.rules || []).length})</button><button class="btn ghost" data-act="stores">${ic('card', 18)} Enseignes (${(state.stores || []).length})</button><button class="btn ghost" data-act="merge">${I(CI.dots, 18)} Regrouper</button></div>`;
    try { if (localStorage.getItem(KEY + '-before-merge')) h += `<button class="btn ghost full" data-act="merge-undo">Annuler le dernier regroupement</button>`; } catch {}
    h += `<p class="small" style="margin:0">Un <b>groupe</b> rassemble des catégories (ex. Vie courante, Bungalow, Ventes). Un groupe « suivi à part » a son propre onglet sur l’accueil et n’entre pas dans « Personnel ».</p><button class="btn ghost full" data-act="groups">Gérer les groupes (${groupsList().length})</button>`;
    for (const [g, l] of Object.entries(groups)) {
      const cs = state.categories.filter(c => (c.group === g || (g === 'perso' && !groups[c.group])) && !Object.values(SYSTEM).includes(c.name));
      if (!cs.length) { h += `<div class="sec">${esc(l)}</div><p class="tiny" style="margin:0 0 8px">Aucune catégorie : créez-en une avec ce groupe.</p>`; continue; }
      h += `<div class="sec">${l}</div><section class="card list">${cs.map(c => `<button class="row-item" data-act="form" data-form="category" data-name="${esc(c.name)}">${cico(c.name)}<span class="grow"><span class="t" style="display:block;${c.hidden ? 'color:var(--muted);text-decoration:line-through' : ''}">${esc(c.name)}</span><span class="s" style="display:block">${c.kind === 'in' ? 'Revenu' : 'Dépense'}${c.subs.length ? ' · ' + c.subs.length + ' sous-catégorie' + (c.subs.length > 1 ? 's' : '') : ''}${c.hidden ? ' · masquée' : ''}</span></span>${ic('r', 18)}</button>`).join('')}</section>`;
    }
    return h + `<button class="btn full" data-act="form" data-form="category">${ic('plus', 18)} Nouvelle catégorie</button><button class="btn ghost full" data-act="restore-preset">Rajouter les catégories proposées manquantes</button></main>`;
  },
  backup() {
    const v1 = readV1Local();
    let h = subTop('Sauvegardes') + `<main><section class="card" id="drivePanel">${window.drivePanelHTML ? window.drivePanelHTML() : '<p class="small" style="margin:0"><b>Version d’essai :</b> pas de sauvegarde Google Drive ici. Vos vraies données restent dans la v2 (et son Drive). Les essais faits ici ne vont pas dans la v2.</p>'}</section>`;
    h += `<section class="card" style="display:flex;flex-direction:column;gap:12px"><h2>Importer un relevé bancaire (CSV)</h2><p class="small" style="margin:0">Téléchargez le relevé au format CSV depuis l’espace client de votre banque. Colonnes « Montant », ou « Débit » et « Crédit », acceptées. Les doublons sont ignorés.</p><label class="f">Dans le compte<select id="impAcc">${accOptions(defaultAccountId())}</select></label><label class="btn dashed full" style="cursor:pointer">${ic('up', 18)} Choisir le fichier CSV<input type="file" accept=".csv,text/csv,text/plain" data-change="import-csv" class="visually-hidden"></label>`;
    if (state.imports.length) h += `<div class="small"><b>Imports récents</b>${state.imports.slice(0, 5).map(b => `<div class="head" style="padding:6px 0;border-top:1px solid var(--line)"><span>${esc(b.name)} · ${b.ids.length + (b.restore?.length || 0)} op. · ${esc(accName(b.account))}${b.card ? ' (carte)' : ''}</span><button class="link" data-act="undo-import" data-id="${esc(b.id)}">Annuler</button></div>`).join('')}</div>`;
    h += `</section><section class="card list">`;
    h += `<button class="row-item" data-act="export-json"><span class="ico">${ic('dl', 20)}</span><span class="grow"><span class="t" style="display:block">Sauvegarder dans l’appareil</span><span class="s" style="display:block">Toutes vos données dans un fichier</span></span></button>`;
    h += `<label class="row-item" style="cursor:pointer"><span class="ico">${ic('up', 20)}</span><span class="grow"><span class="t" style="display:block">Récupérer une sauvegarde</span><span class="s" style="display:block">Depuis un fichier de l’appareil</span></span><input type="file" accept=".json,application/json" data-change="restore-json" class="visually-hidden"></label>`;
    h += `<button class="row-item" data-act="print"><span class="ico">${ic('print', 20)}</span><span class="grow"><span class="t" style="display:block">Imprimer / PDF</span><span class="s" style="display:block">Relevé du mois ou bilan de l’année, sur papier ou en PDF</span></span></button>`;
    h += `<button class="row-item" data-act="export-csv"><span class="ico">${ic('dl', 20)}</span><span class="grow"><span class="t" style="display:block">Exporter les opérations (CSV)</span><span class="s" style="display:block">Pour un tableur</span></span></button>`;
    if (v1) h += `<button class="row-item" data-act="copy-v1"><span class="ico w">${ic('transfer', 20)}</span><span class="grow"><span class="t" style="display:block">Recopier les données de la version actuelle</span><span class="s" style="display:block">${v1.transactions.length} opérations sur cet appareil · remplace les données actuelles</span></span></button>`;
    h += `<button class="row-item" data-act="history"><span class="ico">${ic('clock', 20)}</span><span class="grow"><span class="t" style="display:block">Revenir en arrière</span><span class="s" style="display:block">Les 5 dernières versions</span></span></button></section>`;
    let pu = null; try { pu = JSON.parse(localStorage.getItem(KEY + '-purge') || 'null'); } catch { }
    h += `<section class="card list"><button class="row-item" data-act="purge"><span class="ico">${ic('trash', 20)}</span><span class="grow"><span class="t" style="display:block">Effacer des opérations…</span><span class="s" style="display:block">Par exemple les saisies à la main, pour repartir des opérations importées. Catégories, règles, comptes et échéances sont gardés.</span></span></button>${pu ? `<button class="row-item" data-act="purge-undo"><span class="ico w">${ic('clock', 20)}</span><span class="grow"><span class="t" style="display:block">Annuler le dernier effacement</span><span class="s" style="display:block">${pu.txs.length} opération${pu.txs.length > 1 ? 's' : ''} effacée${pu.txs.length > 1 ? 's' : ''} le ${new Date(pu.at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })} : les remettre</span></span></button>` : ''}</section>`;
    return h + `<button class="btn danger full" data-act="reset">Effacer toutes les données de cet appareil…</button></main>`;
  },
  help() {
    const p = (t, s) => `<section class="card"><h2 style="margin-bottom:6px">${t}</h2><p class="small" style="margin:0;line-height:1.55">${s}</p></section>`;
    return subTop('Aide') + '<main>' + p('Ajouter une dépense', 'Touchez <b>+</b>, puis « Dépense ». Montant, où, catégorie (devinée d’après vos habitudes), payé avec : c’est tout. La date du jour et votre compte habituel sont remplis d’office ; « Changer » pour les modifier.') +
      p('Carte à débit différé', 'Réglez une fois le compte (Réglages › Mes comptes › Carte : Différée, jour du débit). Ensuite, chaque achat « Carte » est automatiquement ajouté au débit du mois suivant. Le solde baisse le jour du débit ; le budget compte la dépense le jour de l’achat.') +
      p('Échéances', 'Prélèvements, crédits, salaire, pension : créez-les une fois. Ils apparaissent chaque mois dans « Échéances ». Le jour venu, touchez ✓. Si le montant a changé, touchez la ligne pour le corriger, ou « Pas ce mois-ci ».') +
      p('Bungalow', 'Raccourci + › Revenu bungalow : canal (direct, Airbnb, Booking), dates, somme réellement reçue sur le compte. Le prix payé par le client est facultatif : il sert seulement à calculer la commission, qui est déjà déduite du virement (rien à saisir en plus). L’onglet Bungalow de l’accueil montre le bénéfice du mois et de l’année.') +
      p('Google Drive', 'Vos données sont copiées dans votre Google Drive (fichier « ' + ED.file + ' »). Si le cache est vidé, reconnectez-vous : tout revient.') + '</main>';
  }
};

/* ---------- Bienvenue (première ouverture) ---------- */
const profPills = sel => [['income', 'Vos revenus'], ['activity', 'Une activité à suivre à part ?'], ['home', 'Votre foyer']].map(([k, l]) => `<fieldset><legend>${l}</legend><div class="pills">${PROFILE_OPTS[k].map(([v, t]) => `<button type="button" class="pill" data-act="prof-t" data-k="${v}" aria-pressed="${sel.includes(v)}">${esc(t)}</button>`).join('')}</div></fieldset>`).join('');
function profileSheet() {
  const sel = [...(state.profile || [])];
  openSheet('Adapter à mon profil', `<p class="small" style="margin:0">Cochez ce qui vous concerne : les catégories utiles sont <b>ajoutées</b> (rien n’est supprimé ni modifié).</p>${profPills(sel)}`, `<button class="btn full" data-act="go">Ajouter les catégories</button>`, {
    'prof-t': b => { const k = b.dataset.k, i = sel.indexOf(k); if (i >= 0) sel.splice(i, 1); else sel.push(k); b.setAttribute('aria-pressed', String(i < 0)); },
    go: () => { const n = applyProfile(sel, 'add'); save(); closeSheet(); render(); toast(n ? n + ' catégorie(s) ajoutée(s)' : 'Rien à ajouter : tout y est déjà'); }
  });
}
function welcome() {
  const v1 = readV1Local();
  if (ui.onboard === 'profile') {
    ui.prof ||= ['salaire', 'voiture'];
    return `<div class="welcome"><header class="top"><div class="steps" aria-label="Étape 1 sur 2"><span class="on"></span><span></span></div><h1 style="font-size:26px;margin-top:8px">Votre situation</h1><p style="margin:0;color:#dbeeed;font-size:14px">Pour ne vous proposer que les catégories utiles. Vous pourrez tout modifier ensuite.</p></header><main>${profPills(ui.prof)}<button class="btn full" data-act="onb-profile">Continuer</button></main></div>`;
  }
  if (ui.onboard === 'accounts') {
    const list = state.accounts.map(a => `<div class="card row-item" style="border:0;padding:12px 14px"><span class="ico">${ic('bank', 18)}</span><span class="grow"><span class="t" style="display:block">${esc(a.name)}</span><span class="s" style="display:block">${esc(a.bank || '')} ${a.bank ? '·' : ''} ${({ courant: 'courant', epargne: 'épargne', especes: 'espèces' })[a.type]}${a.card === 'differee' ? ' · carte différée' : ''}</span></span><span class="amt">${a.opening == null ? '' : money(a.opening)}</span></div>`).join('');
    return `<div class="welcome"><header class="top"><div class="steps" aria-label="Étape 2 sur 2"><span class="on"></span><span class="on"></span></div><h1 style="font-size:26px;margin-top:8px">Quels sont vos comptes ?</h1><p style="margin:0;color:#dbeeed;font-size:14px">Ajoutez-les comme vous les voyez chez votre banque. Vous pourrez les modifier à tout moment.</p></header><main>${list}<section class="card" style="border:1.5px solid var(--teal)">${accountFields({}, true)}<button class="btn soft full" data-act="onb-add" style="margin-top:12px">Ajouter ce compte</button></section></main><div style="padding:14px 16px calc(20px + env(safe-area-inset-bottom));display:flex;gap:10px;max-width:760px;margin:0 auto;width:100%"><button class="btn full" data-act="onb-done" ${state.accounts.length ? '' : 'disabled style="opacity:.5"'}>Continuer${state.accounts.length ? ' · ' + state.accounts.length + ' compte' + (state.accounts.length > 1 ? 's' : '') : ''}</button></div></div>`;
  }
  return `<div class="welcome"><header class="top"><img class="hero-bird" src="../icons/colibri-branche.png" alt="Colibri sur une branche fleurie" width="300" height="231"><h1 style="font-size:30px;text-align:center">${esc(ED.name)}</h1><p style="margin:0;color:#dbeeed;font-size:15px;line-height:1.5">Votre budget sur téléphone et ordinateur : comptes, échéances, carte différée, et classement automatique de vos dépenses.</p></header><main>
  ${v1 ? `<button class="card row-item" data-act="copy-v1" style="border:2px solid var(--teal)"><span class="ico">${ic('transfer', 20)}</span><span class="grow"><span class="t" style="display:block">Copier mes données actuelles</span><span class="s" style="display:block;white-space:normal">${v1.transactions.length} opérations trouvées sur cet appareil. Recommandé pour comparer avec vos vrais chiffres.</span></span>${ic('r', 18)}</button>` : ''}
  <button class="card row-item" data-act="drive-start"><span class="ico g">${ic('cloud', 20)}</span><span class="grow"><span class="t" style="display:block">Récupérer depuis Google Drive</span><span class="s" style="display:block;white-space:normal">Vos données sauvegardées dans votre Google Drive.</span></span>${ic('r', 18)}</button>
  <button class="card row-item" data-act="onb-start"><span class="ico w">${ic('plus', 20)}</span><span class="grow"><span class="t" style="display:block">Commencer avec un budget vide</span><span class="s" style="display:block;white-space:normal">Deux questions rapides : votre situation, puis vos comptes.</span></span>${ic('r', 18)}</button>
  ${state._loadError ? `<p class="alert c">Les données de cet appareil n’ont pas pu être lues (${esc(state._loadError)}).</p>` : ''}</main></div>`;
}

/* ---------- Calendrier (dates, mois, jours du mois) ---------- */
const WD = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
/* Dictée vocale réutilisable (micro du navigateur, sinon champ texte + micro du clavier) */
function listen(o) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const fallback = msg => { const box = $(o.box); if (!box) return; const k = o.field; box.innerHTML = `<label class="f">Votre phrase<span class="tiny" style="font-weight:500">${msg || 'Touchez le champ puis le micro 🎤 du clavier, et dites par exemple « ' + esc(o.example) + ' ».'}</span><span style="display:flex;gap:8px"><input name="${k}" class="in" placeholder="${esc(o.example)}" autocomplete="off" style="flex:1"><button type="button" class="btn" data-act="${o.fill}">OK</button></span></label>`; sf().elements[k]?.focus(); };
  if (!SR || window.mbNoSpeech) return fallback();
  if (listen.rec) { listen.rec.stop(); return; }
  let rec; try { rec = new SR(); } catch { window.mbNoSpeech = true; return fallback(); }
  listen.rec = rec; rec.lang = 'fr-FR'; rec.interimResults = true; rec.maxAlternatives = 1; let final = '';
  const btn = $(o.btn); btn.innerHTML = ic('mic', 18) + ' J’écoute… parlez (touchez pour arrêter)'; btn.style.background = 'var(--coral-l)'; btn.style.borderColor = 'var(--coral)';
  rec.onresult = ev => { let txt = ''; for (const res of ev.results) { txt += res[0].transcript; if (res.isFinal) final = txt; } const out = $(o.out); if (out) out.textContent = '« ' + txt + ' »'; };
  rec.onerror = ev => { if (['not-allowed', 'service-not-allowed', 'audio-capture', 'network', 'language-not-supported'].includes(ev.error)) { window.mbNoSpeech = true; listen.rec = null; fallback(ev.error === 'not-allowed' ? 'Le micro est refusé pour ce site. Utilisez le micro 🎤 du clavier dans ce champ :' : 'La dictée directe n’est pas disponible ici. Utilisez le micro 🎤 du clavier dans ce champ :'); } };
  rec.onend = () => { listen.rec = null; const b = $(o.btn); if (b) { b.innerHTML = ic('mic', 18) + ' ' + o.idle; b.style.background = ''; b.style.borderColor = ''; } if (final.trim()) o.onText(final.trim()); };
  try { rec.start(); } catch { listen.rec = null; window.mbNoSpeech = true; fallback(); }
}
function pickLabel(v, mode, optional, short) {
  if (!v) return optional ? (mode === 'month' ? 'Sans fin' : 'Aucune') : 'Choisir…';
  if (short && mode === 'date') return dateFR(v);
  if (mode === 'month') return monthLabel(v);
  if (mode === 'days') return daysLabel({ days: v.split(',').map(Number) });
  const d = new Date(v + 'T12:00:00'); return (v === today() ? 'Aujourd’hui, ' : '') + d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}
function dateField(name, value, mode, label, optional = false, short = false) {
  return `<label class="f">${label}<input type="hidden" name="${name}" value="${esc(value || '')}"><button type="button" class="datebtn" data-act="pick-date" data-name="${name}" data-mode="${mode}" data-optional="${optional ? 1 : ''}" data-short="${short ? 1 : ''}"><span class="dv">${esc(pickLabel(value, mode, optional, short))}</span>${ic('cal', 18)}</button></label>`;
}
const P = {};
function openPicker(btn) {
  const root = btn.closest('form') || btn.closest('.welcome'); const input = root.querySelector(`input[name="${btn.dataset.name}"]`);
  const mode = btn.dataset.mode, v = input.value, base = (mode === 'date' && validDate(v)) ? v : (mode === 'month' && validMonth(v)) ? v + '-01' : today();
  Object.assign(P, { btn, input, mode, optional: !!btn.dataset.optional, short: !!btn.dataset.short, y: Number(base.slice(0, 4)), m: Number(base.slice(5, 7)), view: mode === 'month' ? 'months' : mode === 'days' ? 'days31' : 'days', sel: mode === 'days' ? new Set(v.split(',').filter(Boolean).map(Number)) : null });
  drawPicker(); const d = $('#picker'); if (!d.open) d.showModal();
}
function drawPicker() {
  const t0 = today(), v = P.input.value; let head = '', grid = '', foot = '';
  const nav = (l, mid, r) => `<div class="pk-head"><button type="button" class="x" data-p="${l}" aria-label="Précédent">${ic('l', 18, 2.4)}</button>${mid}<button type="button" class="x" data-p="${r}" aria-label="Suivant">${ic('r', 18, 2.4)}</button></div>`;
  if (P.view === 'days') {
    head = nav('m-1', `<button type="button" class="pk-title" data-p="to-months">${esc(monthLabel(P.y + '-' + pad(P.m)))} ${ic('down', 16)}</button>`, 'm+1');
    const first = (new Date(P.y, P.m - 1, 1).getDay() + 6) % 7, n = lastDay(P.y + '-' + pad(P.m));
    grid = `<div class="pk-grid">${WD.map(w => `<span class="pk-wd">${w}</span>`).join('')}${'<span></span>'.repeat(first)}${Array.from({ length: n }, (_, i) => { const d = P.y + '-' + pad(P.m) + '-' + pad(i + 1); return `<button type="button" class="pk-d${d === v ? ' on' : ''}${d === t0 ? ' today' : ''}" data-p="day" data-v="${d}">${i + 1}</button>`; }).join('')}</div>`;
    foot = `<button type="button" class="btn ghost" data-p="today">Aujourd’hui</button>${P.optional ? '<button type="button" class="btn ghost" data-p="clear">Effacer</button>' : ''}`;
  } else if (P.view === 'months') {
    head = nav('y-1', `<button type="button" class="pk-title" data-p="to-years">${P.y} ${ic('down', 16)}</button>`, 'y+1');
    grid = `<div class="pk-grid m">${MONTHS_S.map((l, i) => { const ym = P.y + '-' + pad(i + 1); const on = P.mode === 'month' ? ym === v : (validDate(v) && v.startsWith(ym)); return `<button type="button" class="pk-d${on ? ' on' : ''}${ym === thisMonth() ? ' today' : ''}" data-p="month" data-v="${i + 1}">${l}</button>`; }).join('')}</div>`;
    foot = P.mode === 'month' ? `<button type="button" class="btn ghost" data-p="this-month">Ce mois-ci</button>${P.optional ? '<button type="button" class="btn ghost" data-p="clear">Sans fin</button>' : ''}` : '';
  } else if (P.view === 'years') {
    const y0 = P.y - 5; head = nav('y-12', `<span class="pk-title">${y0} – ${y0 + 11}</span>`, 'y+12');
    grid = `<div class="pk-grid m">${Array.from({ length: 12 }, (_, i) => y0 + i).map(y => `<button type="button" class="pk-d${y === P.y ? ' on' : ''}${y === new Date().getFullYear() ? ' today' : ''}" data-p="year" data-v="${y}">${y}</button>`).join('')}</div>`;
  } else {
    head = `<div class="pk-head"><span class="pk-title">Jours du mois</span></div><p class="tiny" style="margin:0 0 8px;text-align:center">Touchez un ou plusieurs jours (ex. le 1 et le 28).</p>`;
    grid = `<div class="pk-grid">${Array.from({ length: 31 }, (_, i) => `<button type="button" class="pk-d${P.sel.has(i + 1) ? ' on' : ''}" data-p="tog" data-v="${i + 1}" aria-pressed="${P.sel.has(i + 1)}">${i + 1}</button>`).join('')}</div><p class="tiny" style="margin:8px 0 0;text-align:center">Le 29, 30 ou 31 tombe le dernier jour des mois plus courts.</p>`;
    foot = `<button type="button" class="btn full" data-p="ok-days" ${P.sel.size ? '' : 'disabled style="opacity:.5"'}>Valider${P.sel.size ? ' · ' + esc(daysLabel({ days: [...P.sel] })) : ''}</button>`;
  }
  $('#picker').innerHTML = `<div class="pk">${head}${grid}<div class="pk-foot">${foot}<button type="button" class="btn ghost" data-p="cancel">Annuler</button></div></div>`;
}
function setPicked(v) {
  P.input.value = v; P.btn.querySelector('.dv').textContent = pickLabel(v, P.mode, P.optional, P.short);
  $('#picker').close(); P.input.dispatchEvent(new Event('change', { bubbles: true }));
}
$('#picker').addEventListener('click', e => {
  if (e.target === $('#picker')) { $('#picker').close(); return; }
  const b = e.target.closest('[data-p]'); if (!b) return; const a = b.dataset.p, v = b.dataset.v;
  const mv = n => { const d = new Date(P.y, P.m - 1 + n, 1); P.y = d.getFullYear(); P.m = d.getMonth() + 1; };
  if (a === 'm-1') mv(-1); else if (a === 'm+1') mv(1); else if (a === 'y-1') P.y--; else if (a === 'y+1') P.y++; else if (a === 'y-12') P.y -= 12; else if (a === 'y+12') P.y += 12;
  else if (a === 'to-months') P.view = 'months'; else if (a === 'to-years') P.view = 'years';
  else if (a === 'year') { P.y = Number(v); P.view = 'months'; }
  else if (a === 'month') { P.m = Number(v); if (P.mode === 'month') return setPicked(P.y + '-' + pad(P.m)); P.view = 'days'; }
  else if (a === 'day') return setPicked(v);
  else if (a === 'today') return setPicked(today());
  else if (a === 'this-month') return setPicked(thisMonth());
  else if (a === 'clear') return setPicked('');
  else if (a === 'tog') { const n = Number(v); P.sel.has(n) ? P.sel.delete(n) : P.sel.add(n); }
  else if (a === 'ok-days') return setPicked([...P.sel].sort((x, y) => x - y).join(','));
  else if (a === 'cancel') return $('#picker').close();
  drawPicker();
});

/* ---------- Fenêtres (bas d'écran) ---------- */
const sheet = { el: null, acts: {}, onClose: null };
function openSheet(title, body, foot, acts = {}, opts = {}) {
  const d = $('#sheet'); sheet.acts = acts; sheet.onClose = opts.onClose || null; sheet.inputs = {}; sheet.changes = {}; sheet.afterPress = null;
  d.innerHTML = `<div class="sheet-in"><div class="sheet-head">${opts.back ? `<button class="x" data-act="${opts.back}" aria-label="Retour" style="background:none">${ic('l', 20, 2.2)}</button>` : ''}<h2>${title}</h2>${window.helpForSheet ? window.helpForSheet(title) : ''}<button class="x" data-act="close" aria-label="Fermer">${ic('x', 18, 2.2)}</button></div><form class="sheet-body" id="sf" onsubmit="return false" novalidate>${body}</form>${foot ? `<div class="sheet-foot">${foot}</div>` : ''}</div>`;
  if (!d.open) d.showModal();
  d.querySelector('.sheet-body').scrollTop = 0;
  if (opts.focus) setTimeout(() => d.querySelector(opts.focus)?.focus(), 80);
}
function closeSheet() { const d = $('#sheet'); if (d.open) d.close(); sheet.acts = {}; }
const sheetDirty = () => !!sf()?.dataset.dirty;
$('#sheet').addEventListener('click', e => { if (e.target !== $('#sheet')) return; if (sheetDirty()) { toast('Saisie en cours : touchez ✕ pour fermer'); return; } closeSheet(); });
$('#sheet').addEventListener('cancel', e => { if (sheetDirty()) { e.preventDefault(); toast('Saisie en cours : touchez ✕ pour fermer'); } });
$('#sheet').addEventListener('input', e => { if (e.target.closest('#sf')) sf().dataset.dirty = '1'; });
/* Brouillon de saisie (gardé si la fenêtre se ferme sans enregistrer) */
const DRAFT_KEY = ED.key + '-draft';
let txDraft = null;
try { txDraft = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); } catch { txDraft = null; }
const setDraft = d => { txDraft = d; try { d ? localStorage.setItem(DRAFT_KEY, JSON.stringify(d)) : localStorage.removeItem(DRAFT_KEY); } catch { } };
$('#sheet').addEventListener('close', () => { sheet.onClose?.(); sheet.onClose = null; });
const sf = () => $('#sf');
const val = n => sf()?.elements[n]?.value ?? '';
const pressed = (group, v) => sf().querySelectorAll(`[data-group="${group}"]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
const getPressed = group => sf().querySelector(`[data-group="${group}"][aria-pressed="true"]`)?.dataset.v || '';

/* Menu « + » */
function addMenu() {
  /* Grandes lignes colorées (choix B) : une couleur par raccourci, texte blanc, bouton « à presser » */
  const big = (form, bg, sh, sign, t, s) => `<button type="button" class="add-big" data-act="form" data-form="${form}" style="background:${bg};box-shadow:0 4px 0 ${sh}"><span class="add-big-t">${sign} ${t}</span><span class="add-big-s">${s}</span></button>`;
  const rows = [['cash', 'wallet', 'Caisse (espèces)', 'Entrée, sortie, comptage', '#5B3F8C', '#3A2660'], ['courses', 'cart', 'Mode Courses', 'Scanner, total en direct', '#3A5E7A', '#233E54'],
    ['cb', 'card', 'Achat carte bleue', state.accounts.some(a => !a.archived && isDeferredAcc(a)) ? 'Débitée le 10 du mois suivant' : 'Dépense payée par carte', '#6B4C4C', '#463030'], ['atm', 'atm', 'Retrait distributeur', 'Ne compte pas dans le budget', '#466B67', '#2C4744'],
    ['sale', 'ptag', 'Vente', 'Brocante, avec rendu de monnaie', '#80682F', '#57461C'], ...(hasBungalow() ? [['bungalow', 'house', 'Revenu bungalow', 'Direct, Airbnb ou Booking', '#44735A', '#2A4D3A']] : []),
    ['transfer', 'transfer', 'Virement', 'Entre mes comptes, hors budget', '#55547A', '#373654'], ['debt', 'coins', 'Dette ou emprunt', 'Crédit, retard, prêt entre proches', '#8A4B32', '#5E2F1D'], ['schedule', 'cal', 'Nouvelle échéance', 'Prélèvement, crédit, salaire', '#76475F', '#502E40']];
  openSheet('Ajouter', `<button class="btn ghost full" data-act="form" data-form="dict" style="min-height:58px;font-size:16px">${ic('mic', 22)} Dicter une opération</button>
    <div class="grid2" style="margin-top:12px">${big('expense', '#A9473A', '#6E2A20', '−', 'Dépense', 'Achat, facture')}${big('income', '#3F7A58', '#25503A', '+', 'Revenu', 'Salaire, pension…')}</div>
    <div class="sec">Raccourcis</div><div class="add-rows">${rows.map(([f, i, t, sub, bg, sh]) => `<button type="button" class="add-row" data-act="form" data-form="${f}" style="background:${bg};box-shadow:0 4px 0 ${sh}"><span class="add-ico">${IC[i] ? ic(i, 20) : I(CI[i], 20)}</span><span class="grow"><span class="add-t">${t}</span><span class="add-s">${sub}</span></span>${ic('r', 18)}</button>`).join('')}</div>`, '');
}

/* Dépense / revenu en 4 champs */
function txForm(type, opts = {}) {
  const t = opts.tx; const isEdit = !!t;
  type = t ? t.type : type;
  const cat = t?.category || opts.category || '';
  const acc = t?.account || opts.account || formAcc();
  const deferredTx = t && isDeferredAcc(accountById(t.account));
  const pay = t ? (t.payment === 'deferred' ? 'card' : (t.payment === 'card' || t.payment === 'immediate') ? (deferredTx ? 'cardNow' : 'card') : t.payment) : (opts.payment || (accountById(acc)?.type === 'especes' ? 'cash' : type === 'income' ? 'transfer' : 'card'));
  const date = t?.date || opts.date || today();
  const payOptsFor = accId => { const o = type === 'income' ? [['transfer', 'Virement'], ['cash', 'Espèces'], ['cheque', 'Chèque']] : isDeferredAcc(accountById(accId)) ? [['card', 'Carte différée'], ['cardNow', 'Carte immédiate'], ['directDebit', 'Prélèvement / virement'], ['cash', 'Espèces']] : [['card', 'Carte'], ['directDebit', 'Prélèvement / virement'], ['cash', 'Espèces']]; if (t && !o.some(p => p[0] === pay) && pay !== 'cardNow' && pay !== 'card') o.push([pay, payLabel(pay)]); return o; };
  const payButtons = (accId, sel) => { const o = payOptsFor(accId); if (!o.some(p => p[0] === sel)) sel = sel === 'cardNow' ? 'card' : o[0][0]; return `<div class="opts" id="payBox" style="${o.length === 4 ? 'grid-template-columns:repeat(2,minmax(0,1fr))' : ''}">${o.map(([v, l]) => `<button type="button" class="opt" data-group="pay" data-v="${v}" aria-pressed="${v === sel}">${l}</button>`).join('')}</div>`; };
  const title = isEdit ? (t.treatment === 'transfer' ? 'Virement' : type === 'income' ? 'Revenu' : 'Dépense') : type === 'income' ? 'Nouveau revenu' : 'Nouvelle dépense';
  const srcSched = t?.recurringId ? state.schedules.find(x => x.id === t.recurringId) : null;
  /* « C'est un virement entre mes comptes ? » : bien visible seulement si le libellé y ressemble ; sinon rangé dans « plus d'options » */
  const looksXfer = isEdit && (/\b(vir|virt|virement|transfert|livret|epargne)\b/.test(norm(t.label)) || !!transferTarget(t.label, t.account) || [TODO_CAT, 'Autres'].includes(t.category));
  const xferBox = visible => visible !== looksXfer ? '' : visible ? xferInner() : (xferInner() ? `<details><summary class="link" style="font-size:14px;cursor:pointer">⇄ C’est en fait un virement entre mes comptes ?</summary>${xferInner()}</details>` : '');
  const xferInner = () => isEdit && t.treatment !== 'transfer' && t.treatment !== 'settlement' && !t.recurringId && activeAccounts().length > 1 ? `<div class="kvbox" style="padding:12px 14px;margin-top:4px"><div class="b" style="margin-bottom:6px">⇄ C’est un virement entre mes comptes ?</div><div style="display:flex;gap:8px"><select name="xferAcc" class="in" style="flex:1" aria-label="L’autre compte">${activeAccounts().filter(a => a.id !== t.account).map(a => `<option value="${esc(a.id)}">${type === 'income' ? 'Depuis ' : 'Vers '}${esc(a.name)}</option>`).join('')}</select><button type="button" class="btn ghost" style="flex:0 0 auto" data-act="to-transfer">Oui</button></div><div class="tiny" style="margin-top:6px">Elle ne comptera plus en ${type === 'income' ? 'revenu' : 'dépense'}, et l’autre compte sera mis à jour.</div></div>` : '';
  const showDraft = !isEdit && !opts.draft && txDraft && txDraft.type === type;
  const body = `${showDraft ? `<div class="alert w" style="align-items:center;flex-wrap:wrap"><span style="flex:1;min-width:160px">Saisie non enregistrée${txDraft.label ? ' « ' + esc(txDraft.label) + ' »' : ''}${txDraft.amount ? ' · ' + esc(txDraft.amount) + ' €' : ''}${txDraft.buys?.length ? ' · ' + txDraft.buys.length + ' achats' : ''}</span><button type="button" class="btn small" data-act="draft-resume">Reprendre</button><button type="button" class="link" data-act="draft-drop">Effacer</button></div>` : ''}${srcSched ? `<div class="alert w" style="align-items:center"><span style="flex:1">Issue de l’échéance <b>« ${esc(srcSched.label)} »</b>${srcSched.note ? ' · ' + esc(srcSched.note) : ''} (${esc(daysLabel(srcSched))})</span><button type="button" class="btn sm ghost" data-act="open-sched">${ic('edit', 16)} Modifier l’échéance</button></div>` : ''}${isEdit ? '' : `<div class="seg light" role="group" aria-label="Type" style="margin:0 auto;width:240px"><button type="button" data-act="switch-type" data-v="expense" aria-pressed="${type === 'expense'}">Dépense</button><button type="button" data-act="switch-type" data-v="income" aria-pressed="${type === 'income'}">Revenu</button></div><div id="dictBox" style="display:flex;flex-direction:column;gap:6px"><button type="button" class="btn ghost" data-act="dict" id="dictBtn">${ic('mic', 18)} Dicter l’opération</button><div id="dictOut" class="tiny" style="text-align:center">${opts.dictText ? '« ' + esc(opts.dictText) + ' » · vérifiez puis enregistrez' : 'Ex. « 64 euros 30 Intermarché carte », « pension 2100 euros hier »'}</div></div>`}
  <label style="display:flex;flex-direction:column;align-items:center"><span class="label">${stp(1)}Montant</span><input name="amount" class="amount-in ${type === 'income' ? 'inc' : ''}" inputmode="decimal" autocomplete="off" placeholder="0,00 €" value="${t ? amountInput(t.amount) : opts.amount ? amountInput(opts.amount) : ''}"></label><div id="dupBox"></div>
  <label class="f">${type === 'income' ? '<span class="lt">' + stp(2) + 'De qui / quoi ?</span>' : '<span class="lt">' + stp(2) + 'Enseigne <span class="tiny" style="font-weight:500">&nbsp;· où / à qui ?</span></span>'}<input name="label" autocomplete="off" value="${esc(t?.label || opts.label || '')}" placeholder="${type === 'income' ? 'Ex. Réservation M. …, salaire, remboursement…' : 'Ex. TotalEnergies, Carrefour, pharmacie…'}"></label><div id="lblSug" class="pills" style="margin-top:-6px"></div>
  <input type="hidden" name="category" value="${esc(cat)}"><input type="hidden" name="subcategory" value="${esc(t?.subcategory || opts.subcategory || '')}">
  <fieldset><legend>${stp(3)}Catégorie <span id="guessNote" class="tiny" style="font-weight:500;color:var(--pos)"></span></legend><div id="catBox"></div><div id="ruleBox"></div><div id="sameBox"></div></fieldset>
  ${type === 'income' ? `<div id="rentBox" style="display:none;border:1px dashed var(--field);border-radius:12px;padding:10px 12px"><label class="f">Prix payé par le client (facultatif)<input name="gross" inputmode="decimal" placeholder="0,00 €" value="${t?.gross ? amountInput(t.gross) : ''}"></label><div id="rentNote" style="margin-top:6px"></div><div class="tiny" style="margin-top:4px">Montant en haut = la somme réellement reçue. La commission est déjà déduite du virement : rien à saisir en plus.</div></div>` : ''}
  <fieldset><legend>${stp(4)}${type === 'income' ? 'Reçu par' : 'Payé avec'}</legend>${payButtons(acc, pay)}${type === 'expense' && !t ? `<button type="button" class="opt" data-act="nx-pay" id="nxPayBtn" aria-pressed="false" style="width:100%;margin-top:8px">En plusieurs fois <span class="tiny" style="font-weight:500">· 3X, 4X, 10X…</span></button>` : ''}</fieldset>
  <div id="payInfo"></div>
  ${type === 'expense' ? `<label class="toggle" id="splitTog" style="border:1px dashed var(--field);border-radius:12px;padding:0 12px"><input type="checkbox" name="split" ${t?.splits?.length || opts.split ? 'checked' : ''}> <span><b>Détailler le ticket</b> <span class="tiny">· un seul achat, plusieurs articles ou catégories (supermarché…)</span></span></label><div id="splitBox" style="display:flex;flex-direction:column;gap:8px"></div>
  ${!t || (!t.splits?.length && !t.recurringId && !t.treatment) ? `<label class="toggle" style="border:1px dashed var(--field);border-radius:12px;padding:0 12px"><input type="checkbox" name="buys" ${opts.buys ? 'checked' : ''}> <span><b>Détailler les achats</b> <span class="tiny">· plusieurs achats payés en une fois (débit mensuel de la carte…)</span></span></label><div id="buyBox" style="display:flex;flex-direction:column;gap:8px"></div>` : ''}${!t ? `<label class="toggle" id="nxTog" style="display:none"><input type="checkbox" name="nx"> <span><b>Payé en plusieurs fois</b> <span class="tiny">· 3X, 4X, 10X, 24X… seule la 1re mensualité compte ce mois-ci</span></span></label><div id="nxBox" style="display:flex;flex-direction:column;gap:8px"></div>` : ''}` : ''}
  <label class="f"><span class="lt">${stp(5)}Détail <span class="tiny" style="font-weight:500">&nbsp;· facultatif</span></span><input name="note" value="${esc(t?.note || opts.note || '')}" placeholder="Ex. plein, thermostat, cadeau…"></label>
  <div class="grid2">${dateField('date', date, 'date', 'Date')}<label class="f">Compte<select name="account">${accOptions(acc)}</select></label></div>
  <div class="qdates" role="group" aria-label="Date rapide">${[['0', 'Aujourd’hui'], ['1', 'Hier'], ['2', 'Avant-hier']].map(([k, l]) => `<button type="button" class="chip" data-act="qdate" data-d="${k}">${l}</button>`).join('')}</div>
  <details class="more" ${isEdit || opts.open ? 'open' : ''}><summary><span><span id="whenWhere">Plus d’options</span></span>${ic('down', 18)}</summary><div>
   <label class="f">Site ou magasin <span class="tiny" style="font-weight:500">· facultatif, si différent de l’enseigne (ex. Amazon)</span><input name="store" list="storeList" value="${esc(t?.store || opts.store || '')}" placeholder="${esc(t ? storeGuess(t) || 'Déduite du libellé' : 'Déduite du libellé')}"></label><label class="toggle" id="storeLearn" style="display:none"><input type="checkbox" name="storeLearn"> <span>Toujours reconnaître « <b id="slw"></b> » comme <b id="sln"></b></span></label><datalist id="storeList">${[...new Set([...(state.stores || []).map(x => x.name), ...state.transactions.map(x => x.store).filter(Boolean), ...STORES.map(x => x[0])])].map(n => `<option value="${esc(n)}">`).join('')}</datalist>
   <label class="toggle"><input type="checkbox" name="nextMonth" ${t?.budgetMonth && t.budgetMonth > t.date.slice(0, 7) ? 'checked' : ''}> Compter dans le budget du mois suivant</label>
   <label class="toggle"><input type="checkbox" name="planned" ${t && isPlanned(t) ? 'checked' : ''}> Prévue : pas encore passée sur le compte</label>
   ${isEdit && (t.recurringId || isPlanned(t) || t.treatment === 'transfer' || t.treatment === 'settlement' || t.transferId) ? '' : `<p class="tiny" id="repExist" style="display:none;margin:0"></p><div style="display:flex;align-items:center;gap:8px" id="repRow"><label class="toggle" style="flex:1;min-width:0"><input type="checkbox" name="repeat"> ${isEdit ? 'Revient régulièrement : le programmer' : 'Revient régulièrement (échéance)'}</label><select name="repMode" aria-label="Jusqu’à quand ?" style="display:none;flex:0 0 auto;width:auto;height:36px;min-height:0;padding:0 28px 0 10px;font-size:15px;border-radius:10px"><option value="">Sans fin</option><option value="date">Jusqu’au…</option></select><input type="hidden" name="repN" value=""></div><div id="repBox" style="display:none;padding-left:34px;margin-top:-6px"><div class="seg light" role="group" aria-label="Fréquence" style="margin-bottom:6px">${[[1, 'Chaque mois'], [12, 'Chaque année']].map(([v, l]) => `<button type="button" data-act="rep-every" data-v="${v}" aria-pressed="${v === 1}">${l}</button>`).join('')}</div><label class="f" id="repEndBox" style="display:none;margin:0 0 6px">Dernière échéance le <input type="date" name="repEnd" style="margin-top:4px"></label><span class="tiny" id="repInfo"></span></div>`}
  ${xferBox(false)}</div></details>${xferBox(true)}`;
  const foot = (isEdit ? `<button class="btn danger" data-act="del" aria-label="Supprimer">${ic('trash', 18)}</button>` : '') + `<button class="btn full" data-act="save">${isEdit ? 'Enregistrer' : type === 'income' ? 'Enregistrer le revenu' : 'Enregistrer la dépense'}</button>`;
  const F = { dateTouched: isEdit, type, splits: t?.splits ? t.splits.map(l => ({ ...l })) : opts.splits ? opts.splits.map(l => ({ ...l })) : null, guessed: false, autoFirst: t?.splits?.length || opts.splits?.length ? false : true };
  const drawRent = () => { const box = $('#rentBox'); if (!box) return; const on = isRentIncome(val('category'), val('subcategory')) || !!t?.gross; box.style.display = on ? '' : 'none'; if (on) $('#rentNote').innerHTML = rentRecap(parseAmount(val('amount')) || 0, parseAmount(val('gross')) || 0, PLATFORMS.includes(val('subcategory')) ? val('subcategory') : 'plateforme'); };
  const drawCats = () => { setTimeout(drawRule, 0); setTimeout(drawRent, 0); setTimeout(syncRep, 0); if (!t) setTimeout(() => { try { if (!val('label')) drawSug(); } catch { } }, 0);
    const cur = val('category'); const guess = guessCategory(val('label'), type, parseAmount(val('amount')) || 0);
    const chips = [...new Set([cur, guess?.category, ...topCategories(type, 4), ...(type === 'income' ? ['Pension', 'Salaire', 'Revenus divers', 'Bungalow · Revenus', 'Ventes diverses'] : ['Alimentation', 'Voiture & transport', 'Santé et mutuelle', 'Entretien de la maison', 'Loisirs et passions'])].filter(c => c && catByName(c) && !catByName(c).hidden))].slice(0, 6);
    const c = catByName(cur);
    $('#catBox').innerHTML = `<button type="button" class="cp-field" data-act="cat-open">${cur ? cico(cur) + `<span class="grow"><span class="t">${esc(cur)}</span>${val('subcategory') ? `<span class="s">${esc(val('subcategory'))}</span>` : `<span class="s">Toute la catégorie</span>`}</span>` : cico(TODO_CAT) + '<span class="grow"><span class="t">Choisir une catégorie</span><span class="s">Toutes les catégories, avec recherche</span></span>'}<span class="link">${cur ? 'Changer' : 'Choisir'}</span></button>
     <div class="pills" style="margin-top:10px">${chips.filter(n => n !== cur && n !== TODO_CAT && !Object.values(SYSTEM).includes(n) && catByName(n)).slice(0, 4).map(n => `<button type="button" class="pill" data-act="pick-cat" data-v="${esc(n)}" aria-pressed="false">${cico(n, true)}${esc(n)}</button>`).join('')}</div>
     <select id="allCats" class="in" style="display:none;margin-top:8px" data-change="pick-cat-sel" aria-label="Toutes les catégories"><option value="">Choisir une catégorie…</option>${catOptions(cur, type)}</select>
     ${c?.subs?.length ? `<div class="pills" style="margin-top:10px">${c.subs.map(s => `<button type="button" class="pill s" data-act="pick-sub" data-v="${esc(s)}" aria-pressed="${s === val('subcategory')}">${esc(s)}</button>`).join('')}</div>` : ''}`;
  };
  /* Modifier une opération : proposer de reclasser aussi les autres du même nom (encore classées comme elle l'était) et son échéance */
  const memes = () => { if (!isEdit || t.splits?.length || t.treatment) return { tx: [], sc: [] }; const k = labelKey(t.bankLabel || t.label); if (!k) return { tx: [], sc: [] };
    const pareil = x => x.category === t.category && (x.subcategory || '') === (t.subcategory || '');
    return { tx: state.transactions.filter(x => x.id !== t.id && x.type === t.type && !x.splits?.length && !x.treatment && pareil(x) && labelKey(x.bankLabel || x.label) === k),
      sc: state.schedules.filter(s => s.type === t.type && !s.splits?.length && pareil(s) && (s.id === t.recurringId || labelKey(s.match || s.label) === k || labelKey(s.label) === k)) }; };
  function drawSame() {
    const box = $('#sameBox'); if (!box) return; const c = val('category'), sc = val('subcategory');
    if (!isEdit || !c || c === TODO_CAT || (c === t.category && sc === (t.subcategory || ''))) { box.innerHTML = ''; return; }
    const m = memes(), n = m.tx.length, ns = m.sc.length; if (!n && !ns) { box.innerHTML = ''; return; }
    const was = sf().elements.mksame ? sf().elements.mksame.checked : true;
    box.innerHTML = `<label class="toggle" style="margin-top:6px"><input type="checkbox" name="mksame" ${was ? 'checked' : ''}> <span>Mettre aussi en ${esc(c)}${sc ? ' › ' + esc(sc) : ''} ${n ? `les <b>${n} autre${n > 1 ? 's' : ''} opération${n > 1 ? 's' : ''} « ${esc(t.label)} »</b>` : ''}${n && ns ? ' et ' : ''}${ns ? `${ns > 1 ? 'ses ' + ns + ' échéances' : 'son échéance'}` : ''} <span class="tiny">(seulement celles encore en ${esc(t.category)}${t.subcategory ? ' › ' + esc(t.subcategory) : ''})</span></span></label>`;
  }
  function drawRule() {
    drawSame();
    const box = $('#ruleBox'); if (!box) return;
    const amt = parseAmount(val('amount')) || 0, rp = ruleProposal(val('label'), amt), k = rp && ruleProposalText(rp), c = val('category'), sc = val('subcategory'), r = rp ? ruleFor(val('label'), type, amt) : null;
    if (!k || !c || c === OFF_CAT || c === TODO_CAT || (r && r.category === c && (r.subcategory || '') === sc)) { box.innerHTML = r ? `<p class="tiny" style="margin:6px 0 0">Règle : « ${esc(r.match)} » → ${esc(r.category)}${r.subcategory ? ' › ' + esc(r.subcategory) : ''}</p>` : ''; return; }
    const was = sf().elements.mkrule?.checked;
    box.innerHTML = `<label class="toggle" style="margin-top:6px"><input type="checkbox" name="mkrule" ${was ? 'checked' : ''}> <span>Toujours classer les <b>${esc(k)}</b> en ${esc(c)}${sc ? ' › ' + esc(sc) : ''}${r ? ' <span class="tiny">(remplace la règle actuelle)</span>' : ''}</span></label>`;
  }
  const drawPay = () => {
    const a = accountById(val('account') || acc);
    if (type === 'expense' && $('#payBox').children.length !== payOptsFor(a?.id).length) $('#payBox').outerHTML = payButtons(a?.id, getPressed('pay'));
    const p = getPressed('pay');
    if (p === 'cash' && a && a.type !== 'especes') { // les espèces ne passent pas par la banque
      const ca = activeAccounts().find(x => x.type === 'especes');
      $('#payInfo').innerHTML = `<div class="alert w" style="flex-wrap:wrap"><span style="flex:1;min-width:200px">Des espèces ne ${type === 'income' ? 'vont' : 'sortent'} pas ${type === 'income' ? 'sur' : 'de'} <b>${esc(a.name)}</b>. ${ca ? 'Choisissez le compte <b>' + esc(ca.name) + '</b> (porte-monnaie)' : 'Créez un compte « Espèces » (porte-monnaie)'}, ou <b>${type === 'income' ? 'Virement' : 'Prélèvement / virement'}</b> si l’argent est passé par la banque.</span><button type="button" class="btn small" data-act="use-cash">${ca ? 'Utiliser ' + esc(ca.name) : 'Créer « Espèces »'}</button></div>`;
    } else if (type === 'expense' && p === 'cash' && a?.type === 'especes' && !isEdit) {
      $('#payInfo').innerHTML = `<div class="alert" style="flex-wrap:wrap">${ic('coins', 20)}<span style="flex:1;min-width:200px">Payé en espèces : notez <b>les billets donnés et la monnaie rendue</b>, le contenu du porte-monnaie restera juste.</span><button type="button" class="btn small" data-act="cash-rendu">Billets donnés, rendu…</button></div>`;
    } else $('#payInfo').innerHTML = type === 'expense' && p === 'card' && isDeferredAcc(a) ? (() => { const d0 = val('date') || date, def = dueDateFor(a, d0), opts = [-1, 0, 1].map(k => clampDay(addMonths(def.slice(0, 7), k), a.debitDay || 10)); if (!opts.includes(F.due)) F.due = opts.includes(t?.dueDate) ? t.dueDate : def;
        return `<div class="alert" style="flex-wrap:wrap">${ic('card', 20)}<span style="flex:1;min-width:200px">Carte différée de <b>${esc(a.name)}</b> : débitée avec les autres achats du mois. Déjà débité ? Choisissez « Carte immédiate ».</span><label class="f" style="flex-basis:100%;margin:6px 0 0">Date de débit<select name="dueSel" data-change="due-sel">${opts.map(o => `<option value="${o}" ${o === F.due ? 'selected' : ''}>${dateFR(o)}${o === def ? ' (habituelle)' : ''}</option>`).join('')}</select></label></div>`; })() : type === 'expense' && p === 'cardNow' ? `<div class="alert">${ic('card', 20)}<span>Débité le jour même (${dateFR(val('date') || date).slice(0, 5)}) sur <b>${esc(a?.name || '')}</b>. À utiliser aussi pour un débit global de carte déjà passé dont les achats ne sont pas saisis.</span></div>` : '';
    sf().querySelectorAll('[data-act=qdate]').forEach(b => { const x = new Date(); x.setDate(x.getDate() - Number(b.dataset.d)); const d = x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); b.setAttribute('aria-pressed', String(val('date') === d)); });
  };
  const drawSplits = () => {
    const box = $('#splitBox'); if (!box) return;
    if (!sf().elements.split.checked) { box.innerHTML = ''; return; }
    const tkBar = `<div class="tk-read" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><span class="tiny b" style="flex-basis:100%">Remplir depuis le ticket (lu sur l’appareil, rien n’est envoyé) :</span><label class="btn sm ghost" style="cursor:pointer">📷 Photo / capture<input type="file" accept="image/*" data-change="tk-img" class="visually-hidden"></label><label class="btn sm ghost" style="cursor:pointer">📄 E-ticket PDF<input type="file" accept="application/pdf,.pdf" data-change="tk-pdf" class="visually-hidden"></label><button type="button" class="btn sm ghost" data-act="tk-paste">📋 Coller le texte</button></div>${F.tkPaste ? `<textarea name="tkText" rows="6" placeholder="Collez ici le texte du ticket" style="width:100%;box-sizing:border-box;border:1px solid var(--field);border-radius:12px;padding:10px;font:inherit"></textarea><button type="button" class="btn sm" data-act="tk-parse">Lire le texte</button>` : ''}<div id="tkMsg">${F.tkMsg || ''}</div>`;
    if (!F.splits?.length) F.splits = [{ label: '', category: val('category') || 'Alimentation', subcategory: '', amount: parseAmount(val('amount')) || 0 }, { label: '', category: 'Entretien de la maison', subcategory: '', amount: 0 }];
    const sum = F.splits.reduce((a, l) => a + (l.amount || 0), 0), total = parseAmount(val('amount')) || 0;
    box.innerHTML = tkBar + F.splits.map((l, i) => `<div class="split-card"><div class="split-line"><select data-change="split-cat" data-i="${i}" aria-label="Catégorie ligne ${i + 1}">${catOptions(l.category, 'expense')}</select><input data-input="split-amt" data-i="${i}" inputmode="decimal" value="${l.amount ? amountInput(l.amount) : ''}" placeholder="0,00" aria-label="Montant ligne ${i + 1}"><button type="button" class="x" data-act="split-del" data-i="${i}" aria-label="Retirer la ligne">${ic('x', 14)}</button></div><input class="split-lbl" data-input="split-lbl" data-i="${i}" value="${esc(l.label && l.label !== l.category ? l.label : '')}" placeholder="${i === 0 && F.autoFirst !== false ? 'Le reste du ticket (calculé seul)' : 'Article, détail (facultatif)'}" aria-label="Détail ligne ${i + 1}"></div>`).join('') + `<div class="head small"><button type="button" class="link" data-act="split-add">+ Ajouter une ligne</button><span class="${sum === total ? 'pos b' : 'neg b'}">${sum === total ? 'Total juste ✓' : 'Reste ' + money(total - sum)}</span></div>`;
  };
  /* Ticket lu : une ligne par article (identiques regroupés), catégorie devinée, total contrôlé */
  const applyTicket = (res, src) => {
    if (!res.items.length) { F.tkMsg = `<p class="alert">Aucun article reconnu ${esc(src)}. Essayez une image plus nette, le PDF, ou collez le texte.</p>`; drawSplits(); return; }
    const fb = val('category') && val('category') !== TODO_CAT ? val('category') : (catByName('Alimentation') ? 'Alimentation' : 'Autres');
    F.splits = res.items.map(i => ({ label: i.label + (i.qty > 1 ? ' ×' + i.qty : ''), category: ticketCategory(i.label, fb), subcategory: '', amount: i.amount }));
    F.autoFirst = false; F.tkPaste = false;
    const cur = parseAmount(val('amount')) || 0, ref = res.total || res.sum;
    if (!cur) { sf().elements.amount.value = amountInput(ref); }
    const tot = parseAmount(val('amount')) || 0;
    F.tkMsg = `<p class="alert" style="display:block">${ic('check', 18)} ${res.items.length} article${res.items.length > 1 ? 's' : ''} lu${res.items.length > 1 ? 's' : ''} · somme ${money(res.sum)}${res.total ? ' · total du ticket ' + money(res.total) : ''}${res.total && res.total !== res.sum ? ' <b>(écart ' + money(res.total - res.sum) + ' : remise ou ligne mal lue ?)</b>' : ''}${tot && tot !== ref ? ' · <b>le montant de la dépense (' + money(tot) + ') est différent</b>' : ''}. Vérifiez les lignes, puis enregistrez.<br><button type="button" class="link" data-act="tk-group">Regrouper par catégorie</button></p>`;
    drawSplits();
  };
  const tkRun = async (job, src) => {
    F.tkMsg = `<p class="tiny b" id="tkProg">Lecture ${esc(src)}… la première fois, cela peut prendre quelques secondes.</p>`; drawSplits();
    try { const text = await job(p => { const el = $('#tkProg'); if (el) el.textContent = 'Lecture de l’image… ' + p + ' %'; }); applyTicket(parseTicketText(text), src); }
    catch (err) { F.tkMsg = `<p class="alert">Lecture impossible : ${esc(err.message || String(err))}. Une connexion internet est nécessaire la première fois.</p>`; drawSplits(); }
  };
  /* Abonnement : la case « programmer chaque mois » est cochée d'office, sauf s'il existe déjà une échéance qui lui ressemble */
  const sameSched = () => { const e = sf().elements, amt = parseAmount(e.amount?.value || ''), lab = e.label?.value || '', acc = e.account?.value || t?.account;
    return state.schedules.find(s => !s.paused && s.type === type && s.account === acc && Number.isSafeInteger(amt) && Math.abs(s.amount - amt) <= Math.max(100, s.amount * 0.1) && (labelScore(s.label, lab) > 0 || (s.match && labelScore(s.match, lab) > 0) || (e.subcategory?.value && s.subcategory === e.subcategory.value && s.category === e.category.value))); };
  const syncRep = () => { const e = sf()?.elements; if (!e?.repeat) return; const ex = sameSched(), note = $('#repExist'), row = $('#repRow');
    if (note) { note.style.display = ex ? '' : 'none'; note.textContent = ex ? 'Déjà programmé chaque mois : « ' + ex.label + ' », ' + money(ex.amount) + ', ' + daysLabel(ex) + '.' : ''; }
    if (row) row.style.display = ex ? 'none' : 'flex';
    if (ex) { e.repeat.checked = false; drawRep(); return; }
    if (!F.repTouched) { e.repeat.checked = norm(e.category.value) === 'abonnements'; drawRep(); } };
  const drawRep = () => { const box = $('#repBox'); if (!box) return; const e = sf().elements; box.style.display = e.repeat.checked ? 'block' : 'none'; e.repMode.style.display = e.repeat.checked ? '' : 'none'; const d0 = val('date') || today(), m0 = d0.slice(0, 7), ev = F.repEvery || 1, per = ev === 12 ? 'chaque année' : 'chaque mois', ml = mm => monthLabel(mm).toLowerCase();
    /* Fin choisie au calendrier : le nombre de fois s'en déduit (celle-ci comprise) */
    const parDate = e.repMode.value === 'date'; $('#repEndBox').style.display = parDate ? 'block' : 'none'; e.repEnd.min = d0;
    if (parDate && !e.repEnd.value) e.repEnd.value = (() => { const m = addMonths(m0, ev === 12 ? 24 : 11); return m + '-' + d0.slice(8); })();
    const fin = parDate && e.repEnd.value >= d0 ? e.repEnd.value : '', nb = fin ? Math.floor((monthIndex(fin.slice(0, 7)) - monthIndex(m0)) / ev) + 1 : 0; e.repN.value = parDate ? (nb ? String(nb) : '1') : '';
    const k = parseInt(e.repN.value, 10), jour = Number(d0.slice(8)), derniere = mm => { const [y, mo] = mm.split('-').map(Number), dm = new Date(y, mo, 0).getDate(); return String(Math.min(jour, dm)).padStart(2, '0') + '/' + mm.slice(5) + '/' + y; };
    sf().querySelectorAll('[data-act=rep-every]').forEach(x => x.setAttribute('aria-pressed', String(Number(x.dataset.v) === ev)));
    $('#repInfo').textContent = !e.repN.value ? 'Sans fin : ' + per + ' à partir de ' + ml(addMonths(m0, ev)) + (ev === 12 ? '. Le total des abonnements le compte au mois (÷ 12).' : '') : k >= 2 ? k + ' paiements en tout (celui-ci compris), ' + per + ' le ' + jour + (ev === 12 ? ' ' + MONTHS[Number(m0.slice(5)) - 1].toLowerCase() : '') + ', jusqu’au ' + derniere(addMonths(m0, (k - 1) * ev)) + '.' : 'La dernière échéance doit venir après cette opération : choisissez une date plus tardive.'; };
  /* Suggestions de libellés (mêmes sur téléphone et PC) : les plus récents, filtrés par ce qui est tapé */
  const RL = recentLabels(type);
  const drawSug = () => { const box = $('#lblSug'); if (!box) return; const q = norm(val('label') || ''); const L = RL.filter(l => (type !== 'expense' || !GENERIC_LBL.test(norm(l))) && (!q || (norm(l).includes(q) && norm(l) !== q))).slice(0, 6);
    box.innerHTML = L.map(l => `<button type="button" class="pill" data-act="lbl-pick" data-v="${esc(l)}">${esc(l)}</button>`).join(''); };
  const NX_MORE = [10, 12, 18, 24, 36, 48, 60];
  const nxPlan = () => F.nxRows || splitPlan(parseAmount(val('amount')) || 0, F.nx || 4, parseAmount(sf().elements.nxPer?.value || '') || 0, val('date') || today());
  const nxSum = () => { const el = $('#nxSum'); if (!el) return; const plan = nxPlan(), tot = plan.reduce((a, x) => a + (x.amount || 0), 0), price = parseAmount(val('amount')) || 0;
    el.innerHTML = plan.length + ' paiements · total <b>' + money(tot) + '</b>' + (price && tot !== price ? ' <b class="neg">· différent du prix (' + money(price) + ')</b>' : '') + '. Les suivants deviennent des échéances automatiques.';
    const sb = document.querySelector('#sheet [data-act=save]'); const f = [...plan].sort((a, b) => (a.date || '').localeCompare(b.date || ''))[0]; if (sb && f?.amount > 0) sb.textContent = 'Enregistrer · ' + money(f.amount) + ' ce mois-ci'; };
  const nxOwn = () => { if (!F.nxRows) F.nxRows = nxPlan().map(x => ({ ...x })); return F.nxRows; };
  const updNx = (reset = true) => {
    const box = $('#nxList'); if (!box) return; if (reset) F.nxRows = null;
    const plan = nxPlan(), n = plan.length;
    if (n > 24) { const row = (x, k) => `<div class="head small" style="padding:6px 0;border-bottom:1px solid var(--line)"><span><b>${k + 1}/${n}</b> · ${dateFR(x.date)}</span><span class="b">−${money(x.amount)}</span></div>`;
      box.innerHTML = row(plan[0], 0) + row(plan[1], 1) + `<div class="tiny b" style="text-align:center;padding:6px 0;border-bottom:1px solid var(--line)">⋯ ${n - 3} mensualités de ${money(plan[2].amount)}</div>` + row(plan[n - 1], n - 1) + '<p class="tiny" id="nxSum" style="margin:6px 0 0"></p>'; nxSum(); return; }
    box.innerHTML = `<p class="tiny b" style="margin:0 0 6px">Échéancier · tapez le prix total en haut, ou recopiez chaque paiement donné par le marchand (PayPal, site, magasin…)</p>` + plan.map((x, i) => `<div class="split-card"><div class="grid2" style="grid-template-columns:44px minmax(0,1.4fr) minmax(0,1fr);align-items:end"><span class="b" style="padding-bottom:12px">${i + 1}/${n}</span>${dateField('nd' + i, x.date, 'date', 'Date', false, true)}<label class="f">Montant<input data-input="nx-amt" data-i="${i}" inputmode="decimal" value="${x.amount ? amountInput(x.amount) : ''}" placeholder="0,00"></label></div></div>`).join('') + '<p class="tiny" id="nxSum" style="margin:6px 0 0"></p>';
    nxSum();
  };
  const drawNx = () => {
    const box = $('#nxBox'); if (!box) return; const on = sf().elements.nx?.checked; const pb = $('#nxPayBtn'); if (pb) pb.setAttribute('aria-pressed', String(!!on));
    ['#splitTog', '#buyBox'].forEach(q => { const el = $(q); if (el) el.style.display = on ? 'none' : ''; });
    const bt = sf().elements.buys?.closest('label'); if (bt) bt.style.display = on ? 'none' : '';
    const sb = document.querySelector('#sheet [data-act=save]');
    if (!on) { box.innerHTML = ''; if (sb) sb.textContent = 'Enregistrer la dépense'; return; }
    F.nx ||= 4; const big = F.nx > 4;
    box.innerHTML = `<div class="seg light" role="group" aria-label="Nombre de paiements">${[2, 3, 4].map(k => `<button type="button" data-group="nxn" data-v="${k}" aria-pressed="${F.nx === k}">${k}X</button>`).join('')}<button type="button" data-group="nxn" data-v="more" aria-pressed="${big}">${big ? F.nx + 'X' : 'Réglages ›'}</button></div>
      ${big || F.nxMore ? `<div class="pills">${NX_MORE.map(k => `<button type="button" class="pill" data-group="nxm" data-v="${k}" aria-pressed="${F.nx === k}">${k}X</button>`).join('')}<label class="pill" style="display:inline-flex;align-items:center;gap:4px">Autre <input name="nxOther" inputmode="numeric" style="width:46px;border:0;background:transparent;font:inherit" placeholder="nb" value="${big && !NX_MORE.includes(F.nx) ? F.nx : ''}" aria-label="Autre nombre de paiements"></label></div>` : ''}
      <div><div class="tiny b" style="margin-bottom:4px">Par qui ?</div><div class="pills">${VIA_NAMES.slice(0, 6).map(v => `<button type="button" class="pill" data-act="nx-via" data-v="${v}" aria-pressed="${F.nxVia === v}">${v}</button>`).join('')}<label class="pill" style="display:inline-flex;align-items:center;gap:4px">Autre <input name="nxViaOther" style="width:80px;border:0;background:transparent;font:inherit" placeholder="magasin…" value="${esc(F.nxVia && !VIA_NAMES.slice(0, 6).includes(F.nxVia) ? F.nxVia : '')}" aria-label="Autre organisme"></label></div></div>
      <div><div class="tiny b" style="margin-bottom:4px">Les paiements suivants</div><div class="seg light" role="group" aria-label="Les paiements suivants">${[['directDebit', 'Prélevés sur le compte'], ['card', 'Sur la carte']].map(([v, l]) => `<button type="button" data-act="nx-next" data-v="${v}" aria-pressed="${(F.nxNext || 'directDebit') === v}">${l}</button>`).join('')}</div><div class="tiny" id="nxNextTip" style="margin-top:4px">${(F.nxNext || 'directDebit') === 'card' ? 'Chaque paiement passe sur la carte : avec une carte différée, il est compté au débit de la carte, le mois suivant.' : 'Chaque paiement est prélevé directement sur le compte, à sa date.'}</div></div>
      <label class="f">Mensualité réelle <span class="tiny" style="font-weight:500">· facultatif, si crédit avec intérêts</span><input name="nxPer" inputmode="decimal" placeholder="Calculée : prix ÷ ${F.nx}"></label>
      <div id="nxList"></div>`;
    updNx();
  };
  const saveNx = () => {
    const e = sf().elements, plan = nxPlan().map(x => ({ date: x.date, amount: x.amount })).sort((a, b) => (a.date || '').localeCompare(b.date || '')), n = plan.length, label = e.label.value.trim().replace(/\s*\d+\s*\/\s*\d+\s*$/, '');
    if (n < 2) throw Error('Choisissez le nombre de paiements.');
    if (!label) throw Error('Indiquez un libellé (où / quoi ?).');
    if (plan.some(x => !(x.amount > 0))) throw Error(F.nxRows ? 'Indiquez le montant de chaque paiement.' : 'Indiquez le prix total (ou la mensualité).');
    if (plan.some(x => !validDate(x.date))) throw Error('Indiquez la date de chaque paiement.');
    if (!e.category.value) { const g = guessCategory(label, 'expense'); e.category.value = g?.category || 'Autres'; }
    const lid = uid(), total = plan.reduce((a, x) => a + x.amount, 0), d0 = plan[0].date, day = Number(d0.slice(8)), via = (F.nxVia || e.nxViaOther?.value || '').trim();
    const first = buildTx({ type: 'expense', account: e.account.value, date: d0, amount: plan[0].amount, label: label + ' 1/' + n, category: e.category.value, subcategory: e.subcategory.value, payment: getPressed('pay'), note: 'Payé en ' + n + 'X' + (via ? ' via ' + via : '') + ' · prix ' + money(total) + (e.note.value.trim() ? ' · ' + e.note.value.trim() : ''), planned: e.planned.checked });
    if (via) first.via = via;
    const sc = { id: uid(), label, amount: plan[1].amount, type: 'expense', account: e.account.value, category: e.category.value, subcategory: e.subcategory.value, payment: F.nxNext === 'card' ? 'card' : 'directDebit', day, days: [day], every: 1, start: d0.slice(0, 7), end: plan[n - 1].date.slice(0, 7), skip: [], custom: plan, splitN: n, loanId: lid, ...(via ? { via } : {}), ...(e.note.value.trim() ? { note: e.note.value.trim() } : {}) };
    first.recurringId = sc.id; first.recurringDate = d0;
    state.schedules.push(sc); state.transactions.push(first);
    (state.loans ||= []).push({ id: lid, kind: 'split', name: label, account: e.account.value, schedId: sc.id, total, n, created: today(), ...(via ? { via } : {}) });
    save(); closeSheet(); render(); toast('Payé en ' + n + 'X · ' + money(plan[0].amount) + ' ce mois-ci');
  };
  const readBuyDates = () => { const e = sf().elements; (F.buys || []).forEach((b, i) => { if (e['bd' + i]) b.date = e['bd' + i].value; }); };
  const buyStatus = () => { const sum = (F.buys || []).reduce((a, b) => a + (b.amount || 0), 0), total = parseAmount(val('amount')) || 0;
    return !total ? ['', 'Total des achats ' + money(sum)] : sum === total ? ['pos', 'Total juste ✓'] : sum < total ? ['neg', 'Reste à détailler ' + money(total - sum)] : ['neg', 'Trop : ' + money(sum - total)]; };
  const autoTotal = () => { // montant en haut = somme des achats, tant qu'il n'a pas été tapé à la main
    if (!F.buys || !sf().elements.buys?.checked) return;
    const inp = sf().elements.amount; if (F.amtAuto === undefined) F.amtAuto = !(parseAmount(inp.value) > 0);
    if (!F.amtAuto) return;
    const sum = F.buys.reduce((a, b) => a + (b.amount || 0), 0); inp.value = sum ? amountInput(sum) : '';
  };
  const updBuySum = () => { autoTotal(); const el = $('#buySum'); if (!el) return; const [c, txt] = buyStatus(); el.className = 'b ' + c; el.textContent = txt; };
  const drawBuys = () => {
    const box = $('#buyBox'); if (!box) return;
    const tog = $('#splitTog'); if (tog) tog.style.display = sf().elements.buys.checked ? 'none' : '';
    if (!sf().elements.buys.checked) { box.innerHTML = ''; return; }
    readBuyDates();
    if (!F.buys?.length) { const d = val('date') || today(); F.buys = [0, 1].map(() => ({ date: d, label: '', category: 'Alimentation', amount: 0 })); }
    const deferred = isDeferredAcc(accountById(val('account'))) && getPressed('pay') === 'card';
    autoTotal();
    if (deferred && !F.dateTouched) { // date du débit = jour de débit de la carte qui suit le 1er achat
      const first = F.buys.map(b => b.date).filter(validDate).sort()[0];
      if (first) { const D = dueDateFor(accountById(val('account')), first), e = sf().elements; e.date.value = D; const db = sf().querySelector('[data-act="pick-date"][data-name="date"] .dv'); if (db) db.textContent = pickLabel(D, 'date'); drawPay(); }
    }
    const [c, txt] = buyStatus();
    box.innerHTML = `<p class="tiny" style="margin:0">Montant en haut = total débité. Chaque achat devient une opération à sa propre date${deferred ? ', payée par ce débit de carte (date du débit : « ' + esc(dateFR(val('date'))) + ' », champ Date ci-dessus)' : ''}. Ensuite, vous pourrez ouvrir un achat et <b>détailler son ticket</b>.</p>`
      + F.buys.map((b, i) => `<div class="split-card"><div class="grid2" style="grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto 30px;gap:8px;align-items:end">${dateField('bd' + i, b.date, 'date', 'Achat ' + (i + 1), false, true)}<label class="f">Montant<input data-input="buy-amt" data-i="${i}" inputmode="decimal" value="${b.amount ? amountInput(b.amount) : ''}" placeholder="0,00"></label><button type="button" class="tkbtn" data-act="buy-tk" data-i="${i}" aria-pressed="${!!b.tkOn}" aria-label="Détailler le ticket de l’achat ${i + 1}">Ticket${b.tkOn ? ' ✓' : ''}</button><button type="button" class="x" data-act="buy-del" data-i="${i}" aria-label="Retirer l’achat">${ic('x', 14)}</button></div><input class="split-lbl" data-input="buy-lbl" data-i="${i}" value="${esc(b.label)}" placeholder="Où / quoi ? Ex. Leclerc, encre imprimante" aria-label="Achat ${i + 1} : où / quoi">${b.tkOn ? tkHTML(b, i) : `<select data-change="buy-cat" data-i="${i}" class="in" style="margin-top:6px" aria-label="Catégorie achat ${i + 1}">${catOptions(b.category, 'expense')}</select>`}</div>`).join('')
      + `<div class="head small"><button type="button" class="link" data-act="buy-add">+ Ajouter un achat</button><span id="buySum" class="b ${c}">${txt}</span></div>`;
  };
  const tkStatus = b => { const s = b.tk.reduce((a, l) => a + (l.amount || 0), 0); return s === b.amount ? ['pos', 'Ticket juste ✓'] : ['neg', (s < b.amount ? 'Reste ' : 'Trop ') + money(Math.abs(b.amount - s))]; };
  const tkHTML = (b, i) => { const [c, txt] = tkStatus(b); return `<div class="ticket-sub">${b.tk.map((l, j) => `<div class="split-line"><select data-change="tk-cat" data-i="${i}" data-j="${j}" aria-label="Catégorie article ${j + 1}">${catOptions(l.category, 'expense')}</select><input data-input="tk-amt" data-i="${i}" data-j="${j}" inputmode="decimal" value="${l.amount ? amountInput(l.amount) : ''}" placeholder="0,00" aria-label="Montant article ${j + 1}"><button type="button" class="x" data-act="tk-del" data-i="${i}" data-j="${j}" aria-label="Retirer l’article">${ic('x', 14)}</button></div><input class="split-lbl" data-input="tk-lbl" data-i="${i}" data-j="${j}" value="${esc(l.label)}" placeholder="${j === 0 && b.tkAuto ? 'Le reste du ticket (calculé seul)' : 'Article (facultatif)'}" aria-label="Article ${j + 1}">`).join('')}<div class="head small"><button type="button" class="link" data-act="tk-add" data-i="${i}">+ Article</button><span id="tkSum${i}" class="b ${c}">${txt}</span></div></div>`; };
  const tkAutoFill = (b, i) => { if (!b.tk || !b.tkAuto) return; b.tk[0].amount = Math.max(0, b.amount - b.tk.slice(1).reduce((a, l) => a + (l.amount || 0), 0)); const inp = $(`#buyBox [data-input=tk-amt][data-i="${i}"][data-j="0"]`); if (inp) inp.value = b.tk[0].amount ? amountInput(b.tk[0].amount) : ''; };
  const tkUpd = i => { const b = F.buys[i], el = $('#tkSum' + i); if (!el || !b.tk) return; const [c, txt] = tkStatus(b); el.className = 'b ' + c; el.textContent = txt; };
  const saveBuys = () => {
    readBuyDates();
    const e = sf().elements, lines = F.buys.filter(b => b.amount > 0).map(b => ({ ...b }));
    if (!lines.length) throw Error('Indiquez le montant d’au moins un achat.');
    if (lines.some(b => !validDate(b.date))) throw Error('Indiquez la date de chaque achat.');
    const sum = lines.reduce((a, b) => a + b.amount, 0), total = parseAmount(e.amount.value) || sum;
    if (sum > total) throw Error('Les achats font ' + money(sum) + ', plus que le total de ' + money(total) + '.');
    const D = e.date.value, acc = e.account.value, pay = getPressed('pay'), mainLabel = e.label.value.trim() || 'Débit carte';
    const deferred = isDeferredAcc(accountById(acc)) && pay === 'card', groupId = uid();
    if (sum < total) lines.push({ date: D, label: mainLabel + ' · non détaillé', category: e.category.value || 'Autres', amount: total - sum });
    lines.forEach((b, i) => { if (!b.tkOn || !b.tk) return; b.splits = b.tk.filter(l => l.amount > 0).map(l => ({ label: l.label || l.category, category: l.category, subcategory: '', amount: l.amount }));
      const s2 = b.splits.reduce((a, l) => a + l.amount, 0); if (s2 !== b.amount) throw Error('Achat ' + (i + 1) + (b.label ? ' (' + b.label + ')' : '') + ' : le ticket fait ' + money(s2) + ' au lieu de ' + money(b.amount) + '.'); });
    const out = lines.map(b => { const g = guessCategory(b.label, 'expense'); return buildTx({ type: 'expense', account: acc, date: b.date, amount: b.amount, label: b.label || b.category, category: b.category, splits: b.splits, subcategory: g && g.category === b.category ? g.subcategory : '', payment: pay, dueDate: deferred && b.date <= D ? D : undefined, note: 'Payé par « ' + mainLabel + ' » du ' + dateFR(D), groupId, planned: e.planned.checked }); });
    if (deferred) upsertTx(buildTx({ id: t?.id, type: 'expense', account: acc, date: D, amount: total, label: mainLabel, category: SYSTEM.settlement, payment: 'directDebit', treatment: 'settlement', groupId, importId: t?.importId, bankLabel: t?.bankLabel, note: lines.length + ' achats détaillés', planned: e.planned.checked }));
    else if (t) deleteTx(t.id);
    out.forEach(x => state.transactions.push(x));
    save(); closeSheet(); render(); toast(out.length + ' achat' + (out.length > 1 ? 's' : '') + ' enregistré' + (out.length > 1 ? 's' : ''));
  };
  const applyDict = text => {
    const r = parseSpoken(text, type);
    if (r.type && r.type !== type) { txForm(r.type, { ...opts, autoDict: false, amount: r.amount, label: r.label, category: r.category, subcategory: r.subcategory, payment: r.payment === 'cardNow' && !isDeferredAcc(accountById(val('account'))) ? 'card' : r.payment, date: r.date, dictText: text }); return; }
    const e = sf().elements;
    if (r.amount) e.amount.value = amountInput(r.amount);
    if (r.label) e.label.value = r.label;
    if (r.category) { e.category.value = r.category; e.subcategory.value = r.subcategory || ''; F.touchedCat = true; $('#guessNote').textContent = ''; drawCats(); }
    if (r.date) e.date.value = r.date;
    if (r.payment) { let v = r.payment; if (!sf().querySelector(`[data-group="pay"][data-v="${v}"]`)) v = v === 'cardNow' ? 'card' : v === 'transfer' ? 'directDebit' : v; if (sf().querySelector(`[data-group="pay"][data-v="${v}"]`)) pressed('pay', v); }
    drawPay();
    const miss = [!r.amount && 'le montant', !r.label && 'le libellé'].filter(Boolean);
    $('#dictOut').innerHTML = '« ' + esc(text) + ' »<br>' + (miss.length ? '<b class="neg">Il manque ' + miss.join(' et ') + '.</b>' : 'Vérifiez, puis touchez Enregistrer.');
    if (!r.amount) e.amount.focus();
  };
  const dictFallback = msg => {
    $('#dictBox').innerHTML = `<label class="f">Votre phrase<span class="tiny" style="font-weight:500">${msg || 'Touchez le champ puis le micro 🎤 du clavier, et dites par exemple « 64 euros 30 Intermarché carte ».'}</span><span style="display:flex;gap:8px"><input name="dictText" class="in" placeholder="64,30 Intermarché carte" autocomplete="off"><button type="button" class="btn sm" data-act="dict-fill">Remplir</button></span></label><div id="dictOut" class="tiny" style="text-align:center"></div>`;
    sf().elements.dictText.focus();
  };
  const acts = {
    dict: () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR || window.mbNoSpeech) return dictFallback();
      if (F.rec) { F.rec.stop(); return; }
      let rec; try { rec = new SR(); } catch { window.mbNoSpeech = true; return dictFallback(); }
      F.rec = rec; rec.lang = 'fr-FR'; rec.interimResults = true; rec.maxAlternatives = 1; let final = '';
      const btn = $('#dictBtn'); btn.innerHTML = ic('mic', 18) + ' J’écoute… parlez (touchez pour arrêter)'; btn.style.background = 'var(--coral-l)'; btn.style.borderColor = 'var(--coral)';
      rec.onresult = ev => { let txt = ''; for (const res of ev.results) { txt += res[0].transcript; if (res.isFinal) final = txt; } $('#dictOut').textContent = '« ' + txt + ' »'; };
      rec.onerror = ev => { if (['not-allowed', 'service-not-allowed', 'audio-capture', 'network', 'language-not-supported'].includes(ev.error)) { window.mbNoSpeech = true; F.rec = null; dictFallback(ev.error === 'not-allowed' ? 'Le micro est refusé pour ce site. Utilisez le micro 🎤 du clavier dans ce champ :' : 'La dictée directe n’est pas disponible ici. Utilisez le micro 🎤 du clavier dans ce champ :'); } else if (ev.error === 'no-speech') toast('Je n’ai rien entendu. Réessayez.'); };
      rec.onend = () => { F.rec = null; const b = $('#dictBtn'); if (b) { b.innerHTML = ic('mic', 18) + ' Dicter l’opération'; b.style.background = ''; b.style.borderColor = ''; } if (final.trim()) applyDict(final.trim()); };
      try { rec.start(); } catch { F.rec = null; window.mbNoSpeech = true; dictFallback(); }
    },
    'dict-fill': () => { const v = val('dictText').trim(); if (v) applyDict(v); },
    'open-sched': () => scheduleForm(srcSched),
    'switch-type': b => { const cur = { amount: parseAmount(val('amount')), label: val('label') }; txForm(b.dataset.v, { ...opts, amount: cur.amount || undefined, label: cur.label }); },
    'pick-cat': b => { sf().elements.category.value = b.dataset.v; sf().elements.subcategory.value = ''; $('#guessNote').textContent = ''; drawCats(); },
    'all-cats': () => acts['cat-open'](),
    'cat-open': () => catPicker({ type, cat: val('category'), sub: val('subcategory'), onPick: (c, s) => { F.touchedCat = true; const e = sf().elements; e.category.value = c; e.subcategory.value = s; const gn = $('#guessNote'); if (gn) gn.textContent = ''; drawCats(); sf().dataset.dirty = '1'; } }),
    'pick-sub': b => { const cur = val('subcategory'); sf().elements.subcategory.value = cur === b.dataset.v ? '' : b.dataset.v; drawCats(); },
    qdate: b => { const x = new Date(); x.setDate(x.getDate() - Number(b.dataset.d)); const d = x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); const e = sf().elements; e.date.value = d; const dv = sf().querySelector('[data-act="pick-date"][data-name="date"] .dv'); if (dv) dv.textContent = pickLabel(d, 'date'); e.date.dispatchEvent(new Event('change', { bubbles: true })); },
    'buy-tk': b => { readBuyDates(); const x = F.buys[Number(b.dataset.i)]; x.tkOn = !x.tkOn; if (x.tkOn && !x.tk) { x.tk = [{ category: x.category, amount: x.amount, label: '' }, { category: 'Entretien de la maison', amount: 0, label: '' }]; x.tkAuto = true; } drawBuys(); },
    'tk-add': b => { readBuyDates(); F.buys[Number(b.dataset.i)].tk.push({ category: 'Autres', amount: 0, label: '' }); drawBuys(); },
    'tk-del': b => { readBuyDates(); const x = F.buys[Number(b.dataset.i)]; x.tk.splice(Number(b.dataset.j), 1); if (!x.tk.length) { x.tk = null; x.tkOn = false; } drawBuys(); },
    'draft-resume': () => { const d = txDraft; setDraft(null); txForm(d.type, { ...opts, draft: d }); },
    'draft-drop': () => { setDraft(null); const a = sf().querySelector('[data-act=draft-resume]')?.closest('.alert'); if (a) a.remove(); toast('Brouillon effacé'); },
    'buy-add': () => { readBuyDates(); const last = F.buys[F.buys.length - 1]; F.buys.push({ date: last?.date || today(), label: '', category: 'Alimentation', amount: 0 }); drawBuys(); },
    'buy-del': b => { readBuyDates(); F.buys.splice(Number(b.dataset.i), 1); if (!F.buys.length) sf().elements.buys.checked = false; drawBuys(); },
    'nx-pay': () => { const c = sf().elements.nx; if (!c) return; c.checked = !c.checked; c.dispatchEvent(new Event('change', { bubbles: true })); if (c.checked) $('#nxBox')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); },
    'rep-every': b => { F.repEvery = Number(b.dataset.v); F.repTouched = true; drawRep(); },
    'nx-next': b => { F.nxNext = b.dataset.v; sf().querySelectorAll('[data-act=nx-next]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === F.nxNext))); const tip = $('#nxNextTip'); if (tip) tip.textContent = F.nxNext === 'card' ? 'Chaque paiement passe sur la carte : avec une carte différée, il est compté au débit de la carte, le mois suivant.' : 'Chaque paiement est prélevé directement sur le compte, à sa date.'; },
    'nx-via': b => { F.nxVia = F.nxVia === b.dataset.v ? '' : b.dataset.v; const o = sf().elements.nxViaOther; if (o) o.value = ''; sf().querySelectorAll('[data-act=nx-via]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === F.nxVia))); },
    'lbl-pick': b => { const el = sf().elements.label; el.value = b.dataset.v; el.dispatchEvent(new Event('input', { bubbles: true })); $('#lblSug').innerHTML = ''; },
    'tk-paste': () => { F.tkPaste = !F.tkPaste; drawSplits(); setTimeout(() => sf().elements.tkText?.focus(), 50); },
    'tk-parse': () => applyTicket(parseTicketText(sf().elements.tkText?.value || ''), 'dans le texte'),
    'tk-group': () => { const m = new Map(); for (const l of F.splits) { const e = m.get(l.category); if (e) { e.amount += l.amount; e.n++; } else m.set(l.category, { ...l, n: 1 }); } F.splits = [...m.values()].map(e => ({ label: e.n > 1 ? e.n + ' articles' : e.label, category: e.category, subcategory: '', amount: e.amount })); F.tkMsg = ''; drawSplits(); },
    'split-add': () => { F.splits.push({ label: '', category: 'Autres', subcategory: '', amount: 0 }); drawSplits(); },
    'split-del': b => { F.splits.splice(Number(b.dataset.i), 1); if (!F.splits.length) sf().elements.split.checked = false; drawSplits(); },
    save: () => {
      try {
        if (sf().elements.buys?.checked) return saveBuys();
        if (sf().elements.nx?.checked) return saveNx();
        if (sf().elements.storeLearn?.checked) learnStore(sf().elements.store.value, storeLearnWord(sf().elements.label.value, sf().elements.note.value));
        const e = sf().elements;
        if (!e.category.value) { const g = guessCategory(e.label.value, type); e.category.value = g?.category || 'Autres'; }
        const f = { id: t?.id, type, gross: e.gross && $('#rentBox').style.display !== 'none' ? e.gross.value : '', account: e.account.value, date: e.date.value, amount: e.amount.value, label: e.label.value, category: e.category.value, subcategory: e.subcategory.value, note: e.note.value, store: (e.store?.value || '').trim(), payment: getPressed('pay'), dueDate: getPressed('pay') === 'card' && e.dueSel ? e.dueSel.value : '', planned: e.planned.checked, budgetMonth: e.nextMonth.checked ? addMonths(e.date.value.slice(0, 7), 1) : '' };
        if (F.splits && e.split?.checked) f.splits = F.splits.filter(l => l.amount > 0).map(l => ({ label: l.label || l.category, category: l.category, subcategory: l.subcategory || '', amount: l.amount }));
        if (t) for (const k of ['recurringId', 'recurringDate', 'importId', 'groupId', 'treatment', 'transferId', 'chequeNumber', 'bankLabel']) if (t[k]) f[k] = t[k];
        if (t?.payment === 'deferred' && f.payment === 'card' && t.account === f.account && t.date === f.date && !f.dueDate) f.dueDate = t.dueDate;
        if (f.gross && parseAmount(f.gross) && parseAmount(f.gross) <= parseAmount(f.amount)) throw Error('Le prix payé par le client doit être supérieur à la somme reçue (ou laissez-le vide).');
        const n = buildTx(f);
        if (t?.transferId) { const others = state.transactions.filter(x => x.transferId === t.transferId && x.id !== t.id); if (others.some(o => o.account === n.account)) throw Error('Les deux côtés d’un virement doivent être sur deux comptes différents.'); for (const o of others) { o.amount = n.amount; o.date = n.date; o.label = n.label; } }
        upsertTx(n); if (!t && opts.onSaved) opts.onSaved(n);
        if (e.repeat?.checked && parseInt(e.repN?.value, 10) === 1) e.repeat.checked = false;
        const genericLbl = !labelKey(n.label) && n.subcategory;
        if (e.repeat?.checked && !sameSched()) state.schedules.push({ id: uid(), label: genericLbl ? n.subcategory : n.label, ...(n.importId || genericLbl ? { match: n.bankLabel || n.label } : {}), amount: n.amount, type: n.type, account: n.account, category: n.category, subcategory: n.subcategory || '', payment: n.payment === 'deferred' ? 'card' : n.payment, day: Number(n.date.slice(8)), every: F.repEvery || 1, start: addMonths(n.date.slice(0, 7), F.repEvery || 1), end: (() => { const k = parseInt(e.repN?.value, 10); return k >= 2 ? addMonths(n.date.slice(0, 7), (k - 1) * (F.repEvery || 1)) : ''; })(), nextMonthBudget: !!n.budgetMonth, skip: [] });
        const c = catByName(n.category); if (n.subcategory && c && !c.subs.includes(n.subcategory)) c.subs.push(n.subcategory);
        save(); closeSheet(); render(); toast(isEdit ? 'Modifié' : (n.type === 'income' ? 'Revenu' : 'Dépense') + ' enregistré' + (n.type === 'income' ? '' : 'e') + (n.payment === 'deferred' ? ' · débit le ' + dateFR(n.dueDate).slice(0, 5) : ''));
      } catch (err) { alert(err.message); }
    },
    'to-transfer': () => { try { const r = convertToTransfer(t, sf().elements.xferAcc.value); save(); closeSheet(); render(); toast(r === 'linked' ? 'Virement relié à l’autre compte' : 'Changé en virement entre mes comptes'); } catch (err) { alert(err.message); } },
    del: () => { if (!confirm('Supprimer « ' + t.label + ' » ?' + (t.transferId ? '\nLes deux côtés du virement seront supprimés.' : ''))) return; deleteTx(t.id); save(); closeSheet(); render(); toast('Supprimé'); }
  };
  const saves0 = saveCount;
  const onClose = () => {
    if (isEdit || saveCount !== saves0 || !sf()) return;
    readBuyDates(); const e = sf().elements;
    const has = e.amount.value.trim() || e.label.value.trim() || (F.buys || []).some(b => b.amount || b.label) || (F.splits || []).some(l => l.label);
    if (!has) return;
    setDraft({ type, at: Date.now(), amount: e.amount.value, label: e.label.value, category: e.category.value, subcategory: e.subcategory.value, note: e.note.value, account: e.account.value, date: e.date.value, pay: getPressed('pay'), splitOn: !!e.split?.checked, buysOn: !!e.buys?.checked, splits: F.splits, buys: F.buys, autoFirst: F.autoFirst, amtAuto: F.amtAuto });
    toast('Saisie gardée en brouillon');
  };
  openSheet(title, body, foot, acts, { focus: isEdit || opts.draft ? null : '[name=amount]', onClose });
  if (opts.draft) { const d = opts.draft, e = sf().elements;
    for (const k of ['amount', 'label', 'category', 'subcategory', 'note', 'account', 'date']) if (e[k] && d[k] != null) e[k].value = d[k];
    const db = e.date && sf().querySelector(`[data-act="pick-date"][data-name="date"]`); if (db) db.querySelector(".dv").textContent = pickLabel(d.date, "date");
    if (d.pay) pressed('pay', d.pay);
    F.splits = d.splits || null; F.buys = d.buys || null; if (d.autoFirst === false) F.autoFirst = false; F.amtAuto = d.amtAuto;
    if (e.split) e.split.checked = !!d.splitOn; if (e.buys) e.buys.checked = !!d.buysOn;
    if (d.buysOn) { const dt = sf().querySelector('details.more'); if (dt) dt.open = true; }
    sf().dataset.dirty = '1'; }
  const drawStoreLearn = () => { const box = $('#storeLearn'); if (!box) return; const e = sf().elements, st = (e.store?.value || '').trim(), w = storeLearnWord(e.label.value, e.note.value), cur = storeGuess({ label: e.label.value, note: e.note.value });
    const on = !!(st && w && norm(cur) !== norm(st)); box.style.display = on ? '' : 'none'; if (on) { $('#slw').textContent = w; $('#sln').textContent = st; } else e.storeLearn.checked = false; };
  { const drawDup = () => { const b = $('#dupBox'); if (b) b.innerHTML = dupHint(type, parseAmount(val('amount')) || 0, val('date'), val('account') || acc, t?.id); };
    sf().addEventListener('input', drawDup); sf().addEventListener('change', drawDup); setTimeout(drawDup, 0); }
  sheet.inputs = {
    store: () => drawStoreLearn(),
    note: () => drawStoreLearn(),
    label: () => { drawSug(); drawStoreLearn(); if (!t && !F.touchedCat) { const g = guessCategory(val('label'), type, parseAmount(val('amount')) || 0); if (g && g.category !== val('category')) { sf().elements.category.value = g.category; sf().elements.subcategory.value = g.subcategory; $('#guessNote').textContent = g.rule ? '· règle automatique' : g.sameAmount ? '· même libellé et même montant qu’avant' : '· devinée d’après « ' + val('label') + ' »'; drawCats(); } else drawRule(); } else drawRule(); },
    gross: () => drawRent(),
    nxPer: () => updNx(),
    nxViaOther: el => { if (el.value.trim()) { F.nxVia = el.value.trim(); sf().querySelectorAll('[data-act=nx-via]').forEach(x => x.setAttribute('aria-pressed', 'false')); } },
    'nx-amt': el => { const top = sf().elements.amount; if (F.nxTopAuto === undefined || !F.nxRows) F.nxTopAuto = !(parseAmount(top.value) > 0) || F.nxTopAuto === true;
      const R = nxOwn(); R[Number(el.dataset.i)].amount = parseAmount(el.value) || 0;
      if (F.nxTopAuto) { const sum = R.reduce((a, x) => a + (x.amount || 0), 0); top.value = sum ? amountInput(sum) : ''; }
      nxSum(); },
    repMode: () => drawRep(),
    repEnd: () => drawRep(),
    nxOther: el => { const k = Number(el.value); if (k >= 2 && k <= 120) { F.nx = k; sf().querySelectorAll('[data-group=nxm]').forEach(x => x.setAttribute('aria-pressed', 'false')); updNx(); } },
    amount: () => { F.nxTopAuto = false; drawRent(); updNx(); if (F.buys) F.amtAuto = !(parseAmount(val('amount')) > 0); updBuySum(); if (F.splits) { if (F.autoFirst !== false) F.splits[0].amount = Math.max(0, (parseAmount(val('amount')) || 0) - F.splits.slice(1).reduce((a, l) => a + (l.amount || 0), 0)); drawSplits(); } },
    'split-lbl': el => { F.splits[Number(el.dataset.i)].label = el.value; },
    'buy-amt': el => { const i = Number(el.dataset.i), b = F.buys[i]; b.amount = parseAmount(el.value) || 0; updBuySum(); tkAutoFill(b, i); tkUpd(i); },
    'tk-amt': el => { const i = Number(el.dataset.i), j = Number(el.dataset.j), b = F.buys[i]; b.tk[j].amount = parseAmount(el.value) || 0; if (j === 0) b.tkAuto = false; else tkAutoFill(b, i); tkUpd(i); },
    'tk-lbl': el => { F.buys[Number(el.dataset.i)].tk[Number(el.dataset.j)].label = el.value; },
    'buy-lbl': el => { const b = F.buys[Number(el.dataset.i)]; b.label = el.value; if (!b.touched) { const g = guessCategory(el.value, 'expense'); if (g) { b.category = g.category; const sel = $(`#buyBox [data-change=buy-cat][data-i="${el.dataset.i}"]`); if (sel) sel.value = g.category; } } },
    'split-amt': el => { const i = Number(el.dataset.i); F.splits[i].amount = parseAmount(el.value) || 0; if (i === 0) F.autoFirst = false; else if (F.autoFirst !== false) { const tot0 = parseAmount(val('amount')) || 0, rest = tot0 - F.splits.slice(1).reduce((a, l) => a + (l.amount || 0), 0); F.splits[0].amount = Math.max(0, rest); const f0 = sf().querySelector('[data-input="split-amt"][data-i="0"]'); if (f0) f0.value = rest > 0 ? amountInput(rest) : ''; } const s = F.splits.reduce((a, l) => a + l.amount, 0), tot = parseAmount(val('amount')) || 0; const span = $('#splitBox .head span'); if (span) { span.className = s === tot ? 'pos b' : 'neg b'; span.textContent = s === tot ? 'Total juste ✓' : 'Reste ' + money(tot - s); } }
  };
  sheet.changes = {
    'pick-cat-sel': el => { if (!el.value) return; F.touchedCat = true; sf().elements.category.value = el.value; sf().elements.subcategory.value = ''; drawCats(); },
    'tk-img': el => { const f = el.files?.[0]; el.value = ''; if (f) tkRun(p => ticketFromImage(f, p), 'de l’image'); },
    'tk-pdf': el => { const f = el.files?.[0]; el.value = ''; if (f) tkRun(p => ticketFromPDF(f, p), 'du PDF'); },
    'due-sel': el => { F.due = el.value; },
    'split-cat': el => { F.splits[Number(el.dataset.i)].category = el.value; },
    'tk-cat': el => { F.buys[Number(el.dataset.i)].tk[Number(el.dataset.j)].category = el.value; },
    'buy-cat': el => { const b = F.buys[Number(el.dataset.i)]; b.category = el.value; b.touched = true; },
    any: el => { if (/^nd\d+$/.test(el.name || '')) { nxOwn()[Number(el.name.slice(2))].date = el.value; nxSum(); return; }
      if (el.name === 'date') F.dateTouched = true;
      if (/^bd\d+$/.test(el.name || '')) drawBuys();
      if (['account', 'date'].includes(el.name)) { drawPay(); if (F.buys) drawBuys(); }
      if (el.name === 'repeat') F.repTouched = true;
      if (el.name === 'repeat' || el.name === 'repMode' || el.name === 'repEnd' || el.name === 'date') drawRep();
      if (el.name === 'amount' || el.name === 'account') syncRep();
      if (el.name === 'nx') { if (el.checked) { if (sf().elements.split) { sf().elements.split.checked = false; drawSplits(); } if (sf().elements.buys) { sf().elements.buys.checked = false; drawBuys(); } } drawNx(); }
      if (el.name === 'date') updNx();
      if (el.name === 'split') { if (el.checked && sf().elements.buys) { sf().elements.buys.checked = false; drawBuys(); } drawSplits(); }
      if (el.name === 'buys') { if (el.checked) { sf().elements.split.checked = false; drawSplits(); 
        if (isDeferredAcc(accountById(val('account'))) && getPressed('pay') !== 'card') { sf().querySelectorAll('[data-group="pay"]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === 'card'))); drawPay(); } } drawBuys(); } }
  };
  /* Espèces → compte Espèces (créé si besoin) ; autres moyens de paiement → compte en banque */
  const bankAcc = () => { const d = accountById(state.settings.defaultAccount); return d && !d.archived && d.type !== 'especes' ? d.id : activeAccounts().find(x => x.type !== 'especes')?.id; };
  const cashAcc = () => { let ca = activeAccounts().find(x => x.type === 'especes'); if (!ca) { ca = makeAccount({ name: 'Espèces', type: 'especes', card: 'aucune', opening: '0', start: (val('date') || today()).slice(0, 8) + '01' }); state.accounts.push(ca); save(); toast('Compte « Espèces » créé (porte-monnaie)'); } return ca; };
  sheet.afterPress = g => { if (g === 'nxn') { const v = getPressed('nxn'); if (v === 'more') { F.nxMore = true; if (F.nx <= 4) F.nx = 10; } else { F.nxMore = false; F.nx = Number(v); } drawNx(); return; }
    if (g === 'nxm') { F.nx = Number(getPressed('nxm')); drawNx(); return; }
    if (g !== 'pay') return; const e = sf().elements, cur = accountById(e.account.value);
    if (getPressed('pay') === 'cash') { if (cur?.type !== 'especes') { const ca = cashAcc(); e.account.innerHTML = accOptions(ca.id); e.account.value = ca.id; } }
    else if (cur?.type === 'especes') { const b = bankAcc(); if (b) e.account.value = b; }
    drawPay(); };
  acts['cash-rendu'] = () => { const e = sf().elements, a = accountById(val('account'));
    const pre = { label: e.label.value.trim(), amount: parseAmount(val('amount')) || 0, category: val('category'), subcategory: val('subcategory'), date: val('date') || today(), store: e.store?.value.trim() || opts.store || '',
      note: e.note?.value || opts.note || '', splits: e.split?.checked && F.splits?.length ? F.splits.map(l => ({ ...l })) : null, onSaved: opts.onSaved };
    closeSheet(); cashMoveSheet('out', a?.id, pre); };
  acts['use-cash'] = () => { let ca = activeAccounts().find(x => x.type === 'especes');
    if (!ca) { ca = makeAccount({ name: 'Espèces', type: 'especes', card: 'aucune', opening: '0', start: (val('date') || today()).slice(0, 8) + '01' }); state.accounts.push(ca); save(); toast('Compte « Espèces » créé (porte-monnaie)'); }
    const e = sf().elements; e.account.innerHTML = accOptions(ca.id); e.account.value = ca.id; drawPay(); };
  const orig = acts['pick-cat']; acts['pick-cat'] = b => { F.touchedCat = true; orig(b); };
  const origSave = acts.save; acts.save = () => { const e = sf().elements, mk = e.mkrule?.checked, lbl = e.label.value, c = e.category.value, sc = e.subcategory.value, n0 = saveCount, ms = e.mksame?.checked ? memes() : null;
    const rp = ruleProposal(lbl, parseAmount(e.amount.value) || 0);
    origSave();
    if (ms && saveCount !== n0 && c && c !== TODO_CAT && (ms.tx.length || ms.sc.length)) { ms.tx.forEach(x => { x.category = c; x.subcategory = sc || ''; }); ms.sc.forEach(x => { x.category = c; x.subcategory = sc || ''; }); save(); render();
      toast([ms.tx.length ? ms.tx.length + ' autre' + (ms.tx.length > 1 ? 's' : '') + ' opération' + (ms.tx.length > 1 ? 's' : '') : '', ms.sc.length ? (ms.sc.length > 1 ? ms.sc.length + ' échéances' : 'l’échéance') : ''].filter(Boolean).join(' et ') + ' aussi reclassée' + (ms.tx.length + ms.sc.length > 1 ? 's' : '') + ' en ' + c + (sc ? ' › ' + sc : '')); }
    if (mk && saveCount !== n0 && c && c !== TODO_CAT && rp) { addRule(rp.match, c, sc, type, rp.amount); save(); toast('Règle créée : ' + ruleProposalText(rp) + ' → ' + c); } };
  sheet.onClose = () => { try { F.rec?.abort(); } catch {} onClose(); };
  drawCats(); drawPay(); drawSplits(); drawBuys();
  if (opts.autoDict) acts.dict();
}

/* Revenu bungalow : la somme réellement reçue = le revenu ; le prix client (facultatif) donne la commission */
function rentRecap(net, gross, ch) {
  if (!gross) return `<span class="tiny">Facultatif. Indiquez-le pour connaître la commission ${esc(ch)}.</span>`;
  if (gross <= net) return `<span class="tiny neg">Le prix client doit être supérieur à la somme reçue.</span>`;
  const c = gross - net; return `<span class="b">Commission ${esc(ch)} : ${money(c)}</span> <span class="tiny">(${(Math.round(c / gross * 1000) / 10).toLocaleString('fr-FR')} % du prix client) · déjà déduite du virement</span>`;
}
function bungalowForm() {
  const acc = formAcc();
  const body = `<fieldset><legend>Canal de réservation</legend><div class="seg light">${CHANNELS.map((c, i) => `<button type="button" data-group="chan" data-v="${c}" aria-pressed="${i === 2}">${c === 'Location en direct' ? 'En direct' : c}</button>`).join('')}</div></fieldset>
  <label class="f">Somme réellement reçue sur le compte<input name="net" inputmode="decimal" placeholder="0,00 €" style="font:700 22px Outfit,sans-serif;color:var(--pos);height:54px"></label>
  <div id="grossBox"><label class="f">Prix payé par le client (facultatif)<input name="gross" inputmode="decimal" placeholder="0,00 €"></label><div id="comNote" style="margin-top:6px"></div></div>
  <div class="grid2">${dateField('paid', today(), 'date', 'Reçu le')}<span></span></div>
  <div class="grid2">${dateField('from', '', 'date', 'Arrivée', true)}${dateField('to', '', 'date', 'Départ', true)}</div><div class="tiny" id="nights" style="margin-top:-8px"></div>
  <details class="more"><summary><span>${esc(accName(acc))} <span class="link">Changer, note</span></span>${ic('down', 18)}</summary><div><label class="f">Compte<select name="account">${accOptions(acc)}</select></label><label class="f">Note<input name="note" placeholder="Ex. réservation M. …"></label></div></details>`;
  const upd = () => {
    const ch = getPressed('chan'), direct = ch === 'Location en direct', net = parseAmount(val('net')) || 0, g = parseAmount(val('gross')) || 0;
    $('#grossBox').style.display = direct ? 'none' : '';
    $('#comNote').innerHTML = direct ? '' : rentRecap(net, g, ch);
    const n = val('to') && val('from') ? Math.round((new Date(val('to')) - new Date(val('from'))) / 864e5) : 0;
    $('#nights').textContent = n > 0 ? n + ' nuit' + (n > 1 ? 's' : '') : '';
  };
  openSheet('Revenu bungalow', body, `<button class="btn full" data-act="save">Enregistrer le séjour</button>`, {
    save: () => {
      try {
        const ch = getPressed('chan'), direct = ch === 'Location en direct', net = parseAmount(val('net')), g = direct ? 0 : (parseAmount(val('gross')) || 0);
        if (!net || net <= 0) throw Error('Indiquez la somme réellement reçue sur le compte.');
        if (g && g <= net) throw Error('Le prix payé par le client doit être supérieur à la somme reçue (ou laissez-le vide).');
        const n = val('to') && val('from') ? Math.round((new Date(val('to')) - new Date(val('from'))) / 864e5) : 0;
        const date = val('paid') || today(), label = (direct ? 'Location directe' : ch) + (n > 0 ? ' · séjour ' + n + ' nuit' + (n > 1 ? 's' : '') : '') + (val('from') ? ' du ' + dateFR(val('from')).slice(0, 5) : '');
        state.transactions.push(buildTx({ type: 'income', account: val('account'), date, amount: net, gross: g, label, category: 'Bungalow · Revenus', subcategory: ch, payment: 'transfer', note: val('note') }));
        save(); closeSheet(); render(); toast('Séjour enregistré · ' + money(net) + (g ? ' · commission ' + money(g - net) : ''));
      } catch (e) { alert(e.message); }
    }
  });
  sheet.inputs = { net: upd, gross: upd };
  sheet.changes = { any: upd };
  sheet.afterPress = upd;
  upd();
}

/* ---------- Prêts et crédits ---------- */
const lbar = p => p == null ? '' : `<span class="lbar" aria-hidden="true"><i style="width:${p}%"></i></span>`;
function loanSub(l, i) {
  if (l.closed && !i.done) return 'Solde prévu le ' + dateFR(l.closed).slice(0, 5) + ' · ' + esc(accName(l.account));
  if (l.closed) return 'Soldé le ' + dateFR(l.closed);
  if (l.kind === 'split') return (loanSched(l)?.splitN || l.n) + 'X · fin ' + (i.end ? dateFR(i.end) : '?') + (showAccounts() ? ' · ' + esc(accName(l.account)) : '');
  return (i.n ? i.n + ' mensualité' + (i.n > 1 ? 's' : '') + ' de ' + money(i.monthly) : 'Mensualité à relier') + (i.end ? ' · fin ' + esc(monthLabel(i.end).toLowerCase()) : '');
}
function loanRow(l, i) {
  const right = l.kind === 'split' && i.n ? 'reste ' + i.n + ' × ' + money(i.monthly) : i.done ? 'soldé' : 'restant dû';
  return `<button class="row-item loan-row" data-act="loan" data-id="${esc(l.id)}"><span class="ico">${ic(l.kind === 'split' ? 'card' : 'bank', 20)}</span><span class="grow"><span class="t" style="display:block">${esc(l.name)}</span><span class="s" style="display:block">${loanSub(l, i)}</span></span><span class="amt ${i.rem ? 'neg' : ''}" style="text-align:right">${money(i.rem)}<span class="tiny" style="display:block;font-weight:500">${right}</span></span>${i.done ? '' : lbar(i.pct)}</button>`;
}
function loansHTML() {
  const L = (state.loans || []).map(l => ({ l, i: loanInfo(l) })), act = L.filter(x => !x.i.done);
  const loans = act.filter(x => !x.l.kind || x.l.kind === 'loan'), splits = act.filter(x => x.l.kind === 'split'), debts = act.filter(x => x.l.kind === 'debt'), ended = L.filter(x => x.i.done);
  if (!L.length) return '';
  const sum = a => a.reduce((t, x) => t + x.i.rem, 0); let h = '';
  if (loans.length) h += `<section class="card list"><div class="head"><h2>Prêts et crédits</h2><span class="b neg">${moneyR(sum(loans))}</span></div>${loans.map(x => loanRow(x.l, x.i)).join('')}</section>`;
  if (splits.length) h += `<section class="card list"><div class="head"><h2>Achats en plusieurs fois</h2><span class="b neg">${moneyR(sum(splits))}</span></div>${splits.map(x => loanRow(x.l, x.i)).join('')}</section>`;
  if (debts.length) h += `<section class="card list"><div class="head"><h2>Autres dettes</h2><span class="b neg">${moneyR(sum(debts))}</span></div>${debts.map(x => debtRow(x.l, x.i)).join('')}</section>`;
  const own = act.filter(x => x.l.kind !== 'owed');
  if (own.length) h += `<section class="card head" style="padding:14px 16px"><span class="b">Total des dettes</span><span class="b neg num">${money(sum(own))}</span></section><button class="btn ghost full" data-act="page" data-page="debts">Voir « Mes dettes » et mon plan ›</button><p class="tiny" style="margin:-4px 0 0;text-align:center">Affiché à part : ne diminue pas vos avoirs. Seules les mensualités payées comptent dans le budget du mois.</p>`;
  if (ended.length) h += `<details class="card more"><summary>Crédits terminés (${ended.length}) ${ic('down', 18)}</summary><div>${ended.map(x => loanRow(x.l, x.i)).join('')}</div></details>`;
  return h;
}
function loanSheet(l) {
  const i = loanInfo(l), s = loanSched(l), split = l.kind === 'split';
  const kv = (k, v) => `<div><div class="tiny">${k}</div><div class="b">${v}</div></div>`;
  let h = `<section class="card" style="background:var(--bg)"><div class="tiny">${i.done ? 'Soldé' : 'Restant dû · au ' + dateFR(today()).slice(0, 5)}</div><div class="big num neg">${money(i.rem)}</div>${i.done ? '' : lbar(i.pct)}
    <div class="grid2" style="margin-top:12px">${split ? kv('Prix total', money(l.total)) + kv('Paiements', (s?.splitN || l.n) + 'X') + kv('Dernier paiement', i.end ? dateFR(i.end) : '—') + kv('Paiements restants', i.n)
      : kv('Montant emprunté', l.borrowed ? money(l.borrowed) : '—') + kv('Mensualité', i.monthly ? money(i.monthly) : '—') + kv('Fin prévue', i.end ? esc(monthLabel(i.end)) : '—') + kv('Mensualités restantes', i.done ? 0 : i.n)}</div>
    <div class="tiny" style="margin-top:10px">Payé depuis ${esc(accName(l.account))}${s ? ' · échéance « ' + esc(s.label) + ' » ' + esc(daysLabel(s)) : ''}${l.closed ? ' · solde du ' + dateFR(l.closed) + ' : ' + money(l.closeAmount || 0) : ''}</div></section>`;
  if (split && s?.custom?.length) h += `<section class="card list">${s.custom.map((x, k) => `<div class="row-item" style="cursor:default"><span class="grow"><span class="t" style="display:block">${k + 1}/${s.splitN} · ${dateFR(x.date)}</span><span class="s" style="display:block">${isDone(s, x.date) ? '✓ Payé' : 'À venir'}</span></span><span class="amt neg">−${money(x.amount)}</span></div>`).join('')}</section>`;
  else if (s) { const paid = state.transactions.filter(t => t.recurringId === s.id && !isPlanned(t)).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4); if (paid.length) h += `<section class="card list"><div class="head"><h2>Dernières mensualités</h2></div>${paid.map(t => txRow(t, true)).join('')}</section>`; }
  if (!split && !l.closed) h += `<p class="tiny" style="margin:0">Le restant dû baisse à chaque mensualité payée (intérêts compris : c’est une estimation). Corrigez-le avec votre relevé dans « Modifier ».</p>`;
  const foot = `${l.closed ? '' : `<button class="btn full" data-act="loan-close">Solder ${split ? 'le reste' : 'le crédit'}</button>`}<button class="btn ghost" data-act="loan-edit">${ic('edit', 18)} Modifier</button>`;
  openSheet(l.name, h, foot, { 'loan-close': () => loanCloseSheet(l), 'loan-edit': () => loanForm(l) });
}
function loanCloseSheet(l) {
  const i = loanInfo(l);
  const body = `<label style="display:flex;flex-direction:column;align-items:center"><span class="label">Montant du remboursement</span><input name="amount" class="amount-in" inputmode="decimal" value="${amountInput(i.rem)}"></label><p class="tiny" style="margin:-6px 0 0;text-align:center">Proposé : ${l.kind === 'split' ? 'le reste à payer' : 'le capital restant dû'} · modifiable (frais éventuels)</p>
  <div class="grid2"><label class="f">Payé depuis<select name="account">${accOptions(l.account)}</select></label>${dateField('date', today(), 'date', 'Date')}</div>
  <div class="kvbox" style="padding:12px 14px;font-size:14px;line-height:1.5"><b>Ce qui se passera :</b><br>✓ Une opération « Solde ${esc(l.name)} » sur le compte choisi (prévue si la date est à venir)<br>✓ ${esc(l.name)} : marqué « Soldé »<br>✓ Les ${l.kind === 'split' ? 'paiements' : 'mensualités'} suivant${l.kind === 'split' ? 's' : 'es'} sont arrêté${l.kind === 'split' ? 's' : 'es'} dans les Échéances</div>
  <label class="toggle"><input type="checkbox" name="inBudget"> <span>Compter dans les dépenses du mois <span class="tiny">· sinon « Hors budget » : remboursement de dette</span></span></label>`;
  openSheet('Solder « ' + l.name + ' »', body, `<button class="btn full" data-act="save">Solder</button>`, {
    save: () => { try {
      const e = sf().elements, amount = parseAmount(e.amount.value);
      if (!amount || amount <= 0) throw Error('Indiquez le montant du remboursement.');
      const t = closeLoan(l, { amount, date: e.date.value || today(), account: e.account.value, inBudget: e.inBudget.checked });
      save(); closeSheet(); render(); toast(l.name + ' soldé' + (isPlanned(t) ? ' · prévu le ' + dateFR(t.date).slice(0, 5) : ''));
    } catch (err) { alert(err.message); } }
  });
}
function loanForm(l) {
  const isEdit = !!l, split = l?.kind === 'split', s = l ? loanSched(l) : null, i = l ? loanInfo(l) : null;
  const free = state.schedules.filter(x => x.type === 'expense' && !x.custom?.length && !(state.loans || []).some(y => y.schedId === x.id && y !== l)).sort((a, b) => (b.category === 'Crédits') - (a.category === 'Crédits'));
  let body = `<label class="f">Nom<input name="name" value="${esc(l?.name || '')}" placeholder="Ex. Prêt bancaire, Crédit voiture, Prêt travaux"></label>`;
  if (!split) {
    body += `<label class="f">Payé depuis<select name="account">${accOptions(l?.account || formAcc())}</select></label>
    <label class="f">Mensualité<select name="sched"><option value="">Nouvelle échéance (je saisis la mensualité)</option>${free.map(x => `<option value="${esc(x.id)}" ${s?.id === x.id ? 'selected' : ''}>Échéance « ${esc(x.label)} » · ${money(x.amount)} ${esc(daysLabel(x))}</option>`).join('')}</select></label>
    <div class="grid2" id="newSched"><label class="f">Montant de la mensualité<input name="monthly" inputmode="decimal" placeholder="0,00 €" value="${s ? amountInput(s.amount) : ''}"></label><label class="f">Prélevée le<input name="day" inputmode="numeric" placeholder="Ex. 5" value="${s ? schedDays(s)[0] : ''}"></label></div>
    <label class="f">Capital restant dû aujourd’hui<input name="remaining" inputmode="decimal" placeholder="Voir votre relevé de prêt" value="${i && !l.closed ? amountInput(i.rem) : ''}"></label>
    <div class="grid2">${dateField('end', l?.end || '', 'month', 'Fin du crédit', true)}<label class="f">Montant emprunté<input name="borrowed" inputmode="decimal" placeholder="Facultatif" value="${l?.borrowed ? amountInput(l.borrowed) : ''}"></label></div>
    <p class="tiny" style="margin:0">Seule la mensualité compte dans le budget du mois. Le prêt est affiché à part dans Mes comptes et ne diminue pas vos avoirs.</p>`;
  } else body += `<p class="tiny" style="margin:0">Le nouveau nom s’applique aussi aux paiements à venir. Montants et dates : modifiables dans l’échéance (Échéances › « ${esc(s?.label || l.name)} »).</p>`;
  const foot = (isEdit ? `<button class="btn danger" data-act="del" aria-label="Supprimer">${ic('trash', 18)}</button>` : '') + `<button class="btn full" data-act="save">${isEdit ? 'Enregistrer' : 'Ajouter le prêt'}</button>`;
  openSheet(isEdit ? 'Modifier « ' + l.name + ' »' : 'Nouveau prêt ou crédit', body, foot, {
    save: () => { try {
      const e = sf().elements, name = e.name.value.trim(); if (!name) throw Error('Indiquez un nom.');
      if (split) { l.name = name; if (s) s.label = name; save(); closeSheet(); render(); toast('Modifié'); return; }
      const remaining = parseAmount(e.remaining.value); if (!(remaining >= 0) || e.remaining.value.trim() === '') throw Error('Indiquez le capital restant dû (voir votre relevé de prêt).');
      let sc = state.schedules.find(x => x.id === e.sched.value);
      const monthly = parseAmount(e.monthly.value), day = Number(e.day.value), end = e.end.value || '';
      if (!sc) {
        if (!monthly || monthly <= 0) throw Error('Indiquez le montant de la mensualité.');
        if (!(day >= 1 && day <= 31)) throw Error('Indiquez le jour du prélèvement (1 à 31).');
        const m0 = today().slice(0, 7), start = day >= Number(today().slice(8)) ? m0 : addMonths(m0, 1);
        sc = { id: uid(), label: name, amount: monthly, type: 'expense', account: e.account.value, category: catByName('Crédits') ? 'Crédits' : 'Autres', subcategory: '', payment: 'directDebit', day, days: [day], every: 1, start, end, skip: [] };
        state.schedules.push(sc);
      } else { if (monthly > 0) sc.amount = monthly; sc.account = e.account.value; if (end) sc.end = end; if (isEdit && s === sc) sc.label = name; }
      if (s && s !== sc) delete s.loanId;
      sc.loanId = l?.id || uid();
      const n = l || { id: sc.loanId, kind: 'loan', created: today() };
      Object.assign(n, { name, account: e.account.value, schedId: sc.id, remaining, refDate: today(), end, borrowed: parseAmount(e.borrowed.value) || 0 });
      if (!l) (state.loans ||= []).push(n);
      save(); closeSheet(); render(); toast(isEdit ? 'Prêt modifié' : 'Prêt ajouté dans Mes comptes');
    } catch (err) { alert(err.message); } },
    del: () => { if (!confirm('Supprimer le suivi de « ' + l.name + ' » ?\nLes opérations déjà enregistrées et l’échéance sont gardées.')) return; state.loans = state.loans.filter(x => x !== l); if (s) delete s.loanId; save(); closeSheet(); render(); toast('Suivi supprimé'); }
  });
  if (!split) { const upd = () => { $('#newSched').style.display = sf().elements.sched.value && !isEdit ? 'none' : ''; }; sheet.changes = { any: upd }; upd(); }
}

function purgeSheet() {
  const ck = (n, l, d) => `<label class="toggle"><input type="checkbox" name="${n}" checked> <span>${l}${d ? ` <span class="tiny">· ${d}</span>` : ''}</span></label>`;
  const body = `<p class="small" style="margin:0">Choisissez les opérations à effacer. <b>Catégories, sous-catégories, règles de classement, comptes, échéances, prêts et budgets ne sont jamais touchés.</b></p>
  <fieldset><legend>Quoi</legend><div class="seg light">${[['manual', 'Saisies à la main'], ['imported', 'Importées'], ['all', 'Toutes']].map(([v, l], i) => `<button type="button" data-group="pwhat" data-v="${v}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div></fieldset>
  <label class="f">Compte<select name="acc">${accOptions('', true)}</select></label>
  <div class="grid2">${dateField('from', '', 'date', 'Du', true)}${dateField('to', '', 'date', 'Au', true)}</div>
  <fieldset><legend>Garder</legend><div style="display:flex;flex-direction:column;gap:2px">${ck('keepDeferred', 'Achats carte à débit différé', 'le relevé ne montre que le débit global')}${ck('keepTransfer', 'Virements entre mes comptes')}${ck('keepChecked', 'Opérations pointées ✓')}${ck('keepTicket', 'Opérations avec ticket ou achats détaillés')}${ck('keepPlanned', 'Opérations prévues (pas encore passées)')}</div></fieldset>
  <div id="purgePrev"></div>`;
  const opts = () => { const e = sf().elements; return { what: getPressed('pwhat') || 'manual', acc: e.acc.value, from: e.from.value, to: e.to.value, keepDeferred: e.keepDeferred.checked, keepTransfer: e.keepTransfer.checked, keepChecked: e.keepChecked.checked, keepTicket: e.keepTicket.checked, keepPlanned: e.keepPlanned.checked }; };
  const upd = () => {
    const L = purgeCandidates(opts()).sort((a, b) => b.date.localeCompare(a.date)), sum = L.reduce((a, t) => a + (t.treatment === 'transfer' ? 0 : t.type === 'income' ? t.amount : -t.amount), 0);
    $('#purgePrev').innerHTML = L.length ? `<div class="alert" style="display:block"><b>${L.length} opération${L.length > 1 ? 's' : ''} ser${L.length > 1 ? 'ont' : 'a'} effacée${L.length > 1 ? 's' : ''}</b> · solde ${sum >= 0 ? '+' : '−'}${money(Math.abs(sum))}${L.some(t => t.transferId) ? ' · les virements partent avec leurs deux côtés' : ''}</div><div class="card list" style="padding:0;max-height:260px;overflow:auto">${L.slice(0, 60).map(t => `<div class="row-item" style="cursor:default"><span class="grow"><span class="t" style="display:block">${esc(t.label)}</span><span class="s" style="display:block">${dateFR(t.date)} · ${esc(accName(t.account))}${t.importId ? ' · importée' : ' · saisie'}</span></span><span class="amt ${amtCls(t)}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</span></div>`).join('')}${L.length > 60 ? `<p class="tiny" style="padding:8px 12px;margin:0">… et ${L.length - 60} autres</p>` : ''}</div>` : '<p class="empty">Aucune opération ne correspond.</p>';
    const b = document.querySelector('#sheet [data-act=save]'); if (b) { b.disabled = !L.length; b.textContent = L.length ? 'Effacer ' + L.length + ' opération' + (L.length > 1 ? 's' : '') : 'Rien à effacer'; }
  };
  openSheet('Effacer des opérations', body, `<button class="btn danger full" data-act="save">Effacer</button>`, {
    save: () => { const L = purgeCandidates(opts()); if (!L.length) return; if (!confirm('Effacer ' + L.length + ' opération(s) ?\\nVous pourrez les remettre avec « Annuler le dernier effacement » (Réglages › Sauvegardes).')) return; const n = purgeTx(L); save(); closeSheet(); render(); toast(n + ' opération(s) effacée(s) · annulable dans Sauvegardes'); }
  });
  sheet.changes = { any: upd }; sheet.afterPress = upd; upd();
}

/* ---------- Caisse d'espèces ---------- */
function cashCreate() {
  const a = makeAccount({ name: 'Porte-monnaie', type: 'especes', card: 'aucune', opening: '0', start: today() });
  state.accounts.push(a); save(); ui.tab = 'plus'; ui.page = 'cash'; ui.cashAcc = a.id; closeSheet(); render(); toast('Caisse « Porte-monnaie » créée : indiquez son solde de départ ou comptez-la');
}
const cashAccPick = (sel, name = 'cacc') => `<select name="${name}">${cashAccounts().map(x => `<option value="${esc(x.id)}" ${x.id === sel ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>`;
const denTile = (d, n, act) => `<span class="den-w"><button type="button" class="den ${d >= 500 ? 'bill' : 'coin'}" data-act="${act}" data-v="${d}" aria-label="Ajouter ${denLabel(d)}" style="--dc:${{ 20000: '#D9B86C', 10000: '#8CC08A', 5000: '#F2A65A', 2000: '#7FB3D5', 1000: '#E08E8E', 500: '#B9C4B6', 200: '#E9C46A', 100: '#E9C46A' }[d] || '#D9D9D9'}">${denLabel(d).replace(' €', '')}${n ? `<b>×${n}</b>` : ''}</button><button type="button" class="den-minus" data-act="den-sub" data-v="${d}" aria-label="Retirer ${denLabel(d)}" ${n ? '' : 'hidden'}>−</button></span>`;
const denRefresh = R => sf().querySelectorAll('.dens [data-act=den-add]').forEach(x => { const n = R[x.dataset.v] || 0; x.innerHTML = denLabel(Number(x.dataset.v)).replace(' €', '') + (n ? `<b>×${n}</b>` : ''); const m = x.parentElement.querySelector('.den-minus'); if (m) m.hidden = !n; });
const denClearLinks = () => `<span class="tiny">Effacer : <button type="button" class="link" data-act="den-clear" data-k="bill">billets</button> · <button type="button" class="link" data-act="den-clear" data-k="coin">pièces</button> · <button type="button" class="link" data-act="den-clear">tout</button></span>`;
const denClear = (R, k) => { for (const d of Object.keys(R)) if (!k || (k === 'bill' ? Number(d) >= 500 : Number(d) < 500)) delete R[d]; };
/* Doublon possible : même type, même montant, même compte, à 3 jours près (avertissement seulement) */
function dupHint(type, amount, date, account, exceptId) {
  if (!amount || !date || !account) return '';
  const j = x => Math.abs((new Date(x) - new Date(date)) / 864e5);
  const d = state.transactions.filter(t => t.id !== exceptId && t.type === type && t.amount === amount && t.account === account && !isPlanned(t) && t.treatment !== 'transfer' && j(t.date) <= 3).sort((a, b) => j(a.date) - j(b.date));
  if (!d.length) return '';
  const t = d[0], nom = type === 'income' ? 'Un revenu' : 'Une dépense';
  return `<p class="alert w" style="margin:6px 0 0;display:block">⚠ ${nom} de <b>${money(amount)}</b> existe déjà le <b>${dateFR(t.date).slice(0, 5)}</b> (${esc(t.label)}${t.payment ? ', ' + esc(payLabel(t.payment)) : ''})${d.length > 1 ? ' et ' + (d.length - 1) + ' autre' + (d.length > 2 ? 's' : '') : ''}. Doublon ? Vous pouvez quand même enregistrer s’il s’agit d’un autre achat.</p>`;
}
/* Entrée, sortie ou vente, avec rendu de monnaie évolué */
function cashMoveSheet(kind, accId, pre = {}) {
  if (!cashAccounts().length) return cashCreate();
  const acc = accId && accountById(accId)?.type === 'especes' ? accId : (ui.cashAcc && accountById(ui.cashAcc)?.type === 'especes' ? ui.cashAcc : cashAccounts()[0].id);
  const sale = kind === 'sale', out = kind === 'out', type = out ? 'expense' : 'income';
  const saleCat = catByName('Ventes diverses') ? 'Ventes diverses' : '', saleSub = saleCat && (catByName(saleCat).subs || []).find(x => /occasion/i.test(x)) || '';
  const R = { recv: {}, splits: pre.splits || null, date: pre.date || '', store: pre.store || '', tk: '' };
  const tkBar = out ? `<div class="tk-read" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><span class="tiny b" style="flex-basis:100%">Remplir depuis le ticket (lu sur l’appareil) :</span><label class="btn sm ghost" style="cursor:pointer">📷 Capture ou photo<input type="file" accept="image/*" data-cash-tk="img" class="visually-hidden"></label><label class="btn sm ghost" style="cursor:pointer">PDF du ticket<input type="file" accept="application/pdf,.pdf" data-cash-tk="pdf" class="visually-hidden"></label><button type="button" class="btn sm ghost" data-act="ctk-paste">Coller le texte</button><div id="ctkPaste" style="flex-basis:100%"></div><div id="ctkMsg" class="tiny" style="flex-basis:100%"></div></div>` : '';
  const body = tkBar + `${sale ? `<label class="f">Objet vendu<input name="label" placeholder="Ex. Vélo enfant, table basse"></label>` : `<label class="f">${out ? 'Pour quoi ?' : 'De quoi ?'}<input name="label" placeholder="${out ? 'Ex. Boulangerie, marché' : 'Ex. Remboursement, ménage bungalow'}"></label>`}
  <label class="f">${sale ? 'Prix' : 'Montant'}<input name="amount" inputmode="decimal" placeholder="0,00 €" style="font:700 24px Outfit,sans-serif;height:56px"></label>
  ${sale ? `<fieldset><legend>Encaissé</legend><div class="seg light"><button type="button" data-group="smode" data-v="cash" aria-pressed="true">En espèces</button><button type="button" data-group="smode" data-v="bank" aria-pressed="false">Virement, Wero, Lydia…</button></div></fieldset><label class="f" id="bankBox" style="display:none">Sur le compte<select name="bank">${accOptions(defaultAccountId())}</select></label><label class="f">Acheteur <span class="tiny" style="font-weight:500">· facultatif</span><input name="buyer" placeholder="Ex. M. Dupont, Leboncoin"></label>` : ''}
  <div id="cashDup"></div>
  <div class="grid2"><label class="f" id="caccBox">Caisse${cashAccPick(acc)}</label><label class="f">Catégorie<select name="category">${catOptions(sale ? saleCat : '', type)}</select></label></div>
  <div id="renduBox" style="border:1px dashed var(--field);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px"><b>${out ? 'J’ai donné' : 'J’ai reçu'}</b><div id="cashQuick"></div><details id="denMore"><summary class="tiny b" style="cursor:pointer;color:var(--teal)">Autre (billets et pièces un par un)</summary><div class="dens" style="margin-top:8px">${DENOMS.filter(d => d >= 10).map(d => denTile(d, 0, 'den-add')).join('')}</div></details><div id="renduOut"></div></div>`;
  const draw = () => {
    const e = sf().elements, cash = !sale || getPressed('smode') !== 'bank'; $('#renduBox').style.display = cash ? '' : 'none'; $('#caccBox').style.display = cash ? '' : 'none'; if ($('#bankBox')) $('#bankBox').style.display = cash ? 'none' : '';
    denRefresh(R.recv);
    const price = parseAmount(e.amount.value) || 0, got = denTotal(R.recv), den = cashContent(e.cacc.value), diff = got - price;
    /* ① le montant, ② un toucher : somme exacte ou billet probable */
    const sugg = price > 0 ? [...new Set([500, 1000, 2000, 5000, 10000].map(b => Math.ceil(price / b) * b).filter(v => v > price))].slice(0, 3) : [];
    const qh = price > 0 ? `<div class="dens" style="gap:8px">${[[price, 'Somme exacte'], ...sugg.map(v => [v, v % 100 ? money(v) : v / 100 + ' €'])].map(([v, l]) => `<button type="button" class="btn sm ${got === v ? '' : 'ghost'}" data-act="cash-quick" data-v="${v}" aria-pressed="${got === v}">${l}${got === v ? ' ✓' : ''}</button>`).join('')}</div>` : `<p class="tiny" style="margin:0">① Saisissez d’abord le montant${out ? ' de l’achat' : ''} : l’appli propose ensuite les billets en un toucher et calcule la monnaie.</p>`;
    if ($('#cashQuick').dataset.h !== qh) { $('#cashQuick').innerHTML = qh; $('#cashQuick').dataset.h = qh; } // pas de redessin inutile : le toucher n'est pas perdu
    let h = got ? `<div class="head"><span>${out ? 'Donné' : 'Reçu'} : <b>${money(got)}</b></span>${denClearLinks()}</div>` + (price ? '' : `<p class="alert w" style="margin:0"><span>Saisissez d’abord le montant de l’achat pour calculer la monnaie à rendre.</span></p>`) : '<p class="tiny" style="margin:0">Facultatif : pour calculer la monnaie à rendre et suivre les billets de la caisse.</p>';
    if (got && price) {
      if (diff < 0) h += `<p class="alert" style="margin:0"><span>Il manque <b>${money(-diff)}</b>.</span></p>`;
      else if (diff === 0) h += `<p class="tiny b" style="margin:0">Compte juste : rien à rendre.</p>`;
      else { const c = changeFor(diff, out ? null : den), tip = out ? null : appointTip(diff, den);
        h += `<div style="background:var(--bg);border-radius:12px;padding:10px 12px"><div class="head"><b>${out ? 'On doit vous rendre' : 'À rendre'}</b><b class="num" style="font-size:22px;color:var(--teal)">${money(diff)}</b></div><div class="dens" style="margin-top:6px">${DENOMS.filter(d => c.pieces[d]).map(d => `<span class="den ${d >= 500 ? 'bill' : 'coin'}" style="--dc:${{ 20000: '#D9B86C', 10000: '#8CC08A', 5000: '#F2A65A', 2000: '#7FB3D5', 1000: '#E08E8E', 500: '#B9C4B6', 200: '#E9C46A', 100: '#E9C46A' }[d] || '#D9D9D9'}">${denLabel(d).replace(' €', '')}<b>×${c.pieces[d]}</b></span>`).join('')}</div>${!out && !c.exact ? '<p class="tiny neg" style="margin:6px 0 0">La caisse ne contient peut-être pas assez de monnaie pour rendre exactement (d’après le dernier comptage).</p>' : !out && denTotal(den) ? '<p class="tiny" style="margin:6px 0 0">D’après le contenu de votre caisse.</p>' : ''}</div>`;
        if (tip) h += `<p class="alert" style="margin:0"><span>Astuce : demandez <b>${money(tip.extra)}</b> de plus (${money(got + tip.extra)} reçus) → vous rendez ${tip.give >= 500 ? 'un seul billet' : 'une seule pièce'} de ${denLabel(tip.give)}.</span></p>`; }
    }
    $('#renduOut').innerHTML = h;
    const dbx = $('#cashDup'); if (dbx) dbx.innerHTML = cash ? dupHint(type, price, R.date && R.date <= today() ? R.date : today(), e.cacc.value) : '';
  };
  openSheet(sale ? 'Vente' : out ? 'Sortie d’espèces' : 'Entrée d’espèces', body, `<button class="btn full" data-act="save">${sale ? 'Valider la vente' : 'Enregistrer'}</button>`, {
    'den-add': b => { R.recv[b.dataset.v] = (R.recv[b.dataset.v] || 0) + 1; draw(); },
    'den-sub': b => { const v = b.dataset.v; if (R.recv[v] > 1) R.recv[v]--; else delete R.recv[v]; draw(); },
    'den-clear': b => { denClear(R.recv, b.dataset.k); draw(); },
    'cash-quick': b => { const v = Number(b.dataset.v); for (const k in R.recv) delete R.recv[k]; Object.assign(R.recv, changeFor(v, null).pieces); draw(); },
    'ctk-paste': () => { const box = $('#ctkPaste'); box.innerHTML = box.innerHTML ? '' : `<textarea name="ctkText" rows="5" class="ex-txt" placeholder="Collez le texte du ticket (avec le TOTAL)"></textarea><button type="button" class="btn sm" data-act="ctk-read" style="margin-top:6px">Lire ce texte</button>`; },
    'ctk-read': () => cashTicket(sf().elements.ctkText?.value || '', 'du texte'),
    save: () => { try {
      const e = sf().elements, amount = parseAmount(e.amount.value), cash = !sale || getPressed('smode') !== 'bank';
      if (!amount || amount <= 0) throw Error('Indiquez le montant.');
      const label = e.label.value.trim() || (sale ? 'Vente' : out ? 'Dépense en espèces' : 'Entrée d’espèces');
      const account = cash ? e.cacc.value : e.bank.value, cat = e.category.value || (sale ? saleCat : '') || TODO_CAT;
      const d = R.date && validDate(R.date) && R.date <= today() ? R.date : today();
      const t = buildTx({ type, account, date: d, amount, label: sale ? 'Vente · ' + label : label, category: cat, subcategory: sale && cat === saleCat ? saleSub : (pre.category === cat ? pre.subcategory || '' : ''), payment: cash ? 'cash' : 'transfer', note: sale && e.buyer.value.trim() ? 'Acheteur : ' + e.buyer.value.trim() : (pre.note || '') });
      if (R.splits?.length && R.splits.reduce((x, l) => x + (l.amount || 0), 0) === amount) t.splits = R.splits.map(l => ({ label: l.label, category: l.category, subcategory: l.subcategory || '', amount: l.amount }));
      if (R.store) t.store = R.store;
      state.transactions.push(t); if (pre.onSaved) { try { pre.onSaved(t); } catch { } }
      const got = denTotal(R.recv);
      if (cash && got && got >= amount) { const c = changeFor(got - amount, out ? null : cashContent(account)); if (out) moveCash(account, c.pieces, R.recv); else moveCash(account, R.recv, c.pieces); }
      save(); closeSheet(); render(); toast((sale ? 'Vente enregistrée · +' : out ? 'Sortie · −' : 'Entrée · +') + money(amount) + (cash ? ' en espèces' : ''));
    } catch (err) { alert(err.message); } }
  });
  /* Ticket lu (capture, photo, PDF ou texte) : enseigne, total, catégorie principale et lignes détaillées */
  async function cashTicket(src, what) {
    const msg = t => { const m = $('#ctkMsg'); if (m) m.innerHTML = t; };
    try { msg('Lecture ' + what + '…');
      const txt = typeof src === 'string' ? src : /pdf/i.test(src.type) || /\.pdf$/i.test(src.name) ? await ticketFromPDF(src, p => msg('Lecture du ticket… ' + p + ' %')) : await ticketFromImage(src, p => msg('Lecture de l’image… ' + p + ' %'));
      const l = window.__tickets.tkLire(txt, ''); if (!l.lignes.length) { msg('<b>Aucun article reconnu.</b> Essayez le PDF d’origine, une image plus nette, ou collez le texte.'); return; }
      const e = sf().elements, parts = l.lignes.map(x => ({ label: x.label + (x.qty > 1 ? ' ×' + x.qty : ''), category: x.category, subcategory: '', amount: x.amount })), par = {};
      parts.forEach(x => par[x.category] = (par[x.category] || 0) + x.amount);
      if (!e.label.value.trim()) e.label.value = l.store || ''; e.amount.value = amountInput(l.total); const cat = Object.entries(par).sort((a, b) => b[1] - a[1])[0]?.[0]; if (cat) e.category.value = cat;
      R.splits = parts; R.date = l.date; R.store = l.store; const ok = l.sum === l.total;
      msg(`${ok ? '✓' : '!'} ${esc(l.store || 'Ticket')} · ${l.date ? dateFR(l.date) : ''} · ${parts.length} ligne${parts.length > 1 ? 's' : ''} · total ${money(l.total)}${ok ? ' (somme juste)' : ' · <b>écart ' + money(Math.abs(l.total - l.sum)) + ' : lignes non gardées</b>'}`);
      if (!ok) R.splits = null; draw();
    } catch (err) { msg('Lecture impossible : ' + esc(err.message || String(err))); }
  }
  window.__cashTicket = cashTicket;
  if (pre.label) sf().elements.label.value = pre.label; if (pre.amount) sf().elements.amount.value = amountInput(pre.amount); if (pre.category && sf().elements.category) sf().elements.category.value = pre.category;
  if (pre.splits?.length) { const m = $('#ctkMsg'); if (m) m.textContent = pre.splits.length + ' lignes détaillées reprises de la saisie.'; }
  sheet.inputs = { amount: draw }; sheet.changes = { any: draw }; sheet.afterPress = draw; draw();
}
document.addEventListener('change', e => { const el = e.target; if (!el.matches?.('[data-cash-tk]')) return; const f = el.files?.[0]; el.value = ''; if (f && window.__cashTicket) window.__cashTicket(f, el.dataset.cashTk === 'pdf' ? 'du PDF' : 'de l’image'); });
function atmSheet(accId) {
  if (!cashAccounts().length) return cashCreate();
  const ca = accId && accountById(accId)?.type === 'especes' ? accId : cashAccounts()[0].id, R = {}; let atmAuto = false;
  const banks = activeAccounts().filter(a => a.type !== 'especes');
  const body = `<label class="f">Montant retiré<input name="amount" inputmode="decimal" placeholder="0,00 €" style="font:700 24px Outfit,sans-serif;height:56px"></label>
  <div class="grid2"><label class="f">Depuis<select name="from">${banks.map(a => `<option value="${esc(a.id)}" ${a.id === defaultAccountId() ? 'selected' : ''}>${esc(a.name)}</option>`).join('')}</select></label><label class="f">Vers la caisse${cashAccPick(ca)}</label></div>
  ${dateField('date', today(), 'date', 'Date')}
  <div><b>Montants courants</b><div class="pills" style="margin-top:6px">${[20, 40, 50, 60, 80, 100, 150, 200].map(v => `<button type="button" class="pill" data-act="atm-quick" data-v="${v * 100}">${v} €</button>`).join('')}<button type="button" class="pill" data-act="atm-other">Autre…</button></div></div>
  <div style="display:flex;flex-direction:column;gap:6px"><b>Billets reçus <span class="tiny" style="font-weight:500">· ajustez si besoin</span></b><div class="dens">${[2000, 1000, 5000, 10000, 20000, 500].map(d => denTile(d, 0, 'den-add')).join('')}</div><div id="atmOut" class="tiny"></div></div>
  <div class="kvbox" style="padding:10px 12px;font-size:14px;line-height:1.5">✓ Virement banque → espèces : <b>pas une dépense</b><br>✓ À l’import du relevé, la ligne « RETRAIT DAB » est reconnue, sans doublon</div>`;
  const draw = () => { denRefresh(R); const t = denTotal(R), a = parseAmount(val('amount')) || 0; $('#atmOut').innerHTML = t ? `Billets : ${money(t)}${a && t !== a ? ' <b class="neg">(≠ montant)</b>' : ''} · <button type="button" class="link" data-act="den-clear">Effacer</button>` : ''; };
  openSheet('Retrait au distributeur', body, `<button class="btn full" data-act="save">Enregistrer le retrait</button>`, {
    'den-add': b => { atmAuto = false; const auto = !val('amount') || val('amount') === amountInput(denTotal(R)); R[b.dataset.v] = (R[b.dataset.v] || 0) + 1; if (auto) sf().elements.amount.value = amountInput(denTotal(R)); draw(); },
    /* Distributeurs français : surtout des billets de 20 €, un de 10 € pour compléter */
    'atm-quick': b => { atmSplit(Number(b.dataset.v)); sf().elements.amount.value = amountInput(Number(b.dataset.v)); draw(); },
    'atm-other': () => { for (const k in R) delete R[k]; const el = sf().elements.amount; el.value = ''; draw(); el.focus(); el.scrollIntoView({ block: 'center' }); toast('Tapez le montant : les billets se remplissent tout seuls'); },
    'den-sub': b => { const auto = val('amount') === amountInput(denTotal(R)), v = b.dataset.v; if (R[v] > 1) R[v]--; else delete R[v]; if (auto) sf().elements.amount.value = denTotal(R) ? amountInput(denTotal(R)) : ''; draw(); },
    'den-clear': () => { for (const k in R) delete R[k]; draw(); },
    save: () => { try { const e = sf().elements, amount = parseAmount(e.amount.value); if (!amount || amount <= 0) throw Error('Indiquez le montant retiré.'); if (!e.from.value) throw Error('Choisissez le compte débité.');
      createTransfer(e.from.value, e.cacc.value, e.date.value || today(), amount, 'Retrait DAB'); if (denTotal(R)) moveCash(e.cacc.value, R);
      save(); closeSheet(); render(); toast('Retrait de ' + money(amount) + ' ajouté à « ' + accName(e.cacc.value) + ' »'); } catch (err) { alert(err.message); } }
  });
  /* Répartition habituelle des distributeurs : billets de 20 €, puis 10 € et 5 € pour compléter */
  function atmSplit(a) { for (const k in R) delete R[k]; const n20 = Math.floor(a / 2000), r = a - n20 * 2000; if (n20) R[2000] = n20; if (r >= 1000) R[1000] = Math.floor(r / 1000); if (r % 1000 >= 500) R[500] = 1; atmAuto = true; }
  sheet.inputs = { amount: () => { const a = parseAmount(val('amount')) || 0; if (atmAuto || !denTotal(R)) { atmSplit(a); if (!a) for (const k in R) delete R[k]; atmAuto = true; } draw(); } }; draw();
}
function depositSheet(accId) {
  const ca = accId || cashAccounts()[0]?.id; if (!ca) return cashCreate();
  const banks = activeAccounts().filter(a => a.type !== 'especes');
  openSheet('Dépôt d’espèces à la banque', `<label class="f">Montant déposé<input name="amount" inputmode="decimal" placeholder="0,00 €" style="font:700 24px Outfit,sans-serif;height:56px"></label><div class="grid2"><label class="f">Depuis la caisse${cashAccPick(ca)}</label><label class="f">Sur le compte<select name="to">${banks.map(a => `<option value="${esc(a.id)}" ${a.id === defaultAccountId() ? 'selected' : ''}>${esc(a.name)}</option>`).join('')}</select></label></div>${dateField('date', today(), 'date', 'Date')}<p class="tiny" style="margin:0">Virement espèces → banque : ne compte pas dans le budget.</p>`, `<button class="btn full" data-act="save">Enregistrer le dépôt</button>`, {
    save: () => { const e = sf().elements, amount = parseAmount(e.amount.value); if (!amount || amount <= 0) return alert('Indiquez le montant.'); createTransfer(e.cacc.value, e.to.value, e.date.value || today(), amount, 'Dépôt d’espèces'); save(); closeSheet(); render(); toast('Dépôt de ' + money(amount) + ' enregistré'); }
  });
}
function countSheet(accId) {
  const ca = accId || cashAccounts()[0]?.id; if (!ca) return cashCreate();
  const C = cashContent(ca), exp = balance(ca) || 0;
  const body = `<p class="small" style="margin:0">Comptez billets et pièces de « ${esc(accName(ca))} ». Départ : le contenu connu.</p><div class="card list" style="padding:4px 14px">${DENOMS.map(d => `<div class="head" style="padding:4px 0"><b style="width:70px">${denLabel(d)}</b><span style="display:flex;align-items:center;gap:6px"><button type="button" class="x" data-act="cnt" data-v="${d}" data-k="-1" aria-label="moins">−</button><b id="cn${d}" style="width:26px;text-align:center">${C[d] || 0}</b><button type="button" class="x" data-act="cnt" data-v="${d}" data-k="1" aria-label="plus">+</button></span><span class="tiny" id="cs${d}" style="width:70px;text-align:right"></span></div>`).join('')}</div>
  <div class="grid3" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;text-align:center"><div><div class="tiny">Compté</div><b id="cTot"></b></div><div><div class="tiny">Selon l’appli</div><b>${money(exp)}</b></div><div><div class="tiny">Écart</div><b id="cDiff"></b></div></div><p class="tiny" id="cHelp" style="margin:0"></p>`;
  const draw = () => { const t = denTotal(C), d = t - exp; for (const x of DENOMS) { $('#cn' + x).textContent = C[x] || 0; $('#cs' + x).textContent = C[x] ? money(C[x] * x) : ''; } $('#cTot').textContent = money(t); const el = $('#cDiff'); el.textContent = d ? (d > 0 ? '+' : '−') + money(Math.abs(d)) : '0,00 €'; el.className = d < 0 ? 'neg' : d > 0 ? 'pos' : ''; $('#cHelp').innerHTML = d ? 'Un oubli (café, baguette) ? Saisissez-le : l’écart diminue. Sinon « Ajuster » ajoute <b>une</b> opération « Écart de caisse ». Aucune saisie n’est modifiée.' : 'La caisse est juste.'; const b = document.querySelector('#sheet [data-act=adj]'); if (b) { b.textContent = d ? 'Ajuster ' + (d > 0 ? '+' : '−') + money(Math.abs(d)) : 'Enregistrer le comptage'; } };
  openSheet('Compter la caisse', body, `<button class="btn ghost" data-act="note">Noter seulement</button><button class="btn full" data-act="adj">Ajuster</button>`, {
    cnt: b => { const d = b.dataset.v; C[d] = Math.max(0, (C[d] || 0) + Number(b.dataset.k)); draw(); },
    note: () => { const r = recordCount(ca, C, false); save(); closeSheet(); render(); toast('Comptage noté · écart ' + money(r.diff)); },
    adj: () => { const r = recordCount(ca, C, true); save(); closeSheet(); render(); toast(r.diff ? 'Écart de caisse ' + (r.diff > 0 ? '+' : '−') + money(Math.abs(r.diff)) + ' ajusté' : 'Caisse juste'); }
  });
  draw();
}

function transferForm() {
  const accs = activeAccounts(); if (accs.length < 2) { alert('Il faut au moins deux comptes. Ajoutez-en un dans Réglages › Mes comptes.'); return; }
  openSheet('Virement entre mes comptes', `<div class="grid2"><label class="f">Depuis<select name="from">${accOptions(formAcc())}</select></label><label class="f">Vers<select name="to">${accOptions(accs.find(a => a.id !== defaultAccountId())?.id)}</select></label></div><label class="f">Montant<input name="amount" inputmode="decimal" placeholder="0,00 €" style="font:700 22px Outfit,sans-serif;height:54px"></label><div class="grid2">${dateField('date', today(), 'date', 'Date')}<label class="f">Libellé<input name="label" placeholder="Facultatif"></label></div><label class="toggle"><input type="checkbox" name="auto"> <span><b>Virement automatique</b> <span class="tiny" style="font-weight:500">· revient chaque mois à cette date</span></span></label><p class="tiny" style="margin:0">Un virement entre vos comptes ne compte ni en dépense ni en revenu. À l’import du relevé, il est reconnu et n’est pas compté deux fois.</p>`, `<button class="btn full" data-act="save">Enregistrer le virement</button>`, {
    save: () => { try {
      const date = val('date'), amount = parseAmount(val('amount')), label = val('label').trim();
      const ts = createTransfer(val('from'), val('to'), date, amount, label);
      const auto = sf().elements.auto.checked;
      if (auto) {
        const s = { id: uid(), label: label || 'Virement vers ' + accName(val('to')), amount, type: 'transfer', account: val('from'), toAccount: val('to'), category: SYSTEM.transfer, subcategory: '', payment: 'transfer', days: [Number(date.slice(8))], every: 1, start: date.slice(0, 7), end: '', nextMonthBudget: false, skip: [] };
        state.schedules.push(s); ts.forEach(t => { t.recurringId = s.id; t.recurringDate = date; });
      }
      save(); closeSheet(); render(); toast(auto ? 'Virement automatique créé' : 'Virement enregistré'); } catch (e) { alert(e.message); } }
  }, { focus: '[name=amount]' });
}

/* Échéance en 4 champs */
const TEMPLATES = [
  ['Électricité', 'expense', 'Énergie et eau', 'Électricité'], ['Assurance', 'expense', 'Assurances', 'Habitation'], ['Téléphone', 'expense', 'Téléphone et internet', 'Mobile'], ['Box internet', 'expense', 'Téléphone et internet', 'Box internet'],
  ['Crédit', 'expense', 'Crédits', 'Crédit consommation'], ['Loyer', 'expense', 'Logement', 'Loyer ou crédit immobilier'], ['Mutuelle', 'expense', 'Santé et mutuelle', 'Mutuelle'], ['Salaire', 'income', 'Salaire', ''], ['Pension', 'income', 'Pension', 'Retraite de base'], ['Épargne', 'transfer', '', '']
];
function scheduleForm(s) {
  const isEdit = !!s; const acc = s?.account || formAcc();
  s = s || { label: '', amount: 0, type: 'expense', account: acc, toAccount: '', category: '', subcategory: '', payment: 'directDebit', days: [Number(today().slice(8))], every: 1, start: thisMonth(), end: '', nextMonthBudget: false };
  const otherAcc = activeAccounts().find(a => a.id !== s.account)?.id || '';
  const body = `<div class="seg light" role="group" aria-label="Type">${[['expense', 'Dépense'], ['income', 'Revenu'], ['transfer', 'Virement']].map(([v, l]) => `<button type="button" data-group="stype" data-v="${v}" aria-pressed="${s.type === v}">${l}</button>`).join('')}</div>
  ${isEdit ? '' : `<button type="button" class="btn ghost full" id="sdictBtn" data-act="sdict">${ic('mic', 18)} Dicter l’échéance</button><p class="tiny" id="sdictOut" style="text-align:center;margin:-4px 0 0">Ex. « EDF 85 euros le 5 », « salaire 2100 euros le 28 », « virement 150 euros vers le livret le 30 », « crédit 49,13 le 10 pendant 12 mois »</p><div id="sdictBox"></div>`}
  ${isEdit ? '' : `<fieldset><legend>Choisir un modèle <span class="tiny" style="font-weight:500">· ou écrire le vôtre</span></legend><div class="pills">${TEMPLATES.map(x => `<button type="button" class="pill s" data-act="tpl" data-v="${esc(x[0])}" aria-pressed="false">${x[1] === 'income' ? '+ ' : x[1] === 'transfer' ? '⇄ ' : ''}${esc(x[0])}</button>`).join('')}</div></fieldset>`}
  <label class="f">Nom<input name="label" value="${esc(s.label)}" placeholder="Ex. EDF, crédit voiture, 4X CB Amazon…" autocomplete="off"></label>
  <label class="f">Achat / détail <span class="tiny" style="font-weight:500">· facultatif</span><input name="detail" value="${esc(s.note || '')}" placeholder="Ex. encre imprimante, chapeau…" autocomplete="off" maxlength="120"></label>
  <div class="grid2"><label class="f">Montant<input name="amount" inputmode="decimal" value="${amountInput(s.amount)}" placeholder="0,00 €" style="font:700 18px Outfit,sans-serif"></label><div data-mode="reg">${dateField('days', schedDays(s).join(','), 'days', 'Quels jours ?')}</div></div>
  <div class="grid2" data-only="t"><label class="f">Depuis<select name="account">${accOptions(s.account)}</select></label><label class="f">Vers<select name="toAccount">${accOptions(s.toAccount || otherAcc)}</select></label></div>
  <fieldset><legend>Quand ?</legend><div class="seg light">${[[1, 'Tous les mois'], [3, 'Trimestre'], [12, 'Année'], [0, 'Dates précises']].map(([v, l]) => `<button type="button" data-group="every" data-v="${v}" aria-pressed="${(s.custom?.length ? 0 : (s.every || 1)) === v}" style="font-size:13px">${l}</button>`).join('')}</div></fieldset>
  <div data-mode="cus" id="customBox" style="display:flex;flex-direction:column;gap:8px"></div>
  <div class="alert" id="schedSum"></div>
  <details class="more" ${isEdit ? 'open' : ''}><summary><span class="link">Catégorie, compte, début et fin</span>${ic('down', 18)}</summary><div>
   <div class="grid2" data-only="nt"><label class="f">Catégorie<select name="category">${catOptions(s.category, s.type)}</select></label><label class="f">Sous-catégorie<select name="subcategory"></select></label></div>
   <div class="grid2" data-only="nt"><label class="f">Compte<select name="accountNT">${accOptions(s.account)}</select></label><label class="f">Mode<select name="payment">${[['directDebit', 'Prélèvement'], ['transfer', 'Virement'], ['card', 'Carte'], ['cheque', 'Chèque'], ['cash', 'Espèces']].map(([v, l]) => `<option value="${v}" ${s.payment === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
   <div class="grid2" data-mode="reg">${dateField('start', s.start, 'month', 'À partir de')}${dateField('end', s.end || '', 'month', 'Dernière fois', true)}</div>
   <label class="toggle" data-only="nt"><input type="checkbox" name="nextMonth" ${s.nextMonthBudget ? 'checked' : ''}> Compte pour le budget du mois suivant (ex. pension versée en fin de mois)</label>
  </div></details>`;
  const isT = () => getPressed('stype') === 'transfer';
  const isCus = () => getPressed('every') === '0';
  const C = (s.custom || []).map(x => ({ ...x, o: x.date }));
  const drawCustom = () => {
    const box = $('#customBox'); if (!box) return;
    const amt = sf().elements.amount?.readOnly ? 0 : parseAmount(val('amount')) || 0;
    if (isCus() && !C.length) C.push({ date: '', amount: amt });
    box.innerHTML = C.map((x, i) => `<div class="split-card"><div class="grid2" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) 36px;align-items:end">${dateField('cd' + i, x.date, 'date', 'Date ' + (i + 1), false, true)}<label class="f">Montant<input data-input="cus-amt" data-i="${i}" inputmode="decimal" value="${x.amount ? amountInput(x.amount) : ''}" placeholder="${amountInput(amt) || '0,00'}"></label><button type="button" class="x" data-act="cus-del" data-i="${i}" aria-label="Retirer la date ${i + 1}" style="margin-bottom:2px">${ic('x', 14)}</button></div></div>`).join('') + `<button type="button" class="btn dashed" data-act="cus-add">${ic('plus', 16, 2.4)} Ajouter une date</button><p class="tiny" style="margin:0">Ex. paiement en 4 fois : une ligne par prélèvement, à la date indiquée par le marchand.</p>`;
  };
  let regAmt = null;
  const updTotal = () => { const inp = sf().elements.amount; if (!inp) return; const lab = inp.closest('label');
    if (isCus()) { if (regAmt === null) regAmt = inp.value; inp.readOnly = true; inp.value = amountInput(C.reduce((a, x) => a + (x.amount || 0), 0)); if (lab?.firstChild?.nodeType === 3) lab.firstChild.nodeValue = 'Total des ' + C.length + ' date' + (C.length > 1 ? 's' : ''); }
    else { inp.readOnly = false; if (regAmt !== null) { inp.value = C[0]?.amount ? amountInput(C[0].amount) : regAmt; regAmt = null; } if (lab?.firstChild?.nodeType === 3) lab.firstChild.nodeValue = 'Montant'; } };
  const drawMode = () => { sf().querySelectorAll('[data-mode]').forEach(el => { el.style.display = (el.dataset.mode === 'cus') === isCus() ? '' : 'none'; }); if (isCus()) drawCustom(); updTotal(); };
  const drawType = () => { sf().querySelectorAll('[data-only]').forEach(el => { el.style.display = (el.dataset.only === 't') === isT() ? '' : 'none'; }); };
  const drawSubs = () => { const c = catByName(val('category')); sf().elements.subcategory.innerHTML = '<option value="">—</option>' + (c?.subs || []).map(x => `<option ${x === s.subcategory ? 'selected' : ''}>${esc(x)}</option>`).join(''); };
  const drawSum = () => {
    const e = sf().elements, ty = getPressed('stype'), ev = Number(getPressed('every')), cd = C.filter(x => x.date).map(x => x.date).sort();
    const d = isCus() ? (cd.length ? cd.length + ' date' + (cd.length > 1 ? 's' : '') + ' :' : 'aux dates choisies') : daysLabel({ days: (val('days') || '1').split(',').map(Number) });
    const per = isCus() ? cd.map(x => dateFR(x).slice(0, 5) + (x.slice(0, 4) !== today().slice(0, 4) ? '/' + x.slice(2, 4) : '')).join(', ') : ev === 12 ? 'chaque année' : ev === 3 ? 'chaque trimestre' : 'chaque mois';
    $('#schedSum').innerHTML = ty === 'transfer' ? `<span>Virement automatique de <b>${esc(accName(e.account.value))}</b> vers <b>${esc(accName(e.toAccount.value))}</b>, ${esc(d)} ${per}. Ne compte pas dans le budget.</span>`
      : `<span>${ty === 'income' ? 'Revenu' : 'Dépense'} · <b>${esc(val('category'))}${val('subcategory') ? ' / ' + esc(val('subcategory')) : ''}</b> · ${esc(accName(e.accountNT.value))} · ${payLabel(val('payment')).toLowerCase()} · ${esc(d)} ${per}${e.nextMonth.checked ? ' · budget du mois suivant' : ''}</span>`;
  };
  const applySDict = text => {
    const r = parseScheduleSpoken(text), e = sf().elements;
    if (r.type) pressed('stype', r.type);
    const ty = getPressed('stype');
    if (r.label) e.label.value = r.label;
    if (r.amount) e.amount.value = amountInput(r.amount);
    if (r.days?.length) { e.days.value = r.days.join(','); const dv = sf().querySelector('[data-act="pick-date"][data-name="days"] .dv'); if (dv) dv.textContent = pickLabel(e.days.value, 'days'); }
    if (r.every) pressed('every', String(r.every));
    if (r.count > 1 && validMonth(e.start.value)) { e.end.value = addMonths(e.start.value, (r.count - 1) * (Number(getPressed('every')) || 1)); const dv = sf().querySelector('[data-act="pick-date"][data-name="end"] .dv'); if (dv) dv.textContent = pickLabel(e.end.value, 'month', true); }
    if (ty === 'transfer') { if (r.toAccount) e.toAccount.value = r.toAccount; if (e.toAccount.value === e.account.value) e.account.value = activeAccounts().find(a => a.id !== e.toAccount.value)?.id || e.account.value; }
    else { const cat = r.category || e.category.value; e.category.innerHTML = catOptions(cat, ty); if (r.category) { e.category.value = r.category; s.subcategory = r.subcategory || ''; } drawSubs(); if (ty === 'income') e.payment.value = 'transfer'; }
    drawType(); drawMode(); drawSum();
    const miss = [!r.amount && 'le montant', !r.days?.length && 'le jour (« le 5 »)'].filter(Boolean);
    $('#sdictOut').innerHTML = '« ' + esc(text) + ' »<br>' + (miss.length ? '<b class="neg">Il manque ' + miss.join(' et ') + '.</b>' : 'Vérifiez le résumé en bas, puis touchez Enregistrer.');
  };
  const foot = (isEdit ? `<button class="btn danger" data-act="del" aria-label="Supprimer l’échéance">${ic('trash', 18)}</button>` : '') + `<button class="btn full" data-act="save">${isEdit ? 'Enregistrer' : 'Enregistrer l’échéance'}</button>`;
  openSheet(isEdit ? 'Modifier l’échéance' : 'Nouvelle échéance', body, foot, {
    tpl: b => {
      const x = TEMPLATES.find(x => x[0] === b.dataset.v); sf().querySelectorAll('[data-act=tpl]').forEach(p => p.setAttribute('aria-pressed', String(p === b)));
      const e = sf().elements; e.label.value = x[0]; pressed('stype', x[1]);
      if (x[1] !== 'transfer') { e.category.innerHTML = catOptions(x[2], x[1]); e.category.value = x[2]; s.subcategory = x[3]; drawSubs(); e.payment.value = x[1] === 'income' ? 'transfer' : 'directDebit'; e.nextMonth.checked = false; }
      drawType(); drawSum(); e.amount.focus();
    },
    sdict: () => listen({ btn: '#sdictBtn', out: '#sdictOut', box: '#sdictBox', field: 'sdictText', fill: 'sdict-fill', idle: 'Dicter l’échéance', example: 'EDF 85 euros le 5', onText: applySDict }),
    'sdict-fill': () => { const v = val('sdictText').trim(); if (v) applySDict(v); },
    'cus-add': () => { const last = C.filter(x => x.date).map(x => x.date).sort().pop(); C.push({ date: last ? clampDay(addMonths(last.slice(0, 7), 1), Number(last.slice(8))) : '', amount: C.length ? C[C.length - 1].amount || 0 : 0 }); drawCustom(); updTotal(); drawSum(); },
    'cus-del': b => { C.splice(Number(b.dataset.i), 1); drawCustom(); updTotal(); drawSum(); },
    save: () => {
      try {
        const e = sf().elements, ty = getPressed('stype');
        const custom = isCus() ? C.filter(x => x.date).map(x => ({ date: x.date, amount: x.amount })).sort((a, b) => a.date.localeCompare(b.date)) : null;
        const amount = custom ? (custom[0]?.amount || 0) : parseAmount(e.amount.value);
        if (isCus()) { if (!custom.length) throw Error('Ajoutez au moins une date.'); if (custom.some(x => !x.amount || x.amount <= 0)) throw Error('Indiquez le montant de chaque date.'); e.days.value = String(Number(custom[0].date.slice(8))); e.start.value = custom[0].date.slice(0, 7); e.end.value = custom[custom.length - 1].date.slice(0, 7); }
        if (!e.label.value.trim()) throw Error('Donnez un nom à l’échéance.');
        if ((!amount || amount <= 0) && !custom) throw Error('Indiquez le montant.');
        const days = (e.days.value || '').split(',').filter(Boolean).map(Number); if (!days.length) throw Error('Choisissez au moins un jour.');
        if (!validMonth(e.start.value)) throw Error('Mois de départ incorrect.');
        if (e.end.value && e.end.value < e.start.value) throw Error('La dernière fois est avant le début.');
        if (ty === 'transfer' && (!e.toAccount.value || e.toAccount.value === e.account.value)) throw Error('Choisissez deux comptes différents pour le virement.');
        const n = { ...s, id: s.id || uid(), label: e.label.value.trim(), amount: amount || custom[0].amount, type: ty, days, day: days[0], every: Number(getPressed('every')) || 1, start: e.start.value, end: e.end.value || '', skip: s.skip || [] };
        if (custom) n.custom = custom; else delete n.custom;
        if (custom && s.id) { const mv = new Map(C.filter(x => x.o && x.date && x.o !== x.date).map(x => [x.o, x.date])); // dates déplacées : les paiements déjà faits suivent
          if (mv.size) { for (const t of state.transactions) if (t.recurringId === s.id && mv.has(t.recurringDate)) t.recurringDate = mv.get(t.recurringDate); n.skip = (n.skip || []).map(d => mv.get(d) || d); } }
        const det = e.detail.value.trim(); if (det) n.note = det; else delete n.note;
        for (const t of state.transactions) if (t.recurringId === n.id && isPlanned(t)) { if (det) t.note = det; }
        if (ty === 'transfer') { n.account = e.account.value; n.toAccount = e.toAccount.value; n.category = SYSTEM.transfer; n.subcategory = ''; n.payment = 'transfer'; n.nextMonthBudget = false; }
        else { n.account = e.accountNT.value; delete n.toAccount; n.category = e.category.value; n.subcategory = e.subcategory.value; n.payment = e.payment.value; n.nextMonthBudget = e.nextMonth.checked; }
        if (n.splits?.length && (ty === 'transfer' || n.splits.reduce((a, l) => a + l.amount, 0) !== n.amount)) delete n.splits;
        const i = state.schedules.findIndex(x => x.id === n.id); if (i >= 0) state.schedules[i] = n; else state.schedules.push(n);
        for (const t of state.transactions) if (t.recurringId === n.id && isPlanned(t) && t.date >= today()) { t.amount = n.amount; t.account = n.account; }
        save(); closeSheet(); render(); toast(isEdit ? 'Échéance modifiée' : 'Échéance créée : ' + daysLabel(n) + ' ' + (n.every === 12 ? 'chaque année' : n.every === 3 ? 'chaque trimestre' : 'chaque mois'));
      } catch (err) { alert(err.message); }
    },
    del: () => { if (!confirm('Supprimer l’échéance « ' + s.label + ' » ?\nLes opérations déjà enregistrées sont conservées.')) return; state.schedules = state.schedules.filter(x => x.id !== s.id); state.transactions = state.transactions.filter(t => !(t.recurringId === s.id && isPlanned(t))); save(); closeSheet(); render(); toast('Échéance supprimée'); }
  }, { focus: isEdit ? null : '[name=label]' });
  sheet.inputs = { 'cus-amt': el => { C[Number(el.dataset.i)].amount = parseAmount(el.value) || 0; C[Number(el.dataset.i)].touched = true; updTotal(); }, amount: () => { if (isCus() && !sf().elements.amount.readOnly) { const a = parseAmount(val('amount')) || 0; C.forEach((x, i) => { if (!x.touched) { x.amount = a; const f = sf().querySelector(`[data-input="cus-amt"][data-i="${i}"]`); if (f) f.value = a ? amountInput(a) : ''; } }); } } };
  sheet.changes = { any: el => { if (/^cd\d+$/.test(el.name)) { C[Number(el.name.slice(2))].date = el.value; drawSum(); return; } if (el.name === 'category') { s.subcategory = ''; drawSubs(); } if (el.name === 'account') sf().elements.accountNT.value = el.value; if (el.name === 'accountNT') sf().elements.account.value = el.value; drawSum(); } };
  sheet.afterPress = g => { if (g === 'stype' && !isT()) { const e = sf().elements; const cur = e.category.value; e.category.innerHTML = catOptions(cur, getPressed('stype')); drawSubs(); } if (g === 'every') drawMode(); drawType(); drawSum(); };
  drawSubs(); drawType(); drawMode(); drawSum();
}
/* Harmoniser les noms : « CARTE » → « TotalEnergies ». Seul le nom affiché change, après accord ligne par ligne */
function harmonizeSheet() {
  const L = harmonizeList().slice(0, 150);
  if (!L.length) { toast('Tous les noms sont déjà harmonisés ✓'); return; }
  const row = (x, i) => `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--line)"><input type="checkbox" name="hk${i}" checked aria-label="Renommer « ${esc(x.t.label)} »" style="width:22px;height:22px;flex:none"><span class="grow" style="min-width:0"><span class="tiny" style="display:block;text-decoration:line-through">${esc(x.t.label)}</span><span class="tiny" style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${dateFR(x.t.date).slice(0, 5)} · ${money(x.t.amount)}${detailOf(x.t) ? ' · ' + esc(detailOf(x.t)) : ''}</span></span><span aria-hidden="true">→</span><input name="hn${i}" value="${esc(x.name)}" aria-label="Nouveau nom" style="width:128px;flex:none;height:38px;border:1px solid var(--field);border-radius:10px;padding:0 8px;font:inherit;font-weight:700"></div>`;
  const count = () => L.filter((x, i) => sf().elements['hk' + i]?.checked).length;
  const upd = () => { const b = document.querySelector('#sheet [data-act=ok]'); const n = count(); if (b) b.textContent = n ? 'Renommer ' + n + ' opération' + (n > 1 ? 's' : '') : 'Ne plus proposer ces noms'; };
  openSheet('Harmoniser les noms', `<p class="small" style="margin:0">Le nom devient l’enseigne, trouvée dans le détail de la banque. Décochez ou corrigez avant de valider.</p>
    <div>${L.map(row).join('')}</div>
    <p class="tiny" style="margin:0;background:var(--bg2,#f4faf9);border-radius:10px;padding:8px 10px">Seul le nom affiché change : montants, dates et catégories ne bougent pas. Le libellé de la banque reste gardé en arrière-plan, les prochains imports se relient toujours.</p>
    <label class="toggle"><input type="checkbox" name="learn" checked> Retenir pour les prochains imports</label>`,
    `<button class="btn full" data-act="ok">Renommer</button>`, {
    ok: () => { const e = sf().elements, yes = [], no = [];
      L.forEach((x, i) => { const v = (e['hn' + i]?.value || '').trim(); if (e['hk' + i]?.checked && v) yes.push({ t: x.t, name: v }); else no.push(x.t); });
      no.forEach(t => { t.nameOk = true; });
      applyNames(yes, e.learn.checked); save(); closeSheet(); render();
      toast(yes.length ? yes.length + ' nom' + (yes.length > 1 ? 's' : '') + ' harmonisé' + (yes.length > 1 ? 's' : '') : 'Ces noms ne seront plus proposés'); }
  });
  sheet.changes = { any: upd }; upd();
}
/* Dépenses qui reviennent chaque mois, pas encore programmées : on coche, elles deviennent des échéances */
function subsFind() {
  const list = findRecurring();
  if (!list.length) { toast('Aucune dépense régulière à programmer'); return; }
  const row = r => `<label class="row-item" style="cursor:pointer"><input type="checkbox" name="r" value="${esc(r.key)}" ${r.subs ? 'checked' : ''} style="width:22px;height:22px;flex:none"><span class="grow"><span class="t" style="display:block">${esc(r.label)}</span><span class="s" style="display:block">${esc(r.category)}${r.subcategory ? ' › ' + esc(r.subcategory) : ''} · le ${r.day} · ${esc(accName(r.account))} · vu ${r.months} mois de suite</span></span><span class="amt">${money(-r.amount)}</span></label>`;
  const body = `<p class="small" style="margin:0 0 10px">Ces dépenses reviennent chaque mois et ne sont pas encore dans vos échéances. Cochez celles à programmer : elles apparaîtront d’avance chaque mois, et l’import de la banque les cochera tout seul.</p>
    <div id="subsF" class="card list" style="padding:0">${list.map(row).join('')}</div><p class="small b" id="subsTot" style="margin:10px 2px 0"></p>`;
  const tot = () => { const k = new Set([...document.querySelectorAll('#subsF [name=r]:checked')].map(x => x.value)), sel = list.filter(r => k.has(r.key)), m = sel.reduce((a, r) => a + r.amount, 0);
    $('#subsTot').textContent = sel.length ? sel.length + ' choisie' + (sel.length > 1 ? 's' : '') + ' : ' + money(m) + ' par mois, soit ' + money(m * 12) + ' par an.' : 'Rien de coché.'; const b = $('#sheet [data-act=go]'); if (b) b.disabled = !sel.length; return sel; };
  openSheet('Trouver mes abonnements', body, `<button class="btn full" data-act="go">Programmer chaque mois</button>`, {
    go: () => { const sel = tot(); if (!sel.length) return; programRecurring(sel); save(); closeSheet(); render(); toast(sel.length + ' échéance' + (sel.length > 1 ? 's' : '') + ' ajoutée' + (sel.length > 1 ? 's' : '')); }
  });
  $('#subsF').addEventListener('change', tot); tot();
}
function schedulesList(all = !ui.acc) {
  const sorted = [...state.schedules].sort((a, b) => schedDays(a)[0] - schedDays(b)[0]);
  const accs = activeAccounts().filter(a => all || a.id === ui.acc);
  const groups = accs.map(a => [a, sorted.filter(s => s.account === a.id || (!all && s.toAccount === a.id))]).filter(([, l]) => l.length);
  const orphan = all ? sorted.filter(s => !accs.some(a => a.id === s.account)) : [];
  if (orphan.length) groups.push([{ name: 'Comptes archivés' }, orphan]);
  const row = s => `<button class="row-item" data-act="edit-sched" data-id="${esc(s.id)}"><span class="day">${s.custom?.length ? `<b>${s.custom.length}</b>dates` : `<b>${schedDays(s).join(',')}</b>${s.every === 12 ? '/an' : s.every === 3 ? '/trim.' : '/mois'}`}</span><span class="grow"><span class="t" style="display:block">${esc(s.label)}</span><span class="s" style="display:block">${s.note ? esc(s.note) + ' · ' : ''}${s.type === 'transfer' ? 'Virement ' + esc(accName(s.account)) + ' → ' + esc(accName(s.toAccount)) : esc(s.category) + (showAccounts() ? ' · ' + esc(accName(s.account)) : '')}${s.end ? ' · jusqu’à ' + esc(monthLabel(s.end).toLowerCase()) : ''}</span></span><span class="amt ${s.type === 'income' ? 'pos' : s.type === 'transfer' ? '' : 'neg'}">${s.type === 'income' ? '+' : s.type === 'transfer' ? '⇄ ' : '−'}${money(s.amount)}</span></button>`;
  const body = (groups.length ? groups.map(([a, l]) => `${groups.length > 1 || all ? `<div class="sec" style="margin:4px 0 6px">${esc(a.name)} · ${l.length}</div>` : ''}<div class="card list" style="padding:0;margin-bottom:12px">${l.map(row).join('')}</div>`).join('') : `<p class="empty">Aucune échéance sur ${esc(accName(ui.acc))}.</p>`)
    + (ui.acc ? `<button type="button" class="btn ghost full" data-act="toggle-all">${all ? 'Seulement ' + esc(accName(ui.acc)) : 'Voir les échéances de tous les comptes'}</button>` : '');
  const st = subsTotal(), rc = findRecurring().length;
  const head = (st.n ? `<div class="alert" style="margin-bottom:12px;background:var(--teal-l);color:var(--ink);border-color:transparent">${ic('cal', 20)}<span><b>Abonnements : ${money(st.month)} par mois</b>, soit ${money(st.year)} par an (${st.n}).</span></div>` : '') + (rc ? `<button type="button" class="btn ghost full" data-act="subs-find" style="margin-bottom:12px">${ic('search', 18)} Trouver mes abonnements (${rc})</button>` : '');
  openSheet(all ? 'Mes échéances' : 'Échéances · ' + esc(accName(ui.acc)), head + body, `<button class="btn full" data-act="new">${ic('plus', 18)} Nouvelle échéance</button>`, {
    'toggle-all': () => schedulesList(!all),
    'edit-sched': b => scheduleForm(state.schedules.find(x => x.id === b.dataset.id)), new: () => scheduleForm(), 'subs-find': () => subsFind()
  });
}
/* Confirmer / corriger / modifier une échéance */
function dueSheet(d) {
  const t0 = today(), multi = d.sched && (schedDays(d.sched).length > 1 || !!d.sched.custom?.length), tr = d.type === 'transfer';
  const what = tr ? 'Virement ' + esc(accName(d.account)) + ' → ' + esc(accName(d.toAccount)) : esc(d.category) + ' · ' + esc(accName(d.account));
  openSheet(esc(d.label), `${d.sched?.note ? `<div class="b">${esc(d.sched.note)}</div>` : ''}<div class="small">${what} · prévue le ${dateFR(d.date)}</div><label style="display:flex;flex-direction:column;align-items:center"><span class="label">Montant ${tr ? 'viré' : 'passé sur le compte'}</span><input name="amount" class="amount-in ${d.type === 'income' ? 'inc' : tr ? '' : ''}" style="${tr ? 'color:var(--ink)' : ''}" inputmode="decimal" value="${amountInput(d.amount)}"></label>${dateField('date', d.date <= t0 ? d.date : t0, 'date', 'Date')}${d.sched ? `<label class="toggle"><input type="checkbox" name="keep"> Ce nouveau montant s’applique aussi aux prochaines fois</label>` : ''}<button type="button" class="btn ghost full" data-act="amount-only">${ic('edit', 18)} Changer le montant, pas encore passé</button>${d.sched ? `<button type="button" class="btn ghost full" data-act="sched-edit">${ic('edit', 18)} Modifier l’échéance (montant, jours, compte…)</button>` : `<button type="button" class="btn ghost full" data-act="edit">${ic('edit', 18)} Modifier l’opération prévue</button>`}`,
    `${d.sched ? `<button class="btn ghost" data-act="skip">${multi ? 'Pas cette fois' : 'Pas ce mois-ci'}</button>` : ''}<button class="btn full" data-act="ok">${ic('check', 18, 2.6)} C’est passé</button>`, {
    ok: () => { const a = parseAmount(val('amount')); if (!a || a <= 0) return alert('Montant incorrect.'); if (d.sched && sf().elements.keep?.checked) d.sched.amount = a; try { confirmDue(d, a, val('date')); } catch (e) { return alert(e.message); } save(); closeSheet(); render(); toast('Enregistré'); },
    skip: () => { d.sched.skip = [...new Set([...(d.sched.skip || []), multi ? d.date : d.date.slice(0, 7)])]; save(); closeSheet(); render(); toast(multi ? 'Ignorée pour le ' + dateFR(d.date).slice(0, 5) : 'Ignorée pour ' + monthLabel(d.date.slice(0, 7)).toLowerCase()); },
    edit: () => txForm(d.type, { tx: d.tx }),
    'amount-only': () => { const a = parseAmount(val('amount')); if (!a || a <= 0) return alert('Montant incorrect.');
      const keep = d.sched && sf().elements.keep?.checked;
      if (keep) d.sched.amount = a;
      if (d.tx) { d.tx.amount = a; if (d.tx.transferId) for (const x of state.transactions) if (x.transferId === d.tx.transferId) x.amount = a; }
      else if (!keep || a !== d.sched.amount) { // seulement cette fois : on prépare l'opération « prévue » avec ce montant
        const t = confirmDue(d, a, d.date), legs = t.transferId ? state.transactions.filter(x => x.transferId === t.transferId) : [t];
        legs.forEach(x => { x.status = 'planned'; });
      }
      save(); closeSheet(); render(); toast(keep ? 'Montant changé pour cette fois et les suivantes' : 'Montant changé pour le ' + dateFR(d.date).slice(0, 5)); },
    'sched-edit': () => scheduleForm(d.sched)
  });
}

/* Compte */
function accountFields(a, inline = false) {
  const tp = a.type || 'courant', card = a.card || 'immediate';
  return `<div class="grid2"><label class="f">Nom du compte<input name="name" value="${esc(a.name || '')}" placeholder="Ex. Compte joint" autocomplete="off"></label><label class="f">Banque<input name="bank" value="${esc(a.bank || '')}" placeholder="Ex. Crédit Agricole" autocomplete="off"></label></div>
  <label class="f" style="margin-top:12px">Mots du relevé pour ce compte <span class="tiny" style="font-weight:500">· facultatif</span><input name="match" value="${esc(a.match || '')}" placeholder="Ex. CASDEN, LIVRET A, 4521" autocomplete="off"><span class="tiny" style="font-weight:500">Mots que votre banque écrit dans le libellé d’un virement vers ou depuis ce compte (séparés par des virgules). Le nom du compte est déjà pris en compte.</span></label>
  <fieldset style="margin-top:12px"><legend>Type</legend><div class="seg light">${[['courant', 'Courant'], ['epargne', 'Épargne'], ['especes', 'Espèces']].map(([v, l]) => `<button type="button" data-group="atype" data-v="${v}" aria-pressed="${tp === v}">${l}</button>`).join('')}</div></fieldset>
  <fieldset style="margin-top:12px"><legend>Carte bancaire</legend><div class="seg light">${[['immediate', 'Immédiate'], ['differee', 'Différée'], ['aucune', 'Aucune']].map(([v, l]) => `<button type="button" data-group="acard" data-v="${v}" aria-pressed="${card === v}">${l}</button>`).join('')}</div>
  <label class="toggle" id="debitRow" style="justify-content:space-between;${card === 'differee' ? '' : 'display:none'}">Débit de la carte le<select name="debitDay" class="in" style="width:auto;height:42px">${Array.from({ length: 31 }, (_, i) => `<option value="${i + 1}" ${(a.debitDay || 10) === i + 1 ? 'selected' : ''}>${i + 1} du mois suivant</option>`).join('')}</select></label></fieldset>
  <div class="grid2" style="margin-top:12px"><label class="f">${inline ? 'Solde actuel' : 'Solde de départ'}<input name="opening" inputmode="decimal" value="${a.opening != null ? amountInput(a.opening) : ''}" placeholder="0,00 €"></label>${dateField('start', a.start || today(), 'date', 'À la date du')}</div>`;
}
function accountForm(a) {
  const isEdit = !!a; const n = a ? state.transactions.filter(t => t.account === a.id).length : 0;
  const body = accountFields(a || {}) + (isEdit ? `<p class="tiny" style="margin:0">${n} opération${n > 1 ? 's' : ''} sur ce compte. Solde de départ : le solde de votre relevé <b>la veille</b> de cette date (avant les opérations de ce jour) ; les opérations de cette date et des suivantes s’y ajoutent.</p>
   <label class="toggle"><input type="checkbox" name="isDefault" ${state.settings.defaultAccount === a.id ? 'checked' : ''}> Compte proposé par défaut pour les nouvelles opérations</label>
   <div class="split" style="display:flex;flex-direction:column;gap:10px"><button type="button" class="btn ghost" data-act="archive">${a.archived ? 'Réactiver le compte' : 'Archiver · compte clôturé'}</button><p class="tiny" style="margin:-4px 0 0;text-align:center">Il disparaît des choix ; son historique reste dans les bilans.</p><button type="button" class="btn danger" data-act="delete">Supprimer le compte…</button></div>` : '');
  openSheet(isEdit ? 'Modifier le compte' : 'Nouveau compte', body, `<button class="btn full" data-act="save">Enregistrer</button>`, {
    save: () => {
      try {
        const e = sf().elements;
        const acc = makeAccount({ id: a?.id, name: e.name.value, bank: e.bank.value, type: getPressed('atype'), card: getPressed('acard'), debitDay: e.debitDay.value, opening: e.opening.value, start: e.start.value, archived: a?.archived, match: e.match?.value });
        if (a) {
          const changedDay = a.card === 'differee' && acc.card === 'differee' && a.debitDay !== acc.debitDay, nowDeferred = a.card !== 'differee' && acc.card === 'differee', noLonger = a.card === 'differee' && acc.card !== 'differee';
          for (const t of state.transactions) if (t.account === a.id && t.type === 'expense') {
            if ((changedDay || noLonger) && t.payment === 'deferred' && t.dueDate > today()) { if (noLonger) { t.payment = 'card'; delete t.dueDate; } else t.dueDate = dueDateFor(acc, t.date); }
            if (nowDeferred && t.payment === 'card' && t.date >= today().slice(0, 7) + '-01') { t.payment = 'deferred'; t.dueDate = dueDateFor(acc, t.date); }
          }
          Object.assign(a, acc);
          if (e.isDefault?.checked) state.settings.defaultAccount = a.id; else if (state.settings.defaultAccount === a.id) delete state.settings.defaultAccount;
        } else state.accounts.push(acc);
        save(); closeSheet(); render(); toast('Compte enregistré');
      } catch (err) { alert(err.message); }
    },
    archive: () => { a.archived = !a.archived; if (a.archived && state.settings.defaultAccount === a.id) delete state.settings.defaultAccount; save(); closeSheet(); render(); toast(a.archived ? 'Compte archivé' : 'Compte réactivé'); },
    delete: () => {
      const others = state.accounts.filter(x => x.id !== a.id && !x.archived);
      if (!n) { if (!confirm('Supprimer le compte « ' + a.name + ' » ?')) return; state.accounts = state.accounts.filter(x => x.id !== a.id); state.schedules = state.schedules.filter(s => s.account !== a.id); save(); closeSheet(); render(); toast('Compte supprimé'); return; }
      openSheet('Supprimer « ' + esc(a.name) + ' »', `<p style="margin:0">Ce compte a <b>${n} opération${n > 1 ? 's' : ''}</b>. Que voulez-vous en faire ?</p>${others.length ? `<label class="f">Les déplacer vers<select name="to">${accOptions(others[0].id)}</select></label><button type="button" class="btn full" data-act="move">Déplacer puis supprimer le compte</button>` : ''}<button type="button" class="btn danger full" data-act="wipe">Tout supprimer (compte et opérations)</button><p class="tiny" style="margin:0">Pour un compte clôturé, « Archiver » est plus sûr : l’historique reste dans les bilans.</p>`, '', {
        move: () => { const to = val('to'); for (const t of state.transactions) if (t.account === a.id) t.account = to; for (const s of state.schedules) if (s.account === a.id) s.account = to; state.transactions = state.transactions.filter(t => !(t.transferId && state.transactions.filter(x => x.transferId === t.transferId).every(x => x.account === to))); state.accounts = state.accounts.filter(x => x.id !== a.id); save(); closeSheet(); render(); toast('Opérations déplacées, compte supprimé'); },
        wipe: () => { if (!confirm('Supprimer définitivement le compte et ses ' + n + ' opérations ?')) return; const tids = new Set(state.transactions.filter(t => t.account === a.id && t.transferId).map(t => t.transferId)); state.transactions = state.transactions.filter(t => t.account !== a.id && !tids.has(t.transferId)); state.schedules = state.schedules.filter(s => s.account !== a.id); state.accounts = state.accounts.filter(x => x.id !== a.id); save(); closeSheet(); render(); toast('Compte supprimé'); }
      });
    }
  });
  sheet.afterPress = g => { if (g === 'acard') $('#debitRow').style.display = getPressed('acard') === 'differee' ? '' : 'none'; };
}
/* Enveloppe */
function budgetSheet(cat) {
  const cats = visibleCategories('expense').filter(c => c.kind === 'out');
  openSheet(cat ? esc(cat) : 'Nouvelle enveloppe', `${cat ? '' : `<label class="f">Catégorie<select name="cat">${cats.map(c => `<option ${state.budgets[c.name] ? 'disabled' : ''}>${esc(c.name)}</option>`).join('')}</select></label>`}<label class="f">Limite par mois<input name="v" inputmode="decimal" value="${cat && state.budgets[cat] ? amountInput(state.budgets[cat]) : ''}" placeholder="0,00 €" style="font:700 22px Outfit,sans-serif;height:54px"></label><p class="tiny" style="margin:0">Laissez vide pour retirer la limite.</p>`, `<button class="btn full" data-act="save">Enregistrer</button>`, {
    save: () => { const c = cat || val('cat'); const v = val('v') ? parseAmount(val('v')) : 0; if (isNaN(v) || v < 0) return alert('Montant incorrect.'); if (v) state.budgets[c] = v; else delete state.budgets[c]; save(); closeSheet(); render(); }
  }, { focus: '[name=v]' });
}
/* ---------- Impression (papier ou PDF) ---------- */
function printSheet() {
  const P = { period: 'month', parts: ['summary', 'cats', 'ops', 'due'] };
  const opt = (k, l, d) => `<label class="toggle"><input type="checkbox" name="p_${k}" ${P.parts.includes(k) ? 'checked' : ''}> <span><b>${l}</b>${d ? ' <span class="tiny">· ' + d + '</span>' : ''}</span></label>`;
  openSheet('Imprimer', `<fieldset><legend>Période</legend><div class="seg light">${[['month', monthLabel(ui.month)], ['year', 'Année ' + ui.month.slice(0, 4)]].map(([v, l]) => `<button type="button" data-group="pperiod" data-v="${v}" aria-pressed="${v === 'month'}">${esc(l)}</button>`).join('')}</div></fieldset>
    <label class="f">Compte<select name="pacc"><option value="">Tous les comptes</option>${activeAccounts().map(a => `<option value="${esc(a.id)}" ${ui.acc === a.id ? 'selected' : ''}>${esc(a.name)}</option>`).join('')}</select></label>
    <fieldset><legend>Contenu</legend>${opt('summary', 'Résumé', 'soldes, revenus, dépenses, reste')}${opt('cats', 'Par catégorie', 'avec sous-catégories')}${opt('ops', 'Liste des opérations')}${opt('due', 'Échéances à venir', 'mois affiché')}</fieldset>
    <p class="tiny" style="margin:0">Dans la fenêtre d’impression, choisissez votre imprimante, ou « Enregistrer au format PDF » pour garder ou envoyer le document.</p>`,
    `<button class="btn full" data-act="go">${ic('print', 18)} Imprimer</button>`, {
    go: () => { const e = sf().elements, parts = ['summary', 'cats', 'ops', 'due'].filter(k => e['p_' + k].checked);
      if (!parts.length) return alert('Cochez au moins un contenu.');
      const html = printReport({ period: getPressed('pperiod') || 'month', acc: e.pacc.value, parts });
      closeSheet(); const pa = $('#printArea'); pa.innerHTML = html;
      setTimeout(() => { window.print(); }, 250); }
  });
}
function printReport(o) {
  const acc = o.acc, y = ui.month.slice(0, 4), months = o.period === 'year' ? Array.from({ length: 12 }, (_, i) => y + '-' + String(i + 1).padStart(2, '0')) : [ui.month];
  const first = months[0] + '-01', last = endOfMonth(months[months.length - 1]);
  const title = o.period === 'year' ? 'Bilan de l’année ' + y : 'Relevé · ' + monthLabel(ui.month);
  const accLabel = acc ? accName(acc) : 'Tous les comptes';
  const m = a => (a < 0 ? '−' : '') + money(Math.abs(a));
  let h = `<header class="pr-head"><img src="../icons/colibri.png" alt="" width="54"><div><h1>${esc(title)}</h1><div class="pr-sub">${esc(accLabel)} · imprimé le ${dateFR(today())}</div></div></header>`;
  const tot = { income: 0, expense: 0, byCat: {}, bySub: {} };
  for (const mo of months) { const t = monthTotals(mo, 'all', acc); tot.income += t.income; tot.expense += t.expense; for (const k in t.byCat) tot.byCat[k] = (tot.byCat[k] || 0) + t.byCat[k]; for (const k in t.bySub) tot.bySub[k] = (tot.bySub[k] || 0) + t.bySub[k]; }
  if (o.parts.includes('summary')) {
    const prev = new Date(first + 'T12:00:00'); prev.setDate(prev.getDate() - 1);
    const d0 = prev.toISOString().slice(0, 10), endAt = last < today() ? last : today();
    const s0 = holdings(d0, acc).total, s1 = holdings(endAt, acc).total;
    h += `<h2>Résumé</h2><table class="pr-t"><tbody>
      <tr><td>Solde au ${dateFR(d0)}</td><td class="n">${m(s0)}</td></tr>
      <tr><td>Revenus</td><td class="n">+${money(tot.income)}</td></tr>
      <tr><td>Dépenses</td><td class="n">−${money(tot.expense)}</td></tr>
      <tr class="b"><td>Reste (revenus − dépenses)</td><td class="n">${m(tot.income - tot.expense)}</td></tr>
      <tr><td>Solde au ${dateFR(endAt)}</td><td class="n">${m(s1)}</td></tr></tbody></table>`;
    if (o.period === 'year') {
      h += `<table class="pr-t"><thead><tr><th>Mois</th><th class="n">Revenus</th><th class="n">Dépenses</th><th class="n">Reste</th></tr></thead><tbody>${months.map(mo => { const t = monthTotals(mo, 'all', acc); return t.income || t.expense ? `<tr><td>${esc(monthLabel(mo))}</td><td class="n">+${money(t.income)}</td><td class="n">−${money(t.expense)}</td><td class="n">${m(t.income - t.expense)}</td></tr>` : ''; }).join('')}</tbody></table>`;
    }
  }
  if (o.parts.includes('cats')) {
    for (const [type, label] of [['expense', 'Dépenses par catégorie'], ['income', 'Revenus par catégorie']]) {
      const cats = Object.entries(tot.byCat).filter(([k]) => k.startsWith(type + '|')).map(([k, v]) => [k.split('|')[1], v]).sort((a, b) => b[1] - a[1]);
      if (!cats.length) continue;
      const sum = cats.reduce((a, [, v]) => a + v, 0);
      h += `<h2>${label}</h2><table class="pr-t"><tbody>${cats.map(([c, v]) => {
        const subs = Object.entries(tot.bySub).filter(([k]) => k.startsWith(type + '|' + c + '|') && k.split('|')[2]).map(([k, w]) => [k.split('|')[2], w]).sort((a, b) => b[1] - a[1]);
        return `<tr class="b"><td>${esc(c)}</td><td class="n">${money(v)}</td><td class="n pc">${Math.round(v * 100 / sum)} %</td></tr>` + subs.map(([s, w]) => `<tr class="sub"><td>${esc(s)}</td><td class="n">${money(w)}</td><td></td></tr>`).join('');
      }).join('')}<tr class="b tot"><td>Total</td><td class="n">${money(sum)}</td><td></td></tr></tbody></table>`;
    }
  }
  if (o.parts.includes('ops')) {
    const ops = months.flatMap(mo => monthTx(mo, acc)).filter(t => !isPlanned(t)).sort((a, b) => a.date.localeCompare(b.date));
    h += `<h2>Opérations (${ops.length})</h2>` + (ops.length ? `<table class="pr-t pr-ops"><thead><tr><th>Date</th><th>Libellé</th><th>Catégorie</th>${acc ? '' : '<th>Compte</th>'}<th class="n">Montant</th></tr></thead><tbody>${ops.map(t => {
      const cat = t.treatment === 'transfer' ? 'Virement interne' : t.treatment === 'settlement' ? 'Débit global carte (déjà compté)' : t.splits?.length > 1 ? 'Ticket détaillé' : t.category + (t.subcategory ? ' › ' + t.subcategory : '');
      return `<tr><td>${dateFR(t.date).slice(0, 5)}</td><td>${esc(t.label)}${t.note ? `<div class="pr-note">${esc(t.note)}</div>` : ''}</td><td>${esc(cat)}</td>${acc ? '' : `<td>${esc(accName(t.account))}</td>`}<td class="n">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</td></tr>`;
    }).join('')}</tbody></table>` : '<p>Aucune opération.</p>');
  }
  if (o.parts.includes('due')) {
    const due = dueList(ui.month, acc).filter(d => !d.tx || isPlanned(d.tx));
    h += `<h2>Échéances à venir · ${esc(monthLabel(ui.month))}</h2>` + (due.length ? `<table class="pr-t"><tbody>${due.map(d => `<tr><td>${dateFR(d.date).slice(0, 5)}</td><td>${esc(d.label)}${d.sched?.note ? ' · ' + esc(d.sched.note) : ''}</td><td class="n">${d.type === 'income' ? '+' : d.type === 'transfer' ? '⇄ ' : '−'}${money(d.amount)}</td></tr>`).join('')}</tbody></table>` : '<p>Rien de prévu.</p>');
  }
  return h;
}
/* Groupes */
function groupsSheet() {
  const count = id => state.categories.filter(c => groupOf(c.name) === id && !Object.values(SYSTEM).includes(c.name)).length;
  const body = `<p class="small" style="margin:0">Cochez « Suivi à part » pour une activité à suivre séparément (location, vente…) : elle aura son onglet sur l’accueil.</p>`
    + groupsList().map((g, i) => `<div class="split-card"><div style="display:flex;gap:8px;align-items:center"><input class="in" data-gi="${i}" name="gname${i}" value="${esc(g.name)}" aria-label="Nom du groupe" ${g.id === 'perso' ? '' : ''} style="flex:1">${g.id === 'perso' ? '' : `<button type="button" class="x" data-act="g-del" data-i="${i}" aria-label="Supprimer le groupe ${esc(g.name)}">${ic('trash', 16)}</button>`}</div>
      <div class="tiny" style="margin-top:6px;display:flex;justify-content:space-between;gap:8px;align-items:center"><span>${count(g.id)} catégorie(s)${g.id === 'perso' ? ' · groupe de base' : ''}</span>${g.id === 'perso' ? '' : `<label style="display:flex;gap:6px;align-items:center"><input type="checkbox" name="gtab${i}" ${g.tab ? 'checked' : ''}> Suivi à part</label>`}</div></div>`).join('')
    + `<div style="display:flex;gap:8px"><input class="in" name="gnew" placeholder="Nouveau groupe (ex. Location appartement)" style="flex:1" autocomplete="off"><button type="button" class="btn" data-act="g-add">Ajouter</button></div>`;
  const read = () => { const e = sf().elements; state.groups = groupsList().map((g, i) => ({ ...g, name: (e['gname' + i]?.value || g.name).trim() || g.name, tab: g.id === 'perso' ? false : !!e['gtab' + i]?.checked })); };
  openSheet('Groupes', body, `<button class="btn full" data-act="save">Enregistrer</button>`, {
    'g-add': () => { read(); const n = val('gnew').trim(); if (!n) return; if (groupsList().some(g => norm(g.name) === norm(n))) return alert('Ce groupe existe déjà.'); state.groups.push({ id: 'g' + uid().slice(0, 8), name: n, tab: true }); save(); groupsSheet(); toast('Groupe ajouté'); },
    'g-del': b => { read(); const g = state.groups[Number(b.dataset.i)], n = count(g.id);
      if (!confirm(`Supprimer le groupe « ${g.name} » ?` + (n ? `\nSes ${n} catégorie(s) passeront dans « Vie courante » (rien n’est perdu).` : ''))) return;
      for (const c of state.categories) if (c.group === g.id) c.group = 'perso';
      state.groups = state.groups.filter(x => x.id !== g.id); if (ui.group === g.id) ui.group = 'all'; save(); groupsSheet(); toast('Groupe supprimé'); },
    save: () => { read(); save(); closeSheet(); render(); toast('Groupes enregistrés'); }
  });
}
/* Catégorie */
function categoryForm(name) {
  const c = name ? catByName(name) : { name: '', group: 'perso', kind: 'out', subs: [], hidden: false };
  const look = catLook(name || ''); let pickIcon = look.icon, pickColor = look.color, lookTouched = false;
  const lookHTML = () => `<div class="icgrid" id="icgrid">${Object.keys(CI).filter(k => !['transfer', 'card'].includes(k)).map(k => `<button type="button" class="icopt" data-act="ic-pick" data-k="${k}" aria-pressed="${k === pickIcon}" style="--c:${pickColor}" aria-label="Icône ${k}">${I(CI[k], 20)}</button>`).join('')}</div><div class="swatches">${PALETTE.map(col => `<button type="button" class="sw" data-act="col-pick" data-c="${col}" aria-pressed="${col === pickColor}" style="background:${col}" aria-label="Couleur ${col}"></button>`).join('')}</div>`;
  const used = name ? state.transactions.filter(t => parts(t).some(p => p.category === name)).length : 0;
  const body = `<label class="f">Nom<input name="name" value="${esc(c.name)}" autocomplete="off"></label>
  <div class="grid2"><label class="f">Groupe<select name="group">${groupsList().map(g => `<option value="${esc(g.id)}" ${groupOf(c.name || '') === g.id && (c.group === g.id || !groupById(c.group)) ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select></label><label class="f">Plutôt<select name="kind"><option value="out" ${c.kind !== 'in' ? 'selected' : ''}>Dépense</option><option value="in" ${c.kind === 'in' ? 'selected' : ''}>Revenu</option></select></label></div>
  <fieldset><legend>Sous-catégories</legend><div class="pills" id="subs">${c.subs.map((s, i) => `<span class="pill s" style="display:inline-flex;align-items:center;gap:4px">${esc(s)}<button type="button" class="link" data-act="sub-del" data-i="${i}" aria-label="Retirer ${esc(s)}" style="padding:0 2px">${ic('x', 14)}</button></span>`).join('') || '<span class="tiny">Aucune</span>'}</div><div style="display:flex;gap:8px;margin-top:10px"><input class="in" name="newsub" placeholder="Nouvelle sous-catégorie"><button type="button" class="btn sm" data-act="sub-add">Ajouter</button></div></fieldset>
  <fieldset><legend>Icône et couleur</legend><div id="lookBox">${lookHTML()}</div></fieldset>
  ${name ? `<label class="toggle"><input type="checkbox" name="hidden" ${c.hidden ? 'checked' : ''}> Masquer (n’est plus proposée ; l’historique reste)</label><p class="tiny" style="margin:0">${used} opération${used > 1 ? 's' : ''} dans cette catégorie. Un nouveau nom est appliqué à toutes.</p>` : ''}`;
  const subs = [...c.subs];
  const draw = () => { $('#subs').innerHTML = subs.map((s, i) => `<span class="pill s" style="display:inline-flex;align-items:center;gap:4px">${esc(s)}<button type="button" class="link" data-act="sub-del" data-i="${i}" aria-label="Retirer ${esc(s)}" style="padding:0 2px">${ic('x', 14)}</button></span>`).join('') || '<span class="tiny">Aucune</span>'; };
  openSheet(name ? 'Catégorie' : 'Nouvelle catégorie', body, (name && !used ? `<button class="btn danger" data-act="del" aria-label="Supprimer">${ic('trash', 18)}</button>` : '') + `<button class="btn full" data-act="save">Enregistrer</button>`, {
    'sub-add': () => { const v = val('newsub').trim(); if (v && !subs.some(s => norm(s) === norm(v))) subs.push(v); sf().elements.newsub.value = ''; draw(); },
    'sub-del': b => { subs.splice(Number(b.dataset.i), 1); draw(); },
    'ic-pick': b => { pickIcon = b.dataset.k; lookTouched = true; $('#lookBox').innerHTML = lookHTML(); },
    'col-pick': b => { pickColor = b.dataset.c; lookTouched = true; $('#lookBox').innerHTML = lookHTML(); },
    save: () => {
      const nn = val('name').trim(); if (!nn) return alert('Donnez un nom.');
      if (nn !== name && state.categories.some(x => norm(x.name) === norm(nn))) return alert('Cette catégorie existe déjà.');
      if (name && nn !== name) { for (const r of state.rules || []) if (r.category === name) r.category = nn; for (const t of state.transactions) { if (t.category === name) t.category = nn; for (const l of t.splits || []) if (l.category === name) l.category = nn; } for (const s of state.schedules) if (s.category === name) s.category = nn; if (state.budgets[name] != null) { state.budgets[nn] = state.budgets[name]; delete state.budgets[name]; } }
      const n = { name: nn, group: val('group'), kind: val('kind'), subs, hidden: !!sf().elements.hidden?.checked };
      if (lookTouched) { n.icon = pickIcon; n.color = pickColor; }
      if (name) Object.assign(c, n); else state.categories.push(n);
      save(); closeSheet(); render(); toast('Catégorie enregistrée');
    },
    del: () => { if (!confirm('Supprimer la catégorie « ' + name + ' » ?')) return; state.categories = state.categories.filter(x => x.name !== name); delete state.budgets[name]; save(); closeSheet(); render(); }
  });
}

/* Import CSV : aperçu puis confirmation */
function importPreview(fileName, accId, res, txt, opt = {}) {
  const bank = txt && !opt.card ? csvBankGuess(txt) : '', bankAcc = accountForBank(bank), mismatch = bank && bankAcc && bankAcc.id !== accId, noAcc = bank && !bankAcc;
  const accBox = `<label class="f">Compte qui reçoit ces opérations<select data-change="imp-acc2">${accOptions(accId)}</select></label>${mismatch ? `<p class="alert" style="display:block;border-color:#B23A2A"><b>Attention :</b> ce fichier vient de ${bank === 'revolut' ? 'Revolut' : esc(bank)}, mais le compte choisi est « ${esc(accName(accId))} ». <button type="button" class="link" data-act="imp-fix">Importer dans « ${esc(bankAcc.name)} »</button></p>` : ''}${noAcc ? `<p class="alert" style="display:block">Ce fichier vient de ${bank === 'revolut' ? 'Revolut' : esc(bank)}. Vérifiez que « ${esc(accName(accId))} » est bien le bon compte.</p>` : ''}`;
  const items = res.items, man = items.filter(i => i.manual), fresh = items.filter(i => !i.dup && !i.manual), dups = items.length - fresh.length - man.length, sett = fresh.filter(i => i.settlement).length;
  const dates = items.map(i => i.date).sort();
  const body = `<div class="card" style="background:var(--bg)"><div class="b">${esc(fileName)}</div><div class="small">${items.length ? 'Du ' + dateFR(dates[0]) + ' au ' + dateFR(dates[dates.length - 1]) : 'Aucune ligne lisible'} · compte ${esc(accName(accId))}</div><div class="grid3 split"><div><div class="tiny">Nouvelles</div><div class="b">${fresh.length}</div></div><div><div class="tiny">Déjà présentes</div><div class="b">${dups + man.length}</div></div><div><div class="tiny">Ignorées</div><div class="b">${res.skipped}</div></div></div></div>${man.length ? `<details class="alert" style="display:block"><summary style="cursor:pointer">${ic('check', 18)} ${man.length} ligne${man.length > 1 ? 's' : ''} déjà saisie${man.length > 1 ? 's' : ''} à la main : ignorée${man.length > 1 ? 's' : ''}, vos saisies ne sont pas modifiées · voir</summary><div style="margin-top:8px">${man.map(i => `<div class="tiny" style="padding:4px 0;border-top:1px solid var(--line)">${dateFR(i.date).slice(0, 5)} · ${esc(i.label)} · ${i.type === 'income' ? '+' : '−'}${money(i.amount)}<br><b>= ${esc(i.manual.label)}</b> du ${dateFR(i.manual.date).slice(0, 5)} (${esc(i.manual.category)})</div>`).join('')}</div></details>` : ''}${fresh.some(i => i.due) ? `<p class="alert">${ic('check', 18)}<span>${fresh.filter(i => i.due).length} ligne(s) confirment des échéances prévues (EDF, crédit…) : elles ne seront pas comptées deux fois.</span></p>` : ''}${fresh.some(i => i.transferAcc || i.leg) ? `<p class="alert">⇄ <span>${fresh.filter(i => i.transferAcc || i.leg).length} virement(s) entre vos comptes reconnu(s) : ni dépense ni revenu, et pas de doublon avec l’autre compte.</span></p>` : ''}${sett ? `<p class="alert">${ic('card', 18)}<span>${sett} débit${sett > 1 ? 's' : ''} global${sett > 1 ? 'aux' : ''} de carte différée reconnu${sett > 1 ? 's' : ''} : ${sett > 1 ? 'ils ne seront' : 'il ne sera'} pas compté${sett > 1 ? 's' : ''} deux fois.</span></p>` : ''}<div class="card list" style="padding:0">${fresh.slice(0, 25).map(i => `<div class="row-item"><span class="grow"><span class="t" style="display:block">${esc(i.label)}</span><span class="s" style="display:block">${dateFR(i.date)} · ${i.due ? '✓ confirme l’échéance « ' + esc(i.due.label) + ' »' : i.leg ? '⇄ virement déjà saisi' + (i.transferAcc ? ' · ' + esc(accName(i.transferAcc)) : '') : i.transferAcc ? '⇄ virement ' + (i.type === 'expense' ? 'vers ' : 'depuis ') + esc(accName(i.transferAcc)) : i.settlement ? 'débit global carte · déjà compté' : esc(i.category) + (i.subcategory ? ' / ' + esc(i.subcategory) : '')}</span></span><span class="amt ${i.settlement || i.transferAcc || i.leg ? '' : i.type === 'income' ? 'pos' : 'neg'}">${i.type === 'income' ? '+' : '−'}${money(i.amount)}</span></div>`).join('')}</div>${fresh.length > 25 ? `<p class="tiny" style="margin:0">… et ${fresh.length - 25} autres.</p>` : ''}<p class="tiny" style="margin:0">Les catégories sont devinées d’après vos opérations précédentes ; les autres vont dans « Autres ». Un virement vers un de vos comptes non reconnu ? Ouvrez l’opération après l’import et touchez « C’est un virement entre mes comptes ». Vous pourrez annuler cet import depuis Sauvegardes.</p>`;
  const reopen = id => { try { importPreview(fileName, id, analyseCSV(txt, id, opt), txt, opt); } catch (err) { alert(err.message); } };
  const dateLbl = fresh.filter(i => /^\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}$/.test(i.label.trim())).length;
  const warnLbl = dateLbl && dateLbl >= fresh.length / 3 ? `<p class="alert" style="display:block;border-color:#B23A2A"><b>Attention :</b> ${dateLbl} libellé(s) ressemblent à des dates. La colonne du libellé n’a peut-être pas été reconnue : n’importez pas, et envoyez une capture des titres de colonnes.</p>` : '';
  openSheet(opt.card ? 'Importer le relevé de carte' : 'Importer le relevé', (opt.card ? `<p class="alert" style="display:block">${ic('card', 18)} Relevé de la <b>carte différée</b> de « ${esc(accName(accId))} » : chaque nouvelle ligne devient un achat débité le ${accountById(accId)?.debitDay || 10} du mois suivant.</p>` : txt ? accBox : '') + warnLbl + body, fresh.length ? `<button class="btn full" data-act="ok" ${mismatch ? 'style="background:#B23A2A"' : ''}>Importer ${fresh.length} opération${fresh.length > 1 ? 's' : ''} dans « ${esc(accName(accId))} »</button>` : '', {
    ok: () => { if (mismatch && !confirm('Ce fichier semble venir de ' + (bank === 'revolut' ? 'Revolut' : bank) + '. Importer quand même dans « ' + accName(accId) + ' » ?')) return; const b = commitImport(fileName, accId, items, opt); save(); closeSheet(); render(); toast(b.ids.length + ' opérations importées dans « ' + accName(accId) + (opt.card ? ' » (carte)' : ' »')); if (b.changed?.length) setTimeout(() => alert('Prix changés depuis le mois dernier :\n' + b.changed.map(c => '• ' + c.label + ' : ' + money(c.to) + ' au lieu de ' + money(c.from)).join('\n') + '\n\nPour garder le nouveau prix les mois suivants, modifiez l’échéance dans Échéances › Mes échéances.'), 400); },
    'imp-fix': () => reopen(bankAcc.id)
  });
  sheet.changes = { 'imp-acc2': el => reopen(el.value) };
}

/* ---------- Événements ---------- */
function resteSheet() {
  const m = ui.month, acc = ui.acc || '', g = ui.group || 'all', cur = thisMonth();
  const tot = monthTotals(m, g, acc), pl = m >= cur ? monthPlanned(m, g, acc) : { income: 0, expense: 0 };
  const r0 = tot.income - tot.expense, r1 = r0 + pl.income - pl.expense, mon = esc(monthLabel(m).toLowerCase());
  const kv = (k, v, cls = '', bold = false) => `<div class="kv${bold ? ' tot' : ''}"><span>${k}</span><span class="num ${cls}">${v}</span></div>`;
  let h = `<p class="small" style="margin:0 0 10px">Le <b>Reste</b>, c’est vos <b>revenus moins vos dépenses</b> comptés pour ${mon}${g === 'perso' ? ' (vue Personnel : sans ' + esc(tabGroups().map(x => x.name).join(', ')) + ')' : g !== 'all' ? ' (' + esc(groupName(g)) + ' seulement)' : ''}. C’est le résultat du budget du mois, <b>pas l’argent sur vos comptes</b>.</p>`;
  h += `<div class="kvbox">${kv('Revenus déjà comptés', '+' + money(tot.income), 'pos')}${kv('Dépenses déjà comptées', '−' + money(tot.expense), 'neg')}${kv('Reste à ce jour', money(r0), r0 < 0 ? 'neg' : '', true)}</div>`;
  if (pl.income || pl.expense) h += `<div class="kvbox">${kv('Revenus encore prévus', '+' + money(pl.income), 'pos')}${kv('Dépenses encore prévues', '−' + money(pl.expense), 'neg')}${kv('Reste prévu fin ' + mon.split(' ')[0], money(r1), r1 < 0 ? 'neg' : '', true)}</div>`;
  if (m === cur) {
    const ni = mainIncome(acc), hold = holdings(today(), acc), fin = forecast(m, acc);
    h += `<h3 class="kvh">Argent disponible sur ${acc ? 'le compte' : 'vos comptes'}</h3><div class="kvbox">${kv('Aujourd’hui', money(hold.total))}`;
    if (ni) { const f = forecastAt(prevDay(ni.date), acc); h += kv(`Avant le revenu principal<br><span class="tiny">${esc(ni.label)} · ${money(ni.amount)} le ${dateFR(ni.date).slice(0, 5)}</span>`, money(f.total), f.total < 0 ? 'neg' : '', true); }
    h += kv('Fin du mois prévue', money(fin.total)) + `</div>`;
    h += `<div class="alert" style="margin-top:10px"><span>« Avant le revenu principal » = ce qu’il vous restera la veille de l’arrivée de votre plus gros revenu prévu (ex. la pension de fin de mois), une fois passés les prélèvements, échéances et débits de carte différée prévus d’ici là.${ni ? '' : ' Ajoutez votre salaire ou pension dans Échéances pour voir ce montant.'}</span></div>`;
  }
  if (r0 < 0 && m === cur) h += `<div class="alert" style="margin-top:10px"><span>Un Reste négatif en cours de mois est normal si votre revenu arrive en fin de mois : il n’est pas encore compté.<br><b>Votre revenu de fin de mois sert à payer le mois suivant ?</b> Dans son échéance, cochez « Compte pour le budget du mois suivant » : il sera compté dans le Reste du mois suivant.</span></div>`;
  openSheet('Reste · ' + esc(monthLabel(m)), h, `<button class="btn full" data-act="close">J’ai compris</button>`);
}
function act(name, b) {
  switch (name) {
    case 'reste-info': resteSheet(); break;
    case 'tab': ui.tab = b.dataset.tab; ui.page = null; render(); scrollTo(0, 0); break;
    case 'page': ui.tab = 'plus'; ui.page = b.dataset.page; render(); scrollTo(0, 0); break;
    case 'back': ui.page = null; render(); break;
    case 'month': ui.month = addMonths(ui.month, Number(b.dataset.d)); render(); break;
    case 'year': ui.year += Number(b.dataset.d); render(); break;
    case 'groups': groupsSheet(); break;
    case 'print': printSheet(); break;
    case 'triage': triage(0); break;
    case 'rules': rulesSheet(); break;
    case 'merge': mergeSheet(); break;
    case 'merge-undo': { let raw = null; try { raw = localStorage.getItem(KEY + '-before-merge'); } catch {} if (!raw || !confirm('Revenir aux catégories d’avant le regroupement ?\nLes opérations saisies depuis seront aussi annulées.')) break;
      state = validate(JSON.parse(raw)); try { localStorage.removeItem(KEY + '-before-merge'); } catch {} save(); render(); toast('Regroupement annulé'); break; }
    case 'trial-reload': { const raw = localStorage.getItem(V2KEY); if (!raw) { alert('Aucune donnée v2 sur cet appareil.'); break; }
      if (!confirm('Remplacer les données de cette version d’essai par une nouvelle copie de vos données v2 ?\nLa v2 n’est pas modifiée.')) break;
      state = validate(JSON.parse(raw)); save({ noHistory: true }); render(); toast('Données recopiées depuis la v2'); break; }
    case 'group': ui.group = b.dataset.g; try { localStorage.setItem(ED.key + '-ui-group', ui.group); } catch {} render(); break;
    case 'bilan-group': ui.bilanGroup = b.dataset.g; render(); break;
    case 'ops-filter': ui.ops = b.dataset.f; render(); break;
    case 'card-point': ui.cardPoint = !ui.cardPoint; ui.undoDel = null; render(); break;
    case 'store-search': ui.tab = 'ops'; ui.page = null; ui.q = b.dataset.q; ui.qMonth = ''; ui.ops = 'all'; render(); break;
    case 'stores': storesSheet(); break;
    case 'cash-create': cashCreate(); break;
    case 'purge': purgeSheet(); break;
    case 'purge-undo': { if (!confirm('Remettre les opérations effacées lors du dernier effacement ?')) break; const n = undoPurge(); save(); render(); toast(n + ' opération(s) remise(s)'); break; }
    case 'point-mode': ui.point = !ui.point; ui.undoDel = null; if (!ui.point && ui.ops === 'unchecked') ui.ops = 'all'; render(); break;
    case 'point-del': {
      const t = state.transactions.find(x => x.id === b.dataset.id); if (!t) break;
      if (!confirm('Supprimer « ' + t.label + ' » (' + (t.type === 'income' ? '+' : '−') + money(t.amount) + ' le ' + dateFR(t.date).slice(0, 5) + ') ?' + (t.transferId ? '\nLes deux côtés du virement seront supprimés.' : ''))) break;
      const gone = state.transactions.filter(x => x.id === t.id || (t.transferId && x.transferId === t.transferId)), chk = {};
      for (const x of gone) { if (state.checks?.[x.id]) chk[x.id] = state.checks[x.id]; delete state.checks?.[x.id]; }
      deleteTx(t.id); ui.undoDel = { txs: JSON.parse(JSON.stringify(gone)), chk }; save(); render(); toast('Supprimée · « Annuler » dans le cadre de pointage'); break;
    }
    case 'point-undo': { const u = ui.undoDel; if (!u) break; state.transactions.push(...u.txs); Object.assign(state.checks ||= {}, u.chk); ui.undoDel = null; save(); render(); toast('Opération restaurée'); break; }
    case 'harmo': harmonizeSheet(); break;
    case 'harmo-off': { try { localStorage.setItem(ED.key + '-harmo-off', b.dataset.v); } catch { } render(); break; }
    case 'point': { const t = state.transactions.find(x => x.id === b.dataset.id); if (!t) break; if (t.importId) { toast('Ligne importée du relevé : déjà pointée'); break; } toggleCheck(t.id); save({ silent: true }); render(); break; }
    case 'clear-q': ui.q = ''; ui.qMonth = ''; render(); break;
    case 'q-month': { const ms = ui._qMonths || []; ui.qMonth = ui.qMonth ? addMonths(ui.qMonth, Number(b.dataset.d)) : (ms[0] || ui.month); render(); break; }
    case 'q-month-all': ui.qMonth = ''; render(); break;
    case 'add': addMenu(); break;
    case 'form': {
      const f = b.dataset.form;
      if (f === 'expense' || f === 'income') txForm(f, { category: b.dataset.cat });
      else if (f === 'sale') cashMoveSheet('sale', b.dataset.id);
      else if (f === 'cash') { const ca = b.dataset.id || cashAccounts()[0]?.id; if (ca) { closeSheet(); ui.tab = 'plus'; ui.page = 'cash'; ui.cashAcc = ca; render(); scrollTo(0, 0); } else cashCreate(); }
      else if (f === 'atm') atmSheet(b.dataset.id);
      else if (f === 'cb') txForm('expense', { payment: 'card' });
      else if (f === 'courses') { closeSheet(); ui.tab = 'plus'; ui.page = 'courses'; render(); scrollTo(0, 0); }
      else if (f === 'cash-in' || f === 'cash-out') cashMoveSheet(f === 'cash-in' ? 'in' : 'out', b.dataset.id);
      else if (f === 'cash-count') countSheet(b.dataset.id);
      else if (f === 'cash-deposit') depositSheet(b.dataset.id);
      else if (f === 'dict') txForm('expense', { autoDict: true });
      else if (f === 'bungalow') bungalowForm();
      else if (f === 'transfer') transferForm();
      else if (f === 'schedule') scheduleForm();
      else if (f === 'debt') debtNew();
      else if (f === 'account') accountForm(b.dataset.id ? accountById(b.dataset.id) : null);
      else if (f === 'category') categoryForm(b.dataset.name);
      break;
    }
    case 'edit-tx': { const t = state.transactions.find(x => x.id === b.dataset.id); if (t) txForm(t.type, { tx: t }); break; }
    case 'detail-tx': { const t = state.transactions.find(x => x.id === b.dataset.id); if (t) txForm(t.type, { tx: t, split: true }); break; }
    case 'due-open': { if (b.dataset.key.startsWith('f:')) { const t = state.transactions.find(x => x.id === b.dataset.key.slice(2)); if (t) txForm(t.type, { tx: t }); break; } const d = dueList(ui.month, ui.acc).find(x => x.key === b.dataset.key); if (d) dueSheet(d); break; }
    case 'due-ok': { const d = dueList(ui.month, ui.acc).find(x => x.key === b.dataset.key); if (!d) break; confirmDue(d, d.amount, d.date <= today() ? d.date : today()); save(); render(); toast('✓ ' + d.label + ' enregistré'); break; }
    case 'sched-list': schedulesList(); break;
    case 'subs-find': subsFind(); break;
    case 'sub-stop': { const sc = state.schedules.find(x => x.id === b.dataset.id); if (!sc) break; sc.end = b.dataset.end < sc.start ? sc.start : b.dataset.end; save(); render(); toast(sc.label + ' arrêté : plus prévu après ' + monthLabel(sc.end).toLowerCase()); break; }
    case 'sub-keep': { const sc = state.schedules.find(x => x.id === b.dataset.id); if (!sc) break; sc.stillOn = b.dataset.m; save(); render(); toast('Noté : ' + sc.label + ' continue'); break; }
    case 'loan': { const l = (state.loans || []).find(x => x.id === b.dataset.id); if (l) (l.kind === 'debt' || l.kind === 'owed' ? debtSheet : loanSheet)(l); break; }
    case 'debt-new': debtNew(); break;
    case 'debt-list': debtListSheet(); break;
    case 'loan-new': loanForm(null); break;
    case 'budget': budgetSheet(b.dataset.cat); break;
    case 'card-detail': cardDetailSheet(b.dataset.m, b.dataset.g, b.dataset.acc, b.dataset.w); break;
    case 'export-csv': download(ED.key + '-operations-' + today() + '.csv', exportCSV(), 'text/csv;charset=utf-8'); break;
    case 'export-json': download(ED.key + '-sauvegarde-' + today() + '.json', JSON.stringify(state, null, 1), 'application/json'); break;
    case 'undo-import': { const bt = state.imports.find(x => x.id === b.dataset.id); if (bt && confirm('Annuler l’import « ' + bt.name + ' » ? Ses ' + (bt.ids.length + (bt.restore?.length || 0)) + ' opérations seront retirées ou remises en « prévue ».')) { const n = undoImport(bt.id); save(); render(); toast(n + ' opérations retirées'); } break; }
    case 'copy-v1': {
      const v1 = readV1Local(); if (!v1) break;
      if (!isEmptyState(state) && !confirm('Remplacer les données de cet appareil par une copie de l’ancienne version (v1) ?')) break;
      try { const before = state; state = convertV1(v1); ui.onboard = null; save(); render(); toast('Données copiées : ' + state.transactions.length + ' opérations, ' + state.accounts.length + ' comptes'); if (before.accounts?.length) {} } catch (e) { alert(e.message); }
      break;
    }
    case 'history': {
      let h = []; try { h = JSON.parse(localStorage.getItem(KEY + '-history') || '[]'); } catch {}
      if (!h.length) { alert('Pas encore d’historique.'); break; }
      openSheet('Revenir en arrière', `<p class="small" style="margin:0">Les 5 derniers états enregistrés sur cet appareil.</p><div class="card list" style="padding:0">${h.map((x, i) => { let n = '?'; try { n = JSON.parse(x.data).transactions.length; } catch {} return `<button class="row-item" data-act="restore-h" data-i="${i}"><span class="grow"><span class="t" style="display:block">${new Date(x.at).toLocaleString('fr-FR')}</span><span class="s" style="display:block">${n} opérations</span></span><span class="link">Revenir</span></button>`; }).join('')}</div>`, '', {
        'restore-h': bb => { if (!confirm('Revenir à cet état ? L’état actuel sera gardé dans l’historique.')) return; try { state = validate(JSON.parse(h[Number(bb.dataset.i)].data)); save(); closeSheet(); render(); toast('État restauré'); } catch (e) { alert(e.message); } }
      });
      break;
    }
    case 'restore-preset': { let n = 0; for (const p of presetCategories()) { const c = catByName(p.name); if (!c) { state.categories.push(p); n++; } else { for (const s of p.subs) if (!c.subs.includes(s)) { c.subs.push(s); n++; } if (c.hidden) { c.hidden = false; n++; } } } save(); render(); toast(n ? n + ' éléments rajoutés' : 'Rien ne manquait'); break; }
    case 'reset': if (confirm('Effacer toutes les données v2 de cet appareil ?\nLa version actuelle n’est pas touchée. Les données v2 restent dans Google Drive si la sauvegarde était activée.') && confirm('Vraiment tout effacer ?')) { state = blank(); try { localStorage.removeItem(KEY); localStorage.removeItem('mon-budget-v2-sync'); } catch {} ui.tab = 'home'; ui.page = null; render(); } break;
    case 'onb-start': ui.onboard = 'profile'; render(); scrollTo(0, 0); break;
    case 'prof-t': { const k = b.dataset.k, s = ui.prof ||= []; const i = s.indexOf(k); if (i >= 0) s.splice(i, 1); else s.push(k); b.setAttribute('aria-pressed', String(i < 0)); break; }
    case 'onb-profile': applyProfile(ui.prof || [], 'replace'); ui.onboard = 'accounts'; render(); scrollTo(0, 0); break;
    case 'profile': profileSheet(); break;
    case 'onb-add': {
      const w = document.querySelector('.welcome'); const q = n => w.querySelector(`[name=${n}]`)?.value; const gp = g => w.querySelector(`[data-group="${g}"][aria-pressed="true"]`)?.dataset.v;
      try { const a = makeAccount({ name: q('name'), bank: q('bank'), type: gp('atype'), card: gp('acard'), debitDay: q('debitDay'), opening: q('opening'), start: q('start'), match: q('match') }); state.accounts.push(a); if (!state.settings.defaultAccount) state.settings.defaultAccount = a.id; save({ silent: true }); render(); toast('Compte « ' + a.name + ' » ajouté'); } catch (e) { alert(e.message); }
      break;
    }
    case 'onb-done': if (state.accounts.length) { ui.onboard = null; save(); render(); toast('C’est prêt. Touchez + pour ajouter une opération.'); } break;
    case 'drive-start': window.driveStart ? window.driveStart() : alert('Google Drive n’est pas disponible.'); break;
    case 'sync-chip': window.driveChipClick?.(); break;
    case 'close': closeSheet(); break;
  }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  const g = e.target.closest('[data-group]');
  if (g && !b) { const root = g.closest('#sf') || g.closest('.welcome'); root.querySelectorAll(`[data-group="${g.dataset.group}"]`).forEach(x => x.setAttribute('aria-pressed', String(x === g))); if (g.dataset.group === 'acard') { const r = root.querySelector('#debitRow'); if (r) r.style.display = g.dataset.v === 'differee' ? '' : 'none'; } if (g.closest('#sf')) sheet.afterPress?.(g.dataset.group); return; }
  if (!b) return;
  const n = b.dataset.act;
  if (n === 'pick-date') { e.preventDefault(); openPicker(b); return; }
  if (b.closest('#sheet') && sheet.acts[n]) { e.preventDefault(); sheet.acts[n](b); return; }
  if (n === 'close' || !b.closest('#sheet') || ['form', 'edit-tx'].includes(n)) { if (b.closest('#sheet') && n !== 'close') closeSheet(); act(n, b); }
});
document.addEventListener('input', e => {
  const el = e.target;
  if (el.closest('#sheet')) { const k = el.dataset.input || el.name; sheet.inputs?.[k]?.(el); return; }
  if (el.dataset.input === 'q') { ui.q = el.value; clearTimeout(act._q); act._q = setTimeout(() => { const pos = el.selectionStart; render(); const q = $('#q'); if (q) { q.focus(); q.setSelectionRange(pos, pos); } }, 250); }
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.closest('#sheet')) { const k = el.dataset.change; if (k && sheet.changes?.[k]) sheet.changes[k](el); else sheet.changes?.any?.(el); return; }
  const k = el.dataset.change;
  if (k === 'acc') { ui.acc = el.value; render(); }
  if (k === 'q-month') { ui.qMonth = el.value; render(); return; }
  if (k === 'import-csv' && el.files[0]) { const f = el.files[0], acc0 = $('#impAcc').value; f.text().then(txt => { let res; const acc = accountForBank(csvBankGuess(txt))?.id || acc0; try { res = analyseCSV(txt, acc); } catch (err) { if (/�/.test(txt)) return new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsText(f, 'windows-1252'); }).then(t2 => { try { importPreview(f.name, acc, analyseCSV(t2, acc), t2); } catch (e2) { alert(e2.message); } }); alert(err.message); return; } if (/�/.test(txt)) { const fr = new FileReader(); fr.onload = () => { try { importPreview(f.name, acc, analyseCSV(fr.result, acc), fr.result); } catch (e2) { alert(e2.message); } }; fr.readAsText(f, 'windows-1252'); return; } importPreview(f.name, acc, res, txt); if (acc !== acc0) toast('Fichier Revolut : compte « ' + accName(acc) + ' » choisi automatiquement'); }); el.value = ''; }
  if (k === 'cash-acc') { ui.cashAcc = el.value; render(); return; }
  if (k === 'import-card' && el.files[0]) { const f = el.files[0], acc = el.dataset.acc; const go = txt => { try { importPreview(f.name, acc, analyseCSV(txt, acc, { card: true }), txt, { card: true }); } catch (err) { alert(err.message); } }; f.text().then(txt => { if (/�/.test(txt)) { const fr = new FileReader(); fr.onload = () => go(fr.result); fr.readAsText(f, 'windows-1252'); } else go(txt); }); el.value = ''; }
  if (k === 'restore-json' && el.files[0]) { el.files[0].text().then(txt => { try { const d = JSON.parse(txt); const s = d.v === 2 ? validate(d) : convertV1(d); if (!confirm('Remplacer les données v2 de cet appareil par cette sauvegarde (' + s.transactions.length + ' opérations) ?')) return; state = s; ui.onboard = null; save(); render(); toast('Sauvegarde restaurée'); } catch (err) { alert('Restauration impossible : ' + err.message); } }); el.value = ''; }
});
onSavedHook = () => window.driveOnSaved?.();
render();
if (state._repaired) { const n = state._repaired; delete state._repaired; save(); setTimeout(() => toast(n + ' virement(s) incorrect(s) corrigé(s) : à reclasser dans « À catégoriser »'), 600); }
