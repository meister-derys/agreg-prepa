#!/usr/bin/env python3
"""Assemble le contenu (src/contenu/*.md) et les index des sources en donnees/donnees.js.

Format d'un fichier de contenu :
  @chapitre ID | Titre | phase=0 | heures=6
  @intro            (texte jusqu'à la balise suivante)
  @sous ID | Titre | heures=2
  @cours            (markdown + LaTeX entre $ $)
  @demo Titre       puis  @enonce  et une ou plusieurs  @etape
  @q Question       (la réponse suit, jusqu'à la balise suivante)
  @video ID_YOUTUBE [commentaire]
  @best motif       (exercices du bestiaire dont le titre contient le motif ; préfixe C1:, P4: … pour la section)
  @megy 18.1-18.4   (questions d'oral de Mégy)
  @lb lecon:223 | dev:Dunford | annexe:Théorèmes classiques
  @comp 6.1         (compilation, sur ce Mac seulement)
  @bib chemin [| motif]   (fiche Bibmath, ex. analyse/unevariable/continuite ; motif : partie ou titre d'exercice, ou 1-5,8)
  @lire hindry 8 | Titre  (pages à lire dans un poly : hindry, pierron ; la page est celle du PDF)
  @lire bib mathsup/cours/logique.html | Titre  (résumé de cours Bibmath)
  @exo pierron 51 | Titre (exercice d'un poly, à la page du PDF)
"""
import json, re, glob, os, sys

ICI = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ICI, 'sources')

best = [e for e in json.load(open(os.path.join(SRC, 'best_items.json'), encoding='utf8')) if len(re.sub(r'\W', '', e['t'])) > 3]
megy = json.load(open(os.path.join(SRC, 'megy.json'), encoding='utf8'))
lb = json.load(open(os.path.join(SRC, 'lb.json'), encoding='utf8'))
bib = json.load(open(os.path.join(SRC, 'bib.json'), encoding='utf8'))
POLYS = ('hindry', 'pierron')
comp = json.load(open(os.path.join(SRC, 'comp.json'), encoding='utf8')) if os.path.exists(os.path.join(SRC, 'comp.json')) else {}

CHAINES = {'MathsAdultes': 'Maths Adultes', 'oljenmaths': 'Øljen', 'MathsEtoile': 'Maths*',
           'mathsplusun': 'Maths PlusUn', 'prepa-maths': 'Hans Amble',
           'AlphaMathAgreg': 'Alpha Math Agreg', 'Statoscope': 'Statoscope'}
VID = {}
for f in glob.glob(os.path.join(SRC, 'videos_*.tsv')):
    ch = CHAINES[os.path.basename(f)[7:-4]]
    for l in open(f, encoding='utf8'):
        p = l.rstrip('\n').split('\t')
        if len(p) >= 2:
            VID[p[0]] = {'t': p[1], 'c': ch, 'd': int(float(p[2])) // 60 if len(p) > 2 and p[2] not in ('', 'NA') else 0}

erreurs = []


def video(arg):
    vid, _, note = arg.partition(' ')
    if vid not in VID:
        erreurs.append('vidéo inconnue ' + vid)
        return None
    v = dict(VID[vid], id=vid)
    if note:
        v['n'] = note.strip()
    return v


def exos_best(motif):
    sec = None
    m = re.match(r'([CP]\d+):(.*)', motif)
    if m:
        sec, motif = m.group(1), m.group(2)
    r = [dict(src='best', t=e['t'], p=e['p'], s=e['s'].split(' ', 1)[1].title()) for e in best
         if (motif.strip() == '*' or motif.strip().lower() in e['t'].lower()) and (not sec or e['s'].split(' ')[0] == sec)]
    if not r:
        erreurs.append('bestiaire : rien pour « %s »' % motif)
    return r


def exos_megy(arg):
    out = []
    m = re.match(r'(\d+)@(\*|\d+)(?:-(\d+))?$', arg.strip())
    if m:   # domaine@niveau, domaine@n1-n2 ou domaine@*
        d, lo, hi = m.group(1), m.group(2), m.group(3)
        keys = sorted((k for k in megy['q'] if k.split('.')[0] == d), key=lambda k: int(k.split('.')[1]))
        keys = [k for k in keys if lo == '*' or int(lo) <= megy['q'][k][2] <= int(hi or lo)]
        if not keys:
            erreurs.append('Mégy : rien pour ' + arg)
        arg = ','.join(keys)
    for part in arg.replace(' ', '').split(','):
        a, _, b = part.partition('-')
        d, i = a.split('.')
        j = int(b.split('.')[-1]) if b else int(i)
        for k in range(int(i), j + 1):
            key = '%s.%d' % (d, k)
            if key not in megy['q']:
                erreurs.append('Mégy : question inconnue ' + key)
                continue
            p, ident, niv = megy['q'][key]
            out.append(dict(src='megy', t='Question %s' % key, p=p, id=ident, niv=niv, s=megy['doms'][d]))
    return out


def exos_lb(arg):
    kind, _, x = arg.partition(':')
    x = x.strip()
    if kind == 'lecon':
        r = [dict(src='lb', t='Plan de la leçon %d : %s' % (e['n'], e['t']), p=e['p'], kind='lecon') for e in lb['lecons'] if e['n'] == int(x)]
    elif kind == 'dev':
        r = [dict(src='lb', t='Développement : ' + e['t'], p=e['p'], kind='dev') for e in lb['devs'] if x.lower() in e['t'].lower()]
    else:
        r = [dict(src='lb', t='Annexe : ' + e['t'], p=e['p'], kind='annexe') for e in lb['annexes'] if x.lower() in e['t'].lower()]
    if not r:
        erreurs.append('Le Barbenchon : rien pour « %s »' % arg)
    return r


def exos_comp(arg):
    r = [dict(src='comp', t='Énoncé ' + k, p=v) for k, v in comp.items() if k == arg.strip()]
    if not r:
        erreurs.append('compilation : rien pour « %s »' % arg)
    return r


def exos_bib(arg):
    chemin, _, motif = [x.strip() for x in arg.partition('|')]
    chemin, _, nums = chemin.partition(':')
    f = bib.get(chemin)
    if not f:
        erreurs.append('Bibmath : fiche inconnue ' + chemin)
        return []
    garde = set()
    for part in filter(None, nums.split(',')):
        a, _, b = part.partition('-')
        garde |= set(range(int(a), int(b or a) + 1))
    r = [dict(src='bib', t=e['t'] or 'Exercice %d' % e['n'], p='%s#%d' % (chemin, e['n']), d=e['d'], s=f['t'] + (' · ' + e['pa'] if e['pa'] else ''))
         for e in f['e'] if (not garde or e['n'] in garde) and (not motif or motif.lower() in (e['pa'] + ' ' + e['t']).lower())]
    if not r:
        erreurs.append('Bibmath : rien pour « %s »' % arg)
    return r


def page_poly(arg):
    p_, _, ti = arg.partition('|')
    src, page = p_.split()
    if src not in POLYS + ('bib',):
        erreurs.append('poly inconnu : ' + src)
    return dict(src=src, p=int(page) if page.isdigit() else page, t=ti.strip())


def lire(fichier):
    chapitres = []
    ch = sc = cible = demo = None

    def ajoute_texte(l):
        if cible is not None:
            cible[0][cible[1]] += l

    for l in open(fichier, encoding='utf8'):
        if l.startswith('@'):
            tag, _, arg = l[1:].rstrip('\n').partition(' ')
            arg = arg.strip()
            cible = None
            if tag == 'chapitre':
                p = [x.strip() for x in arg.split('|')]
                opt = dict(x.split('=') for x in p[2:])
                ch = dict(id=p[0], titre=p[1], phase=int(opt.get('phase', 0)), heures=float(opt.get('heures', 4)), intro='', sous=[], exos=[], videos=[])
                chapitres.append(ch)
                sc = None
            elif tag == 'intro':
                cible = (ch, 'intro')
            elif tag == 'sous':
                p = [x.strip() for x in arg.split('|')]
                opt = dict(x.split('=') for x in p[2:])
                sc = dict(id=p[0], titre=p[1], heures=float(opt.get('heures', 1)), cours='', demos=[], qs=[], exos=[], videos=[], lect=[])
                ch['sous'].append(sc)
            elif tag == 'cours':
                cible = (sc, 'cours')
            elif tag == 'demo':
                demo = dict(t=arg, enonce='', etapes=[])
                sc['demos'].append(demo)
            elif tag == 'enonce':
                cible = (demo, 'enonce')
            elif tag == 'etape':
                demo['etapes'].append('')
                cible = (demo['etapes'], len(demo['etapes']) - 1)
            elif tag == 'q':
                q = dict(q=arg, r='')
                sc['qs'].append(q)
                cible = (q, 'r')
            else:
                dest = sc if sc else ch
                if tag == 'video':
                    v = video(arg)
                    if v:
                        dest['videos'].append(v)
                elif tag == 'best':
                    dest['exos'] += exos_best(arg)
                elif tag == 'megy':
                    dest['exos'] += exos_megy(arg)
                elif tag == 'lb':
                    dest['exos'] += exos_lb(arg)
                elif tag == 'lbp':   # page libre du document de Le Barbenchon : @lbp 7 | Titre
                    p_, _, ti = arg.partition('|')
                    dest['exos'].append(dict(src='lb', t=ti.strip(), p=int(p_) + 1, kind='page'))
                elif tag == 'bib':
                    dest['exos'] += exos_bib(arg)
                elif tag == 'lire':
                    sc['lect'].append(page_poly(arg))
                elif tag == 'exo':
                    dest['exos'].append(page_poly(arg))
                elif tag == 'comp':
                    dest['exos'] += exos_comp(arg)
                else:
                    erreurs.append('%s : balise inconnue @%s' % (os.path.basename(fichier), tag))
        else:
            ajoute_texte(l)
    for c in chapitres:
        for d in [c] + c['sous']:   # un même exercice peut venir de deux balises : on ne le garde qu'une fois
            vus = set()
            d['exos'] = [x for x in d['exos'] if not ((x['src'], x['p'], x['t']) in vus or vus.add((x['src'], x['p'], x['t'])))]
        c['intro'] = c['intro'].strip()
        for s in c['sous']:
            s['cours'] = s['cours'].strip()
            for d in s['demos']:
                d['enonce'] = d['enonce'].strip()
                d['etapes'] = [e.strip() for e in d['etapes']]
                if not d['etapes']:
                    erreurs.append('démonstration sans étape : ' + d['t'])
            for q in s['qs']:
                q['r'] = q['r'].strip()
    return chapitres


def main():
    chapitres = []
    for f in sorted(glob.glob(os.path.join(ICI, 'contenu', '*.md'))):
        chapitres += lire(f)
    # intuitions : src/intuitions.md, blocs « @intuition ID » suivis du texte
    intu, cle = {}, None
    for l in open(os.path.join(ICI, 'intuitions.md'), encoding='utf8'):
        if l.startswith('@intuition '):
            cle = l.split()[1]; intu[cle] = ''
        elif cle:
            intu[cle] += l
    for c in chapitres:
        for s in c['sous']:
            s['intuition'] = intu.pop(s['id'], '').strip()
            if not s['intuition']:
                erreurs.append('intuition manquante : ' + s['id'])
    for k in intu:
        erreurs.append('intuition pour un sous-chapitre inconnu : ' + k)
    ids = [c['id'] for c in chapitres] + [s['id'] for c in chapitres for s in c['sous']]
    for x in set(ids):
        if ids.count(x) > 1:
            erreurs.append('identifiant en double : ' + x)
    biblio = dict(
        best=[dict(t=e['t'], p=e['p'], s=e['s'].split(' ', 1)[1].title()) for e in best],
        megy=dict(doms=megy['doms'], n={d: sum(1 for k in megy['q'] if k.split('.')[0] == d) for d in megy['doms']},
                  p={d: min(v[0] for k, v in megy['q'].items() if k.split('.')[0] == d) for d in megy['doms']}),
        lb=lb, comp=comp,
        bib=[dict(c=k, t=v['t'], th=v['th'], g=v['c'], n=len(v['e']), e=[[e['n'], e['t'], e['d'], e['pa']] for e in v['e']]) for k, v in bib.items()])
    out = 'window.DONNEES=' + json.dumps(dict(chapitres=chapitres, biblio=biblio), ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(ICI, '..', 'donnees', 'donnees.js'), 'w', encoding='utf8').write(out)
    # texte complet de Bibmath : sur ce Mac seulement (fichiers exclus de git, le site est public)
    plein = os.path.join(SRC, 'bibfull.json')
    if os.path.exists(plein):
        open(os.path.join(ICI, '..', 'donnees', 'bibmath-local.js'), 'w', encoding='utf8').write(
            'window.BIBMATH=' + open(plein, encoding='utf8').read() + ';\n')
    n = lambda k: sum(len(s[k]) for c in chapitres for s in c['sous'])
    nb = sum(1 for c in chapitres for s in c['sous'] for x in s['exos'] if x['src'] == 'bib')
    print('%d exercices Bibmath, %d lectures de polys' % (nb, sum(len(s['lect']) for c in chapitres for s in c['sous'])))
    print('%d chapitres, %d sous-chapitres, %d démonstrations, %d questions de cours, %d exercices, %d vidéos' % (
        len(chapitres), sum(len(c['sous']) for c in chapitres), n('demos'), n('qs'),
        n('exos') + sum(len(c['exos']) for c in chapitres), n('videos') + sum(len(c['videos']) for c in chapitres)))
    if erreurs:
        print('\n'.join('ERREUR ' + e for e in erreurs))
        sys.exit(1)


main()
