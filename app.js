'use strict';
/* Agrégation 2028 : parcours, cours, démonstrations, questions de cours, exercices des sources, vidéos.
   Toute la progression reste sur l'appareil (localStorage) ; Réglages permet de l'exporter et de l'importer. */
const D = window.DONNEES, CH = D.chapitres, B = D.biblio;
const SC = CH.flatMap(c => c.sous.map(s => Object.assign(s, { ch: c })));
const PHASES = ['Fondations : démontrer, ensembles, réels', 'Bases de licence consolidées', 'Le niveau agrégation', 'Préparer le concours'];
const ECRITS = new Date('2028-03-01T08:00:00');   // date approximative : vérifier le calendrier officiel à l'automne 2027
const JOURS = [1, 3, 7, 15, 30, 60, 120];          // révisions espacées (en jours) selon la boîte
const JOUR = 864e5;

/* ---------- état ---------- */
const CLE = 'agreg.v1';
let E = (() => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; } })();
E.cfg = Object.assign({ h: 6.5, debut: '2027-01-02' }, E.cfg); E.vu = E.vu || {}; E.rev = E.rev || {}; E.ex = E.ex || {}; E.txt = E.txt || {}; E.vid = E.vid || {};
const sauve = () => { try { localStorage.setItem(CLE, JSON.stringify(E)); } catch (e) {} majBadge(); };

/* ---------- sources PDF : en ligne, les copies des auteurs ; sur le Mac, les fichiers du dossier pdf/ ---------- */
const LOCAL = location.protocol === 'file:' || /^(localhost|127\.)/.test(location.hostname);
const PDF = {
  best: { nom: 'Petit bestiaire (P. Lassère)', loc: 'pdf/bestiaire.pdf', web: 'https://www.math.univ-toulouse.fr/~lassere/pdf/bestiaire.pdf' },
  megy: { nom: 'Questions d’oral (D. Mégy)', loc: 'pdf/megy-questions.pdf', web: 'https://dmegy.perso.math.cnrs.fr/agreg/questions/questionsParDomaine.pdf' },
  lb: { nom: 'Préparation à l’agrégation (P. Le Barbenchon)', loc: 'pdf/Agregation.pdf', web: 'https://perso.eleves.ens-rennes.fr/people/pierre.le-barbenchon/Agregation.pdf' },
  comp: { nom: 'Compilation de questions pour l’agrégation', loc: 'pdf/agreg-Compilation.pdf', web: null },
  hindry: { nom: 'Cours de L1 (M. Hindry)', loc: 'pdf/hindry-L1.pdf', web: 'https://webusers.imj-prg.fr/~marc.hindry/Cours-L1.pdf' },
  pierron: { nom: 'Mathématiques MPSI (T. Pierron)', loc: 'pdf/pierron-mpsi.pdf', web: 'https://perso.ens-rennes.fr/theo.pierron/cours/maths_mpsi.pdf' },
  bib: { nom: 'Bibmath' }
};
/* Bibmath : le texte complet (donnees/bibmath-local.js) n'existe que sur le Mac ; pas de lien vers le site d'origine */
const BM = window.BIBMATH || null;
const lien = (src, p) => { if (src === 'bib') return null; const f = PDF[src], u = LOCAL ? f.loc : f.web; return u ? u + '#page=' + p : null; };
function texteBib(x) {   // énoncé, indication et corrigé repliables
  const d = BM && BM.exos[x.p]; if (!d) return '';
  return `<div class="bm cours">${d.e ? `<details open><summary>Énoncé</summary>${d.e}</details>` : ''}${d.i ? `<details><summary>Indication</summary>${d.i}</details>` : ''}${d.c ? `<details><summary>Corrigé</summary>${d.c}</details>` : ''}</div>`;
}

/* ---------- outils ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function md(t) {   // markdown + LaTeX : les formules sont mises de côté pour que marked ne les abîme pas
  if (!t) return '';
  const m = [];
  t = t.replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g, x => { m.push(x); return '\u0000' + (m.length - 1) + '\u0000'; });
  let h = window.marked ? marked.parse(t) : '<p>' + esc(t) + '</p>';
  h = h.replace(/<blockquote>\s*<p><strong>(Définition|Théorème|Proposition|Lemme|Corollaire|Méthode|Attention|Exemple|Remarque|En clair)/g, (x, k) => '<blockquote class="' + (k === 'Définition' ? 'def' : k === 'En clair' ? 'clair' : '') + '"><p><strong>' + k);
  return h.replace(/\u0000(\d+)\u0000/g, (x, i) => esc(m[i]));
}
function maths(el) {
  if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '\\[', right: '\\]', display: true }, { left: '$', right: '$', display: false }, { left: '\\(', right: '\\)', display: false }], throwOnError: false, macros: MACROS });
}
const MACROS = {   // macros propres aux textes de Bibmath
  '\\veps': '\\varepsilon', '\\mtr': '\\mathbb R', '\\mtn': '\\mathbb N', '\\mtz': '\\mathbb Z', '\\mtq': '\\mathbb Q', '\\mtc': '\\mathbb C', '\\mtk': '\\mathbb K',
  '\\mcd': '\\mathcal D', '\\mcl': '\\mathcal L', '\\mcs': '\\mathcal S', '\\mcc': '\\mathcal C', '\\mcm': '\\mathcal M', '\\mcp': '\\mathcal P',
  '\\mnr': '\\mathcal M_n(\\mathbb R)', '\\mcmnr': '\\mathcal M_n(\\mathbb R)', '\\glnk': 'GL_n(\\mathbb K)', '\\dis': '\\displaystyle',
  '\\vect': '\\operatorname{vect}', '\\comat': '\\operatorname{com}', '\\card': '\\operatorname{card}', '\\supp': '\\operatorname{supp}', '\\diam': '\\operatorname{diam}',
  '\\Fr': '\\operatorname{Fr}', '\\rang': '\\operatorname{rg}', '\\imv': '\\operatorname{Im}', '\\ket': '\\ker', '\\sh': '\\operatorname{sh}', '\\ch': '\\operatorname{ch}',
  '\\pss': '\\langle #1,#2\\rangle', '\\reflectbox': '#1', '\\pause': ''
};
const cleQ = (s, i) => 'q:' + s.id + ':' + i, cleD = (s, i) => 'd:' + s.id + ':' + i;
const cleEx = x => x.src + ':' + x.p + ':' + x.t;
const auj = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
function noter(cle, note) {   // note : 2 = su, 1 = à moitié, 0 = pas su
  const r = E.rev[cle] || { b: 0 };
  r.b = note === 2 ? Math.min(r.b + 1, JOURS.length - 1) : note === 1 ? Math.max(r.b - 1, 0) : 0;
  r.d = auj() + (note === 0 ? 1 : JOURS[r.b]) * JOUR; r.n = note; r.v = Date.now();
  E.rev[cle] = r; sauve();
}
function dues() {   // cartes à revoir aujourd'hui, seulement dans les sous-chapitres commencés
  const out = [];
  SC.forEach(s => {
    if (!E.vu[s.id] && !s.qs.some((q, i) => E.rev[cleQ(s, i)])) return;
    s.qs.forEach((q, i) => { const r = E.rev[cleQ(s, i)]; if (!r || r.d <= auj()) out.push({ k: 'q', s, i }); });
    s.demos.forEach((d, i) => { const r = E.rev[cleD(s, i)]; if (r && r.d <= auj()) out.push({ k: 'd', s, i }); });
  });
  return out;
}
function majBadge() { const b = $('#nbdue'); if (b) { const n = dues().length; b.textContent = n ? n : ''; } }
const pcChap = c => { const t = c.sous.reduce((a, s) => a + s.heures, 0), f = c.sous.reduce((a, s) => a + (E.vu[s.id] ? s.heures : 0), 0); return t ? Math.round(100 * f / t) : 0; };
const hTot = () => SC.reduce((a, s) => a + s.heures, 0), hFait = () => SC.reduce((a, s) => a + (E.vu[s.id] ? s.heures : 0), 0);
const dateFr = t => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
function planning() {   // date prévue de fin de chaque chapitre au rythme choisi
  const d0 = new Date(E.cfg.debut).getTime(), h = Math.max(0.5, +E.cfg.h || 6.5); let cum = 0; const r = {};
  CH.forEach(c => { cum += c.sous.reduce((a, s) => a + s.heures, 0); r[c.id] = d0 + Math.ceil(cum / h) * 7 * JOUR; });
  return r;
}

/* ---------- pages ---------- */
const V = {};
V.accueil = () => {
  const next = SC.find(s => !E.vu[s.id]), du = dues(), j = Math.max(0, Math.ceil((ECRITS - Date.now()) / JOUR));
  const ht = hTot(), hf = hFait(), sem = Math.max(0, (Date.now() - new Date(E.cfg.debut)) / (7 * JOUR)), attendu = Math.min(ht, sem * E.cfg.h);
  const ecart = hf - attendu, semDispo = Math.max(0, (ECRITS - Math.max(Date.now(), new Date(E.cfg.debut))) / (7 * JOUR));
  const aRefaire = Object.entries(E.ex).filter(([k, v]) => v.st === 'refaire').length;
  return `<p class="sur">Agrégation externe · option A · session 2028</p>
  <h1>Cette <em>semaine</em></h1>
  <div class="grille">
    <div class="carte"><div class="stat">${j}<small>jours avant les écrits (début mars 2028, à confirmer)</small></div></div>
    <div class="carte"><div class="stat">${Math.round(100 * hf / ht)} %<small>du parcours (${Math.round(hf)} h sur ${Math.round(ht)} h)</small></div><div class="barre"><i style="width:${100 * hf / ht}%"></i></div></div>
    <div class="carte"><div class="stat">${du.length}<small>cartes à réviser aujourd’hui</small></div>${du.length ? '<a class="btn petit" href="#/revisions">Réviser</a>' : ''}</div>
  </div>
  ${next ? `<div class="carte"><p class="sur">Séance du week-end · ${E.cfg.h} h</p>
    <h2 style="margin-top:.3em">${esc(next.ch.titre)} : ${esc(next.titre)}</h2>
    <ol class="aide" style="font-size:15px">
      <li>${du.length ? `Révisions : ${du.length} carte${du.length > 1 ? 's' : ''} (environ ${Math.ceil(du.length * 1.5)} min).` : 'Pas de révision aujourd’hui.'}</li>
      <li>Lire le cours, puis regarder une vidéo si un passage résiste.</li>
      <li>Les démonstrations : essayer seul sur papier avant de dévoiler les étapes.</li>
      <li>Les questions de cours, puis un ou deux exercices des sources.</li>
    </ol>
    <div class="rang"><a class="btn plein" href="#/s/${next.id}/cours">Commencer</a><a class="btn" href="#/c/${next.ch.id}">Voir le chapitre</a></div></div>`
    : '<div class="carte"><h2>Parcours terminé</h2><p>Place aux leçons et aux développements.</p></div>'}
  <div class="carte"><p class="sur">Rythme</p>
    <p>${ecart >= -0.5 ? `Vous êtes dans les temps${ecart > 1 ? ', avec ' + Math.round(ecart) + ' h d’avance' : ''}.` : `Environ ${Math.round(-ecart)} h de retard sur le rythme de ${E.cfg.h} h par semaine.`}
    Il reste ${Math.round(ht - hf)} h de parcours et environ ${Math.round(semDispo)} semaines avant les écrits, soit
    <b>${semDispo ? (Math.round(10 * (ht - hf) / semDispo) / 10).toLocaleString("fr-FR") : "—"} h par semaine</b> pour tout couvrir.</p>
    ${aRefaire ? `<p>${aRefaire} exercice${aRefaire > 1 ? 's' : ''} marqué${aRefaire > 1 ? 's' : ''} « à refaire ».</p>` : ''}
    <a class="btn petit" href="#/reglages">Changer le rythme</a></div>`;
};
V.parcours = () => {
  const pl = planning();
  return `<p class="sur">Le parcours</p><h1>Du lycée à <em>l’agrégation</em></h1>
  <p class="lead">Quatre phases, dans l’ordre. Les fondations d’abord : sans elles, aucune démonstration ne tient. Les dates suivent votre rythme (${E.cfg.h} h par semaine).</p>
  ${PHASES.map((p, i) => { const cs = CH.filter(c => c.phase === i); if (!cs.length) return '';
    return `<section class="phase"><h2>Phase ${i} · ${p}</h2>${cs.map(c => { const pc = pcChap(c), h = c.sous.reduce((a, s) => a + s.heures, 0);
      return `<a class="chap${pc === 100 ? ' fini' : ''}" href="#/c/${c.id}"><span class="num">${c.id}</span><span class="tt"><b>${esc(c.titre)}</b>
      <small>${c.sous.length} sous-chapitres · ${h} h · fin prévue ${dateFr(pl[c.id])}</small><span class="barre"><i style="width:${pc}%"></i></span></span><span class="pc">${pc} %</span></a>`; }).join('')}</section>`; }).join('')}`;
};
V.c = id => {
  const c = CH.find(x => x.id === id); if (!c) return V.introuvable();
  return `<p class="fil"><a href="#/parcours">Parcours</a> · Phase ${c.phase}</p>
  <p class="sur">Chapitre ${c.id}</p><h1>${esc(c.titre)}</h1>
  <div class="cours lead">${md(c.intro)}</div>
  <div class="carte sclist">${c.sous.map(s => `<a href="#/s/${s.id}/cours"><span><b>${s.id}</b> · ${esc(s.titre)}</span>
    <span class="aide">${s.demos.length} démo · ${s.qs.length} questions · ${s.exos.length} exos · ${s.videos.length} vidéos ${E.vu[s.id] ? '<span class="v">✓ fait</span>' : ''}</span></a>`).join('')}</div>
  ${c.videos.length ? `<h2>Vidéos du chapitre</h2>${videos(c.videos)}` : ''}
  ${c.exos.length ? `<h2>Pour aller plus loin</h2><div class="carte">${exos(c.exos)}</div>` : ''}`;
};
V.s = (id, tab) => {
  const s = SC.find(x => x.id === id); if (!s) return V.introuvable();
  tab = tab || 'cours';
  const i = SC.indexOf(s), prec = SC[i - 1], suiv = SC[i + 1];
  const T = { cours: 'Cours', demos: 'Démonstrations', qs: 'Questions de cours', exos: 'Exercices', videos: 'Vidéos' };
  const n = { cours: '', demos: s.demos.length, qs: s.qs.length, exos: s.exos.length, videos: s.videos.length };
  let corps = '';
  if (tab === 'cours') corps = (s.intuition ? `<div class="intuition"><p class="sur">L’intuition à avoir</p>${md(s.intuition)}</div>` : '') + `<div class="cours">${md(s.cours) || '<p class="vide">Cours à venir.</p>'}</div>`
    + s.lect.filter(l => l.src === 'bib' && BM && BM.cours[l.p]).map(l => `<details class="carte resume"><summary>Résumé de cours : ${esc(l.t)}</summary><div class="cours">${BM.cours[l.p].replace(/<h1>.*?<\/h1>/, '')}</div></details>`).join('')
    + (s.lect.some(l => l.src !== 'bib') ? `<div class="carte"><h3>À lire dans les polys</h3>${s.lect.filter(l => l.src !== 'bib').map(l => `<div class="aide"><a target="_blank" rel="noopener" href="${lien(l.src, l.p)}">${esc(l.t)}</a> · ${esc(PDF[l.src].nom)}, p. ${l.p}</div>`).join('')}</div>` : '');
  if (tab === 'demos') corps = s.demos.length ? `<p class="aide">Lisez l’énoncé, cherchez sur papier (au moins 10 minutes), écrivez votre idée ci-dessous, puis dévoilez les étapes une à une. Notez-vous honnêtement : la démonstration reviendra en révision.</p>` + s.demos.map((d, k) => demo(s, d, k)).join('') : '<p class="vide">Pas de démonstration pour ce sous-chapitre.</p>';
  if (tab === 'qs') corps = s.qs.length ? `<p class="aide">Répondez de tête (à voix haute, comme à l’oral), puis vérifiez. Les questions reviennent ensuite dans « Révisions ».</p>` + s.qs.map((q, k) => question(s, q, k)).join('') : '<p class="vide">Pas de question.</p>';
  if (tab === 'exos') corps = s.exos.length ? `<p class="aide">Exercices tirés des sources ; le lien ouvre le PDF à la bonne page${LOCAL ? '' : ' (copie publiée par l’auteur)'}. Les exercices Bibmath s’affichent ici même, corrigé replié${BM ? '' : ' (sur le Mac uniquement)'}. Cherchez avant de lire le corrigé.</p>` + exos(s.exos) : '<p class="vide">Les sources n’ont pas d’exercice à ce niveau : les démonstrations et les questions de cours servent d’entraînement.</p>';
  if (tab === 'videos') corps = s.videos.length ? videos(s.videos) : '<p class="vide">Pas de vidéo.</p>';
  return `<p class="fil"><a href="#/parcours">Parcours</a> · <a href="#/c/${s.ch.id}">${s.ch.id} ${esc(s.ch.titre)}</a></p>
  <p class="sur">${s.id} · environ ${s.heures} h</p><h1>${esc(s.titre)}</h1>
  <nav class="onglets">${Object.keys(T).map(k => `<a href="#/s/${s.id}/${k}" class="${k === tab ? 'on' : ''}">${T[k]} ${n[k] !== '' ? '<small>' + n[k] + '</small>' : ''}</a>`).join('')}</nav>
  <div class="panneau">${corps}
    <div class="note" style="margin-top:28px"><h3>Mes notes</h3><textarea data-txt="n:${s.id}" placeholder="Ce qui m’a bloqué, les idées à retenir…">${esc(E.txt['n:' + s.id] || '')}</textarea></div>
    <div class="rang" style="margin-top:20px">
      <button class="btn ${E.vu[s.id] ? 'ok' : 'plein'}" data-fini="${s.id}">${E.vu[s.id] ? '✓ Sous-chapitre terminé' : 'J’ai terminé ce sous-chapitre'}</button>
      ${prec ? `<a class="btn" href="#/s/${prec.id}/cours">← ${prec.id}</a>` : ''}${suiv ? `<a class="btn" href="#/s/${suiv.id}/cours">${suiv.id} →</a>` : ''}
    </div></div>`;
};
function etatRev(cle) {
  const r = E.rev[cle]; if (!r) return '<span class="pastille neutre">nouvelle</span>';
  const c = ['ko', 'moyen', 'ok'][r.n], t = r.d <= auj() ? 'à revoir aujourd’hui' : 'revient le ' + new Date(r.d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  return `<span class="pastille ${c}">${t}</span>`;
}
function demo(s, d, k, rev) {
  const cle = cleD(s, k);
  return `<article class="demo" data-demo="${cle}"><header><span>${esc(d.t)}</span>${etatRev(cle)}</header><div class="corps">
    <div class="enonce cours">${md(d.enonce)}</div>
    <textarea data-txt="${cle}" placeholder="Votre idée de preuve, même partielle…">${esc(E.txt[cle] || '')}</textarea>
    <div class="etapes"></div>
    <div class="rang"><button class="btn" data-etape="${s.id}|${k}">Dévoiler l’étape 1 sur ${d.etapes.length}</button>
    <button class="btn petit" data-tout="${s.id}|${k}">Tout afficher</button></div>
    <div class="rang noteur" hidden><span class="aide">Je savais la faire :</span>
      <button class="btn petit ok" data-note="${cle}|2">Oui</button><button class="btn petit moyen" data-note="${cle}|1">En partie</button><button class="btn petit ko" data-note="${cle}|0">Non</button></div>
  </div></article>`;
}
function question(s, q, k) {
  const cle = cleQ(s, k);
  return `<div class="carte fiche" data-q="${cle}"><div class="rang" style="justify-content:space-between"><span class="aide">${esc(s.id)} · ${esc(s.titre)}</span>${etatRev(cle)}</div>
    <div class="q cours">${md(q.q)}</div>
    <button class="btn" data-voir="${cle}">Voir la réponse</button>
    <div class="r cours" hidden>${md(q.r)}
      <div class="rang"><span class="aide">Je savais :</span><button class="btn petit ok" data-note="${cle}|2">Oui</button><button class="btn petit moyen" data-note="${cle}|1">À moitié</button><button class="btn petit ko" data-note="${cle}|0">Non</button></div></div></div>`;
}
function exos(list) {
  return list.map(x => {
    const k = cleEx(x), st = (E.ex[k] || {}).st || '', u = lien(x.src, x.p);
    const niv = x.niv ? ` · niveau ${x.niv}` : x.d ? ` · difficulté ${String(x.d).replace('.', ',')}/5` : '', id = x.id ? ` · ID ${x.id}` : '';
    const ou = x.src === 'bib' ? ' · exercice ' + String(x.p).split('#')[1] : ' · page ' + x.p;
    const bm = x.src === 'bib' && BM && BM.exos[x.p];
    return `<div class="exo"><div><b>${esc(x.t)}</b><div class="src">${esc(PDF[x.src].nom)}${x.s ? ' · ' + esc(x.s) : ''}${niv}${id}${ou}</div></div>
      <div class="rang" style="margin:0">${u ? `<a class="btn petit" target="_blank" rel="noopener" href="${u}">Ouvrir</a>` : bm ? '' : '<span class="aide">sur le Mac uniquement</span>'}
      <select data-ex="${esc(k)}">${[['', 'à faire'], ['cherche', 'cherché'], ['reussi', 'réussi'], ['refaire', 'à refaire']].map(([v, l]) => `<option value="${v}"${v === st ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
      ${bm ? texteBib(x) : ''}
      ${(E.ex[k] || {}).n || st ? `<div class="note"><textarea data-exn="${esc(k)}" style="min-height:50px" placeholder="Note">${esc((E.ex[k] || {}).n || '')}</textarea></div>` : ''}</div>`;
  }).join('');
}
function videos(list) {
  return `<div class="videos">${list.map(v => `<div class="video" data-vid="${v.id}">${E.vid[v.id] ? '<span class="vu">vue</span>' : ''}
    <img loading="lazy" alt="" src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg">
    <div class="lg"><b>${esc(v.t)}</b><small>${esc(v.c)}${v.d ? ' · ' + v.d + ' min' : ''}${v.n ? ' · ' + esc(v.n) : ''}</small></div></div>`).join('')}</div>`;
}
V.revisions = () => {
  const du = dues();
  if (!du.length) return `<p class="sur">Révisions espacées</p><h1>Rien à <em>réviser</em></h1><p class="lead">Les questions de cours des sous-chapitres commencés reviennent 1, 3, 7, 15, 30, 60 puis 120 jours plus tard, selon vos réponses. Les démonstrations aussi, dès que vous les avez notées.</p>`;
  const x = du[0];
  return `<p class="sur">Révisions espacées · ${du.length} restante${du.length > 1 ? 's' : ''}</p><h1>Révisions</h1>
    ${x.k === 'q' ? question(x.s, x.s.qs[x.i], x.i) : demo(x.s, x.s.demos[x.i], x.i)}
    <p class="aide" style="text-align:center"><a href="#/s/${x.s.id}/cours">Revoir le cours de ${x.s.id}</a></p>`;
};
V.biblio = (sec, fiche) => {
  if (sec === 'best') {
    const g = {}; B.best.forEach(e => (g[e.s] = g[e.s] || []).push(e));
    return `<p class="fil"><a href="#/biblio">Bibliothèque</a></p><h1>Le bestiaire de Lassère</h1><p class="lead">${B.best.length} exercices corrigés, classés comme dans le livre. Ils sont aussi rangés dans les chapitres du parcours.</p>
      <input type="search" id="filtre" placeholder="Chercher un titre…" style="width:100%;margin:8px 0 16px">
      ${Object.entries(g).map(([s, l]) => `<h2>${esc(s)}</h2><div class="carte filtrable">${exos(l.map(e => Object.assign({ src: 'best' }, e)))}</div>`).join('')}`;
  }
  if (sec === 'lb') return `<p class="fil"><a href="#/biblio">Bibliothèque</a></p><h1>Le Barbenchon (ENS Rennes)</h1>
    <h2>Plans de leçons</h2><div class="carte">${exos(B.lb.lecons.map(e => ({ src: 'lb', t: e.n + ' : ' + e.t, p: e.p })))}</div>
    <h2>Développements</h2><div class="carte">${exos(B.lb.devs.map(e => ({ src: 'lb', t: e.t, p: e.p })))}</div>
    <h2>Annexes</h2><div class="carte">${exos(B.lb.annexes.map(e => ({ src: 'lb', t: e.t, p: e.p })))}</div>`;
  if (sec === 'bib' && fiche) {
    const c = decodeURIComponent(fiche), f = B.bib.find(x => x.c === c); if (!f) return V.introuvable();
    const l = f.e.map(([n, t, d, pa]) => ({ src: 'bib', p: c + '#' + n, t: t || 'Exercice ' + n, d, s: pa }));
    return `<p class="fil"><a href="#/biblio">Bibliothèque</a> · <a href="#/biblio/bib">Bibmath</a></p><h1>${esc(f.t)}</h1><p class="lead">${esc(f.th)} · ${f.n} exercices${BM ? '' : ' · énoncés et corrigés sur le Mac uniquement'}</p>
      <div class="carte">${exos(l)}</div>`;
  }
  if (sec === 'bib') {
    const g = {}; B.bib.forEach(f => { const k = f.th + ' · ' + f.g; (g[k] = g[k] || []).push(f); });
    return `<p class="fil"><a href="#/biblio">Bibliothèque</a></p><h1>Bibmath</h1><p class="lead">${B.bib.length} fiches, ${B.bib.reduce((a, f) => a + f.n, 0)} exercices corrigés. Les exercices utiles sont aussi rangés dans les sous-chapitres du parcours.</p>
      <input type="search" id="filtre" placeholder="Chercher une fiche…" style="width:100%;margin:8px 0 16px">
      ${Object.entries(g).map(([k, l]) => `<h2>${esc(k)}</h2><div class="carte filtrable">${l.map(f => `<div class="exo"><div><b>${esc(f.t)}</b><div class="src">${f.n} exercices</div></div><a class="btn petit" href="#/biblio/bib/${encodeURIComponent(f.c)}">Ouvrir</a></div>`).join('')}</div>`).join('')}`;
  }
  if (sec === 'videos') {
    const g = {}; SC.forEach(s => s.videos.forEach(v => (g[v.c] = g[v.c] || new Map()).set(v.id, v))); CH.forEach(c => c.videos.forEach(v => (g[v.c] = g[v.c] || new Map()).set(v.id, v)));
    return `<p class="fil"><a href="#/biblio">Bibliothèque</a></p><h1>Toutes les vidéos du parcours</h1>${Object.entries(g).map(([c, m]) => `<h2>${esc(c)} <small class="aide">${m.size}</small></h2>${videos([...m.values()])}`).join('')}`;
  }
  return `<p class="sur">Bibliothèque</p><h1>Les <em>sources</em></h1>
  <p class="lead">Les exercices du parcours viennent tous de ces documents. ${LOCAL ? 'Vous êtes sur le Mac : les liens ouvrent les copies du dossier pdf/.' : 'En ligne, les liens ouvrent les copies publiées par les auteurs.'}</p>
  <div class="grille">
    <a class="carte" href="#/biblio/best" style="text-decoration:none;color:inherit"><h3>Petit bestiaire</h3><p class="aide">Patrice Lassère, Toulouse. ${B.best.length} exercices de niveau oral avec corrigés.</p></a>
    <a class="carte" href="#/biblio/lb" style="text-decoration:none;color:inherit"><h3>Préparation à l’agrégation</h3><p class="aide">Pierre Le Barbenchon, ENS Rennes 2018-2019. ${B.lb.lecons.length} plans de leçons, ${B.lb.devs.length} développements.</p></a>
    <div class="carte"><h3>Questions d’oral</h3><p class="aide">Damien Mégy, prépa agrég de Nancy : plus de 1100 questions classées par domaine et par niveau.</p>
      ${Object.entries(B.megy.doms).map(([d, n]) => `<div class="aide"><a target="_blank" rel="noopener" href="${lien('megy', B.megy.p[d])}">${d}. ${esc(n)}</a> (${B.megy.n[d]})</div>`).join('')}</div>
    <div class="carte"><h3>Compilation de questions</h3><p class="aide">Document de 2011, ${Object.keys(B.comp).length} énoncés avec indications et solutions. Auteur inconnu : il reste sur le Mac.</p>
      ${LOCAL ? `<a class="btn petit" target="_blank" href="${PDF.comp.loc}">Ouvrir</a>` : ''}</div>
    <a class="carte" href="#/biblio/bib" style="text-decoration:none;color:inherit"><h3>Bibmath</h3><p class="aide">${B.bib.length} fiches d’exercices corrigés, du lycée à l’agrégation, avec difficulté notée sur 5. ${BM ? 'Énoncés et corrigés intégrés.' : 'Énoncés et corrigés sur le Mac uniquement.'}</p></a>
    <div class="carte"><h3>Les polys de cours</h3><p class="aide">Marc Hindry, cours de L1 (Paris 7, 208 p.) ; Théo Pierron, cours de MPSI (ENS Rennes, 461 p.). Ils servent de lecture pour les phases 0 et 1.</p>
      <a class="btn petit" target="_blank" rel="noopener" href="${lien('hindry', 1)}">Hindry</a> <a class="btn petit" target="_blank" rel="noopener" href="${lien('pierron', 1)}">Pierron</a></div>
    <a class="carte" href="#/biblio/videos" style="text-decoration:none;color:inherit"><h3>Vidéos</h3><p class="aide">Toutes les vidéos choisies pour le parcours, par chaîne.</p></a>
  </div>`;
};
V.reglages = () => `<p class="sur">Réglages</p><h1>Rythme et sauvegarde</h1>
  <div class="carte"><h3>Rythme</h3>
    <div class="rang"><label>Heures par semaine <input type="number" min="0.5" step="0.5" id="cfgh" value="${E.cfg.h}"></label>
    <label>Début du parcours <input type="date" id="cfgd" value="${E.cfg.debut}"></label></div>
    <p class="aide">Le parcours complet représente environ ${Math.round(hTot())} h. Les dates prévues des chapitres en dépendent.</p></div>
  <div class="carte"><h3>Sauvegarde</h3>
    <p class="aide">La progression est enregistrée dans ce navigateur, et seulement là. Pour passer du Mac au téléphone, exportez ici puis importez là-bas.</p>
    <div class="rang"><button class="btn" id="export">Exporter ma progression</button><label class="btn">Importer<input type="file" id="import" accept=".json" hidden></label></div></div>`;
V.introuvable = () => '<h1>Page introuvable</h1><p><a href="#/">Retour</a></p>';

/* ---------- routeur ---------- */
function route() {
  const [, p, a, b] = (location.hash || '#/').split('/');
  const page = p || 'accueil';
  $('#app').innerHTML = (V[page] || V.introuvable)(a, b);
  document.querySelectorAll('.top nav a').forEach(x => x.classList.toggle('on', x.dataset.nav === (page === 'c' || page === 's' ? 'parcours' : page)));
  maths($('#app')); majBadge();
  if (!location.hash.includes('#/s/') || !b) window.scrollTo(0, 0);
}
addEventListener('hashchange', route);

/* ---------- actions ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-fini],[data-etape],[data-tout],[data-note],[data-voir],[data-vid],#export');
  if (!t) return;
  if (t.dataset.fini) { E.vu[t.dataset.fini] = !E.vu[t.dataset.fini]; if (!E.vu[t.dataset.fini]) delete E.vu[t.dataset.fini]; sauve(); route(); }
  else if (t.dataset.etape || t.dataset.tout) {
    const [sid, k] = (t.dataset.etape || t.dataset.tout).split('|'), s = SC.find(x => x.id === sid), d = s.demos[k], art = t.closest('.demo'), box = art.querySelector('.etapes');
    const n = t.dataset.tout ? d.etapes.length : box.children.length + 1;
    box.innerHTML = d.etapes.slice(0, n).map((x, i) => `<div class="etape cours"><b class="n">Étape ${i + 1}</b>${md(x)}</div>`).join(''); maths(box);
    const bt = art.querySelector('[data-etape]');
    if (n >= d.etapes.length) { bt.hidden = true; art.querySelector('[data-tout]').hidden = true; art.querySelector('.noteur').hidden = false; }
    else bt.textContent = `Dévoiler l’étape ${n + 1} sur ${d.etapes.length}`;
  }
  else if (t.dataset.voir) { t.hidden = true; t.parentNode.querySelector('.r').hidden = false; }
  else if (t.dataset.note) { const [k, n] = t.dataset.note.split('|'); noter(k, +n); if (location.hash.startsWith('#/revisions')) route(); else { const p = t.closest('[data-q],[data-demo]'); p.querySelector('.pastille').outerHTML = etatRev(k); t.parentNode.innerHTML = '<span class="aide">Noté.</span>'; } }
  else if (t.dataset.vid) { const id = t.dataset.vid; E.vid[id] = 1; sauve(); t.outerHTML = `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`; }
  else if (t.id === 'export') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(E)], { type: 'application/json' })); a.download = 'agreg-progression-' + new Date().toISOString().slice(0, 10) + '.json'; a.click(); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.txt) { E.txt[t.dataset.txt] = t.value; sauve(); }
  if (t.dataset.exn) { (E.ex[t.dataset.exn] = E.ex[t.dataset.exn] || {}).n = t.value; sauve(); }
  if (t.id === 'cfgh') { E.cfg.h = +t.value || 6.5; sauve(); }
  if (t.id === 'filtre') { const f = t.value.toLowerCase(); document.querySelectorAll('.filtrable .exo').forEach(x => x.hidden = f && !x.textContent.toLowerCase().includes(f)); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.ex) { (E.ex[t.dataset.ex] = E.ex[t.dataset.ex] || {}).st = t.value; sauve(); }
  if (t.id === 'cfgd') { E.cfg.debut = t.value; sauve(); }
  if (t.id === 'import' && t.files[0]) t.files[0].text().then(x => { try { const o = JSON.parse(x); if (!o.cfg) throw 0; if (confirm('Remplacer la progression de cet appareil par celle du fichier ?')) { E = o; sauve(); route(); } } catch (err) { alert('Fichier illisible.'); } });
});
route();
