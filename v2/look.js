/* ---------- Apparence : thèmes Crème et Lagon, colibri qui change d'humeur ----------
   Rien n'est modifié dans les opérations : l'humeur est calculée à partir de ce qui existe déjà. */
'use strict';
const MOOD_LOW = 10000;   // 100 € : en dessous, le colibri s'inquiète pour la fin du mois
const MOOD_KEY = () => ED.key + '-mood';
const moodClosed = () => { try { return JSON.parse(localStorage.getItem(MOOD_KEY()) || '{}'); } catch { return {}; } };
function moodOf(acc) {
  const cur = thisMonth(), t0 = today(), out = { mood: 'bonjour', title: 'Bonjour !', text: '', link: '' };
  let f = null; try { const r = forecast(cur, acc); f = r && !r.missing ? r.total : null; } catch {}
  const tot = monthTotals(cur, 'all', acc);
  const over = Object.entries(state.budgets || {}).filter(([c, v]) => v > 0 && (tot.byCat['expense|' + c] || 0) > v).map(([c, v]) => ({ c, d: (tot.byCat['expense|' + c] || 0) - v })).sort((a, b) => b.d - a.d)[0];
  if (f !== null && f < MOOD_LOW) return { mood: 'inquiet', title: 'Attention', text: `Il resterait <b class="num">${money(f)}</b> le ${dateFR(endOfMonth(cur)).slice(0, 5)}.`, link: `<button class="link" data-act="tab" data-tab="due" type="button">Voir pourquoi</button>` };
  if (over) return { mood: 'inquiet', title: 'Attention', text: `Budget « ${esc(over.c)} » dépassé de <b class="num">${money(over.d)}</b>.`, link: `<button class="link" data-act="page" data-page="budgets" type="button">Voir les budgets</button>` };
  if (Number(t0.slice(8)) <= 7) {
    const pm = addMonths(cur, -1), p = monthTotals(pm, 'all', acc), net = p.income - p.expense;
    if (net > 0 && p.expense > 0) return { mood: 'content', title: 'Bravo !', text: `${esc(monthLabel(pm).split(' ')[0])} terminé avec <b class="num">${money(net)}</b> de côté.`, link: '' };
  }
  if (f !== null) out.text = `Il vous restera <b class="num">${money(f)}</b> à la fin du mois.`;
  return out;
}
const MOOD_SIGN = {
  bonjour: '<path d="M44 8 q6 4 4 11 M50 3 q9 6 5 17" fill="none" stroke="#2E8B6E" stroke-width="2.4" stroke-linecap="round"/>',
  inquiet: '<path d="M14 4 C11 10 10 13 10 15 a4.5 4.5 0 0 0 9 0 C19 13 17 10 14 4 Z" fill="#7FB6E8"/>',
  content: '<path d="M8 2 Q8 8 14 8 Q8 8 8 14 Q8 8 2 8 Q8 8 8 2Z M50 6 Q50 10 54 10 Q50 10 50 14 Q50 10 46 10 Q50 10 50 6Z" fill="#E0A21B"/>'
};
function moodBubble() {
  if (state.settings.colibri === false || ui.tab !== 'home' || ui.month !== thisMonth()) return '';
  const m = moodOf(ui.acc || ''), c = moodClosed();
  if (c.date === today() && c.mood === m.mood) return '';
  if (m.mood === 'bonjour' && !m.text) return '';
  return `<section class="mood m-${m.mood}" role="status"><span class="mood-bird"><img src="../icons/colibri.png" alt=""><svg viewBox="0 0 58 24" aria-hidden="true">${MOOD_SIGN[m.mood] || ''}</svg></span>
    <span class="grow"><span class="mood-t">${m.title}</span><span class="mood-x">${m.text} ${m.link}</span></span>
    <button class="mood-close" data-mood-close="${m.mood}" aria-label="Fermer pour aujourd’hui">${ic('x', 18, 2.2)}</button></section>`;
}
window.lookMounted = () => {
  document.body.classList.toggle('th-creme', state.settings.theme === 'creme');
  document.body.classList.toggle('th-lagon', state.settings.theme === 'lagon');
  const img = document.querySelector('#app .brand img');
  if (img && ui.tab === 'home' && state.settings.colibri !== false) { const m = moodOf(ui.acc || '').mood; img.className = 'm-' + m; }
  if (ui.tab === 'home' && !document.querySelector('#app .mood')) { const html = moodBubble(); const main = document.querySelector('#app main'); if (html && main) main.insertAdjacentHTML('afterbegin', html); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-mood-close]'); if (b) { try { localStorage.setItem(MOOD_KEY(), JSON.stringify({ date: today(), mood: b.dataset.moodClose })); } catch {} b.closest('.mood')?.remove(); return; }
  const t = e.target.closest('[data-look]'); if (!t) return;
  const [k, v] = t.dataset.look.split(':');
  if (k === 'theme') state.settings.theme = (v === 'creme' || v === 'lagon') ? v : '';
  if (k === 'colibri') state.settings.colibri = v === 'on';
  save(); render();
});
/* Réglages › Apparence */
PAGES.look = function () {
  const th = (state.settings.theme === 'creme' || state.settings.theme === 'lagon') ? state.settings.theme : '', co = state.settings.colibri !== false;
  const opt = (k, v, on, t, s, sw) => `<button class="row-item look-opt" data-look="${k}:${v}" aria-pressed="${on}"><span class="look-sw" style="background:${sw}"></span><span class="grow"><span class="t" style="display:block">${t}</span><span class="s" style="display:block">${s}</span></span><span class="look-r" aria-hidden="true">${on ? ic('check', 18, 2.6) : ''}</span></button>`;
  return subTop('Apparence') + `<main>
    <div class="sec">Couleurs</div><section class="card list">
      ${opt('theme', 'auto', !th, 'Dégradés', 'Une couleur par écran : lagon, rosé, champagne', 'linear-gradient(140deg,#AFCFCF,#EFB7B3 55%,#DCC891)')}
      ${opt('theme', 'creme', th === 'creme', 'Crème', 'Fond crème uni, vert sapin et touche dorée : calme et très lisible', 'linear-gradient(140deg,#FFF7EA,#F3E4C6)')}
      ${opt('theme', 'lagon', th === 'lagon', 'Lagon', 'Turquoise et lavande, avec une touche de corail : doux et lisible', 'linear-gradient(140deg,#EEF6F7 0%,#CFE9EC 45%,#B9A9E3 80%,#F4A58C 100%)')}
    </section>
    <div class="sec">Le colibri</div><section class="card list">
      ${opt('colibri', 'on', co, 'Le colibri me parle', 'Sur l’accueil : bonjour, attention ou bravo selon votre mois', '#DDF1E6')}
      ${opt('colibri', 'off', !co, 'Colibri discret', 'Pas de bulle sur l’accueil', '#EEF3F2')}
    </section>
    <p class="tiny" style="margin:6px">Ces réglages ne changent que l’apparence. Vos opérations ne sont pas touchées.</p></main>`;
};
window.lookMounted();
