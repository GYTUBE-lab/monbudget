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
eq('2026 : règles de la loi de finances 2027', gN.provisoire, false); eq('2027 : provisoire (règles 2026)', I.calculer({ revenus: { pensions1AS: 20000 } }, 2027).provisoire, true); eq('PS non classé', gN.ps, Math.round(13400 * 0.7 * 0.186)); eq('PS classé', gC.ps, Math.round(13400 * 0.5 * 0.186));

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

/* 7. Profil type « Blondine » (inventé) : chômage, RSA, location en Guadeloupe, ménage en auto-entrepreneuse */
const bl = vl => I.calculer({ foyer: { situation: 'celibataire', naissance: 1975, residence: 'dom30' }, revenus: { chomage1AP: 6000, rsa: 2400, micro: { ca: 5000, vl }, meuble: { classe: false, airbnb: 4000, booking: 2000, direct: 1500 } } }, 2025);
const b1 = bl(false), b2 = bl(true); show('Chômage 6 000 € + RSA + location 7 500 € + ménage 5 000 € (sans versement libératoire)', b1); show('Même profil, ménage avec versement libératoire', b2);
eq('chômage −10 %', b1.lignes.find(l => l.cle === 'salaires').montant, 5400); eq('micro net', b1.lignes.find(l => l.cle === 'abatMicro').montant, -2500);
eq('RSA non imposable', b1.alertes.some(a => /RSA/.test(a.texte)), true); eq('case 5KP', I.cases({ revenus: { micro: { ca: 5000 } } }).some(c => c.case === '5KP'), true); eq('case 5TB', I.cases({ revenus: { micro: { ca: 5000, vl: true } } }).some(c => c.case === '5TB'), true);
const cesu = I.calculer({ foyer: { situation: 'celibataire', naissance: 1975 }, revenus: { salPart1AA: 8000 } }, 2025); eq('CESU −10 %', cesu.lignes.find(l => l.cle === 'salaires').montant, 7200);

/* 8. Nouvelles dépenses : cotisations syndicales, garde d'enfant, scolarité, épargne retraite */
const sy = I.calculer({ ...maquette, reductions: { syndic7AC: 300 } }, 2025); show('Retraite 25 330 € + 300 € de cotisations syndicales', sy);
eq('syndicat limité à 1 %', sy.lignes.find(l => l.cle === 'syndic0').montant, -167);
const fam = I.calculer({ foyer: { situation: 'marie', naissance: 1988, naissanceConjoint: 1987, enfants: 3 }, revenus: { salaires1AJ: 42000, salaires1BJ: 38000 }, reductions: { garde7GA: 9000, gardeNb: 2, scolCollege7EA: 1, scolLycee7EC: 0 } }, 2025);
show('Couple, 3 enfants : garde 9 000 € pour 2 enfants, 1 au collège', fam);
eq('garde plafonnée 2 × 3 500', fam.lignes.find(l => l.cle === 'garde').montant, -3500); eq('scolarité collège', fam.lignes.find(l => l.cle === 'scolarite').montant, -61);
const per = I.calculer({ ...maquette, charges: { per6NS: 6000 } }, 2025), per2 = I.calculer({ ...maquette, charges: { per6NS: 6000, plafondPer1: 10000 } }, 2025);
eq('PER au plancher', per.lignes.find(l => l.cle === 'per').montant, -4637); eq('PER plafond de l’avis', per2.lignes.find(l => l.cle === 'per').montant, -6000);
eq('PER alerte', per.alertes.some(x => /Épargne retraite/.test(x.texte)), true);
const cs = I.cases({ charges: { per6NS: 1000 }, reductions: { syndic7AC: 100, garde7GA: 500, scolSup7EF: 1 } }).map(c => c.case).join(' ');
eq('cases nouvelles', ['6NS', '7AC', '7GA', '7EF'].every(k => cs.includes(k)), true);
eq('frais réels : pas de crédit syndical', I.calculer({ foyer: { situation: 'celibataire', naissance: 1980 }, revenus: { salaires1AJ: 30000, fraisReels1AK: 4000 }, reductions: { syndic7AC: 200 } }, 2025).lignes.some(l => l.cle === 'syndic0'), false);

/* 9. Raison de l'abattement personnes âgées ou invalides */
const lib = e => I.calculer(e, 2025).lignes.find(l => l.cle === 'abatAges')?.libelle || '';
eq('raison âge', /65 ans ou plus/.test(lib({ foyer: { situation: 'celibataire', naissance: 1952 }, revenus: { pensions1AS: 15000 } })), true);
eq('raison invalidité', /carte d’invalidité/.test(lib({ foyer: { situation: 'celibataire', naissance: 1980, caseP: true }, revenus: { salaires1AJ: 15000 } })), true);
eq('raison conjoint', /conjoint : 65 ans ou plus/.test(lib({ foyer: { situation: 'marie', naissance: 1980, naissanceConjoint: 1950 }, revenus: { pensions1AS: 15000 } })), true);

/* 10. Plafond du régime simple : il ne cesse qu'après deux années de suite au-dessus (N-2 et N-1) */
const plf = m => I.calculer({ foyer: { situation: 'celibataire', naissance: 1975 }, revenus: { meuble: { classe: false, ...m } } }, 2025);
const niv = r => (r.alertes.find(a => /plafond|au-delà/.test(a.texte)) || {}).niveau;
eq('dépassé une année, années passées inconnues', niv(plf({ airbnb: 19000 })), 'attention');
eq('dépassé cette année seulement', /reste possible/.test(plf({ airbnb: 19000, recettesN1: 12000 }).lignes.find(l => l.cle === 'meuble').note), true);
eq('N-1 et N dépassés : réel l’an prochain', /à partir de 2026/.test(plf({ airbnb: 19000, recettesN1: 16000 }).lignes.find(l => l.cle === 'meuble').note), true);
eq('N-2 et N-1 dépassés : réel cette année', niv(plf({ airbnb: 12000, recettesN1: 16000, recettesN2: 17000 })), 'erreur');
eq('sous le plafond : aucune remarque', plf({ airbnb: 12000 }).lignes.find(l => l.cle === 'meuble').note, undefined);
eq('années citées pour 2026', /2025 et en 2026 : le régime réel s'appliquera à partir de 2027/.test(I.calculer({ foyer: { situation: 'celibataire', naissance: 1975 }, revenus: { meuble: { classe: false, airbnb: 19000, recettesN1: 16000 } } }, 2026).lignes.find(l => l.cle === 'meuble').note), true);

/* 11. Taxe de séjour comprise dans le prix du direct : retirée des recettes déclarées */
const ts = I.calculer({ foyer: { situation: 'celibataire', naissance: 1975 }, revenus: { meuble: { classe: false, airbnb: 5000, direct: 4200, taxeDirect: 200 } } }, 2025);
eq('recettes sans la taxe du direct', ts.recettesMeuble, 9000); eq('note taxe', /Taxe de séjour comprise/.test(ts.lignes.find(l => l.cle === 'meuble').note), true);
eq('case 5NH sans la taxe', I.cases({ revenus: { meuble: { classe: false, airbnb: 5000, direct: 4200, taxeDirect: 200 } } }).find(c => c.case === '5NH').valeur, 9000);
eq('taxe plus grande que le direct', I.calculer({ revenus: { meuble: { direct: 100, taxeDirect: 500 } } }, 2025).recettesMeuble, 0);

/* Revenus 2026 : loi n° 2026-1330 du 30/12/2026 (barème et décote, retraites plafonnées à 1 000 € par foyer, exception d'un an, scolarité) */
const r26 = (pens, extra = {}) => I.calculer({ foyer: { situation: 'celibataire', naissance: 1952, residence: 'hexagone' }, revenus: { pensions1AS: pens }, ...extra }, 2026);
const a26 = r26(25000), ab = r => r.lignes.find(l => l.cle === 'abatPensions')?.montant;
show('Revenus 2026 : retraite 25 000 €', a26);
eq('2026 : abattement plafonné à 1 000 €', ab(a26), -1000); eq('2026 : 1re tranche', I.PARAMS[2026].bareme[0][0], 11855); eq('2026 : statut affiché', /publiée/.test(a26.statut) && /estimés/.test(a26.statut), true);
eq('2026 : petite pension, 10 % sous le plafond', ab(r26(8000)), -800); eq('2026 : minimum par personne', ab(r26(3000)), -464);
eq('2026 : exception d’un an (ancien plafond)', ab(r26(25000, { exceptionPensions: true })), -2500); eq('2026 : exception plafonnée à 4 439 €', ab(r26(60000, { exceptionPensions: true })), -4439);
eq('2025 : inchangé', ab(I.calculer({ revenus: { pensions1AS: 25000 } }, 2025)), -2500); eq('2025 : exception sans effet', ab(I.calculer({ revenus: { pensions1AS: 60000 }, exceptionPensions: true }, 2025)), -4439);
eq('2026 : reprend les taux 2025', I.calculer({ revenus: { meuble: { classe: false, direct: 10000 } } }, 2026).ps, Math.round(10000 * 0.7 * 0.186));

eq('2026 : exception, minimum de 2025', ab(r26(3000, { exceptionPensions: true })), -454);
eq('2026 : barème 35 000 € (exemple service-public 3 452,25 €)', I.impotBareme(35000, 1, I.PARAMS[2026]).toFixed(2), '3452.25');
eq('2026 : décote officielle', [I.PARAMS[2026].decote.seul, I.PARAMS[2026].decote.couple].join(), '915,1513');
/* Seuils estimés : 2025 × 11 855 / 11 600 ; les mêmes arrondis redonnent 2025 à partir de 2024 (11 497 → 11 600) */
const ind = (v, a, b, pas) => pas ? Math.ceil(v * b / a / pas) * pas : Math.round(v * b / a), ages = x => [x.seuil1, x.montant1, x.seuil2, x.montant2].join();
eq('arrondis : 2024 → 2025', [ind(17510, 11497, 11600, 10), ind(2796, 11497, 11600, 1), ind(28170, 11497, 11600, 10), ind(1398, 11497, 11600, 1)].join(), ages(I.PARAMS[2025].agees));
eq('personnes âgées 2026', ages(I.PARAMS[2026].agees), [ind(17670, 11600, 11855, 10), ind(2822, 11600, 11855, 1), ind(28430, 11600, 11855, 10), ind(1411, 11600, 11855, 1)].join());
eq('déductions de 10 % 2026', [464, 520, 14875].join(), [ind(454, 11600, 11855), ind(509, 11600, 11855), ind(14555, 11600, 11855)].join());
eq('2026 : « estimé » affiché', /estimés/.test(r26(12000).lignes.find(l => l.cle === 'abatAges').note) && /\(estimé\)/.test(r26(12000).lignes.find(l => l.cle === 'abatPensions').note), true);
eq('2027 : 1 000 €, sans exception', ab(I.calculer({ revenus: { pensions1AS: 25000 }, exceptionPensions: true }, 2027)), -1000);
const sc = y => I.calculer({ foyer: { situation: 'celibataire', enfants: 1 }, revenus: { salaires1AJ: 40000 }, reductions: { scolLycee7EC: 1 } }, y);
eq('scolarité : 153 € en 2025', sc(2025).lignes.some(l => /lycée/.test(l.libelle)), true); eq('scolarité : supprimée en 2026', sc(2026).lignes.some(l => /lycée/.test(l.libelle)), false);
eq('scolarité : expliquée en 2026', sc(2026).alertes.some(a => /supprime cette réduction/.test(a.texte)), true);

console.log(`\n${ok} vérifications réussies, ${ko} en échec.`); process.exit(ko ? 1 : 0);
