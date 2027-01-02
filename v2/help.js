/* ---------- Aide : une fiche simple par écran, ouverte par le bouton (?) ----------
   Règle d'écriture : des mots de tous les jours, des phrases courtes, les mêmes mots que sur les boutons. */
'use strict';
const HELP = {
  home: { t: 'L’accueil', d: 'Vous voyez d’un coup d’œil où vous en êtes ce mois-ci.', steps: [
    'En haut : l’argent sur votre compte aujourd’hui.',
    '« Revenus », « Dépenses », « Reste » : ce qui est entré et sorti ce mois-ci.',
    '« Fin du mois prévue » : ce qui vous restera à la fin du mois, en comptant ce qui doit encore tomber.',
    'Les flèches ‹ › changent de mois. La liste déroulante choisit le compte.'],
    tips: ['La pastille « Google Drive » en haut à droite est verte quand tout est bien sauvegardé.', 'Une bande rouge en haut veut dire que la sauvegarde est arrêtée : touchez « Reconnecter ».'], see: ['add', 'due', 'drive'] },
  add: { t: 'Ajouter une dépense ou un revenu', d: 'Notez une dépense en quelques secondes.', steps: [
    'Touchez le gros bouton rouge +.',
    'Choisissez « Dépense » (ou « Revenu » pour de l’argent reçu).',
    '① Tapez le montant.',
    '② L’enseigne : à qui vous avez payé (ex. « TotalEnergies », « Leclerc »). Pas « carte » ni « 4X » : ça, c’est le ③④.',
    '③ La catégorie est proposée toute seule. Touchez-en une autre si elle ne convient pas.',
    '④ Payé avec : carte, prélèvement, espèces… ou « En plusieurs fois ».',
    '⑤ Détail si vous voulez (ex. « plein », « thermostat »), puis « Enregistrer la dépense ».'],
    tips: ['Un abonnement (Abonnements) ? La case « Revient chaque mois » est cochée d’office : il sera prévu tous les mois.', '« Dicter » : dites par exemple « 25 euros Leclerc carte ».', '« Détailler le ticket » : un seul achat, plusieurs catégories (courses + produits ménagers).', '« Payé en plusieurs fois » : un achat en 3X, 4X, 10X… réparti sur les mois.'], see: ['nx', 'split', 'courses'] },
  nx: { t: 'Payer en plusieurs fois', d: 'Pour un achat payé en 3, 4, 10 fois ou plus.', steps: [
    'Tapez le prix total et l’enseigne (ex. « Boulangerie Martin »).',
    'Dans « Payé avec », touchez « En plusieurs fois ».',
    'Choisissez « Par qui ? » (PayPal, Oney…) et le nombre de fois.',
    'Corrigez si besoin les dates et montants de l’échéancier, comme sur le plan du marchand.',
    'Enregistrez : seule la part du mois compte dans votre budget, les autres arrivent les mois suivants.'],
    tips: ['Vous retrouvez les prochaines parts dans « Échéances ».'], see: ['due', 'loans'] },
  split: { t: 'Détailler un ticket', d: 'Un seul paiement, mais plusieurs sortes d’achats.', steps: [
    'Dans la dépense, cochez « Détailler le ticket ».',
    'Une ligne par sorte d’achat : par exemple 40 € de courses et 12 € de produits ménagers.',
    'Ou touchez « Photo » pour lire le ticket tout seul.',
    'Vérifiez que le total des lignes est égal au montant payé.'],
    tips: ['La photo du ticket est lue sur votre téléphone : rien n’est envoyé.'], see: ['add', 'courses'] },
  ops: { t: 'Les opérations', d: 'La liste de tout ce qui est entré et sorti.', steps: [
    'Touchez une ligne pour la voir ou la modifier.',
    'La barre de recherche trouve un nom, une catégorie ou un montant (ex. 24).',
    'Les boutons « Dépenses », « Revenus », « Prévues »… trient la liste.',
    '« Carte différée » montre les achats débités plus tard ; « Hors carte différée », toutes les autres dépenses. Le total s’affiche en haut.'],
    tips: ['Le bouton ✓ en haut sert à comparer avec votre relevé de banque.', 'Le nom d’une ligne = l’enseigne. La petite étiquette colorée dit comment c’est payé (Carte différée, Prélèvement, 4X · PayPal…).', '« ✨ Noms à harmoniser » : l’appli propose de remplacer « CARTE », « TOTAL »… par l’enseigne. Vous validez ligne par ligne ; montants et dates ne bougent pas.'], see: ['point', 'import'] },
  point: { t: 'Comparer avec le relevé de la banque', d: 'Pour vérifier que vos notes et la banque disent la même chose.', steps: [
    'Dans « Opérations », touchez le bouton ✓ en haut.',
    'Prenez votre relevé de banque.',
    'Cochez chaque opération que vous retrouvez sur le relevé.',
    'Ce qui reste sans coche : un oubli, une erreur, ou une opération pas encore passée.'],
    tips: ['Les lignes importées depuis la banque sont déjà cochées.', 'Un doublon ? Supprimez-le avec la corbeille, « Annuler » permet de revenir en arrière.'], see: ['ops', 'import'] },
  due: { t: 'Les échéances', d: 'Ce qui revient chaque mois : loyer, abonnements, pension, crédit…', steps: [
    'Touchez « Nouvelle échéance » et indiquez le montant, le jour et le compte. Une seule fois suffit.',
    'Chaque mois, elle apparaît ici toute seule.',
    'Quand elle est passée sur votre compte, touchez ✓.',
    'Le montant a changé ? Touchez la ligne pour le corriger.'],
    tips: ['« Trouver mes abonnements » : l’appli repère les dépenses qui reviennent chaque mois et vous propose de les programmer.', '« Pas ce mois-ci » : pour sauter un mois.', 'Un abonnement arrêté ? Dans sa fiche, choisissez « Dernière fois ». L’appli vous le propose aussi quand il n’est plus prélevé depuis 2 mois.', 'Une pension versée en fin de mois peut compter pour le mois suivant : cochez « budget du mois suivant ».'], see: ['home', 'nx'] },
  plus: { t: 'Les réglages', d: 'Tous les autres réglages et outils.', steps: [
    '« Mes comptes » : vos comptes, la caisse, les prêts.',
    '« Budgets » : une limite par catégorie chaque mois.',
    '« Bilan annuel » : votre année, mois par mois.',
    '« Mode Courses » : le total du panier avant de payer.',
    '« Sauvegardes » : copie de vos données, import du relevé de la banque.'], see: ['accounts', 'budgets', 'backup'] },
  accounts: { t: 'Mes comptes', d: 'Chaque endroit où vous avez de l’argent : banque, livret, porte-monnaie.', steps: [
    'Touchez « Ajouter un compte » : nom, banque, et l’argent qu’il y a dessus au départ.',
    'Touchez un compte pour le modifier.',
    '« Virement » : passer de l’argent d’un compte à un autre (ça ne compte pas comme une dépense).'],
    tips: ['Une carte dont les achats sont retirés tous ensemble le 10 du mois suivant : dans le compte, réglez la carte sur « Différée ».', 'Vos prêts et crédits sont en bas de cette page.'], see: ['card', 'loans', 'cash'] },
  loans: { t: 'Prêts et crédits', d: 'Pour savoir ce qu’il reste à rembourser.', steps: [
    'Dans « Mes comptes », touchez « Ajouter un prêt ou un crédit ».',
    'Indiquez la somme empruntée, la mensualité et la date de fin.',
    'L’appli montre ce qu’il reste à payer et le nombre de mois restants.',
    'Remboursé en une fois ? Touchez « Solder ».'], see: ['accounts', 'due'] },
  debts: { t: 'Mes dettes', d: 'Tout ce que vous devez (et ce qu’on vous doit), au même endroit.', steps: [
    'Touchez « + Ajouter » et choisissez : crédit de la banque, achat en plusieurs fois, une personne, une facture ou un impôt en retard, ou quelqu’un qui vous doit de l’argent.',
    'Pour un accord « chaque mois », l’appli crée l’échéance toute seule.',
    'Touchez une dette pour voir ce qu’il reste, noter un remboursement ou ajouter une pénalité.',
    '« Mon plan » vous dit dans quel ordre rembourser et quand vous en aurez fini.'],
    tips: ['Les dettes ne diminuent pas vos comptes : seuls les paiements faits comptent dans le budget.', 'La « part de vos revenus qui part en crédits » compare vos mensualités à vos revenus. Au-delà de 35 %, une banque refuse souvent un nouveau crédit.', 'Les pénalités s’ajoutent au reste à payer sans créer d’opération.'], see: ['debtplan', 'debthelp', 'loans'] },
  debtplan: { t: 'Mon plan', d: 'Dans quel ordre rembourser pour finir plus vite.', steps: [
    'Glissez le curseur : la somme que vous pouvez mettre en plus chaque mois.',
    'Choisissez « La plus petite d’abord » (on voit vite une dette disparaître) ou « La plus chère d’abord » (moins d’intérêts).',
    'La liste montre l’ordre et le mois où chaque dette sera finie.'],
    tips: ['Quand une dette est finie, son argent passe à la suivante.', 'Le plan ne paie rien tout seul : c’est une aide pour décider.'], see: ['debts'] },
  debthelp: { t: 'Aide et contacts', d: 'Qui peut vous aider, gratuitement.', steps: [
    'Point conseil budget : des conseils gratuits pour faire le point.',
    'Banque de France (34 14) : la procédure de surendettement, gratuite.',
    '« Préparer la liste de mes dettes » : un résumé à recopier dans le dossier.'], tips: [], see: ['debts'] },
  card: { t: 'Carte à débit différé', d: 'Les achats de la carte sont retirés tous ensemble, une fois par mois.', steps: [
    'Payez avec la carte comme d’habitude et notez la dépense avec « Carte ».',
    'Votre budget compte la dépense le jour de l’achat.',
    'Votre compte, lui, baisse le jour du débit (le 10 du mois suivant en général).',
    'Cette page montre les achats qui attendent d’être retirés.'],
    tips: ['Déjà retiré ? Choisissez « Carte immédiate » dans la dépense.'], see: ['accounts', 'import'] },
  cash: { t: 'La caisse (espèces)', d: 'Pour suivre l’argent liquide, billet par billet si vous le voulez.', steps: [
    '« Entrée » : de l’argent liquide reçu. « Sortie » : de l’argent liquide dépensé.',
    '« Vente » : vous vendez un objet ; l’appli calcule la monnaie à rendre.',
    '« Retrait au distributeur » : l’argent passe de la banque au porte-monnaie.',
    '« Compter la caisse » : comptez vos billets et pièces, l’appli compare avec ce qui est prévu.'],
    tips: ['Un retrait au distributeur n’est pas une dépense : c’est le même argent, ailleurs.'], see: ['accounts'] },
  budgets: { t: 'Les budgets', d: 'Une limite par mois pour une catégorie, comme une enveloppe.', steps: [
    'Touchez « Nouvelle enveloppe ».',
    'Choisissez la catégorie (ex. Alimentation) et la somme à ne pas dépasser.',
    'La barre se remplit au fil des dépenses. Elle passe en rouge si vous dépassez.'],
    tips: ['Le budget Alimentation s’affiche aussi dans le mode Courses.'], see: ['courses', 'bilan'] },
  bilan: { t: 'Le bilan de l’année', d: 'Votre année, mois par mois.', steps: [
    'Choisissez l’année avec les flèches.',
    'Chaque mois : ce qui est entré, ce qui est sorti, et ce qui reste.'], see: ['budgets'] },
  cats: { t: 'Les catégories', d: 'Les familles de dépenses : alimentation, voiture, santé…', steps: [
    'Touchez une catégorie pour la renommer ou ajouter des sous-catégories (ex. Supermarché, Boulangerie).',
    '« Nouvelle catégorie » pour en créer une.',
    '« Règles de classement » : pour qu’un nom soit toujours rangé au même endroit.'],
    tips: ['« Enseignes » : vos magasins (Amazon, Leclerc…) pour chercher tous vos achats chez l’un d’eux.'], see: ['import'] },
  backup: { t: 'Sauvegardes', d: 'Protéger vos données et les retrouver.', steps: [
    'Vos données sont copiées toutes seules sur votre Google Drive.',
    '« Sauvegarder dans l’appareil » : une copie de plus, dans un fichier sur le téléphone.',
    '« Récupérer une sauvegarde » : remettre l’appli comme au moment de la copie.',
    '« Revenir en arrière » : retrouver une des 5 dernières versions.'],
    tips: ['Faites une copie avant un gros changement (import, effacement).'], see: ['drive', 'import'] },
  drive: { t: 'Google Drive', d: 'Vos données sont rangées dans votre Google Drive, à vous.', steps: [
    'Pastille verte : tout est sauvegardé.',
    'Pastille orange : pas d’Internet. Continuez, tout sera envoyé plus tard.',
    'Bande rouge : la sauvegarde est arrêtée. Touchez « Reconnecter ».'],
    tips: ['Si le téléphone est vidé ou changé, reconnectez-vous : tout revient.'], see: ['backup'] },
  import: { t: 'Importer le relevé de la banque', d: 'Ajouter d’un coup toutes les opérations de la banque.', steps: [
    'Sur le site de votre banque, téléchargez vos opérations en fichier « CSV ».',
    'Dans Réglages › Sauvegardes, touchez « Importer un relevé bancaire ».',
    'Choisissez le fichier, puis vérifiez le compte proposé.',
    'Touchez « Importer ». Les opérations déjà présentes ne sont pas ajoutées deux fois.',
    'Rangez ensuite les nouvelles opérations avec « À classer ».'],
    tips: ['Vos opérations notées à la main ne sont jamais modifiées.', 'Un fichier Revolut ? L’appli vous propose le compte Revolut.'], see: ['point', 'cats'] },
  courses: { t: 'Faire ses courses', d: 'Vous voyez le total de votre panier avant de payer.', steps: [
    'Choisissez votre magasin.',
    'Touchez « Activer la caméra » et visez le code-barres d’un article.',
    'La première fois, visez l’étiquette du rayon et touchez « Lire le prix sur l’étiquette », ou tapez le prix. Ensuite, il est retenu.',
    'Touchez « Ajouter ». Le total et votre budget se mettent à jour.',
    'À la caisse, touchez « Payer » puis « Enregistrer la dépense ».'],
    tips: ['Pas de code-barres (fruits, pain) ? Choisissez « Pavé » et tapez le nom et le prix.', '« +3 % » en rouge : le prix a augmenté depuis la dernière fois.', 'Le panier est gardé si vous quittez l’appli.'], see: ['budgets', 'add'] },
  schedule: { t: 'Nouvelle échéance', d: 'Une dépense ou une rentrée qui revient chaque mois.', steps: [
    'Indiquez le nom (ex. Loyer), le montant et le jour du mois.',
    'Choisissez le compte et la catégorie.',
    'Enregistrez : elle apparaîtra chaque mois dans « Échéances ».'], see: ['due'] },
  transfer: { t: 'Virement entre mes comptes', d: 'Déplacer de l’argent d’un de vos comptes vers un autre.', steps: [
    'Choisissez le compte de départ et le compte d’arrivée.',
    'Tapez le montant.',
    'Enregistrez : ce n’est ni une dépense, ni un revenu.'], see: ['accounts'] },
  bungalow: { t: 'Revenu du bungalow', d: 'Noter l’argent d’une location.', steps: [
    'Choisissez d’où vient la réservation : direct, Airbnb ou Booking.',
    'Tapez la somme vraiment reçue sur le compte.',
    'Facultatif : le prix payé par le client. L’appli calcule alors ce que garde Booking ou Airbnb.'],
    tips: ['Ce que garde la plateforme est déjà retiré du virement : rien d’autre à noter.'], see: ['add'] },
  atm: { t: 'Retrait au distributeur', d: 'De l’argent passe de la banque au porte-monnaie.', steps: [
    'Touchez le montant retiré (20, 40, 50 €…) ou « Autre ».',
    'Ajustez les billets si besoin.',
    'Enregistrez : votre compte baisse, votre caisse augmente.'],
    tips: ['Ce n’est pas une dépense : vous dépenserez cet argent plus tard.'], see: ['cash'] },
  cashmove: { t: 'Entrée, sortie ou vente en espèces', d: 'Noter de l’argent liquide qui entre ou qui sort.', steps: [
    'Tapez le montant et ce que c’est.',
    'Pour une vente : touchez les billets reçus, l’appli dit la monnaie à rendre.',
    'Enregistrez.'], see: ['cash'] },
  count: { t: 'Compter la caisse', d: 'Vérifier que l’argent liquide est bien là.', steps: [
    'Comptez vos billets et vos pièces, ligne par ligne.',
    'L’appli compare avec ce qui devrait y être.',
    'Une différence ? Elle peut être notée pour remettre la caisse juste.'], see: ['cash'] },
  purge: { t: 'Effacer des opérations', d: 'Retirer d’un coup des opérations, par exemple pour repartir du relevé de la banque.', steps: [
    'Choisissez quoi effacer (par exemple les opérations notées à la main) et le compte.',
    'Vérifiez le nombre annoncé.',
    'Confirmez.'],
    tips: ['Les catégories, règles et enseignes sont gardées.', '« Annuler le dernier effacement » remet tout.'], see: ['backup'] },
  history: { t: 'Revenir en arrière', d: 'Retrouver l’appli comme elle était un peu plus tôt.', steps: [
    'Choisissez une des 5 dernières versions, avec sa date et son heure.',
    'Confirmez : l’appli revient à ce moment-là.'], tips: ['Ces versions sont gardées sur ce téléphone seulement.'], see: ['backup'] },
  rules: { t: 'Règles de classement', d: 'Pour qu’un nom soit toujours rangé dans la même catégorie.', steps: [
    'Indiquez un mot du nom (ex. « NETFLIX »).',
    'Choisissez la catégorie.',
    'À chaque import, ce nom sera rangé tout seul.'], see: ['import', 'cats'] },
  stores: { t: 'Enseignes', d: 'Vos magasins et sites d’achat.', steps: [
    'Ajoutez une enseigne et les mots qui la font reconnaître sur le relevé.',
    'Dans la recherche, retrouvez tous vos achats chez elle.'], see: ['cats'] },
  account: { t: 'Un compte', d: 'Un endroit où vous avez de l’argent.', steps: [
    'Donnez un nom et la banque.',
    'Indiquez l’argent qu’il y avait dessus au départ, et à quelle date.',
    'Pour la carte : « Immédiate » (retiré tout de suite) ou « Différée » (retiré une fois par mois).'], see: ['accounts', 'card'] },
  envelope: { t: 'Une enveloppe de budget', d: 'La somme à ne pas dépasser chaque mois pour une catégorie.', steps: ['Choisissez la catégorie.', 'Tapez la limite par mois.', 'Laissez vide pour retirer la limite.'], see: ['budgets'] },
  print: { t: 'Imprimer', d: 'Sortir un relevé sur papier ou en PDF.', steps: ['Choisissez le mois ou l’année.', 'Touchez « Imprimer » : choisissez l’imprimante ou « Enregistrer en PDF ».'], see: ['backup'] },
  menu: { t: 'Le bouton +', d: 'Tout ce que vous pouvez ajouter.', steps: [
    '« Dicter une opération » : dites-la à voix haute.',
    '« Dépense » ou « Revenu » : le plus courant.',
    '« Mode Courses » : le total du panier en magasin.',
    '« Achat carte bleue », « Retrait au distributeur », « Vente », « Revenu bungalow », « Virement entre mes comptes », « Nouvelle échéance ».'], see: ['add', 'courses', 'cash'] },
  triage: { t: 'Ranger les opérations « À classer »', d: 'Donner une catégorie aux opérations importées que l’appli n’a pas reconnues.', steps: [
    'Pour chaque opération, touchez la bonne catégorie.',
    '« Toujours classer ainsi » : à cocher seulement si ce nom revient souvent.',
    '« Passer » pour la garder pour plus tard, « Supprimer » pour un doublon, « Terminer » pour arrêter.'], see: ['import', 'rules'] }
};
const HELP_KW = {"point": "pointer pointage cocher verifier", "card": "differe debit carte bleue cb", "import": "csv fichier banque releve", "drive": "sauvegarde google nuage", "nx": "3x 4x 10x 12x plusieurs fois echelonne", "courses": "scanner code barre panier magasin supermarche prix", "cash": "especes liquide porte monnaie billets pieces", "due": "prelevement abonnement loyer pension salaire", "loans": "emprunt remboursement mensualite", "triage": "classer categorie a classer", "budgets": "enveloppe limite", "add": "depense achat noter saisir", "backup": "copie fichier restaurer", "bungalow": "location airbnb booking commission", "atm": "retrait dab billets"};
const HELP_ORDER = ['add', 'menu', 'home', 'ops', 'point', 'due', 'nx', 'split', 'courses', 'budgets', 'bilan', 'accounts', 'card', 'loans', 'cash', 'atm', 'cashmove', 'count', 'bungalow', 'transfer', 'schedule', 'import', 'triage', 'cats', 'rules', 'stores', 'backup', 'drive', 'history', 'purge', 'print', 'account', 'envelope', 'plus'];
/* Quelle fiche pour l'écran ou la fenêtre affichée */
function helpKeyForScreen() {
  if (ui.tab === 'home') return 'home'; if (ui.tab === 'ops') return 'ops'; if (ui.tab === 'due') return 'due';
  const p = ui.page; return p && HELP[p] ? p : p === 'help' ? '' : 'plus';
}
function helpKeyForSheet(title) {
  const t = norm(String(title || '').replace(/<[^>]*>/g, ''));
  const map = [[/^ajouter$/, 'menu'], [/dette|on me doit|j.ai rembourse|on m.a rendu|frais ou penalite|personne|facture ou impot/, 'debts'], [/depense|revenu|modifier$/, 'add'], [/bungalow/, 'bungalow'], [/virement/, 'transfer'], [/echeance/, 'schedule'], [/distributeur/, 'atm'], [/vente|entree d|sortie d/, 'cashmove'],
    [/compter la caisse/, 'count'], [/depot d/, 'cash'], [/effacer des/, 'purge'], [/revenir en arriere/, 'history'], [/regles/, 'rules'], [/regle/, 'rules'], [/enseigne/, 'stores'], [/pret|credit|solder/, 'loans'],
    [/compte/, 'account'], [/enveloppe/, 'envelope'], [/imprimer/, 'print'], [/importer/, 'import'], [/categorie|regrouper|groupes/, 'cats']];
  for (const [re, k] of map) if (re.test(t)) return k; return '';
}
const helpSeen = () => { try { return JSON.parse(localStorage.getItem(ED.key + '-help-seen') || '[]'); } catch { return []; } };
function helpMark(k) { const s = helpSeen(); if (!s.includes(k)) { s.push(k); try { localStorage.setItem(ED.key + '-help-seen', JSON.stringify(s)); } catch {} } }
const helpBtnHTML = k => `<button type="button" class="help-q${helpSeen().includes(k) ? '' : ' new'}" data-help="${k}" aria-label="Aide : ${esc(HELP[k].t)}">?</button>`;
function helpOpen(k) {
  const h = HELP[k]; if (!h) return; helpMark(k); document.querySelectorAll('.help-q[data-help="' + k + '"]').forEach(b => b.classList.remove('new'));
  let d = document.getElementById('helpDlg'); if (!d) { d = document.createElement('dialog'); d.id = 'helpDlg'; d.className = 'sheet help-dlg'; document.body.appendChild(d); d.addEventListener('click', e => { if (e.target === d) d.close(); }); }
  d.innerHTML = `<div class="sheet-in"><div class="sheet-head"><h2>${esc(h.t)}</h2><button class="x" data-help-close aria-label="Fermer">${ic('x', 18, 2.2)}</button></div><div class="sheet-body">
    <p class="help-d">${esc(h.d)}</p><ol class="help-steps">${h.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
    ${h.tips?.length ? `<div class="help-tips">${h.tips.map(s => `<p><b>Astuce :</b> ${esc(s)}</p>`).join('')}</div>` : ''}
    ${h.see?.length ? `<p class="tiny" style="margin:14px 0 6px">Voir aussi</p><div class="cr-chips">${h.see.filter(x => HELP[x]).map(x => `<button type="button" class="chip-b" data-help="${x}">${esc(HELP[x].t)}</button>`).join('')}</div>` : ''}
  </div></div>`;
  if (!d.open) d.showModal(); d.querySelector('.sheet-body').scrollTop = 0;
}
/* Pose le bouton (?) dans l'en-tête de l'écran affiché */
window.helpMounted = () => {
  const k = helpKeyForScreen(); if (!k || !HELP[k]) return;
  if (document.querySelector('#app .help-q')) return;
  const ctrls = document.querySelector('#app .top .ctrls');
  if (ctrls) { ctrls.insertAdjacentHTML('beforeend', helpBtnHTML(k)); return; }                      // en-têtes colorés : à côté du mois, sans serrer le titre
  const row = document.querySelector('#app .page-top .row') || document.querySelector('#app .top-row'); if (!row) return;
  const h1 = row.querySelector('h1'); h1 ? h1.insertAdjacentHTML('afterend', helpBtnHTML(k)) : row.insertAdjacentHTML('beforeend', helpBtnHTML(k));
};
window.helpForSheet = title => { const k = helpKeyForSheet(title); return k && HELP[k] ? helpBtnHTML(k) : ''; };
document.addEventListener('click', e => {
  const c = e.target.closest('[data-help-close]'); if (c) { document.getElementById('helpDlg')?.close(); return; }
  const b = e.target.closest('[data-help]'); if (!b) return; e.preventDefault(); e.stopPropagation(); helpOpen(b.dataset.help);
}, true);
/* La page Aide : toutes les fiches, avec une recherche */
PAGES.help = function () {
  const list = HELP_ORDER.filter(k => HELP[k]).map(k => `<button class="row-item help-item" data-help="${k}" data-q="${esc(norm(HELP[k].t + ' ' + HELP[k].d + ' ' + HELP[k].steps.join(' ') + ' ' + (HELP[k].tips || []).join(' ') + ' ' + (HELP_KW[k] || '')))}"><span class="ico">?</span><span class="grow"><span class="t" style="display:block">${esc(HELP[k].t)}</span><span class="s" style="display:block">${esc(HELP[k].d)}</span></span>${ic('r', 18)}</button>`).join('');
  return subTop('Aide') + `<main><section class="card"><p class="small" style="margin:0 0 10px">Sur chaque écran, le bouton <span class="help-q" aria-hidden="true" style="display:inline-grid;vertical-align:middle;width:26px;height:26px;font-size:14px">?</span> ouvre la fiche qui l’explique.</p>
    <label class="f">Chercher<input id="helpQ" placeholder="Ex. pointer, carte, courses…" autocomplete="off"></label></section>
    <section class="card list" id="helpList">${list}</section><p class="empty" id="helpNone" hidden>Aucune fiche ne correspond.</p></main>`;
};
document.addEventListener('input', e => {
  if (e.target.id !== 'helpQ') return; const q = norm(e.target.value).split(/\s+/).filter(Boolean); let n = 0;
  document.querySelectorAll('#helpList .help-item').forEach(el => { const ok = q.every(w => el.dataset.q.includes(w)); el.hidden = !ok; if (ok) n++; });
  const none = document.getElementById('helpNone'); if (none) none.hidden = n > 0;
});
window.helpMounted();
