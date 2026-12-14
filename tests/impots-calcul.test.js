/* Tests du moteur Aide impôts — données inventées uniquement. Lancer : node tests/impots-calcul.test.js */
'use strict';
const I = require('../v2/impots-calcul.js');
let ok = 0, ko = 0;
const eq = (nom, a, b) => { if (a === b) { ok++; } else { ko++; console.log(`ÉCHEC ${nom} : obtenu ${a}, attendu ${b}`); } };
const show = (titre, r) => { console.log(`\n=== ${titre} (${r.params.libelle}${r.provisoire ? ', règles provisoires' : ''}) ===`); for (const l of r.lignes) console.log(`  ${l.libelle.padEnd(62)} ${String(l.montant).padStart(8)}${l.note ? '   (' + l.note + ')' : ''}`); console.log(`  → ${r.soldeTexte} · TMI ${Math.round(r.tmi * 100)} % · taux moyen ${(r.tauxMoyen * 100).toFixed(1)} %`); for (const a of r.alertes) console.log(`  [${a.niveau}] ${a.texte}`); };

/* 1. Données de la maquette « Estimer mon impôt » (ancien écran) */
const maquette = Object.freeze({ foyer: { situation: 'celibataire', naissance: 1952, residence: 'hexagone' }, revenus: { pensions1AS: 25330 }, reductions: { dons7UF: 150, aideDom7DB: 1200 } });
const r1 = I.calculer(maquette, 2025); show('Maquette : retraite 25 330 €, dons 150 €, aide à domicile 1 200 €', r1);
const v = k => r1.lignes.find(l => l.cle === k)?.montant;
eq('abattement 10 %', v('abatPensions'), -2533); eq('abattement âgés', v('abatAges'), -1411); eq('imposable', r1.imposable, 21386);
eq('barème', v('bareme'), 1076); eq('décote', v('decote'), -410); eq('dons', v('dons66'), -99); eq('aide', v('aideDom'), -600); eq('solde', r1.solde, -33);

/* 2. Même foyer, avec la demi-part W cochée et le bungalow de l'ancien récapitulatif (11 840 € non classé) */
const r2 = I.calculer({ ...maquette, foyer: { ...maquette.foyer, caseW: true }, revenus: { pensions1AS: 25330, meuble: { classe: false, direct: 11840 } } }, 2025);
show('Maquette + case W + meublé non classé 11 840 €', r2); eq('parts W', r2.parts, 1.5); eq('PS meublé', r2.ps, Math.round(11840 * 0.7 * 0.186));

/* 3. Exemple Guadeloupe du nouveau simulateur : 13 400 € de recettes, classé et non classé */
const g = c => I.calculer({ foyer: { situation: 'celibataire', naissance: 1958, residence: 'dom30' }, revenus: { meuble: { classe: c, airbnb: 8400, booking: 3100, direct: 1900 } } }, 2026);
const gN = g(false), gC = g(true); show('Guadeloupe, meublé non classé (règles 2025 provisoires pour 2026)', gN); show('Guadeloupe, meublé classé', gC);
eq('provisoire 2026', gN.provisoire, true); eq('PS non classé', gN.ps, Math.round(13400 * 0.7 * 0.186)); eq('PS classé', gC.ps, Math.round(13400 * 0.5 * 0.186));

/* 4. Contrôles indépendants du barème et du quotient familial */
eq('barème 30 000 € 1 part', Math.round(I.impotBareme(30000, 1, I.PARAMS[2025])), 2104);
const qf = I.calculer({ foyer: { situation: 'marie', naissance: 1980, naissanceConjoint: 1980, enfants: 2 }, revenus: { salaires1AJ: 80000, salaires1BJ: 75000 } }, 2025);
show('Couple, 2 enfants, 155 000 € de salaires (plafonnement)', qf);
{ const imp = qf.imposable, p = I.PARAMS[2025]; const b2 = Math.round(I.impotBareme(imp, 2, p)), b3 = Math.round(I.impotBareme(imp, 3, p)); eq('plafonnement QF', qf.lignes.find(l => l.cle === 'bareme').montant, Math.max(b3, b2 - 2 * 1807)); }

/* 5. Entrées vides ou mal écrites : jamais de NaN */
const vide = I.calculer({}, 2025); eq('vide solde', vide.solde, 0); eq('vide NaN', vide.lignes.some(l => Number.isNaN(l.montant)), false);
const sale = I.calculer({ foyer: { situation: 'celibataire' }, revenus: { pensions1AS: '12 000,50 €', meuble: { direct: 'abc' } }, reductions: { dons7UF: '' } }, 2025);
eq('texte → nombre', sale.lignes.find(l => l.cle === 'pensions').montant, 12000); eq('sale NaN', sale.lignes.some(l => Number.isNaN(l.montant)), false);

/* 6. Placements : comparaison 12,8 % / barème */
const pl = I.calculer({ foyer: { situation: 'celibataire', naissance: 1950 }, revenus: { pensions1AS: 18000, dividendes2DC: 3000, pfuDeja2CK: 384 } }, 2025);
show('Retraite 18 000 € + 3 000 € de dividendes (12,8 % par défaut)', pl);

console.log(`\n${ok} vérifications réussies, ${ko} en échec.`); process.exit(ko ? 1 : 0);
