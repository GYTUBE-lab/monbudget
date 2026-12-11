/* ---------- Mes dettes : crédits, achats en plusieurs fois, dettes envers une personne ou un organisme, argent prêté ----------
   Les prêts déjà suivis (state.loans) sont repris tels quels. Rien n'est modifié dans les opérations existantes. */
'use strict';
const DEBT_SUB = { person: ['👪', 'Une personne (famille, ami)'], bill: ['🏛️', 'Facture ou impôt en retard'] };
const debtIcon = l => l.kind === 'owed' ? '🤝' : l.kind === 'split' ? '🧾' : l.kind === 'debt' ? (DEBT_SUB[l.sub]?.[0] || '🧾') : '🏦';
const dbar = (p, col) => `<div class="dbar"><i style="width:${Math.max(0, Math.min(100, p || 0))}%;${col ? 'background:' + col : ''}"></i></div>`;
const planLabel = n => n === null ? 'pas de date' : n === 0 ? 'ce mois-ci' : monthLabel(addMonths(thisMonth(), n)).toLowerCase();
const agreeText = (l, i) => !l.agree || l.agree.mode === 'free' ? 'sans date · quand je peux' : l.agree.mode === 'once' ? 'en une fois' + (l.agree.date ? ' le ' + dateFR(l.agree.date) : '') : money(l.agree.amount) + ' le ' + l.agree.day + ' du mois' + (i.end ? ' · fin ' + monthLabel(i.end.slice(0, 7)).toLowerCase() : '');

function debtRowSub(l, i) {
  if (l.kind === 'debt' || l.kind === 'owed') return (i.fees ? '<span class="pb" style="background:#fde4dc;color:#a2361f">Pénalités</span> ' : '') + esc(l.kind === 'owed' ? (l.agree?.date ? 'prévu le ' + dateFR(l.agree.date) : 'depuis le ' + dateFR(l.since || l.created)) : agreeText(l, i));
  if (l.kind === 'split') { const s = loanSched(l), via = s?.via || l.via; return `<span class="pb nx">${s?.splitN || l.n}X${via ? ' · ' + esc(via) : ''}</span> ${i.n} paiement${i.n > 1 ? 's' : ''} restant${i.n > 1 ? 's' : ''}`; }
  return loanSub(l, i);
}
function debtRow(l, i) {
  const owed = l.kind === 'owed', col = l.kind === 'split' ? '#6a3fa0' : l.kind === 'debt' && i.fees ? '#c05621' : '';
  const pct = owed ? i.pct : l.kind === 'split' ? i.pct : l.kind === 'debt' ? i.pct : i.pct;
  return `<button class="row-item drow" data-act="loan" data-id="${esc(l.id)}"><span class="ico demo">${debtIcon(l)}</span><span class="grow" style="min-width:0">
    <span class="dtop"><span class="t">${esc(l.name)}</span><span class="amt ${owed ? 'pos' : 'neg'}">${owed ? '+' : '−'}${money(i.rem)}</span></span>
    <span class="s" style="display:block;margin:1px 0 5px">${debtRowSub(l, i)}</span>${pct !== null && pct !== undefined ? dbar(pct, col) : ''}</span></button>`;
}

PAGES.debts = function () {
  const L = (state.loans || []).map(l => ({ l, i: loanInfo(l) }));
  const act = L.filter(x => !x.i.done), owe = act.filter(x => x.l.kind !== 'owed'), ended = L.filter(x => x.i.done);
  const rem = owe.reduce((a, x) => a + x.i.rem, 0);
  const paid = owe.reduce((a, x) => a + (x.l.kind === 'debt' ? x.i.paid : x.l.kind === 'split' ? Math.max(0, (x.l.total || 0) - x.i.rem) : x.l.borrowed ? Math.max(0, x.l.borrowed - x.i.rem) : 0), 0);
  const P = debtPlan(state.settings.debtExtra || 0, state.settings.debtMethod || 'small'), sh = debtShare();
  const sec = (title, list) => list.length ? `<div class="sec">${title}</div><section class="card list">${list.map(x => debtRow(x.l, x.i)).join('')}</section>` : '';
  let h = subTop('Mes dettes') + '<main>';
  if (!L.length) return h + `<section class="card" style="text-align:center;padding:22px 16px"><div style="font-size:34px">🌱</div><h2 style="margin:6px 0">Aucune dette suivie</h2>
    <p class="small" style="margin:0 0 12px">Crédits, achats en 3X ou 4X, impôt en retard, argent emprunté à un proche… Notez-les ici pour voir quand vous en aurez fini.</p>
    <button class="btn full" data-act="debt-new">+ Ajouter une dette</button></section><button class="btn ghost full" data-act="page" data-page="debthelp" style="margin-top:10px">Aide et contacts</button></main>`;
  if (owe.length) h += `<section class="card"><div class="tiny b">Reste à rembourser</div><div class="big num neg">${money(rem)}</div>${dbar(paid + rem ? paid / (paid + rem) * 100 : 0)}
    <div class="head tiny" style="margin-top:6px;flex-wrap:wrap;gap:4px"><span>Déjà remboursé : <b class="pos">${money(paid)}</b></span><span>🎯 Sans dettes : <b>${P.plan.months === null ? 'pas de date' : planLabel(P.plan.months)}</b></span></div></section>`;
  h += `<div class="dbtns"><button class="btn" data-act="debt-new">+ Ajouter</button><button class="btn ghost" data-act="page" data-page="debtplan">Mon plan</button><button class="btn ghost" data-act="page" data-page="debthelp">Aide</button></div>`;
  if (sh.pct !== null && sh.mins) h += `<section class="card"><div class="head"><b style="font-size:14px">Part de vos revenus qui part en crédits</b><b class="num" style="font-size:20px;color:${sh.pct > 35 ? 'var(--neg)' : sh.pct > 25 ? '#b7791f' : 'var(--teal)'}">${sh.pct} %</b></div>
    <div style="position:relative;margin:8px 0 4px">${dbar(sh.pct, sh.pct > 35 ? 'var(--neg)' : sh.pct > 25 ? '#d69e2e' : '')}<span class="dmark" style="left:35%"></span></div>
    <div class="tiny">${money(sh.mins)} de mensualités par mois sur ${money(sh.income)} de revenus (moyenne des 3 derniers mois). Au-delà de <b class="neg">35 %</b>, un nouveau crédit est souvent refusé.</div></section>`;
  h += sec('Crédits', act.filter(x => !x.l.kind || x.l.kind === 'loan')) + sec('En plusieurs fois', act.filter(x => x.l.kind === 'split'))
    + sec('À des personnes ou organismes', act.filter(x => x.l.kind === 'debt')) + sec('On me doit', act.filter(x => x.l.kind === 'owed'));
  if (ended.length) h += `<details class="card more"><summary>Terminées (${ended.length}) ${ic('down', 18)}</summary><div>${ended.map(x => debtRow(x.l, x.i)).join('')}</div></details>`;
  h += `<p class="tiny" style="margin:6px;text-align:center">Les dettes sont affichées à part : elles ne diminuent pas vos comptes. Seuls les paiements faits comptent dans le budget du mois.</p>`;
  return h + '</main>';
};

/* Choix du type de dette */
function debtNew() {
  const tiles = [['loan', '🏦', 'Crédit ou prêt de la banque'], ['split', '🧾', 'Achat en plusieurs fois'], ['person', '👪', 'Une personne (famille, ami)'], ['bill', '🏛️', 'Facture ou impôt en retard'], ['owed', '🤝', 'Quelqu’un me doit de l’argent']];
  openSheet('Nouvelle dette', `<p class="small" style="margin:0">C’est quoi ?</p><div class="dtiles">${tiles.map(([k, e, t]) => `<button type="button" class="dtile" data-act="debt-type" data-v="${k}"><span>${e}</span>${t}</button>`).join('')}</div>`, '', {
    'debt-type': b => { const v = b.dataset.v;
      if (v === 'loan') loanForm();
      else if (v === 'split') { txForm('expense'); setTimeout(() => document.querySelector('#nxPayBtn')?.click(), 30); }
      else debtForm(null, v); }
  });
}

/* Ajouter ou modifier une dette envers une personne / un organisme, ou de l'argent prêté */
function debtForm(l, kind) {
  const isEdit = !!l, owed = isEdit ? l.kind === 'owed' : kind === 'owed', sub = isEdit ? l.sub : kind;
  const fees0 = isEdit ? 0 : 0, ag = l?.agree || { mode: owed ? 'free' : 'monthly', amount: 0, day: 5 };
  const s = l ? loanSched(l) : null;
  let mode = ag.mode;
  const title = isEdit ? 'Modifier « ' + l.name + ' »' : owed ? 'On me doit' : DEBT_SUB[sub]?.[1] || 'Nouvelle dette';
  const body = `<label class="f">${owed ? 'Qui ?' : 'À qui ?'}<input name="name" value="${esc(l?.name || '')}" placeholder="${owed ? 'Ex. Paul, un collègue…' : sub === 'bill' ? 'Ex. Impôts, EDF, loyer en retard…' : 'Ex. Maman, un ami…'}"></label>
    <div class="grid2"><label class="f">${owed ? 'Il me doit' : isEdit ? 'Montant de départ' : 'Je dois en tout'}<input name="total" inputmode="decimal" placeholder="0,00 €" value="${l ? amountInput(l.total || 0) : ''}"></label>
    ${owed || isEdit ? dateField('since', l?.since || l?.created || today(), 'date', 'Depuis le') : `<label class="f">dont pénalités / frais<input name="fees" inputmode="decimal" placeholder="Facultatif" value=""></label>`}</div>
    ${owed ? '' : `<div class="kvbox" style="padding:12px;display:flex;flex-direction:column;gap:8px"><b style="font-size:14px">Accord de paiement</b>
      <div class="pills">${[['monthly', 'Chaque mois'], ['once', 'En une fois'], ['free', 'Quand je peux']].map(([v, t]) => `<button type="button" class="pill" data-act="dmode" data-v="${v}" aria-pressed="${mode === v}">${t}</button>`).join('')}</div>
      <div id="dMonthly" class="grid2"><label class="f">Montant par mois<input name="monthly" inputmode="decimal" placeholder="0,00 €" value="${ag.amount ? amountInput(ag.amount) : ''}"></label><label class="f">Le (jour)<input name="day" inputmode="numeric" placeholder="Ex. 5" value="${ag.day || ''}"></label></div>
      <div id="dOnce">${dateField('once', ag.date || '', 'date', 'À payer le', true)}</div>
      <p class="tiny" id="dInfo" style="margin:0"></p></div>`}
    ${owed ? dateField('due', ag.date || '', 'date', 'Il doit me rendre le (facultatif)', true) : ''}
    <div class="grid2"><label class="f">${owed ? 'Compte' : 'Payé depuis'}<select name="account">${accOptions(l?.account || formAcc())}</select></label>${owed ? '' : `<label class="f">Taux d’intérêt <span class="tiny">· facultatif</span><input name="rate" inputmode="decimal" placeholder="Ex. 12 %" value="${l?.rate ? String(l.rate).replace('.', ',') : ''}"></label>`}</div>
    <label class="f">Note <span class="tiny">· facultatif</span><input name="note" value="${esc(l?.note || '')}" placeholder="${owed ? 'Ex. avance resto' : 'Ex. numéro de dossier, accord du 12/10'}"></label>`;
  const foot = (isEdit ? `<button class="btn danger" data-act="del" aria-label="Supprimer">${ic('trash', 18)}</button>` : '') + `<button class="btn full" data-act="save">${isEdit ? 'Enregistrer' : owed ? 'Ajouter' : 'Ajouter la dette'}</button>`;
  const upd = () => {
    if (owed) return; const e = sf().elements;
    $('#dMonthly').style.display = mode === 'monthly' ? '' : 'none'; $('#dOnce').style.display = mode === 'once' ? '' : 'none';
    const tot = (parseAmount(e.total.value) || 0) + (isEdit ? debtFees(l) - (l ? debtPays(l).reduce((a, t) => a + t.amount, 0) : 0) : 0), mo = parseAmount(e.monthly.value) || 0, day = Number(e.day.value);
    $('#dInfo').innerHTML = mode === 'monthly' && tot > 0 && mo > 0 && day >= 1 && day <= 31 ? `→ une échéance « ${esc(e.name.value.trim() || '…')} » de ${money(mo)} le ${day} : <b>${Math.ceil(tot / mo)} paiement${Math.ceil(tot / mo) > 1 ? 's' : ''}</b>, dernier vers ${monthLabel(addMonths(day >= Number(today().slice(8)) ? thisMonth() : addMonths(thisMonth(), 1), Math.ceil(tot / mo) - 1)).toLowerCase()}.` : mode === 'free' ? 'Pas d’échéance : notez chaque remboursement avec « J’ai remboursé ».' : '';
  };
  openSheet(title, body, foot, {
    dmode: b => { mode = b.dataset.v; sf().querySelectorAll('[data-act=dmode]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === mode))); upd(); },
    save: () => { try {
      const e = sf().elements, name = e.name.value.trim(); if (!name) throw Error(owed ? 'Indiquez qui vous doit cet argent.' : 'Indiquez à qui vous devez cet argent.');
      const total = parseAmount(e.total.value); if (!(total > 0)) throw Error('Indiquez le montant.');
      const fees = !owed && !isEdit ? (parseAmount(e.fees.value) || 0) : 0; if (fees >= total) throw Error('Les pénalités doivent être comprises dans le total.');
      const n = l || { id: uid(), kind: owed ? 'owed' : 'debt', sub: owed ? undefined : sub, created: today(), events: [] };
      n.name = name; n.account = e.account.value; n.total = total - fees; n.note = e.note.value.trim() || undefined;
      if (owed || isEdit) n.since = e.since?.value || n.since || today();
      if (!owed) { const r = parseFloat(String(e.rate.value).replace(',', '.').replace('%', '')); n.rate = r > 0 && r < 100 ? r : undefined; }
      if (fees) n.events.push({ id: uid(), type: 'fee', date: today(), amount: fees, note: 'Pénalités / frais déjà comptés' });
      if (owed) n.agree = { mode: 'free', date: e.due.value || '' };
      else if (mode === 'monthly') {
        const mo = parseAmount(e.monthly.value), day = Number(e.day.value);
        if (!(mo > 0)) throw Error('Indiquez le montant payé chaque mois.'); if (!(day >= 1 && day <= 31)) throw Error('Indiquez le jour du paiement (1 à 31).');
        n.agree = { mode, amount: mo, day };
        let sc = loanSched(n);
        if (!sc) { const start = day >= Number(today().slice(8)) ? thisMonth() : addMonths(thisMonth(), 1);
          sc = { id: uid(), label: name, amount: mo, type: 'expense', account: n.account, category: catByName('Crédits') ? 'Crédits' : 'Autres', subcategory: 'Dettes', payment: 'directDebit', day, days: [day], every: 1, start, skip: [], loanId: n.id };
          state.schedules.push(sc); n.schedId = sc.id; }
        else Object.assign(sc, { label: name, amount: mo, account: n.account, day, days: [day] });
      } else { n.agree = { mode, date: mode === 'once' ? e.once.value || '' : '' }; }
      if (!l) (state.loans ||= []).push(n);
      syncDebtSched(n); save(); closeSheet(); render(); toast(isEdit ? 'Modifié' : owed ? 'Ajouté dans « On me doit »' : 'Dette ajoutée');
    } catch (err) { alert(err.message); } },
    del: () => { if (!confirm('Supprimer le suivi de « ' + l.name + ' » ?\nLes paiements déjà enregistrés restent dans vos opérations.')) return;
      if (s) { l.agree = { mode: 'free' }; syncDebtSched(l); delete s.loanId; }
      state.loans = state.loans.filter(x => x !== l); save(); closeSheet(); render(); toast('Suivi supprimé'); }
  });
  sheet.changes = { any: upd }; sheet.inputs = { ...(sheet.inputs || {}), total: upd, monthly: upd, day: upd, name: upd }; upd();
}

/* Fiche d'une dette : reste, accord, historique des paiements et des pénalités */
function debtSheet(l) {
  const i = debtInfo(l), owed = l.kind === 'owed', s = loanSched(l);
  const kv = (k, v) => `<div><div class="tiny">${k}</div><div class="b">${v}</div></div>`;
  const pays = debtPays(l).map(t => ({ date: t.date, kind: 'pay', amount: t.amount, t }));
  const fees = (l.events || []).filter(e => e.type === 'fee').map(e => ({ date: e.date, kind: 'fee', amount: e.amount, e }));
  const hist = [...pays, ...fees].sort((a, b) => b.date.localeCompare(a.date));
  const hrow = x => x.kind === 'pay'
    ? `<button class="row-item" data-act="edit-tx" data-id="${esc(x.t.id)}"><span class="dic ok">✓</span><span class="grow"><span class="t" style="display:block">${owed ? 'Reçu' : 'Remboursé'}</span><span class="s" style="display:block">${dateFR(x.date)}</span></span><span class="amt pos">${owed ? '+' : '−'}${money(x.amount)}</span></button>`
    : `<div class="row-item" style="cursor:default"><span class="dic ko">!</span><span class="grow"><span class="t" style="display:block">${esc(x.e.note || 'Pénalité')}</span><span class="s" style="display:block">${dateFR(x.date)}</span></span><span class="amt neg">+${money(x.amount)}</span><button class="x" data-act="dfee-del" data-v="${esc(x.e.id)}" aria-label="Retirer cette pénalité" style="background:none">${ic('x', 16)}</button></div>`;
  let h = `<section class="card" style="background:var(--bg)"><div class="tiny">${i.done ? (owed ? 'Tout est rendu' : 'Payée') : owed ? 'Il reste à me rendre' : 'Reste à payer'}</div><div class="big num ${owed ? 'pos' : 'neg'}">${money(i.rem)}</div>${dbar(i.pct, i.fees && !owed ? '#c05621' : '')}
    <div class="grid2" style="margin-top:12px">${owed ? kv('Prêté', money(i.total)) + kv('Déjà rendu', money(i.paid)) + kv('Depuis le', dateFR(l.since || l.created)) + kv('À rendre le', l.agree?.date ? dateFR(l.agree.date) : '—')
      : kv('Accord', esc(!l.agree || l.agree.mode === 'free' ? 'Quand je peux' : l.agree.mode === 'once' ? 'En une fois' : money(l.agree.amount) + ' le ' + l.agree.day)) + kv('Fin prévue', i.end ? esc(i.end.length > 7 ? dateFR(i.end) : monthLabel(i.end)) : '—') + kv('Pénalités ajoutées', i.fees ? `<span class="neg">${money(i.fees)}</span>` : '—') + kv('Prochain paiement', i.next ? dateFR(i.next.date) : '—')}</div>
    ${l.note ? `<div class="tiny" style="margin-top:8px">${esc(l.note)}</div>` : ''}</section>`;
  h += `<div class="sec">Historique</div><section class="card list">${hist.map(hrow).join('')}<div class="row-item" style="cursor:default"><span class="dic">•</span><span class="grow"><span class="t" style="display:block">${owed ? 'Argent prêté' : 'Montant de départ'}</span><span class="s" style="display:block">${dateFR(l.since || l.created)}</span></span><span class="amt">${money(l.total || 0)}</span></div></section>`;
  if (!owed) h += `<p class="tiny" style="margin:0;background:#fff6e5;border-radius:10px;padding:8px 10px">Les pénalités s’ajoutent au reste à payer. Dans le budget, seuls les paiements faits comptent.${s ? ' Les paiements de l’échéance « ' + esc(s.label) + ' » sont comptés tout seuls.' : ''}</p>`;
  const foot = `<div style="display:flex;flex-direction:column;gap:8px;width:100%">${i.done ? '' : `<button class="btn full" data-act="dpay">${owed ? 'On m’a rendu…' : 'J’ai remboursé…'}</button>`}<div style="display:grid;grid-template-columns:${owed ? '1fr' : '1.3fr 1fr'};gap:8px">${owed ? '' : `<button class="btn ghost" data-act="dfee" style="color:var(--neg);font-size:14px">+ Frais ou pénalité</button>`}<button class="btn ghost" data-act="dedit" style="font-size:14px">${ic('edit', 18)} Modifier</button></div></div>`;
  openSheet(l.name, h, foot, {
    dpay: () => debtPaySheet(l), dfee: () => debtFeeSheet(l), dedit: () => debtForm(l),
    'dfee-del': b => { if (!confirm('Retirer cette pénalité ?')) return; l.events = (l.events || []).filter(e => e.id !== b.dataset.v); syncDebtSched(l); save(); render(); debtSheet(l); }
  });
}
function debtPaySheet(l) {
  const i = debtInfo(l), owed = l.kind === 'owed', s = loanSched(l);
  const sug = Math.min(i.rem, i.monthly || i.rem);
  const body = `<label style="display:flex;flex-direction:column;align-items:center"><span class="label">${owed ? 'Montant reçu' : 'Montant payé'}</span><input name="amount" class="amount-in" inputmode="decimal" value="${amountInput(sug)}"></label>
    <p class="tiny" style="margin:-6px 0 0;text-align:center">Reste avant ce paiement : ${money(i.rem)}</p>
    <div class="grid2"><label class="f">${owed ? 'Sur le compte' : 'Payé depuis'}<select name="account">${accOptions(l.account || formAcc())}</select></label>${dateField('date', today(), 'date', 'Date')}</div>
    <p class="tiny" style="margin:0">${owed ? 'Enregistré en « Hors budget » : ce n’est pas un revenu, c’est votre argent qui revient.' : 'Une dépense « ' + esc(l.name) + ' » est ajoutée (catégorie Crédits).'}</p>`;
  openSheet(owed ? 'On m’a rendu' : 'J’ai remboursé', body, `<button class="btn full" data-act="save">Enregistrer</button>`, {
    save: () => { try {
      const e = sf().elements, amount = parseAmount(e.amount.value); if (!(amount > 0)) throw Error('Indiquez le montant.');
      const date = e.date.value || today();
      const t = buildTx({ type: owed ? 'income' : 'expense', account: e.account.value, date, amount, label: l.name, category: owed ? OFF_CAT : (catByName('Crédits') ? 'Crédits' : 'Autres'), subcategory: owed ? '' : 'Dettes', payment: owed ? 'transfer' : 'directDebit', note: owed ? 'Argent prêté rendu' : 'Remboursement de dette' });
      const occ = s && openOcc(s, '', 3).find(o => o.date.slice(0, 7) === date.slice(0, 7));
      if (occ) { t.recurringId = s.id; t.recurringDate = occ.date; } else t.debtId = l.id;
      upsertTx(t); syncDebtSched(l); save(); closeSheet(); render();
      const r = debtInfo(l).rem; toast(r ? 'Noté · reste ' + money(r) : owed ? 'Tout est rendu 🎉' : 'Dette payée 🎉');
    } catch (err) { alert(err.message); } }
  });
}
function debtFeeSheet(l) {
  const body = `<label style="display:flex;flex-direction:column;align-items:center"><span class="label">Montant ajouté</span><input name="amount" class="amount-in" inputmode="decimal" placeholder="0,00"></label>
    <div class="pills">${['Pénalité de retard', 'Frais de relance', 'Majoration', 'Intérêts'].map(t => `<button type="button" class="pill" data-act="fee-kind" data-v="${t}">${t}</button>`).join('')}</div>
    <label class="f">C’est quoi ?<input name="note" placeholder="Ex. Pénalité de retard 10 %"></label>${dateField('date', today(), 'date', 'Date')}
    <p class="tiny" style="margin:0">Le reste à payer augmente. Aucune opération n’est créée : l’argent ne sort pas de votre compte.</p>`;
  openSheet('Frais ou pénalité', body, `<button class="btn full" data-act="save">Ajouter</button>`, {
    'fee-kind': b => { sf().elements.note.value = b.dataset.v; sf().querySelectorAll('[data-act=fee-kind]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); },
    save: () => { try { const e = sf().elements, amount = parseAmount(e.amount.value); if (!(amount > 0)) throw Error('Indiquez le montant.');
      (l.events ||= []).push({ id: uid(), type: 'fee', date: e.date.value || today(), amount, note: e.note.value.trim() || 'Pénalité' });
      syncDebtSched(l); save(); render(); debtSheet(l); toast('Ajouté au reste à payer'); } catch (err) { alert(err.message); } }
  });
}

/* Mon plan : dans quel ordre rembourser, et quand on en aura fini */
PAGES.debtplan = function () {
  const ex = state.settings.debtExtra || 0, me = state.settings.debtMethod || 'small';
  const S = debtPlan(ex, 'small'), R = debtPlan(ex, 'rate'), P = me === 'rate' ? R : S;
  let h = subTop('Mon plan') + '<main>';
  if (!P.items.length) return h + `<section class="card"><p class="small" style="margin:0">Aucune dette en cours. Ajoutez-en dans « Mes dettes » pour voir votre plan.</p></section></main>`;
  const mx = Math.max(200, Math.ceil(ex / 10000) * 100 + 100);
  h += `<section class="card"><b style="font-size:14px">Je peux mettre en plus chaque mois</b><div class="num" id="dExtraV" style="font:800 26px Outfit,sans-serif;color:var(--teal);margin:2px 0">${money(ex)}</div>
    <input type="range" id="dExtra" min="0" max="${mx}" step="10" value="${Math.round(ex / 100)}" style="width:100%;accent-color:var(--teal)" aria-label="Somme en plus chaque mois"><div class="head tiny"><span>0 €</span><span>${money(mx * 100)}</span></div></section>`;
  const card = (k, P2, t, s) => `<button class="dstrat" data-debt-method="${k}" aria-pressed="${me === k}"><b>${t}</b><span class="tiny" style="display:block;margin:2px 0 6px">${s}</span><span style="display:block;font-size:13px">Sans dettes : <b>${planLabel(P2.plan.months)}</b></span>${P.items.some(x => x.rate) ? `<span style="display:block;font-size:13px">Intérêts : <b>${money(P2.plan.interest)}</b></span>` : ''}</button>`;
  h += `<div class="grid2">${card('small', S, '⛄ La plus petite d’abord', 'On voit vite une dette disparaître')}${card('rate', R, '💸 La plus chère d’abord', 'Le taux le plus haut en premier')}</div>`;
  if (!P.items.some(x => x.rate)) h += `<p class="tiny" style="margin:0 4px">Astuce : indiquez le taux d’intérêt de vos crédits (dans « Modifier ») pour que « la plus chère d’abord » compare vraiment.</p>`;
  h += `<div class="sec">Dans quel ordre</div><section class="card list">${P.order.map((x, k) => `<div class="row-item" style="cursor:default"><span class="dnum${k === 0 ? ' on' : ''}">${k + 1}</span><span class="grow"><span class="t" style="display:block">${esc(x.name)}</span><span class="s" style="display:block">${P.plan.finish[x.id] ? 'finie en ' + planLabel(P.plan.finish[x.id]) : x.min ? 'pas de date' : 'sans accord : avec la somme en plus'}${x.rate ? ' · taux ' + String(Math.round(x.rate * 1200 * 10) / 10).replace('.', ',') + ' %' : ''}</span></span><span class="amt neg">${money(x.bal)}</span></div>`).join('')}
    <p class="tiny" style="margin:8px 0 0">Quand une dette est finie, son argent passe à la suivante.</p></section>`;
  if (P.plan.months === null) h += `<section class="card" style="background:#fff6e5"><p class="small" style="margin:0">Avec ces montants, ${P.plan.stuck.length ? '« ' + P.plan.stuck.map(esc).join(' », « ') + ' »' : 'certaines dettes'} ne seraient jamais finies. Ajoutez une somme en plus chaque mois, ou un accord de paiement.</p></section>`;
  else if (ex && P.base.months !== null && P.base.months > P.plan.months) h += `<section class="card" style="background:#e3f4ea"><p class="small" style="margin:0">Sans les ${money(ex)} en plus : sans dettes en ${planLabel(P.base.months)}. <b class="pos">Vous gagnez ${P.base.months - P.plan.months} mois${P.base.interest > P.plan.interest ? ' et ' + money(P.base.interest - P.plan.interest) + ' d’intérêts' : ''}.</b></p></section>`;
  else if (ex && P.base.months === null) h += `<section class="card" style="background:#e3f4ea"><p class="small" style="margin:0"><b class="pos">Grâce aux ${money(ex)} en plus, toutes vos dettes ont une date de fin.</b></p></section>`;
  h += `<p class="tiny" style="margin:6px;text-align:center">C’est une estimation. Le plan ne change rien tout seul : c’est vous qui décidez de payer plus.</p>`;
  return h + '</main>';
};
document.addEventListener('input', e => { if (e.target.id === 'dExtra') { const v = Number(e.target.value) * 100; const o = document.getElementById('dExtraV'); if (o) o.textContent = money(v); } });
document.addEventListener('change', e => { if (e.target.id === 'dExtra') { state.settings.debtExtra = Number(e.target.value) * 100; save(); render(); } });
document.addEventListener('click', e => { const b = e.target.closest('[data-debt-method]'); if (!b) return; state.settings.debtMethod = b.dataset.debtMethod; save(); render(); });

/* Aide et contacts */
PAGES.debthelp = function () {
  const help = (e, t, d, btns) => `<section class="card"><div style="display:flex;gap:12px"><span style="font-size:26px" aria-hidden="true">${e}</span><div class="grow"><b style="font-size:15px">${t}</b><p class="small" style="margin:2px 0 8px">${d}</p><div class="pills">${btns}</div></div></div></section>`;
  const a = (href, t) => `<a class="pill" href="${href}" target="_blank" rel="noopener" style="text-decoration:none">${t}</a>`;
  return subTop('Aide et contacts') + `<main>
    <section class="card" style="background:#fff6e5;border:1px solid #f0d49a"><p class="small" style="margin:0">Les dettes s’accumulent ? <b>Ce n’est pas une honte, et l’aide est gratuite.</b> Plus on demande tôt, plus il y a de solutions.</p></section>
    ${help('🧭', 'Point conseil budget', 'Des conseillers gratuits vous aident à faire le point sur votre budget, à parler à vos créanciers et à préparer un dossier. Demandez l’adresse à votre mairie ou à la Banque de France.', a('https://www.banque-france.fr/fr/a-votre-service/particuliers/faire-face-difficultes-financieres-ou-dettes', 'En savoir plus'))}
    ${help('🏛️', 'Banque de France · 34 14', 'Si vous ne pouvez plus payer vos dettes, la procédure de surendettement est gratuite. Dossier en ligne avec FranceConnect, ou par courrier. Un agent peut vérifier votre dossier au 34 14.', a('tel:3414', '📞 Appeler le 34 14') + a('https://www.banque-france.fr/fr/a-votre-service/particuliers/dossier-surendettement', 'Déposer un dossier'))}
    ${help('🏠', 'CCAS de votre mairie', 'Aide d’urgence et accompagnement par un travailleur social. Demandez à l’accueil de votre mairie.', a('https://www.economie.gouv.fr/cedef/fiches-pratiques/surendettement', 'Fiche pratique (economie.gouv.fr)'))}
    <section class="card"><b>Bon à savoir</b><ul class="small" style="margin:6px 0 0;padding-left:18px;line-height:1.5">
      <li>Pendant la procédure, vous êtes inscrit au fichier des incidents de crédit (FICP) : un nouveau crédit devient très difficile.</li>
      <li>Les pensions alimentaires ne sont pas prises en compte par la procédure : elles restent à payer.</li>
      <li>Pour le dossier, Mon Budget peut préparer la liste de vos dettes.</li></ul>
      <button class="btn ghost full" data-act="debt-list" style="margin-top:10px">${ic('list', 18)} Préparer la liste de mes dettes</button></section></main>`;
};
function debtListSheet() {
  const L = (state.loans || []).filter(l => l.kind !== 'owed').map(l => ({ l, i: loanInfo(l) })).filter(x => !x.i.done);
  const line = x => `${x.l.name} : reste ${money(x.i.rem)}${x.i.monthly ? ' · ' + money(x.i.monthly) + ' par mois' : ''}${x.i.end ? ' · fin ' + (x.i.end.length > 7 ? dateFR(x.i.end) : monthLabel(x.i.end).toLowerCase()) : ''}`;
  const txt = 'Mes dettes au ' + dateFR(today()) + '\n' + L.map(x => '• ' + line(x)).join('\n') + '\nTotal : ' + money(L.reduce((a, x) => a + x.i.rem, 0));
  openSheet('Liste de mes dettes', `<pre style="white-space:pre-wrap;font:14px/1.5 'DM Sans',sans-serif;background:var(--bg);border-radius:12px;padding:12px;margin:0">${esc(txt)}</pre><p class="tiny" style="margin:0">À recopier dans le dossier, ou à montrer à votre conseiller. Gardez aussi vos contrats et courriers.</p>`,
    `<button class="btn full" data-act="copy">Copier le texte</button>`, { copy: () => { navigator.clipboard?.writeText(txt).then(() => toast('Copié'), () => toast('Copie impossible : sélectionnez le texte')); } });
}
window.debtsMounted = () => {};
