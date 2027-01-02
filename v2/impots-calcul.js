/* ---------- Mon Budget v2 · Aide impôts : moteur de calcul ----------
   Fichier autonome, sans interface : il reçoit des montants (en euros) et rend le détail du calcul.
   Il ne lit ni n'écrit aucune donnée de l'appli. C'est une estimation, pas un conseil fiscal :
   seul l'avis d'impôt fait foi.
   Sources des paramètres : brochure pratique et aide-mémoire impots.gouv.fr 2026 (revenus 2025),
   BOFiP du 07/04/2026 (barème, quotient familial, décote), service-public.gouv.fr. */
(function (root) {
'use strict';

/* Paramètres par année de revenus. N'ajouter une année qu'avec des chiffres officiels vérifiés. */
const PARAMS = Object.freeze({
  2025: Object.freeze({
    verifie: true,
    libelle: 'Revenus 2025 (déclaration 2026)',
    bareme: Object.freeze([[11600, 0], [29579, 0.11], [84577, 0.30], [181917, 0.41], [Infinity, 0.45]]),
    qf: Object.freeze({ demiPart: 1807, caseL: 1079, parentIsole2DemiParts: 4262, complementInvalide: 1801 }),
    decote: Object.freeze({ seul: 897, couple: 1483, taux: 0.4525 }),
    pensions10: Object.freeze({ min: 454, max: 4439 }),
    salaires10: Object.freeze({ min: 509, max: 14555 }),
    agees: Object.freeze({ seuil1: 17670, montant1: 2822, seuil2: 28430, montant2: 1411 }),
    dom: Object.freeze({ dom30: Object.freeze({ taux: 0.30, plafond: 2450 }), dom40: Object.freeze({ taux: 0.40, plafond: 4050 }) }),
    meuble: Object.freeze({ classe: Object.freeze({ abattement: 0.50, plafond: 77700 }), nonClasse: Object.freeze({ abattement: 0.30, plafond: 15000 }), minimum: 305 }),
    foncierMicro: Object.freeze({ abattement: 0.30, plafond: 15000 }),
    microServices: Object.freeze({ abattement: 0.50, plafond: 77700, minimum: 305, tauxVL: 0.017 }),
    lmp: 23000,
    ps: Object.freeze({ meuble: 0.186, placements: 0.172 }),
    pfu: 0.128, abattementDividendes: 0.40,
    dons: Object.freeze({ taux75: 0.75, plafond75Avant: 1000, plafond75Total: 2000, taux66: 0.66, limite66: 0.20 }),
    aideDomicile: Object.freeze({ taux: 0.50, base: 12000, premiereAnnee: 15000, parPersonne: 1500, max: 15000, maxPremiere: 18000, invalide: 20000 }),
    ehpad: Object.freeze({ taux: 0.25, plafond: 10000 }),
    syndicat: Object.freeze({ taux: 0.66, limite: 0.01 }),                 // 66 %, cotisations retenues dans la limite de 1 % des salaires et pensions
    garde: Object.freeze({ taux: 0.50, plafond: 3500 }),                   // enfant de moins de 6 ans au 1er janvier, par enfant
    scolarite: Object.freeze({ college: 61, lycee: 153, superieur: 183 }), // par enfant
    per: Object.freeze({ plancher: 4637 }),                                // plafond minimum des versements 2025 (10 % du PASS 2024)
    recouvrement: Object.freeze({ seuil: 61, seuilApresCredit: 12 })
  }),
  /* Revenus 2026 : loi de finances 2027, n° 2026-1330 du 30 décembre 2026 (Journal officiel du 31 décembre 2026).
     Officiel : barème, quotient familial et décote (art. 2), fin de la réduction pour frais de scolarité (art. 3),
     abattement des retraites limité à 1 000 € par foyer, avec une exception d'un an (art. 7).
     Estimé, car la loi ne donne pas ces montants (champ « estimes ») : ceux qui suivent la 1re tranche du barème (× 11 855 / 11 600).
     Arrondis de l'article 157 bis du CGI pour les personnes âgées : euro supérieur (abattements), dizaine d'euros supérieure (plafonds de revenus).
     Le reste est repris de 2025. */
  2026: Object.freeze({
    verifie: false,
    statut: 'loi de finances 2027 publiée, quelques seuils estimés',
    libelle: 'Revenus 2026 (déclaration 2027)',
    bareme: Object.freeze([[11855, 0], [30230, 0.11], [86438, 0.30], [185919, 0.41], [Infinity, 0.45]]),
    qf: Object.freeze({ demiPart: 1847, caseL: 1103, parentIsole2DemiParts: 4356, complementInvalide: 1841 }),
    decote: Object.freeze({ seul: 915, couple: 1513, taux: 0.4525 }),
    pensions10: Object.freeze({ min: 464, max: 1000, exception: Object.freeze({ min: 454, max: 4439 }) }),   // exception : règles des revenus 2025, minimum compris
    salaires10: Object.freeze({ min: 520, max: 14875 }),
    agees: Object.freeze({ seuil1: 18060, montant1: 2885, seuil2: 29060, montant2: 1443 }),
    estimes: Object.freeze({ pensionsMin: true, salaires10: true, agees: true }),
    scolarite: Object.freeze({ college: 0, lycee: 0, superieur: 0, supprimee: true }),
    per: Object.freeze({ plancher: 4710 })                                 // 10 % du PASS 2025 (47 100 €)
  })
});
/* Une année ne reprend de l'année d'avant que ce qu'elle ne redéfinit pas (taux, régimes micro, réductions…). */
const ANNEES = Object.keys(PARAMS).map(Number).sort((x, y) => x - y);
const COMPLET = {}; ANNEES.forEach((y, i) => { COMPLET[y] = Object.freeze({ ...(i ? COMPLET[ANNEES[i - 1]] : {}), ...PARAMS[y] }); });
/* Année sans règles connues : celles de la dernière année connue, en attendant (provisoire). */
/* an : l'année des revenus demandée (pour les âges et les années citées) ; p : ses règles, ou celles de reglesDe en attendant (provisoire) */
const anneeParams = an => { const y = Number(an); if (COMPLET[y]) return { an: y, p: COMPLET[y], provisoire: false }; const der = ANNEES.filter(x => x <= y).pop() || ANNEES[0]; return { an: y > 2000 ? y : der, p: COMPLET[der], provisoire: true, reglesDe: der }; };

/* ---------- Entrées sûres : vide = 0, virgule ou point, jamais NaN ---------- */
function num(v) {
  if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
  if (v == null) return 0;
  let s = String(v).replace(/[\s  €]/g, '');
  if (s.includes(',') && s.includes('.')) s = s.replace(/\./g, '');   // 1.234,56
  s = s.replace(',', '.');
  if (!s) return 0;
  const n = Number(s);
  return Number.isFinite(n) ? n : 0;
}
const pos = v => Math.max(0, num(v));
const euro = v => Math.floor(pos(v));            // assiettes : euros entiers, arrondi à l'euro inférieur
const arr = v => Math.round(num(v));              // impôts : arrondi à l'euro le plus proche
const yes = v => v === true || v === 'oui' || v === 1 || v === '1';

/* ---------- Barème ---------- */
function impotBareme(revenu, parts, p) {
  const q = revenu / parts; let prev = 0, imp = 0;
  for (const [haut, taux] of p.bareme) { if (q > prev) imp += (Math.min(q, haut) - prev) * taux; prev = haut; }
  return imp * parts;
}
function tauxMarginal(revenu, parts, p) { const q = revenu / parts; for (const [haut, taux] of p.bareme) if (q <= haut) return taux; return p.bareme[p.bareme.length - 1][1]; }

/* ---------- Parts ---------- */
const C_rsa = r => euro(r.rsa) > 0;
function partsDuFoyer(f) {
  const couple = f.situation === 'marie' || f.situation === 'pacse';
  const base = couple ? 2 : 1;
  const enf = Math.max(0, Math.floor(num(f.enfants)));
  const demiEnfants = enf <= 2 ? enf : 2 + (enf - 2) * 2;      // 0,5 part pour chacun des deux premiers, 1 part ensuite
  const special = [];                                         // demi-parts « situation particulière »
  if (couple) {
    if (yes(f.caseP)) special.push('invalide');
    if (yes(f.caseF)) special.push('invalide');
    if (yes(f.caseS) && special.length === 0) special.push('combattant');
  } else {
    if (enf > 0 && yes(f.caseT)) special.push('parentIsole');
    else if (yes(f.caseP)) special.push('invalide');
    else if (yes(f.caseW)) special.push('combattant');
    else if (yes(f.caseL) && enf === 0) special.push('caseL');
  }
  const parts = base + (demiEnfants + special.length) * 0.5;
  return { couple, base, parts, demiEnfants, special };
}

/* ---------- Calcul complet ---------- */
function calculer(entree, annee) {
  const { an, p, provisoire, reglesDe } = anneeParams(annee);
  const f = entree.foyer || {}, r = entree.revenus || {}, c = entree.charges || {}, d = entree.reductions || {}, s = entree.pas || {};
  const est = p.estimes || {};                   // montants estimés, à signaler
  const L = [];                                  // lignes du détail, dans l'ordre
  const alertes = [];                            // vérification & audit
  const add = (cle, libelle, montant, extra = {}) => { L.push({ cle, libelle, montant: extra.brut ? montant : Math.round(montant), ...extra }); return montant; };
  const P = partsDuFoyer(f);
  const anneeRef = an;
  const age = y => (num(y) > 1900 ? anneeRef - num(y) : 0);
  const ageD1 = age(f.naissance), ageD2 = P.couple ? age(f.naissanceConjoint) : 0;

  /* 1. Traitements, salaires, pensions */
  const sal = [euro(r.salaires1AJ) + euro(r.salPart1AA) + euro(r.chomage1AP), euro(r.salaires1BJ) + euro(r.salPart1BA) + euro(r.chomage1BP)], frais = [euro(r.fraisReels1AK), euro(r.fraisReels1BK)];
  let salNet = 0;
  sal.forEach((v, i) => {
    if (!v) return;
    const forfait = Math.min(Math.max(v * 0.10, p.salaires10.min), p.salaires10.max, v);
    const ded = frais[i] > 0 ? frais[i] : forfait;
    if (frais[i] > 0 && frais[i] < forfait) alertes.push({ niveau: 'conseil', texte: `Déclarant ${i + 1} : les frais réels (${frais[i]} €) sont inférieurs à la déduction de 10 % (${Math.round(forfait)} €). Mieux vaut ne pas les déclarer.` });
    salNet += v - Math.min(ded, v);
  });
  if (salNet) add('salaires', 'Salaires, CESU et chômage, après déduction de 10 % (ou frais réels)', salNet, est.salaires10 ? { note: `déduction : minimum ${p.salaires10.min} €, maximum ${p.salaires10.max.toLocaleString('fr-FR')} € (estimés)` } : {});
  const pens = [euro(r.pensions1AS), euro(r.pensions1BS)];
  const totPens = pens[0] + pens[1];
  let abatPens = 0;
  if (totPens) {
    /* L'exception ne vaut que pour l'année qui la définit (2026), pas pour une année suivante calculée en attendant ses propres règles. */
    const ancien = provisoire ? null : p.pensions10.exception, exc = !!(ancien && entree.exceptionPensions), regle = exc ? ancien : p.pensions10, fr = v => v.toLocaleString('fr-FR');
    const parPersonne = pens.map(v => (v ? Math.min(Math.max(v * 0.10, regle.min), v) : 0)), avantPlafond = parPersonne[0] + parPersonne[1];
    abatPens = Math.min(avantPlafond, regle.max);
    add('pensions', 'Pensions et retraites (1AS, 1BS)', totPens);
    add('abatPensions', '− abattement de 10 %', -abatPens, { note: `minimum ${regle.min} € par personne${est.pensionsMin && !exc ? ' (estimé)' : ''}, maximum ${ancien ? fr(regle.max) : regle.max} € par foyer` + (exc ? ' (exception d’un an)' : ancien ? ` (nouveau plafond, au lieu de ${fr(ancien.max)} €)` : '') });
    if (ancien && avantPlafond > p.pensions10.max) alertes.push(exc
      ? { niveau: 'attention', texte: `Retraites : l’ancien plafond de ${fr(ancien.max)} € est gardé cette année, car votre avis indique moins de ${p.recouvrement.seuil} € d’impôt sur les revenus ${an - 1}. Il faut aussi avoir touché une retraite en ${an - 1}. Si des crédits d’impôt (aide à domicile…) ont fait baisser ce montant, cette exception est à vérifier auprès des impôts.` }
      : { niveau: 'info', texte: `Nouveau plafond de l’abattement sur les retraites : ${fr(p.pensions10.max)} € par foyer au lieu de ${fr(ancien.max)} €. Un foyer déjà retraité en ${an - 1}, avec moins de ${p.recouvrement.seuil} € d’impôt sur ses revenus ${an - 1}, garde l’ancien plafond pour cette année : importez l’avis d’impôt dans « Mes documents » pour en tenir compte.` });
  }

  /* 2. Revenus de capitaux mobiliers */
  const div = euro(r.dividendes2DC), inter = euro(r.interets2TR);
  const option = yes(r.option2OP);
  let rcmBareme = 0;
  if ((div || inter) && option) { rcmBareme = div * (1 - p.abattementDividendes) + inter; add('rcm', 'Revenus de capitaux au barème (2OP coché)', rcmBareme, { note: 'dividendes après abattement de 40 %' }); }

  /* 3. Location meublée de tourisme (micro-BIC) */
  const m = r.meuble || {};
  /* taxeDirect : taxe de séjour comprise dans le prix des séjours en direct ; encaissée pour la commune, ce n'est pas une recette */
  const directBrut = euro(m.direct), taxeDirect = Math.min(euro(m.taxeDirect), directBrut);
  const recettes = euro(m.airbnb) + euro(m.booking) + directBrut - taxeDirect + euro(m.prevu);   // prevu : réservations prévues (estimation en cours d'année seulement)
  let meubleNet = 0, regime = null;
  if (recettes) {
    regime = m.classe === true ? p.meuble.classe : p.meuble.nonClasse;
    const caseM = m.classe === true ? '5NG' : '5NH';
    const abat = Math.max(recettes * regime.abattement, Math.min(p.meuble.minimum, recettes));
    meubleNet = recettes - abat;
    /* Le régime simple ne cesse que si le plafond est dépassé deux années de suite (N-2 et N-1).
       L'année en cours compte pour l'avenir : dépassée avec N-1, le régime réel s'applique l'année suivante. */
    const fr = v => v.toLocaleString('fr-FR'), pl = regime.plafond, plS = fr(pl);
    const connu = v => v !== undefined && v !== null && String(v).trim() !== '';
    const k1 = connu(m.recettesN1), k2 = connu(m.recettesN2), n1 = euro(m.recettesN1), n2 = euro(m.recettesN2);
    const conseil = 'Pour être conseillé : le service des impôts des entreprises (SIE), gratuit, ou un comptable, une plateforme en ligne spécialisée, un organisme de gestion agréé.';
    const classeTxt = m.classe === true ? '' : ` Un meublé classé a un plafond de ${fr(p.meuble.classe.plafond)} €.`;
    let noteM = null, niveauM = null, texteM = null;
    if (k1 && k2 && n1 > pl && n2 > pl) {
      noteM = `Plafond de ${plS} € dépassé en ${an - 2} et en ${an - 1} : le régime réel s'applique cette année. Calcul indicatif seulement.`;
      niveauM = 'erreur'; texteM = `Recettes du meublé au-delà de ${plS} € deux années de suite (${an - 2} : ${fr(n2)} € ; ${an - 1} : ${fr(n1)} €) : le régime simple (micro-BIC) ne s'applique plus pour les revenus ${an}. C'est le régime réel (déclaration 2031 et annexes 2033, frais réels et amortissement). Le calcul ici n'est qu'indicatif. ${conseil}${classeTxt}`;
    } else if (recettes > pl) {
      if (k1 && n1 > pl) {
        noteM = `Au-delà de ${plS} € en ${an - 1} et en ${an} : le régime réel s'appliquera à partir de ${an + 1}.`;
        niveauM = 'attention'; texteM = `Recettes du meublé au-delà de ${plS} € en ${an - 1} (${fr(n1)} €) et en ${an} (${fr(recettes)} €). ${k2 ? `Comme ${an - 2} était sous le plafond, le régime simple s'applique encore aux revenus ${an}.` : `Le régime simple s'applique encore aux revenus ${an} si les recettes de ${an - 2} ne dépassaient pas ${plS} € : indiquez-les pour vérifier.`} En revanche, le régime réel deviendra obligatoire à partir des revenus ${an + 1}. ${conseil}${classeTxt}`;
      } else if (k1) {
        noteM = `Au-delà de ${plS} € cette année seulement : le régime simple reste possible. À surveiller l'an prochain.`;
        niveauM = 'attention'; texteM = `Recettes du meublé (${fr(recettes)} €) au-delà de ${plS} € en ${an}, mais pas en ${an - 1} : le régime simple s'applique encore. Si le plafond est de nouveau dépassé en ${an + 1}, le régime réel deviendra obligatoire à partir de ${an + 2}.${classeTxt}`;
      } else {
        noteM = `Au-delà de ${plS} € : le régime simple reste possible si l'une des deux années précédentes était sous ce plafond. Indiquez leurs recettes pour vérifier.`;
        niveauM = 'attention'; texteM = `Recettes du meublé (${fr(recettes)} €) au-delà de ${plS} €. Le régime simple (micro-BIC) ne cesse qu'après deux années de suite au-dessus du plafond : indiquez les recettes de ${an - 1} et de ${an - 2} pour savoir quel régime s'applique.${classeTxt}`;
      }
    }
    const noteTaxe = taxeDirect ? `Taxe de séjour comprise dans le prix du direct retirée : ${fr(taxeDirect)} € (elle revient à la commune).` : '';
    add('meuble', `Meublé de tourisme ${m.classe === true ? 'classé' : 'non classé'} (${caseM})`, recettes, noteM ? { alerte: true, note: noteM + (noteTaxe ? ' ' + noteTaxe : '') } : noteTaxe ? { note: noteTaxe } : {});
    add('abatMeuble', `− abattement de ${Math.round(regime.abattement * 100)} %`, -abat);
    if (texteM) alertes.push({ niveau: niveauM, texte: texteM });
    if (recettes > p.lmp && recettes > salNet + totPens + microNet) alertes.push({ niveau: 'attention', texte: `Recettes de location au-delà de ${p.lmp} € et supérieures aux autres revenus d'activité : vous pourriez être loueur professionnel (LMP), avec d'autres règles. Demandez conseil.` });
    if (m.classe == null) alertes.push({ niveau: 'info', texte: 'Classement du meublé inconnu : le calcul principal suppose « non classé ». Comparez avec « classé » dans « Et si… ? ».' });
  }

  /* 3 bis. Micro-entreprise, prestations de services (ménage…) */
  const mi = r.micro || {}, ca = euro(mi.ca);
  let microNet = 0, microVL = 0;
  if (ca) {
    const ms = p.microServices, netMs = ca - Math.max(ca * ms.abattement, Math.min(ms.minimum, ca));
    if (yes(mi.vl)) { microVL = netMs; add('microVL', 'Micro-entreprise avec versement libératoire (5TB)', ca, { note: `impôt déjà payé à l'Urssaf (${(ms.tauxVL * 100).toFixed(1).replace('.', ',')} % du chiffre d'affaires) ; compte seulement pour le taux` }); }
    else { microNet = netMs; add('micro', 'Micro-entreprise, prestations de services (5KP)', ca); add('abatMicro', `− abattement de ${Math.round(ms.abattement * 100)} %`, -(ca - netMs)); }
    if (ca > ms.plafond) alertes.push({ niveau: 'erreur', texte: `Chiffre d'affaires de la micro-entreprise au-delà de ${ms.plafond} € : le régime micro ne s'applique plus.` });
  }
  if (C_rsa(r)) alertes.push({ niveau: 'info', texte: `RSA et prime d'activité (${euro(r.rsa)} €) : non imposables, rien à déclarer.` });

  /* 4. Revenus fonciers (micro-foncier) */
  const fonc = euro(r.foncier4BE);
  let foncNet = 0;
  if (fonc) { foncNet = fonc * (1 - p.foncierMicro.abattement); add('foncier', 'Location vide, après abattement de 30 % (4BE)', foncNet); if (fonc > p.foncierMicro.plafond) alertes.push({ niveau: 'erreur', texte: `Location vide au-delà de ${p.foncierMicro.plafond} € : le micro-foncier ne s'applique plus.` }); }

  /* 5. Revenu brut global, charges, revenu net global */
  const rbg = Math.max(0, salNet + totPens - abatPens + rcmBareme + meubleNet + foncNet + microNet);
  add('rbg', 'Revenu brut global', rbg, { total: true });
  const csg = euro(c.csg6DE), palim = euro(c.pensionAlim6GU);
  if (csg) add('csg', '− CSG déductible (6DE)', -csg);
  if (palim) add('palim', '− pensions alimentaires versées (6GU)', -palim);
  const perD = [[euro(c.per6NS), euro(c.plafondPer1)], [P.couple ? euro(c.per6NT) : 0, euro(c.plafondPer2)]].map(([v, pl], i) => {
    const plaf = pl || p.per.plancher, ded = Math.min(v, plaf);
    if (v > plaf) alertes.push({ niveau: 'info', texte: `Épargne retraite${P.couple ? (i ? ' (conjoint)' : ' (déclarant 1)') : ''} : ${Math.round(v - plaf)} € au-delà du plafond de ${plaf} € ne se déduisent pas. Le plafond exact figure sur l’avis d’impôt.` });
    return ded;
  });
  const per = perD[0] + perD[1];
  if (per) add('per', '− versements épargne retraite (6NS' + (perD[1] ? ', 6NT' : '') + ')', -per);
  const rng = Math.max(0, rbg - csg - palim - per);

  /* 6. Abattement personnes âgées ou invalides */
  const nbAges = [ageD1 >= 65 || yes(f.caseP), P.couple && (ageD2 >= 65 || yes(f.caseF))].filter(Boolean).length;
  let abatAges = 0;
  if (nbAges) {
    const unit = rng <= p.agees.seuil1 ? p.agees.montant1 : rng <= p.agees.seuil2 ? p.agees.montant2 : 0;
    abatAges = Math.min(unit * nbAges, rng);
    const raison = (age, inv, qui) => age >= 65 ? `${qui}65 ans ou plus` : inv ? `${qui}carte d’invalidité` : '';
    const raisons = [raison(ageD1, yes(f.caseP), P.couple ? 'vous : ' : ''), P.couple ? raison(ageD2, yes(f.caseF), 'conjoint : ') : ''].filter(Boolean).join(' ; ');
    if (abatAges) add('abatAges', `− abattement personnes âgées ou invalides (${raisons})`, -abatAges, est.agees ? { note: 'montants et seuils estimés pour cette année' } : {});
    const marge = (rng <= p.agees.seuil1 ? p.agees.seuil1 : p.agees.seuil2) - rng;
    if (unit && marge >= 0 && marge < 1000) alertes.push({ niveau: 'conseil', texte: `Le revenu net global est à ${marge} € du seuil de l'abattement personnes âgées : une petite hausse de revenus le réduirait.` });
  }
  const imposable = Math.floor(Math.max(0, rng - abatAges));
  add('imposable', 'Revenu net imposable', imposable, { total: true });

  /* 7. Impôt au barème et plafonnement du quotient familial */
  add('parts', 'Nombre de parts', P.parts, { brut: true });
  const effet = (base, parts) => microVL ? impotBareme(base + microVL, parts, p) * (base / (base + microVL || 1)) : impotBareme(base, parts, p);   // taux effectif
  const impTout = arr(effet(imposable, P.parts));
  const impBase = arr(effet(imposable, P.base));
  let plafond = 0, complement = 0;
  const demiEnf = P.demiEnfants;
  const parentIsole = P.special.includes('parentIsole');
  if (parentIsole && demiEnf >= 1) plafond += p.qf.parentIsole2DemiParts + Math.max(0, demiEnf - 1) * p.qf.demiPart;
  else plafond += demiEnf * p.qf.demiPart;
  for (const sp of P.special) {
    if (sp === 'parentIsole') continue;
    plafond += sp === 'caseL' ? p.qf.caseL : p.qf.demiPart;
  }
  const avantage = impBase - impTout;
  let impBrut = impTout;
  if (avantage > plafond && plafond >= 0 && P.parts > P.base) {
    impBrut = impBase - plafond;
    const nbInv = P.special.filter(x => x === 'invalide' || x === 'combattant').length;
    if (nbInv) { complement = Math.min(nbInv * p.qf.complementInvalide, avantage - plafond); }
    add('bareme', 'Impôt selon le barème (quotient familial plafonné)', impBrut, { note: `avantage des demi-parts limité à ${plafond} €` });
    alertes.push({ niveau: 'info', texte: `Plafonnement du quotient familial appliqué : l'avantage des demi-parts est limité à ${plafond} €.` });
  } else {
    add('bareme', 'Impôt selon le barème', impBrut);
  }
  if (complement) { complement = arr(complement); impBrut -= complement; add('complement', '− réduction complémentaire (invalidité ou ancien combattant)', -complement); }
  impBrut = Math.max(0, impBrut);

  /* 8. Réduction outre-mer, puis décote (calculée après la réduction outre-mer) */
  const dom = p.dom[f.residence];
  if (dom && impBrut > 0) { const red = arr(Math.min(impBrut * dom.taux, dom.plafond)); impBrut -= red; add('dom', `− réduction outre-mer (${Math.round(dom.taux * 100)} %, plafond ${dom.plafond} €)`, -red); }
  const dec = P.couple ? p.decote.couple : p.decote.seul;
  const decote = arr(Math.max(0, Math.min(impBrut, dec - impBrut * p.decote.taux)));
  if (decote > 0) add('decote', '− décote (petits impôts)', -decote);
  let impot = arr(impBrut - decote);
  add('avantReductions', 'Impôt avant réductions et crédits', impot, { total: true });

  /* 9. Réductions d'impôt (jamais remboursées au-delà de l'impôt) */
  const red = [];
  const d7UD = pos(d.dons7UD), d7UQ = pos(d.dons7UQ), d7UF = pos(d.dons7UF);
  const base75avant = Math.min(d7UD, p.dons.plafond75Avant);
  const base75 = Math.min(base75avant + d7UQ, p.dons.plafond75Total);
  const excedent75 = d7UD + d7UQ - base75;
  if (d7UD + d7UQ) red.push(['dons75', `dons aux personnes en difficulté (75 % de ${Math.round(base75)} €)`, base75 * p.dons.taux75]);
  const base66brut = d7UF + excedent75, limite66 = imposable * p.dons.limite66;
  const base66 = Math.min(base66brut, limite66);
  if (base66brut) red.push(['dons66', `autres dons (66 % de ${Math.round(base66)} €)`, base66 * p.dons.taux66]);
  if (base66brut > limite66) alertes.push({ niveau: 'info', texte: `Dons au-delà de 20 % du revenu imposable : ${Math.round(base66brut - limite66)} € reportables sur les 5 années suivantes.` });
  const eh = [pos(d.ehpad7CD), pos(d.ehpad7CE)].map(v => Math.min(v, p.ehpad.plafond) * p.ehpad.taux).reduce((a, b) => a + b, 0);
  if (eh) red.push(['ehpad', 'hébergement en établissement (25 %)', eh]);
  const nbCol = pos(Math.floor(num(d.scolCollege7EA))), nbLyc = pos(Math.floor(num(d.scolLycee7EC))), nbSup = pos(Math.floor(num(d.scolSup7EF)));
  const scol = nbCol * p.scolarite.college + nbLyc * p.scolarite.lycee + nbSup * p.scolarite.superieur;
  if (p.scolarite.supprimee && nbCol + nbLyc + nbSup) alertes.push({ niveau: 'info', texte: 'Enfants au collège, au lycée ou dans le supérieur : la loi de finances 2027 supprime cette réduction d’impôt. Elle compte pour 0 € ; les impôts doivent encore confirmer que c’est bien dès cette déclaration.' });
  if (scol) red.push(['scolarite', `enfants au collège, au lycée ou dans le supérieur (${nbCol + nbLyc + nbSup} enfant${nbCol + nbLyc + nbSup > 1 ? 's' : ''})`, scol]);
  if (nbCol + nbLyc + nbSup > Math.max(0, Math.floor(num(f.enfants)))) alertes.push({ niveau: 'attention', texte: 'Plus d’enfants scolarisés que d’enfants à charge : vérifiez le nombre d’enfants dans le profil.' });
  red.forEach(x => { x[2] = arr(x[2]); });
  const totalRed = red.reduce((a, x) => a + x[2], 0);
  const redUtilisee = Math.min(totalRed, impot);
  red.forEach(x => add(x[0], '− ' + x[1], -x[2]));
  if (totalRed > impot) alertes.push({ niveau: 'info', texte: `Réductions d'impôt (${Math.round(totalRed)} €) supérieures à l'impôt : ${Math.round(totalRed - impot)} € sont perdus (une réduction n'est pas remboursée).` });
  impot = arr(impot - redUtilisee);

  /* 10. Crédits d'impôt (remboursés s'ils dépassent l'impôt) */
  const aide = pos(d.aideDom7DB), aides = pos(d.aideDom7DR);
  let credit = 0;
  if (aide) {
    const nbPlus65 = [ageD1 > 65, P.couple && ageD2 > 65].filter(Boolean).length + Math.max(0, Math.floor(num(f.enfants)));
    let plafondAide;
    if (yes(d.invalide7DG)) plafondAide = p.aideDomicile.invalide;
    else if (yes(d.premiereAnnee7DQ)) plafondAide = Math.min(p.aideDomicile.premiereAnnee + nbPlus65 * p.aideDomicile.parPersonne, p.aideDomicile.maxPremiere);
    else plafondAide = Math.min(p.aideDomicile.base + nbPlus65 * p.aideDomicile.parPersonne, p.aideDomicile.max);
    const baseAide = Math.min(Math.max(0, aide - aides), plafondAide);
    credit = arr(baseAide * p.aideDomicile.taux);
    add('aideDom', `− aide à domicile (crédit : 50 % de ${Math.round(baseAide)} €)`, -credit, { note: `plafond ${plafondAide} €` });
    if (aide - aides > plafondAide) alertes.push({ niveau: 'info', texte: `Aide à domicile au-delà du plafond de ${plafondAide} € : ${Math.round(aide - aides - plafondAide)} € ne comptent pas.` });
  }
  const gTot = pos(d.garde7GA), gNb = Math.max(1, Math.floor(num(d.gardeNb)) || 1);
  if (gTot) {
    const base = Math.min(gTot, p.garde.plafond * gNb), cg = arr(base * p.garde.taux);
    credit += cg; add('garde', `− garde d’enfant de moins de 6 ans (crédit : 50 % de ${Math.round(base)} €)`, -cg, { note: `plafond ${p.garde.plafond} € par enfant` });
    if (gTot > base) alertes.push({ niveau: 'info', texte: `Frais de garde au-delà de ${p.garde.plafond} € par enfant : ${Math.round(gTot - base)} € ne comptent pas.` });
  }
  const revSal = i => i ? euro(r.salaires1BJ) + euro(r.pensions1BS) + euro(r.chomage1BP) + euro(r.salPart1BA) : euro(r.salaires1AJ) + euro(r.pensions1AS) + euro(r.chomage1AP) + euro(r.salPart1AA);
  [pos(d.syndic7AC), P.couple ? pos(d.syndic7AE) : 0].forEach((v, i) => {
    if (!v) return;
    if (euro(i ? r.fraisReels1BK : r.fraisReels1AK)) { alertes.push({ niveau: 'attention', texte: 'Avec les frais réels, les cotisations syndicales se mettent dans les frais réels : pas de crédit d’impôt en plus.' }); return; }
    const lim = arr(revSal(i) * p.syndicat.limite), base = Math.min(v, lim), cs = arr(base * p.syndicat.taux);
    if (!cs) return;
    credit += cs; add('syndic' + i, `− cotisations syndicales${P.couple ? (i ? ' (conjoint)' : ' (déclarant 1)') : ''} (crédit : 66 % de ${Math.round(base)} €)`, -cs, { note: `limite : 1 % des salaires et pensions, soit ${lim} €` });
    if (v > lim) alertes.push({ niveau: 'info', texte: `Cotisations syndicales au-delà de 1 % des salaires et pensions : ${Math.round(v - lim)} € ne comptent pas.` });
  });
  const impotNet = arr(impot - credit);
  add('impotNet', impotNet >= 0 ? 'Impôt sur le revenu net' : 'Crédit d’impôt à recevoir', impotNet, { total: true });

  /* 11. Taux forfaitaire (PFU) sur les placements si 2OP n'est pas coché */
  let pfu = 0;
  if ((div || inter) && !option) { pfu = arr((div + inter) * p.pfu); add('pfu', 'Prélèvement forfaitaire de 12,8 % sur les placements', pfu); }
  const dejaPFU = pos(r.pfuDeja2CK);
  if (dejaPFU) add('pfuDeja', '− prélèvement de 12,8 % déjà versé (2CK)', -dejaPFU);

  /* 12. Prélèvements sociaux sur la location meublée */
  const ps = arr(meubleNet * p.ps.meuble);
  if (ps) add('ps', `Prélèvements sociaux sur la location meublée (${String(p.ps.meuble * 100).replace('.', ',')} %)`, ps, { note: 'sans réduction outre-mer' });

  /* 13. Prélèvement à la source */
  const retenue = pos(s.retenue8HV) + pos(s.retenue8IV), acomptes = pos(s.acomptes8HW) + pos(s.acomptesPS8HX), avance = pos(s.avance8EA);
  const total = impotNet + pfu - dejaPFU + ps;
  add('totalDu', 'Total dû pour l’année', total, { total: true });
  if (retenue) add('retenue', '− déjà prélevé à la source (8HV, 8IV)', -retenue);
  if (acomptes) add('acomptes', '− acomptes déjà versés', -acomptes);
  if (avance) add('avance', '+ avance de janvier déjà reçue (8EA)', avance);
  let solde = arr(total - retenue - acomptes + avance);
  let soldeTexte;
  if (solde > 0 && solde < (credit ? p.recouvrement.seuilApresCredit : p.recouvrement.seuil)) { soldeTexte = `Reste ${solde} € : sous le seuil de mise en recouvrement, rien à payer.`; solde = 0; }
  else soldeTexte = solde > 0 ? `Reste à payer : ${solde} €` : solde < 0 ? `À recevoir : ${-solde} €` : 'Rien à payer, rien à recevoir';
  add('solde', 'Solde', solde, { total: true });

  /* 14. Indicateurs */
  const tmi = tauxMarginal(imposable, P.parts, p);
  const tauxMoyen = rng > 0 ? Math.max(0, impotNet) / rng : 0;

  /* 15. Audit : incohérences et pistes */
  if (P.couple && !num(f.naissanceConjoint)) alertes.push({ niveau: 'attention', texte: 'Couple : indiquez l’année de naissance du conjoint (abattement personnes âgées, aide à domicile).' });
  if (!P.couple && (yes(f.caseS) || yes(f.caseF))) alertes.push({ niveau: 'attention', texte: 'Les cases S et F concernent un couple : elles sont ignorées pour une personne seule.' });
  if (P.couple && (yes(f.caseW) || yes(f.caseL) || yes(f.caseT))) alertes.push({ niveau: 'attention', texte: 'Les cases W, L et T concernent une personne seule : pour un couple, c’est la case S.' });
  if ((yes(f.caseW) || yes(f.caseS)) && Math.max(ageD1, ageD2) <= 74) alertes.push({ niveau: 'attention', texte: 'La demi-part d’ancien combattant (W ou S) suppose d’avoir plus de 74 ans.' });
  if (yes(d.premiereAnnee7DQ) && !aide) alertes.push({ niveau: 'attention', texte: '7DQ coché sans dépense d’aide à domicile (7DB).' });
  if ((div || inter) && !dejaPFU) alertes.push({ niveau: 'info', texte: 'Placements sans acompte de 12,8 % (2CK) : vérifiez l’IFU de la banque.' });
  let comparaisonRCM = null;
  if ((div || inter) && !entree._sansComparaison) {
    const autre = calculer(Object.assign({}, entree, { _sansComparaison: true, revenus: Object.assign({}, r, { option2OP: !option }) }), annee);
    comparaisonRCM = { actuel: solde, autre: autre.solde, option };
    if (autre.solde < solde - 5) alertes.push({ niveau: 'conseil', texte: option ? `Ne pas cocher 2OP (taux de 12,8 %) ferait environ ${solde - autre.solde} € de moins.` : `Cocher 2OP (imposition au barème) ferait environ ${solde - autre.solde} € de moins.` });
  }

  return {
    annee: an, provisoire, reglesDe, params: p, statut: p.verifie === false ? p.statut : '', parts: P.parts, couple: P.couple,
    rbg, rng, imposable, impotBrutBareme: arr(impTout), impotNet, pfu, ps, total, solde, soldeTexte,
    tmi, tauxMoyen, recettesMeuble: recettes, plafondMeuble: regime ? regime.plafond : null,
    lignes: L, alertes, comparaisonRCM
  };
}

/* Cases à reporter, dans l'ordre de la déclaration */
function cases(entree) {
  const f = entree.foyer || {}, r = entree.revenus || {}, d = entree.reductions || {}, c = entree.charges || {}, m = r.meuble || {};
  const out = [], put = (formulaire, cas, libelle, valeur) => { if (valeur === true || pos(valeur) > 0) out.push({ formulaire, case: cas, libelle, valeur: valeur === true ? 'à cocher' : Math.round(pos(valeur)) }); };
  const couple = f.situation === 'marie' || f.situation === 'pacse';
  if (couple) { put('2042', 'S', 'Ancien combattant de plus de 74 ans (couple)', yes(f.caseS)); put('2042', 'P', 'Invalidité du déclarant 1', yes(f.caseP)); put('2042', 'F', 'Invalidité du conjoint', yes(f.caseF)); }
  else { put('2042', 'W', 'Ancien combattant de plus de 74 ans', yes(f.caseW)); put('2042', 'L', 'Vit seul, a élevé seul un enfant 5 ans', yes(f.caseL)); put('2042', 'T', 'Parent isolé', yes(f.caseT)); put('2042', 'P', 'Invalidité', yes(f.caseP)); }
  put('2042', '1AJ', 'Salaires, déclarant 1', r.salaires1AJ); put('2042', '1BJ', 'Salaires, déclarant 2', r.salaires1BJ);
  put('2042', '1AK', 'Frais réels, déclarant 1', r.fraisReels1AK); put('2042', '1BK', 'Frais réels, déclarant 2', r.fraisReels1BK);
  put('2042', '1AA', 'Salaires des particuliers employeurs (CESU), déclarant 1', r.salPart1AA); put('2042', '1BA', 'Salaires CESU, déclarant 2', r.salPart1BA);
  put('2042', '1AP', 'Allocations chômage, déclarant 1', r.chomage1AP); put('2042', '1BP', 'Allocations chômage, déclarant 2', r.chomage1BP);
  put('2042', '1AS', 'Pensions et retraites, déclarant 1', r.pensions1AS); put('2042', '1BS', 'Pensions et retraites, déclarant 2', r.pensions1BS);
  put('2042', '2DC', 'Dividendes', r.dividendes2DC); put('2042', '2TR', 'Intérêts', r.interets2TR); put('2042', '2CK', 'Prélèvement de 12,8 % déjà versé', r.pfuDeja2CK); put('2042', '2OP', 'Option pour le barème', yes(r.option2OP));
  put('2042', '4BE', 'Location vide (micro-foncier)', r.foncier4BE);
  put('2042', '6DE', 'CSG déductible', c.csg6DE); put('2042', '6GU', 'Pensions alimentaires versées', c.pensionAlim6GU);
  put('2042', '6NS', 'Épargne retraite (PER), déclarant 1', c.per6NS); put('2042', '6NT', 'Épargne retraite (PER), déclarant 2', c.per6NT);
  put('2042', '7EA', 'Enfants au collège (nombre)', d.scolCollege7EA); put('2042', '7EC', 'Enfants au lycée (nombre)', d.scolLycee7EC); put('2042', '7EF', 'Enfants dans le supérieur (nombre)', d.scolSup7EF);
  put('2042 RICI', '7GA', 'Frais de garde des enfants de moins de 6 ans', d.garde7GA);
  put('2042 RICI', '7AC', 'Cotisations syndicales, déclarant 1', d.syndic7AC); put('2042 RICI', '7AE', 'Cotisations syndicales, déclarant 2', d.syndic7AE);
  put('2042', '7UD', 'Dons aux personnes en difficulté (1.1 au 13.10)', d.dons7UD); put('2042', '7UQ', 'Dons aux personnes en difficulté (14.10 au 31.12)', d.dons7UQ); put('2042', '7UF', 'Autres dons', d.dons7UF);
  put('2042', '7DB', 'Dépenses d’aide à domicile', d.aideDom7DB); put('2042', '7DR', 'Aides reçues pour l’aide à domicile', d.aideDom7DR); put('2042', '7DQ', 'Première année d’emploi à domicile', yes(d.premiereAnnee7DQ)); put('2042', '7DG', 'Carte d’invalidité (aide à domicile)', yes(d.invalide7DG));
  put('2042 RICI', '7CD', 'Hébergement en établissement, 1re personne', d.ehpad7CD); put('2042 RICI', '7CE', 'Hébergement en établissement, 2e personne', d.ehpad7CE);
  const mi = r.micro || {};
  if (yes(mi.vl)) put('2042 C PRO', '5TB', 'Micro-entreprise avec versement libératoire : chiffre d’affaires', mi.ca); else put('2042 C PRO', '5KP', 'Micro-entreprise, prestations de services : chiffre d’affaires', mi.ca);
  const rec = pos(m.airbnb) + pos(m.booking) + Math.max(0, pos(m.direct) - pos(m.taxeDirect));
  put('2042 C PRO', m.classe === true ? '5NG' : '5NH', m.classe === true ? 'Meublé de tourisme classé, recettes brutes' : 'Meublé de tourisme non classé, recettes brutes', rec);
  return out;
}

const api = Object.freeze({ PARAMS, num, calculer, cases, partsDuFoyer, impotBareme, anneeParams });
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ImpotsCalcul = api;
})(typeof window !== 'undefined' ? window : this);
