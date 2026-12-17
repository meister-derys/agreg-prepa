@chapitre B1 | Suites et séries numériques | phase=1 | heures=8
@intro
Comparer des suites (négligeabilité, équivalents), puis étudier la convergence des séries. Le reste et la somme partielle d'une série sont des sujets favoris du jury (leçons 223, 224, 230).

@sous B1.1 | Relations de comparaison | heures=2
@cours
> **Définition (domination, négligeabilité, équivalence).** Soient $(u_n)_{n\in\mathbb N}$ et $(v_n)_{n\in\mathbb N}$ deux suites réelles ou complexes.
> - $u_n=O(v_n)$ si $\exists M\ge0,\ \exists N\in\mathbb N,\ \forall n\ge N,\ |u_n|\le M|v_n|$.
> - $u_n=o(v_n)$ si $\forall\varepsilon>0,\ \exists N\in\mathbb N,\ \forall n\ge N,\ |u_n|\le\varepsilon|v_n|$.
> - $u_n\sim v_n$ si $u_n-v_n=o(v_n)$.
>
> Si $v_n\neq0$ à partir d'un certain rang : $u_n=O(v_n)\iff\left(\frac{u_n}{v_n}\right)$ est bornée à partir d'un certain rang ; $u_n=o(v_n)\iff\frac{u_n}{v_n}\xrightarrow[n\to+\infty]{}0$ ; $u_n\sim v_n\iff\frac{u_n}{v_n}\xrightarrow[n\to+\infty]{}1$.

> **En clair.** $O$ : « $u_n$ ne grossit pas plus vite que $v_n$, à une constante près ». $o$ : « $u_n$ devient infiniment petit devant $v_n$ ». $\sim$ : « $u_n$ et $v_n$ ont la même taille **et** l'erreur relative tend vers $0$ ». On compare des ordres de grandeur, pas des valeurs.

> **Proposition (équivalents usuels en $0$).** Quand $x\to0$, avec $\alpha\in\mathbb R$ :
> $$\sin x\sim x,\quad \tan x\sim x,\quad \ln(1+x)\sim x,\quad e^x-1\sim x,\quad 1-\cos x\sim\frac{x^2}{2},\quad (1+x)^\alpha-1\sim\alpha x\ (\alpha\neq0).$$

> **En clair.** Ce sont les premiers termes non nuls des développements limités : près de $0$, chaque fonction ressemble à sa tangente (ou à sa parabole osculatrice pour $\cos$).

> **Proposition (opérations).** Si $u_n\sim v_n$ et $w_n\sim t_n$, alors $u_nw_n\sim v_nt_n$ ; si de plus $w_n,t_n\neq0$ à partir d'un certain rang, $\frac{u_n}{w_n}\sim\frac{v_n}{t_n}$ ; pour tout $\alpha\in\mathbb R$, si $u_n,v_n>0$, $u_n^\alpha\sim v_n^\alpha$.

> **Attention.** On **n'additionne pas** des équivalents : $n+1\sim n$ et $-n\sim-n$, mais $1\not\sim0$. On **ne compose pas** à gauche : $n+1\sim n$ mais $\frac{e^{n+1}}{e^n}=e\not\to1$, donc $e^{n+1}\not\sim e^n$.

> **Proposition.** Si $u_n\sim v_n$, alors : (i) $\exists N,\ \forall n\ge N,\ u_n$ et $v_n$ ont le même signe (suites réelles) ; (ii) pour tout $\ell\in\overline{\mathbb R}$, $u_n\to\ell\iff v_n\to\ell$.

> **En clair.** Un équivalent garde exactement deux informations : le signe à la fin et la limite. Il ne garde pas, par exemple, la valeur d'une différence $u_n-v_n$.

> **Théorème (formule de Stirling).** $n!\sim\sqrt{2\pi n}\left(\dfrac ne\right)^n$ quand $n\to+\infty$.

> **En clair.** $n!$ croît comme $n^n$ divisé par $e^n$, corrigé par un facteur $\sqrt{2\pi n}$ beaucoup plus petit. Bien plus vite que toute exponentielle $a^n$, bien moins vite que $n^n$.

@demo Les équivalents ne s'additionnent pas
@enonce
Montrer que $u_n\sim v_n$ et $u'_n\sim v'_n$ n'impliquent pas $u_n+u'_n\sim v_n+v'_n$, mais que c'est vrai si tous les termes sont positifs.
@etape
Contre-exemple : $u_n=n+1$, $v_n=n$, $u'_n=v'_n=-n$. Alors $u_n+u'_n=1$ et $v_n+v'_n=0$ : impossible d'être équivalents.
@etape
Termes positifs : $u_n=v_n(1+\varepsilon_n)$, $u'_n=v'_n(1+\varepsilon'_n)$ avec $\varepsilon_n,\varepsilon'_n\to0$. Alors $u_n+u'_n-(v_n+v'_n)=v_n\varepsilon_n+v'_n\varepsilon'_n$.
@etape
Et $|v_n\varepsilon_n+v'_n\varepsilon'_n|\le(v_n+v'_n)\max(|\varepsilon_n|,|\varepsilon'_n|)=o(v_n+v'_n)$, grâce à la positivité.

@q Définir $u_n=o(v_n)$.
$u_n=\varepsilon_nv_n$ avec $\varepsilon_n\to0$ (si $v_n\ne0$ : $u_n/v_n\to0$).
@q Peut-on composer un équivalent par l'exponentielle ?
Non : $n+1\sim n$ mais $e^{n+1}\not\sim e^n$. Il faut $u_n-v_n\to0$.
@q Donner un équivalent de $1-\cos x$ en $0$.
$\frac{x^2}2$.
@q Énoncer la formule de Stirling.
$n!\sim\sqrt{2\pi n}\,(n/e)^n$.

@video jdLXKJVT00c
@video TvwUwUo8yRM
@video OEJROQR_4aA
@video B4luaPqSVJs

@lire bib mathsup/cours/compafonctions.html | Comparaison de suites et de fonctions
@lire pierron 311 | 32.4 Comparaison asymptotique de suites
@lire pierron 338 | 34.5 Comparaison asymptotique de fonctions
@bib analyse/unevariable/compafonctions

@sous B1.2 | Séries à termes positifs | heures=3
@cours
> **Définition.** Soit $(u_n)_{n\in\mathbb N}$ une suite réelle ou complexe. On pose $S_N=\sum_{n=0}^Nu_n$ (somme partielle). La **série** $\sum u_n$ **converge** si la suite $(S_N)_{N\in\mathbb N}$ converge ; on note alors $\sum_{n=0}^{+\infty}u_n=\lim_{N\to+\infty}S_N$ et $R_N=\sum_{n=N+1}^{+\infty}u_n$ (reste).

> **Proposition (divergence grossière).** Si $\sum u_n$ converge, alors $u_n\xrightarrow[n\to+\infty]{}0$. Par contraposée : si $u_n\not\to0$, la série diverge.

> **En clair.** Pour qu'une somme infinie ait un sens, il faut au minimum qu'on ajoute des quantités de plus en plus petites. Ce n'est pas suffisant : $\sum\frac1n$ diverge alors que $\frac1n\to0$.

> **Proposition (termes positifs).** Si $\forall n,\ u_n\ge0$, alors $(S_N)$ est croissante, donc $\sum u_n$ converge $\iff\exists M\in\mathbb R,\ \forall N\in\mathbb N,\ S_N\le M$.

> **Théorème (comparaison, termes positifs).** Soient $(u_n)$, $(v_n)$ réelles avec $v_n\ge0$ à partir d'un certain rang.
> 1. Si $\exists N,\ \forall n\ge N,\ 0\le u_n\le v_n$, ou si $u_n\ge0$ et $u_n=O(v_n)$, alors : $\sum v_n$ converge $\Rightarrow\sum u_n$ converge.
> 2. Si $u_n\sim v_n$, alors $\sum u_n$ et $\sum v_n$ sont de même nature.

> **En clair.** Pour des termes positifs, la seule question est « la somme explose-t-elle ? ». Une série plus petite qu'une série finie reste finie. Et seule la taille asymptotique du terme général compte, pas ses premiers termes.

> **Proposition (séries de référence).**
> - Géométrique : pour $q\in\mathbb C$, $\sum q^n$ converge $\iff|q|<1$, et alors $\sum_{n=0}^{+\infty}q^n=\frac1{1-q}$.
> - Riemann : pour $\alpha\in\mathbb R$, $\sum_{n\ge1}\frac1{n^\alpha}$ converge $\iff\alpha>1$.

> **Théorème (comparaison série-intégrale).** Soit $f:[1,+\infty[\to\mathbb R_+$ continue par morceaux et décroissante. Alors :
> $$\forall n\ge2,\quad \int_n^{n+1}f(t)\,dt\le f(n)\le\int_{n-1}^nf(t)\,dt,$$
> et $\sum f(n)$ converge $\iff\int_1^{+\infty}f(t)\,dt$ converge.

> **En clair.** On range des rectangles de largeur $1$ et de hauteur $f(n)$ sous et au-dessus de la courbe. La somme et l'aire diffèrent au plus d'une quantité bornée par $f(1)$ : elles explosent ensemble ou restent finies ensemble.

> **Théorème (règle de d'Alembert).** Soit $(u_n)$ avec $u_n>0$ pour tout $n$, et $\frac{u_{n+1}}{u_n}\xrightarrow[n\to+\infty]{}\ell\in[0,+\infty]$. Si $\ell<1$, $\sum u_n$ converge ; si $\ell>1$, $\sum u_n$ diverge grossièrement ; si $\ell=1$, on ne peut pas conclure.

> **En clair.** Si chaque terme est à peu près $\ell$ fois le précédent, la série se comporte comme une série géométrique de raison $\ell$. Le cas $\ell=1$ regroupe $\sum\frac1n$ (diverge) et $\sum\frac1{n^2}$ (converge).

> **Théorème (sommation des relations de comparaison).** Soient $(u_n)$, $(v_n)$ avec $v_n\ge0$ et $u_n\sim v_n$.
> - Si $\sum v_n$ diverge : $\sum_{k=0}^nu_k\sim\sum_{k=0}^nv_k$.
> - Si $\sum v_n$ converge : $\sum_{k=n+1}^{+\infty}u_k\sim\sum_{k=n+1}^{+\infty}v_k$.
>
> Exemple : $\sum_{k=1}^n\frac1k=\ln n+\gamma+o(1)$, donc $\sum_{k=1}^n\frac1k\sim\ln n$.

> **En clair.** On peut « sommer un équivalent » à condition de sommer la partie qui grossit : les sommes partielles en cas de divergence, les restes en cas de convergence.

@demo La série harmonique diverge
@enonce
Montrer que $H_n=\sum_{k=1}^n\frac1k$ tend vers $+\infty$, de deux façons.
@etape
Par paquets : $H_{2n}-H_n=\sum_{k=n+1}^{2n}\frac1k\ge n\cdot\frac1{2n}=\frac12$. Si $(H_n)$ convergeait vers $\ell$, on aurait $H_{2n}-H_n\to\ell-\ell=0$ : contradiction.
@etape
Par comparaison à une intégrale : $\frac1k\ge\int_k^{k+1}\frac{dt}t$, donc $H_n\ge\int_1^{n+1}\frac{dt}t=\ln(n+1)\to+\infty$.

@demo Séries de Riemann
@enonce
Montrer que $\sum\frac1{n^\alpha}$ converge si et seulement si $\alpha>1$.
@etape
Si $\alpha\le0$, le terme général ne tend pas vers $0$ : divergence grossière. Si $0<\alpha$, $f(t)=t^{-\alpha}$ est positive décroissante : comparaison série-intégrale.
@etape
Pour $\alpha\ne1$, $\int_1^Xt^{-\alpha}dt=\frac{X^{1-\alpha}-1}{1-\alpha}$, qui a une limite finie ssi $\alpha>1$. Pour $\alpha=1$, $\int_1^X\frac{dt}t=\ln X\to+\infty$.
@etape
Donc l'intégrale, et la série avec elle, converge ssi $\alpha>1$.

@demo Règle de d'Alembert
@enonce
Soit $u_n>0$ avec $\frac{u_{n+1}}{u_n}\to\ell<1$. Montrer que $\sum u_n$ converge.
@etape
Soit $q$ avec $\ell<q<1$. À partir d'un rang $N$, $\frac{u_{n+1}}{u_n}\le q$.
@etape
Par récurrence, $u_n\le u_Nq^{n-N}$ pour $n\ge N$. La série géométrique $\sum q^n$ converge, donc $\sum u_n$ aussi, par comparaison.

@q Pour quelles valeurs de $\alpha$ la série $\sum 1/n^\alpha$ converge-t-elle ?
$\alpha>1$.
@q Que dit d'Alembert si la limite du rapport vaut 1 ?
Rien : $\sum1/n$ diverge et $\sum1/n^2$ converge, avec un rapport qui tend vers 1 dans les deux cas.
@q Énoncer le principe de comparaison série-intégrale.
Pour $f$ positive décroissante, $\sum f(n)$ et $\int^{+\infty}f$ ont même nature, avec l'encadrement $\int_n^{n+1}f\le f(n)\le\int_{n-1}^nf$.
@q Donner un développement asymptotique de $H_n$.
$H_n=\ln n+\gamma+\frac1{2n}+o\!\left(\frac1n\right)$.

@video Vs9tBn0rypw
@video NEo9k3D_yM0
@video Pbf4w01aI1o
@video eCG_d8wyNzo
@video 2Qx8e9ZUQ8o la série harmonique diverge (Øljen)
@video DMkA1kSQ1-8 la comparaison série-intégrale (Øljen)
@video mOnNu7Cf5PU règle de d'Alembert (Øljen)
@video yOUunAvwQbU

@bib analyse/suitesseries/serienum_conv | signe constant
@bib analyse/suitesseries/serienum_conv | Comparaison à une intégrale
@bib analyse/suitesseries/serienum_estreste

@lire bib mathsup/cours/series.html | Séries numériques

@sous B1.3 | Séries quelconques | heures=3
@cours
> **Définition.** $\sum u_n$ est **absolument convergente** si $\sum|u_n|$ converge. Elle est **semi-convergente** si elle converge sans converger absolument.

> **Théorème.** Soit $(u_n)$ une suite à valeurs dans $\mathbb R$, $\mathbb C$, ou plus généralement dans un espace vectoriel normé complet. Si $\sum\|u_n\|$ converge, alors $\sum u_n$ converge et $\left\|\sum_{n=0}^{+\infty}u_n\right\|\le\sum_{n=0}^{+\infty}\|u_n\|$.

> **En clair.** Si la somme des tailles est finie, les compensations éventuelles ne peuvent qu'aider : la somme existe. La réciproque est fausse : $\sum\frac{(-1)^n}{n}$ converge (vers $-\ln2$) alors que $\sum\frac1n$ diverge.

> **Théorème (critère des séries alternées).** Soit $(a_n)_{n\in\mathbb N}$ une suite réelle **décroissante** et de **limite nulle**. Alors $\sum(-1)^na_n$ converge et, pour tout $n\in\mathbb N$, le reste $R_n=\sum_{k=n+1}^{+\infty}(-1)^ka_k$ vérifie
> $$|R_n|\le a_{n+1}\quad\text{et}\quad R_n\text{ a le signe de }(-1)^{n+1}.$$

> **En clair.** Les sommes partielles font des allers-retours de plus en plus courts autour de la limite ; elles l'encadrent. L'erreur commise en s'arrêtant est plus petite que le premier terme oublié.

> **Théorème (transformation d'Abel).** Soient $(a_n)$ réelle décroissante de limite nulle et $(b_n)$ complexe telle que $\exists M,\ \forall n,\ \left|\sum_{k=0}^nb_k\right|\le M$. Alors $\sum a_nb_n$ converge. Exemple : $b_n=e^{in\theta}$ avec $\theta\notin2\pi\mathbb Z$.

> **En clair.** C'est une « intégration par parties discrète » : on reporte la décroissance de $(a_n)$ sur des sommes de $b_k$ qui ne s'éloignent pas. Le critère alterné est le cas $b_n=(-1)^n$.

> **Théorème (produit de Cauchy).** Si $\sum a_n$ et $\sum b_n$ convergent absolument et $c_n=\sum_{k=0}^na_kb_{n-k}$, alors $\sum c_n$ converge absolument et $\sum_{n=0}^{+\infty}c_n=\left(\sum_{n=0}^{+\infty}a_n\right)\left(\sum_{n=0}^{+\infty}b_n\right)$.

> **Théorème (permutation des termes).** Si $\sum u_n$ converge absolument, alors pour toute bijection $\sigma:\mathbb N\to\mathbb N$, $\sum u_{\sigma(n)}$ converge absolument et a la même somme. Si $\sum u_n$ est réelle et semi-convergente, alors $\forall S\in\overline{\mathbb R},\ \exists\sigma$ bijection de $\mathbb N$, $\sum_{n=0}^{+\infty}u_{\sigma(n)}=S$ (Riemann).

> **En clair.** L'absolue convergence est exactement ce qui permet de manipuler une somme infinie comme une somme finie : réordonner, regrouper, développer un produit. Sans elle, l'ordre des termes fait partie de la donnée.

> **Méthode (nature d'une série).** 1) $u_n\to0$ ? Sinon divergence grossière. 2) Signe constant ? Comparaison, équivalent, Riemann, d'Alembert. 3) Sinon : $\sum|u_n|$ converge ? Critère alterné ? Développement asymptotique du terme général : $\frac{(-1)^n}{\sqrt n+(-1)^n}=\frac{(-1)^n}{\sqrt n}-\frac1n+O\big(n^{-3/2}\big)$, somme d'une série convergente, d'une série divergente et d'une série absolument convergente : la série diverge.

@demo Convergence absolue implique convergence
@enonce
Montrer que si $\sum|u_n|$ converge, alors $\sum u_n$ converge (dans $\mathbb C$).
@etape
Avec Cauchy : pour $p<q$, $\left|\sum_{n=p+1}^qu_n\right|\le\sum_{n=p+1}^q|u_n|$. La suite des sommes partielles de $\sum|u_n|$ converge, donc est de Cauchy.
@etape
Donc celle de $\sum u_n$ est de Cauchy, donc converge ($\mathbb C$ est complet). Variante dans $\mathbb R$ sans Cauchy : $u_n=u_n^+-u_n^-$ avec $0\le u_n^\pm\le|u_n|$.

@demo Le critère des séries alternées
@enonce
Soit $(a_n)$ décroissante de limite nulle. Montrer que $\sum(-1)^na_n$ converge et que $|R_n|\le a_{n+1}$.
@etape
Notons $S_n$ les sommes partielles. $S_{2n+2}-S_{2n}=a_{2n+2}-a_{2n+1}\le0$ et $S_{2n+3}-S_{2n+1}=-a_{2n+3}+a_{2n+2}\ge0$.
@etape
$S_{2n+1}-S_{2n}=-a_{2n+1}\to0$. Les suites $(S_{2n})$ et $(S_{2n+1})$ sont adjacentes : elles convergent vers une même limite $S$, donc $(S_n)$ converge vers $S$.
@etape
$S$ est entre $S_n$ et $S_{n+1}$ pour tout $n$ (propriété des suites adjacentes), donc $|S-S_n|\le|S_{n+1}-S_n|=a_{n+1}$.

@q Qu'est-ce qu'une série semi-convergente ? Un exemple.
Convergente mais pas absolument : $\sum\frac{(-1)^n}{n}$.
@q Énoncer le critère des séries alternées avec la majoration du reste.
Si $a_n\downarrow0$, $\sum(-1)^na_n$ converge et $|R_n|\le a_{n+1}$.
@q Quand peut-on faire le produit de Cauchy de deux séries ?
Quand les deux convergent absolument (Mertens : une seule absolument suffit pour la convergence).
@q $u_n\sim v_n$ implique-t-il que $\sum u_n$ et $\sum v_n$ ont même nature ?
Oui si les termes sont de signe constant, non en général : $\frac{(-1)^n}{\sqrt n}$ et $\frac{(-1)^n}{\sqrt n}+\frac1n$.

@video bzVNvF16k20
@video pr49UU_dioM
@video 5QaSTn3lD-8 la transformation d'Abel (Øljen)
@video HcasKjxidN8
@megy 11@1-2
@best C7:Convergence d’une série Ppar sommation par paquets
@best C7:Divergence de la série p∈P
@best C7:Le critère de condensation de Cauchy
@best C7:Série non commutativement convergente
@best C7:Formule de Wallis
@lb lecon:223
@lb lecon:226
@lb lecon:230
@lb dev:Césaro

@bib analyse/suitesseries/serienum_conv | quelconques
@bib analyse/suitesseries/serienum_theo
@bib analyse/suitesseries/serienum_ssproduitcauchy
@bib analyse/suitesseries/famillessommables
@bib analyse/suitesseries/serienum_sssapplications | Applications

@lire bib mathsup/cours/series.html | Séries numériques
@lire bib mathspe/cours/serie.html | Séries vectorielles et numériques

@chapitre B2 | Fonctions d'une variable réelle | phase=1 | heures=10
@intro
Continuité, dérivabilité, formules de Taylor, convexité : la boîte à outils de l'analyse. Les théorèmes « valeurs intermédiaires », « bornes atteintes », « Rolle » et « accroissements finis » doivent être démontrés sans hésitation.

@sous B2.1 | Limites et continuité | heures=3
@cours
Dans tout ce sous-chapitre, $I$ est un intervalle de $\mathbb R$ non réduit à un point et $f:I\to\mathbb R$.

> **Définition (continuité en un point).** Soit $a\in I$. $f$ est continue en $a$ si
> $$\forall\varepsilon>0,\ \exists\eta>0,\ \forall x\in I,\ |x-a|\le\eta\Rightarrow|f(x)-f(a)|\le\varepsilon.$$
> $f$ est continue sur $I$ si elle est continue en tout point de $I$.

> **En clair.** On peut garantir que $f(x)$ est aussi proche qu'on veut de $f(a)$ (à $\varepsilon$ près) à condition de prendre $x$ assez proche de $a$ (à $\eta$ près). Le $\eta$ dépend de $\varepsilon$ et de $a$.

> **Théorème (caractérisation séquentielle).** Soit $a\in I$. $f$ est continue en $a$ si et seulement si, pour toute suite $(x_n)\in I^{\mathbb N}$, $x_n\xrightarrow[n\to+\infty]{}a\Rightarrow f(x_n)\xrightarrow[n\to+\infty]{}f(a)$.

> **En clair.** Continue = « on peut passer à la limite dans $f$ ». Pour prouver une **discontinuité** en $a$, il suffit d'exhiber une suite $x_n\to a$ telle que $f(x_n)\not\to f(a)$, ou deux suites de même limite dont les images ont des limites différentes.

> **Théorème (valeurs intermédiaires).** Si $f$ est continue sur $I$, alors $f(I)$ est un intervalle. Autrement dit :
> $$\forall(a,b)\in I^2,\ \forall y\in\big[\min(f(a),f(b)),\max(f(a),f(b))\big],\ \exists c\in[\min(a,b),\max(a,b)],\ f(c)=y.$$

> **En clair.** Une fonction continue ne peut pas « sauter » une valeur : pour passer de $f(a)$ à $f(b)$, son graphe traverse toutes les hauteurs intermédiaires. Le théorème utilise la **complétude** de $\mathbb R$ : il est faux sur $\mathbb Q$ ($x\mapsto x^2-2$).

> **Théorème (bornes atteintes).** Si $a<b$ et $f:[a,b]\to\mathbb R$ est continue, alors $\exists(c,d)\in[a,b]^2,\ \forall x\in[a,b],\ f(c)\le f(x)\le f(d)$. En particulier $f([a,b])=[f(c),f(d)]$ est un segment.

> **En clair.** Sur un segment (fermé **et** borné), une fonction continue est bornée et atteint son minimum et son maximum. Les deux hypothèses comptent : $x\mapsto\frac1x$ sur $]0,1]$, $x\mapsto x$ sur $[0,+\infty[$.

> **Définition (continuité uniforme).** $f$ est uniformément continue sur $I$ si
> $$\forall\varepsilon>0,\ \exists\eta>0,\ \forall(x,y)\in I^2,\ |x-y|\le\eta\Rightarrow|f(x)-f(y)|\le\varepsilon.$$

> **En clair.** Comparer avec la continuité : ici $\eta$ est choisi **avant** les points, donc il marche partout à la fois. $x\mapsto x^2$ est continue sur $\mathbb R$ mais pas uniformément continue : plus on va loin, plus elle est raide.

> **Théorème (Heine).** Si $a<b$ et $f:[a,b]\to\mathbb R$ est continue, alors $f$ est uniformément continue sur $[a,b]$.

> **Théorème (bijection continue).** Si $f$ est continue et strictement monotone sur $I$, alors $J=f(I)$ est un intervalle, $f:I\to J$ est bijective, et $f^{-1}:J\to I$ est continue et strictement monotone, de même sens que $f$.

> **Définition et proposition (fonctions lipschitziennes).** $f$ est $k$-lipschitzienne ($k\ge0$) si $\forall(x,y)\in I^2,\ |f(x)-f(y)|\le k|x-y|$. Alors $f$ est uniformément continue (prendre $\eta=\varepsilon/k$ si $k>0$), donc continue.

> **En clair.** Lipschitz : la pente de toute corde est bornée par $k$. C'est le contrôle le plus concret ; il donne directement le $\eta$.

@demo Théorème des valeurs intermédiaires
@enonce
Soit $f$ continue sur $[a,b]$ avec $f(a)<0<f(b)$. Montrer que $f$ s'annule.
@etape
Soit $A=\{x\in[a,b]\mid f(x)<0\}$, non vide ($a\in A$) et majoré par $b$. Posons $c=\sup A$. Il existe une suite $x_n\in A$ qui tend vers $c$ ; par continuité $f(c)=\lim f(x_n)\le0$.
@etape
Donc $c\ne b$ (car $f(b)>0$), et pour $t\in\,]c,b]$, $t\notin A$ : $f(t)\ge0$. En prenant $t_n=c+\frac{b-c}n\to c$, on obtient $f(c)\ge0$.
@etape
Donc $f(c)=0$. (Autre preuve classique : par dichotomie, avec des suites adjacentes.)

@demo Théorème des bornes atteintes
@enonce
Montrer qu'une fonction continue sur $[a,b]$ est bornée et atteint sa borne supérieure.
@etape
Bornée : sinon, pour tout $n$, il existe $x_n$ avec $|f(x_n)|\ge n$. Par Bolzano-Weierstrass, une sous-suite $x_{\varphi(n)}\to c\in[a,b]$, et par continuité $f(x_{\varphi(n)})\to f(c)$, ce qui contredit $|f(x_{\varphi(n)})|\ge\varphi(n)\ge n$.
@etape
Soit $M=\sup f$. Pour tout $n$, il existe $x_n$ avec $M-\frac1n<f(x_n)\le M$. Une sous-suite converge vers $c\in[a,b]$, et $f(c)=\lim f(x_{\varphi(n)})=M$.

@demo Théorème de Heine
@enonce
Montrer qu'une fonction continue sur $[a,b]$ est uniformément continue.
@etape
Par l'absurde : il existe $\varepsilon>0$ tel que pour tout $n$, on trouve $x_n,y_n$ avec $|x_n-y_n|\le\frac1n$ et $|f(x_n)-f(y_n)|>\varepsilon$ (on a nié la continuité uniforme avec $\eta=\frac1n$).
@etape
Bolzano-Weierstrass : $x_{\varphi(n)}\to c\in[a,b]$, et alors $y_{\varphi(n)}\to c$ aussi.
@etape
Par continuité en $c$, $f(x_{\varphi(n)})-f(y_{\varphi(n)})\to0$, ce qui contredit $>\varepsilon$.

@q Énoncer le théorème des valeurs intermédiaires.
L'image d'un intervalle par une fonction continue est un intervalle.
@q Qu'est-ce que la continuité uniforme ? Donner une fonction continue non uniformément continue.
Le $\eta$ ne dépend que de $\varepsilon$, pas du point. $x\mapsto x^2$ sur $\mathbb R$, ou $x\mapsto1/x$ sur $]0,1]$.
@q Énoncer le théorème de Heine.
Une fonction continue sur un segment est uniformément continue.
@q Comment montrer qu'une fonction n'est pas continue en $a$ ?
Trouver une suite $x_n\to a$ telle que $f(x_n)\not\to f(a)$.

@video xgENfRQvPrA
@video YG0AxC6-z9c
@video qg7eJs8Hqmw
@video -ggaOOdadkU TVI (Øljen)
@video LMSLj3pgYeI théorème des bornes (Øljen)
@video C5DdbLRUEc4 théorème de Heine (Øljen)
@video LLR4dzDV9yQ la continuité uniforme en images
@video PK0VLMA58f4

@lire bib mathsup/cours/limitecontinuite.html | Limites et continuité
@lire hindry 118 | Chapitre 13 : limites et continuité
@lire pierron 329 | Chapitres 34-36 : limites, continuité, TVI
@bib analyse/unevariable/continuite
@bib analyse/unevariable/continuiteuniforme
@bib analyse/unevariable/foncreciproques

@sous B2.2 | Dérivabilité, Rolle, accroissements finis | heures=2.5
@cours
Ici $I$ est un intervalle non trivial et $f:I\to\mathbb R$.

> **Définition.** Soit $a\in I$. $f$ est dérivable en $a$ si le taux d'accroissement $\tau_a(x)=\frac{f(x)-f(a)}{x-a}$ ($x\in I\setminus\{a\}$) admet une limite finie quand $x\to a$ ; on la note $f'(a)$. De façon équivalente :
> $$f(x)=f(a)+f'(a)(x-a)+o(x-a)\quad (x\to a).$$

> **En clair.** Près de $a$, $f$ est bien approchée par une fonction affine (sa tangente), avec une erreur négligeable devant la distance à $a$. La dérivée est la pente de cette meilleure approximation affine.

> **Proposition (règles de calcul).** Si $f$ est dérivable en $a$, elle est continue en $a$. Si $f,g$ sont dérivables en $a$ : $(f+g)'(a)=f'(a)+g'(a)$, $(fg)'(a)=f'(a)g(a)+f(a)g'(a)$, et si $g(a)\neq0$, $\left(\frac fg\right)'(a)=\frac{f'(a)g(a)-f(a)g'(a)}{g(a)^2}$. Si $f$ est dérivable en $a$ et $g$ dérivable en $f(a)$, $(g\circ f)'(a)=f'(a)\,g'(f(a))$. Si $f$ est continue strictement monotone sur $I$, dérivable en $a$ avec $f'(a)\neq0$, alors $f^{-1}$ est dérivable en $b=f(a)$ et $(f^{-1})'(b)=\frac1{f'(f^{-1}(b))}$.

> **Proposition (extremum local).** Si $f$ admet un extremum local en un point $c$ **intérieur** à $I$ et est dérivable en $c$, alors $f'(c)=0$.

> **En clair.** Au sommet d'une bosse, la tangente est horizontale. Au bord de l'intervalle, c'est faux : $x\mapsto x$ sur $[0,1]$ est maximale en $1$ avec $f'(1)=1$.

> **Théorème (Rolle).** Soient $a<b$ et $f:[a,b]\to\mathbb R$ continue sur $[a,b]$, dérivable sur $]a,b[$, avec $f(a)=f(b)$. Alors $\exists c\in\,]a,b[,\ f'(c)=0$.

> **Théorème (égalité des accroissements finis).** Soient $a<b$ et $f$ continue sur $[a,b]$, dérivable sur $]a,b[$. Alors $\exists c\in\,]a,b[,\ f(b)-f(a)=f'(c)(b-a)$.

> **En clair.** Il existe un instant où la vitesse instantanée égale la vitesse moyenne. Géométriquement : une tangente parallèle à la corde.

> **Théorème (inégalité des accroissements finis).** Si $f$ est continue sur $I$, dérivable sur l'intérieur de $I$, et $\exists M\ge0,\ \forall x\in\mathring I,\ |f'(x)|\le M$, alors $\forall(x,y)\in I^2,\ |f(x)-f(y)|\le M|x-y|$.

> **Corollaire.** Sur un **intervalle** $I$, pour $f$ dérivable : $f'\ge0$ sur $I\iff f$ croissante sur $I$ ; $f'=0$ sur $I\iff f$ constante sur $I$.

> **Attention.** L'hypothèse « intervalle » est indispensable : sur $\mathbb R^*$, la fonction valant $0$ sur $]-\infty,0[$ et $1$ sur $]0,+\infty[$ a une dérivée nulle sans être constante.

> **Théorème (limite de la dérivée).** Soit $a\in I$ et $f$ continue sur $I$, dérivable sur $I\setminus\{a\}$. Si $f'(x)\xrightarrow[x\to a]{}\ell\in\mathbb R$, alors $f$ est dérivable en $a$ et $f'(a)=\ell$.

> **Théorème (Darboux).** Si $f$ est dérivable sur $I$, alors $f'(I)$ est un intervalle (même si $f'$ n'est pas continue).

> **Attention.** Rolle est faux pour les fonctions à valeurs complexes : $f(t)=e^{it}$ sur $[0,2\pi]$ vérifie $f(0)=f(2\pi)$ mais $|f'(t)|=1$. L'**inégalité** des accroissements finis reste vraie.

@demo Théorème de Rolle
@enonce
Démontrer le théorème de Rolle.
@etape
$f$ est continue sur le segment $[a,b]$ : elle atteint un maximum $M$ et un minimum $m$. Si $m=M$, $f$ est constante et $f'(c)=0$ pour tout $c$.
@etape
Sinon, l'un des deux, disons $M$, est différent de $f(a)=f(b)$. Il est atteint en un $c\in\,]a,b[$ (pas aux bornes).
@etape
Pour $x>c$, $\frac{f(x)-f(c)}{x-c}\le0$ ; pour $x<c$, $\ge0$. En passant à la limite, $f'(c)\le0$ et $f'(c)\ge0$, donc $f'(c)=0$.

@demo Accroissements finis
@enonce
Déduire de Rolle l'égalité des accroissements finis.
@etape
On corrige $f$ par une fonction affine pour égaliser les valeurs aux bornes : $g(x)=f(x)-\frac{f(b)-f(a)}{b-a}(x-a)$.
@etape
$g$ est continue sur $[a,b]$, dérivable sur $]a,b[$, et $g(a)=f(a)=g(b)$. Rolle : $g'(c)=0$, soit $f'(c)=\frac{f(b)-f(a)}{b-a}$.

@demo Théorème de la limite de la dérivée
@enonce
Soit $f$ continue sur $[a,b]$, dérivable sur $]a,b]$, avec $f'(x)\to\ell$ quand $x\to a^+$. Montrer que $f$ est dérivable en $a$ et $f'(a)=\ell$.
@etape
Pour $x\in\,]a,b]$, les accroissements finis sur $[a,x]$ donnent $c_x\in\,]a,x[$ avec $\frac{f(x)-f(a)}{x-a}=f'(c_x)$.
@etape
Quand $x\to a^+$, $c_x\to a^+$ (encadrement), donc $f'(c_x)\to\ell$. Le taux d'accroissement tend vers $\ell$.

@q Énoncer le théorème de Rolle.
$f$ continue sur $[a,b]$, dérivable sur $]a,b[$, $f(a)=f(b)$ : il existe $c\in\,]a,b[$ tel que $f'(c)=0$.
@q Rolle est-il vrai pour une fonction à valeurs complexes ?
Non : $e^{it}$ sur $[0,2\pi]$ a une dérivée qui ne s'annule pas.
@q Si $f'=0$ sur un ouvert, $f$ est-elle constante ?
Seulement sur chaque intervalle (composante connexe) : $f=\mathbb 1_{]0,+\infty[}$ sur $\mathbb R^*$.
@q Que dit le théorème de Darboux ?
Une fonction dérivée vérifie la propriété des valeurs intermédiaires.

@video 9uxqE3Ob_h0
@video qO2HKFvVams
@video XIPkjJQBCho Rolle (Øljen)
@video u3pY1CICkBA accroissements finis (Øljen)
@video oghEDB7cxTI limite de la dérivée (Øljen)
@video xYdISOeUASk dérivée d'une réciproque

@lire bib mathsup/cours/derivee.html | Dérivabilité
@lire hindry 126 | Chapitre 14 : dérivées, accroissements finis
@lire pierron 344 | 35.2 Dérivabilité
@lire pierron 357 | 36.5 Théorème des accroissements finis
@bib analyse/unevariable/derivee

@sous B2.3 | Formules de Taylor, développements limités | heures=2.5
@cours
Soient $I$ un intervalle, $a\in I$, $n\in\mathbb N$ et $f:I\to\mathbb R$. On note $T_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k$ le polynôme de Taylor d'ordre $n$ en $a$.

> **Théorème (Taylor avec reste intégral).** Si $f$ est de classe $C^{n+1}$ sur $I$, alors
> $$\forall x\in I,\quad f(x)=T_n(x)+\int_a^x\frac{(x-t)^n}{n!}f^{(n+1)}(t)\,dt.$$

> **Théorème (inégalité de Taylor-Lagrange).** Si $f$ est de classe $C^{n+1}$ sur $I$ et $\exists M\ge0,\ \forall t\in I,\ |f^{(n+1)}(t)|\le M$, alors
> $$\forall x\in I,\quad |f(x)-T_n(x)|\le M\frac{|x-a|^{n+1}}{(n+1)!}.$$

> **Théorème (Taylor-Young).** Si $f$ est $n$ fois dérivable en $a$ (de classe $C^n$ sur $I$ suffit), alors
> $$f(x)=T_n(x)+o\big((x-a)^n\big)\quad(x\to a).$$

> **En clair.** Trois formules pour trois besoins. Reste intégral : une **égalité exacte**, valable partout, pour démontrer. Taylor-Lagrange : une **majoration chiffrée** de l'erreur, valable sur tout $I$ (approximations numériques, $e=\sum\frac1{k!}$). Taylor-Young : une information **locale** seulement, sans taille d'erreur, pour les limites et les équivalents.

> **Définition (développement limité).** $f$ admet un développement limité à l'ordre $n$ en $a$ s'il existe $(c_0,\dots,c_n)\in\mathbb R^{n+1}$ tels que $f(x)=\sum_{k=0}^nc_k(x-a)^k+o\big((x-a)^n\big)$ quand $x\to a$. Ces coefficients sont alors uniques.

> **Proposition (DL usuels en $0$).** Quand $x\to0$ :
> $$e^x=\sum_{k=0}^n\frac{x^k}{k!}+o(x^n),\qquad \ln(1+x)=\sum_{k=1}^n\frac{(-1)^{k-1}x^k}{k}+o(x^n),\qquad \frac1{1-x}=\sum_{k=0}^nx^k+o(x^n),$$
> $$\cos x=\sum_{k=0}^n\frac{(-1)^kx^{2k}}{(2k)!}+o(x^{2n+1}),\qquad \sin x=\sum_{k=0}^n\frac{(-1)^kx^{2k+1}}{(2k+1)!}+o(x^{2n+2}),$$
> $$(1+x)^\alpha=1+\alpha x+\frac{\alpha(\alpha-1)}{2}x^2+\dots+\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}x^n+o(x^n),\qquad \tan x=x+\frac{x^3}{3}+o(x^3).$$

> **Proposition (opérations).** Les DL se somment, se multiplient (on tronque au bon ordre) et se composent (si $g(x)\to0$). Si $f$ est continue sur $I$ et admet un DL d'ordre $n$ en $a$, toute primitive $F$ de $f$ admet le DL d'ordre $n+1$ obtenu en intégrant terme à terme, avec $F(a)$ comme terme constant. On **ne dérive pas** un DL sans savoir que $f'$ en admet un.

> **En clair.** Un DL, c'est approcher localement une fonction par un polynôme, en contrôlant l'erreur. Usages : limites et équivalents, position d'une courbe par rapport à sa tangente (signe du premier terme après la partie affine), nature de séries via le développement du terme général.

@demo Taylor avec reste intégral
@enonce
Démontrer la formule de Taylor avec reste intégral par récurrence sur $n$.
@etape
$n=0$ : $f(x)=f(a)+\int_a^xf'(t)dt$ (théorème fondamental de l'analyse).
@etape
Supposons la formule au rang $n-1$ pour $f$ de classe $C^{n+1}$. On intègre par parties le reste $\int_a^x\frac{(x-t)^{n-1}}{(n-1)!}f^{(n)}(t)dt$, en intégrant $\frac{(x-t)^{n-1}}{(n-1)!}$ en $-\frac{(x-t)^n}{n!}$.
@etape
On obtient $\left[-\frac{(x-t)^n}{n!}f^{(n)}(t)\right]_a^x+\int_a^x\frac{(x-t)^n}{n!}f^{(n+1)}(t)dt=\frac{(x-a)^n}{n!}f^{(n)}(a)+\int_a^x\frac{(x-t)^n}{n!}f^{(n+1)}(t)dt$ : c'est la formule au rang $n$.

@q Quelle formule de Taylor utiliser pour une majoration globale ? Pour une limite ?
Taylor-Lagrange (ou reste intégral) pour majorer ; Taylor-Young pour un calcul local (limite, équivalent).
@q DL de $\ln(1+x)$ à l'ordre 3 en 0.
$x-\frac{x^2}2+\frac{x^3}3+o(x^3)$.
@q DL de $(1+x)^\alpha$ à l'ordre 2.
$1+\alpha x+\frac{\alpha(\alpha-1)}2x^2+o(x^2)$.
@q Peut-on dériver un développement limité ?
Pas sans hypothèse : on peut toujours l'intégrer ; on peut dériver si l'on sait que $f'$ admet un DL.

@video zEdy7fhFZqo
@video 1jQ1c8UGTgo Taylor : l'idée
@video 12V_tcyeD44 Taylor reste intégral (Øljen)
@video -sOR5CCMu-w
@video yHflvAua-U0
@video W4UGfczL1Ww le formulaire de DL
@video LWKqQjGCuUE

@lire bib mathsup/cours/dls.html | Développements limités
@lire hindry 131 | 14.2 Formule de Taylor
@lire hindry 168 | 19.1 Développements limités
@lire pierron 385 | Chapitre 40 : développements limités
@bib analyse/unevariable/formulestaylor
@bib analyse/unevariable/dl

@sous B2.4 | Convexité | heures=2
@cours
Ici $I$ est un intervalle de $\mathbb R$ et $f:I\to\mathbb R$.

> **Définition.** $f$ est **convexe** sur $I$ si
> $$\forall(x,y)\in I^2,\ \forall t\in[0,1],\quad f\big(tx+(1-t)y\big)\le tf(x)+(1-t)f(y).$$
> $f$ est **concave** si $-f$ est convexe.

> **En clair.** Entre deux points du graphe, la corde est au-dessus du graphe. Le point $tx+(1-t)y$ parcourt $[x,y]$ et $tf(x)+(1-t)f(y)$ est la hauteur correspondante sur la corde.

> **Proposition (inégalité des pentes).** $f$ est convexe sur $I$ si et seulement si, pour tout $a\in I$, la fonction $\tau_a:x\mapsto\frac{f(x)-f(a)}{x-a}$ est croissante sur $I\setminus\{a\}$. De façon équivalente : $\forall x<y<z$ dans $I$, $\frac{f(y)-f(x)}{y-x}\le\frac{f(z)-f(x)}{z-x}\le\frac{f(z)-f(y)}{z-y}$.

> **En clair.** Pour une fonction convexe, les pentes augmentent quand on avance. C'est l'outil de base de presque toutes les preuves sur les fonctions convexes.

> **Proposition.** Si $f$ est convexe sur un intervalle **ouvert** $I$, alors $f$ est continue sur $I$, et admet en tout point une dérivée à gauche et une dérivée à droite, avec $f'_g\le f'_d$.

> **Théorème (caractérisations).** Si $f$ est dérivable sur $I$ : $f$ convexe $\iff f'$ croissante sur $I$ $\iff\forall(a,x)\in I^2,\ f(x)\ge f(a)+f'(a)(x-a)$. Si $f$ est deux fois dérivable sur $I$ : $f$ convexe $\iff\forall x\in I,\ f''(x)\ge0$.

> **En clair.** Trois façons de voir la même chose : la corde au-dessus du graphe, les pentes qui croissent, le graphe au-dessus de chacune de ses tangentes.

> **Théorème (inégalité de Jensen).** Si $f$ est convexe sur $I$, $n\ge1$, $(x_1,\dots,x_n)\in I^n$ et $(\lambda_1,\dots,\lambda_n)\in\mathbb R_+^n$ avec $\sum_{i=1}^n\lambda_i=1$, alors
> $$f\left(\sum_{i=1}^n\lambda_ix_i\right)\le\sum_{i=1}^n\lambda_if(x_i).$$

> **En clair.** « L'image de la moyenne est plus petite que la moyenne des images. » Avec $f=-\ln$ (convexe) et $\lambda_i=\frac1n$, on obtient l'inégalité arithmético-géométrique : $\forall x_i>0,\ \sqrt[n]{x_1\cdots x_n}\le\frac{x_1+\dots+x_n}{n}$. Autres applications : Hölder, Minkowski, $\forall x\in\left[0,\frac\pi2\right],\ \sin x\ge\frac2\pi x$ (concavité de $\sin$ : le graphe est au-dessus de la corde).

@demo Inégalité de Jensen
@enonce
Démontrer l'inégalité de Jensen par récurrence sur $n$.
@etape
$n=1$ : évident ; $n=2$ : c'est la définition. Supposons-la vraie au rang $n$, et soient $\lambda_1,\dots,\lambda_{n+1}\ge0$ de somme $1$. Si $\lambda_{n+1}=1$, rien à faire. Sinon, posons $\mu=1-\lambda_{n+1}>0$.
@etape
$\sum_{i\le n+1}\lambda_ix_i=\mu y+\lambda_{n+1}x_{n+1}$ avec $y=\sum_{i\le n}\frac{\lambda_i}\mu x_i\in I$ (barycentre à coefficients positifs de somme $1$).
@etape
Par convexité, $f(\mu y+\lambda_{n+1}x_{n+1})\le\mu f(y)+\lambda_{n+1}f(x_{n+1})$, et par hypothèse de récurrence $f(y)\le\sum_{i\le n}\frac{\lambda_i}\mu f(x_i)$. On combine.

@demo Inégalité arithmético-géométrique
@enonce
Montrer que pour $x_1,\dots,x_n>0$ : $(x_1\cdots x_n)^{1/n}\le\frac{x_1+\dots+x_n}n$.
@etape
$\ln$ est concave ($\ln''=-1/x^2<0$), donc $-\ln$ est convexe. Jensen avec $\lambda_i=\frac1n$ : $\ln\left(\frac1n\sum x_i\right)\ge\frac1n\sum\ln x_i=\ln\left((x_1\cdots x_n)^{1/n}\right)$.
@etape
On conclut par croissance de l'exponentielle.

@q Définir une fonction convexe.
$f(tx+(1-t)y)\le tf(x)+(1-t)f(y)$ pour tous $x,y\in I$ et $t\in[0,1]$.
@q Caractériser la convexité d'une fonction dérivable.
$f'$ croissante, ou encore : la courbe est au-dessus de ses tangentes.
@q Une fonction convexe sur $[0,1]$ est-elle continue ?
Sur $]0,1[$ oui, pas forcément aux bornes (exemple : $0$ sur $]0,1]$ et $1$ en $0$).
@q Que dire d'une fonction à la fois convexe et concave ?
Elle est affine (Mégy 10.8).

@video ffyTqLmImy4
@video mO4jxjJ6IRU
@video BDPcEXu852I convexité et tangentes (Øljen)
@megy 10@1
@best C5:*
@best C4:Le théorème des valeurs intermédiaires
@best C4:Autour des valeurs intermédiaires
@best C4:Les fonctions mid-convexes
@lb lecon:228
@lb lecon:229
@lb dev:Méthode de Newton

@lire bib mathsup/cours/derivee.html | Dérivabilité
@lire pierron 363 | Chapitre 37 : convexité
@bib analyse/unevariable/convexe

@chapitre B3 | Intégrale de Riemann et intégrales généralisées | phase=1 | heures=7
@intro
L'intégrale de Riemann (fonctions continues par morceaux sur un segment), puis les intégrales sur un intervalle quelconque. L'intégrale de Lebesgue (B7) prendra le relais pour les théorèmes d'interversion.

@sous B3.1 | Intégrale sur un segment | heures=3
@cours
Soient $a<b$ deux réels.

> **Définition (fonctions en escalier et continues par morceaux).** $\varphi:[a,b]\to\mathbb R$ est **en escalier** s'il existe une subdivision $a=x_0<x_1<\dots<x_n=b$ telle que $\varphi$ soit constante, égale à $c_i$, sur chaque $]x_{i-1},x_i[$ ; on pose $\int_a^b\varphi=\sum_{i=1}^nc_i(x_i-x_{i-1})$. $f:[a,b]\to\mathbb R$ est **continue par morceaux** s'il existe une subdivision telle que $f$ soit continue sur chaque $]x_{i-1},x_i[$ et admette des limites finies aux bornes de chacun de ces intervalles.

> **Théorème (approximation).** Si $f$ est continue par morceaux sur $[a,b]$, alors $\forall\varepsilon>0,\ \exists\varphi,\psi$ en escalier, $\varphi\le f\le\psi$ et $\psi-\varphi\le\varepsilon$. On définit alors $\int_a^bf=\sup\left\{\int_a^b\varphi\ :\ \varphi\text{ en escalier},\ \varphi\le f\right\}=\inf\left\{\int_a^b\psi\ :\ \psi\text{ en escalier},\ \psi\ge f\right\}$.

> **En clair.** L'intégrale est l'aire algébrique sous la courbe. On l'obtient en coinçant $f$ entre deux fonctions en escalier (des sommes de rectangles), aussi proches qu'on veut.

> **Proposition (propriétés).** Pour $f,g$ continues par morceaux sur $[a,b]$ et $\lambda\in\mathbb R$ :
> - linéarité : $\int_a^b(f+\lambda g)=\int_a^bf+\lambda\int_a^bg$ ;
> - positivité : $f\ge0\Rightarrow\int_a^bf\ge0$, d'où la croissance : $f\le g\Rightarrow\int_a^bf\le\int_a^bg$ ;
> - Chasles : $\forall c\in[a,b],\ \int_a^bf=\int_a^cf+\int_c^bf$ ;
> - inégalité triangulaire : $\left|\int_a^bf\right|\le\int_a^b|f|$ ;
> - si $f$ est **continue**, $f\ge0$ et $\int_a^bf=0$, alors $\forall x\in[a,b],\ f(x)=0$.

> **En clair.** Le dernier point est faux pour une fonction continue par morceaux (changer une valeur ne change pas l'intégrale). La continuité empêche une valeur strictement positive d'être « isolée » : elle donnerait un petit rectangle d'aire $>0$.

> **Théorème (sommes de Riemann).** Si $f$ est continue par morceaux sur $[a,b]$, alors
> $$\frac{b-a}{n}\sum_{k=0}^{n-1}f\left(a+k\frac{b-a}{n}\right)\xrightarrow[n\to+\infty]{}\int_a^bf(t)\,dt.$$
> Si $f$ est $k$-lipschitzienne, l'erreur est majorée par $\frac{k(b-a)^2}{2n}$.

> **Théorème (fondamental de l'analyse).** Soient $I$ un intervalle, $f:I\to\mathbb R$ **continue** et $a\in I$. Alors $F:x\mapsto\int_a^xf(t)\,dt$ est de classe $C^1$ sur $I$, $F'=f$, et $F$ est l'unique primitive de $f$ sur $I$ qui s'annule en $a$. En conséquence, pour toute primitive $G$ de $f$ : $\int_a^bf=G(b)-G(a)$.

> **En clair.** Intégrer et dériver sont des opérations inverses. La variation de l'aire quand on avance de $h$ est à peu près $f(x)\,h$ : c'est pourquoi $F'(x)=f(x)$.

> **Proposition (outils de calcul).** Intégration par parties : si $u,v$ sont $C^1$ sur $[a,b]$, $\int_a^bu'v=[uv]_a^b-\int_a^buv'$. Changement de variable : si $\varphi:[\alpha,\beta]\to I$ est $C^1$ et $f$ continue sur $I$, $\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,dt=\int_{\varphi(\alpha)}^{\varphi(\beta)}f(x)\,dx$.

> **Théorème (Cauchy-Schwarz).** Pour $f,g$ continues par morceaux sur $[a,b]$ : $\left(\int_a^bfg\right)^2\le\int_a^bf^2\int_a^bg^2$.

@demo Théorème fondamental de l'analyse
@enonce
Soit $f$ continue sur $I$, $a\in I$ et $F(x)=\int_a^xf(t)\,dt$. Montrer que $F$ est dérivable et $F'=f$.
@etape
Soit $x_0\in I$ et $h\ne0$ tel que $x_0+h\in I$. Par Chasles : $\frac{F(x_0+h)-F(x_0)}h-f(x_0)=\frac1h\int_{x_0}^{x_0+h}\big(f(t)-f(x_0)\big)dt$.
@etape
Soit $\varepsilon>0$ ; par continuité en $x_0$, il existe $\eta$ tel que $|t-x_0|\le\eta\Rightarrow|f(t)-f(x_0)|\le\varepsilon$.
@etape
Pour $0<|h|\le\eta$, la valeur absolue de l'expression est $\le\frac1{|h|}\cdot|h|\varepsilon=\varepsilon$. Donc le taux d'accroissement tend vers $f(x_0)$.

@demo Fonction continue positive d'intégrale nulle
@enonce
Montrer que si $f$ est continue, positive sur $[a,b]$ ($a<b$) et $\int_a^bf=0$, alors $f=0$.
@etape
Par l'absurde, $f(x_0)>0$ en un point. Par continuité, $f\ge\frac{f(x_0)}2$ sur un intervalle $[c,d]\subset[a,b]$ avec $c<d$ contenant $x_0$.
@etape
Par positivité et Chasles, $\int_a^bf\ge\int_c^df\ge(d-c)\frac{f(x_0)}2>0$ : contradiction.

@demo Inégalité de Cauchy-Schwarz pour les intégrales
@enonce
Montrer que $\left(\int_a^bfg\right)^2\le\int_a^bf^2\int_a^bg^2$ pour $f,g$ continues.
@etape
Pour tout $\lambda\in\mathbb R$, $P(\lambda)=\int_a^b(f+\lambda g)^2=\int f^2+2\lambda\int fg+\lambda^2\int g^2\ge0$.
@etape
Si $\int g^2>0$, ce trinôme en $\lambda$ est positif, donc son discriminant est négatif : $4\left(\int fg\right)^2-4\int f^2\int g^2\le0$.
@etape
Si $\int g^2=0$, alors $g=0$ (continue positive d'intégrale nulle) et l'inégalité est triviale.

@q Énoncer le théorème fondamental de l'analyse.
Si $f$ est continue sur $I$, $x\mapsto\int_a^xf$ est l'unique primitive de $f$ nulle en $a$.
@q Que vaut $\lim\frac1n\sum_{k=1}^n f(k/n)$ pour $f$ continue sur $[0,1]$ ?
$\int_0^1f$ (somme de Riemann).
@q Une fonction positive d'intégrale nulle est-elle nulle ?
Si elle est continue, oui. Sinon non (une fonction nulle sauf en un point).
@q Énoncer Cauchy-Schwarz pour les intégrales.
$\left|\int fg\right|\le\sqrt{\int f^2}\sqrt{\int g^2}$.

@video d5xN5KfiyB4
@video xLEIKgF5EQ0
@video pudZNbXEpRc
@video RftTWACh_IY
@video _bTbQFLOZ4Q théorème fondamental (Øljen)
@video R6ge0QBu3Nk sommes de Riemann
@video QZx1bxeQXX0 intégration par parties (Øljen)
@video 0AVLW1bTpLw Cauchy-Schwarz (Øljen)

@lire bib mathsup/cours/integration.html | Intégration sur un segment
@lire bib mathsup/cours/integration-derivee.html | Intégrales et primitives
@lire bib mathsup/cours/primitives.html | Calcul de primitives
@lire hindry 136 | Chapitre 15 : intégration
@lire pierron 371 | Chapitre 39 : intégrale de Riemann
@lire pierron 393 | Chapitre 41 : primitives
@exo pierron 377 | Limite de la somme Σ 1/(n+p) (somme de Riemann)
@bib analyse/integration/integration-cauchy
@bib analyse/integration/integration-calcul
@bib analyse/integration/integration-calcul-approche

@sous B3.2 | Intégrales généralisées | heures=2.5
@cours
Soient $a\in\mathbb R$, $b\in\mathbb R\cup\{+\infty\}$ avec $a<b$.

> **Définition.** Soit $f:[a,b[\to\mathbb R$ continue par morceaux (sur tout segment de $[a,b[$). L'intégrale $\int_a^bf$ **converge** si $x\mapsto\int_a^xf(t)\,dt$ admet une limite finie quand $x\to b^-$ ; on pose alors $\int_a^bf=\lim_{x\to b^-}\int_a^xf$. Même définition à la borne de gauche ; sur $]a,b[$, on coupe en un point $c$ et on demande la convergence des deux morceaux.

> **En clair.** Une intégrale « impropre » est une limite d'intégrales ordinaires. L'aire d'une région infinie (en longueur ou en hauteur) peut être finie, à condition que $f$ décroisse assez vite.

> **Proposition (intégrales de référence).** Pour $\alpha\in\mathbb R$ et $\lambda\in\mathbb R$ :
> $$\int_1^{+\infty}\frac{dt}{t^\alpha}\text{ converge}\iff\alpha>1,\qquad \int_0^1\frac{dt}{t^\alpha}\text{ converge}\iff\alpha<1,\qquad \int_0^{+\infty}e^{-\lambda t}\,dt\text{ converge}\iff\lambda>0.$$

> **En clair.** À l'infini, il faut décroître **plus vite** que $\frac1t$ ; près de $0$, il faut exploser **moins vite** que $\frac1t$. La fonction $\frac1t$ elle-même est à la frontière, des deux côtés.

> **Théorème (comparaison, fonctions positives).** Soient $f,g:[a,b[\to\mathbb R_+$ continues par morceaux. Si $f\le g$ au voisinage de $b$, ou si $f=O(g)$ en $b$ : $\int_a^bg$ converge $\Rightarrow\int_a^bf$ converge. Si $f\sim g$ en $b$, les deux intégrales sont de même nature.

> **Définition et théorème (intégrabilité).** $f$ est **intégrable** sur $[a,b[$ si $\int_a^b|f|$ converge. Si $f$ est intégrable, alors $\int_a^bf$ converge et $\left|\int_a^bf\right|\le\int_a^b|f|$.

> **Attention.** $\int_0^{+\infty}f$ convergente n'implique pas $f(t)\to0$ quand $t\to+\infty$ : des pics triangulaires de hauteur $1$ et de largeur $\frac1{n^2}$ centrés en chaque entier $n$ donnent une aire totale finie. Et $\int_0^{+\infty}\frac{\sin t}{t}\,dt$ converge sans que $\frac{\sin t}t$ soit intégrable.

> **Méthode (IPP et changement de variable).** On les fait sur un segment $[a,x]$, puis on fait tendre $x\to b$ en vérifiant que le crochet a une limite finie. Un changement de variable $C^1$ **strictement monotone** et bijectif $]\alpha,\beta[\to]a,b[$ conserve la nature et la valeur de l'intégrale.

> **Proposition (deux exemples à connaître).** La fonction $\Gamma(x)=\int_0^{+\infty}t^{x-1}e^{-t}\,dt$ est définie pour $x>0$, et vérifie $\Gamma(x+1)=x\Gamma(x)$, d'où $\forall n\in\mathbb N,\ \Gamma(n+1)=n!$. L'intégrale de Gauss vaut $\int_{-\infty}^{+\infty}e^{-t^2}\,dt=\sqrt\pi$.

@demo L'intégrale de Dirichlet converge
@enonce
Montrer que $\int_1^{+\infty}\frac{\sin t}t\,dt$ converge, mais que $\int_1^{+\infty}\frac{|\sin t|}t\,dt$ diverge.
@etape
Intégration par parties sur $[1,x]$ : $\int_1^x\frac{\sin t}tdt=\left[-\frac{\cos t}t\right]_1^x-\int_1^x\frac{\cos t}{t^2}dt$.
@etape
Le crochet a une limite ($\cos1$). Et $\left|\frac{\cos t}{t^2}\right|\le\frac1{t^2}$, intégrable sur $[1,+\infty[$ : la dernière intégrale converge absolument. Donc l'intégrale converge.
@etape
Divergence de la valeur absolue : $|\sin t|\ge\sin^2t=\frac{1-\cos2t}2$, donc $\frac{|\sin t|}t\ge\frac1{2t}-\frac{\cos2t}{2t}$. Le second terme a une intégrale convergente (même IPP), le premier diverge : la somme diverge.

@demo $\Gamma(n+1)=n!$
@enonce
Montrer que $\Gamma(x)=\int_0^{+\infty}t^{x-1}e^{-t}dt$ converge pour $x>0$ et que $\Gamma(x+1)=x\Gamma(x)$.
@etape
En $0$ : $t^{x-1}e^{-t}\sim t^{x-1}$, intégrable ssi $x-1>-1$, soit $x>0$. En $+\infty$ : $t^{x-1}e^{-t}=o(1/t^2)$ par croissances comparées, intégrable.
@etape
IPP sur $[\varepsilon,A]$ : $\int_\varepsilon^At^xe^{-t}dt=[-t^xe^{-t}]_\varepsilon^A+x\int_\varepsilon^At^{x-1}e^{-t}dt$. Le crochet tend vers $0$ quand $\varepsilon\to0$, $A\to+\infty$ (car $x>0$).
@etape
D'où $\Gamma(x+1)=x\Gamma(x)$, puis avec $\Gamma(1)=1$, par récurrence $\Gamma(n+1)=n!$.

@q Pour quels $\alpha$ $\int_0^1t^{-\alpha}dt$ converge-t-elle ? Et $\int_1^{+\infty}$ ?
En $0$ : $\alpha<1$. En $+\infty$ : $\alpha>1$.
@q Une fonction dont l'intégrale converge sur $[0,+\infty[$ tend-elle vers $0$ ?
Non (fonctions à pics) ; c'est vrai si elle est de plus uniformément continue.
@q Que vaut $\int_{-\infty}^{+\infty}e^{-t^2}dt$ ?
$\sqrt\pi$.
@q Que vaut $\Gamma(1/2)$ ?
$\sqrt\pi$ (changement de variable $t=u^2$ et intégrale de Gauss).

@video neIGPipnfuA
@video 3iiHZlU7Y0Y
@video Nj_slllCStI
@video YmJj9uIkC78
@video vHFNCMPVgDk
@video Ez55yeGLqrA
@megy 10@2
@best C6:*
@lb lecon:236
@lb dev:Formule des compléments

@lire bib mathspe/cours/integralesimpropres.html | Intégrales généralisées et fonctions intégrables
@lire hindry 163 | Chapitre 18 : intégrales impropres
@bib analyse/integration/integralesimpropres

@chapitre P1 | Probabilités : les bases | phase=1 | heures=8
@intro
Votre point fort : vous connaissez les statistiques. Il s'agit ici de reprendre les probabilités **avec les démonstrations** : espaces probabilisés, conditionnement, variables discrètes, espérance, inégalités. La théorie générale (mesure, densités, convergences, TCL) viendra en P2.

@sous P1.1 | Espaces probabilisés, conditionnement, indépendance | heures=3
@cours
> **Définition (espace probabilisé).** Soit $\Omega$ un ensemble. Une **tribu** sur $\Omega$ est une partie $\mathcal A\subset\mathcal P(\Omega)$ telle que : (i) $\Omega\in\mathcal A$ ; (ii) $\forall A\in\mathcal A,\ \overline A=\Omega\setminus A\in\mathcal A$ ; (iii) pour toute suite $(A_n)\in\mathcal A^{\mathbb N}$, $\bigcup_{n\in\mathbb N}A_n\in\mathcal A$. Une **probabilité** sur $(\Omega,\mathcal A)$ est une application $P:\mathcal A\to[0,1]$ telle que $P(\Omega)=1$ et, pour toute suite $(A_n)$ d'événements **deux à deux disjoints**,
> $$P\left(\bigcup_{n\in\mathbb N}A_n\right)=\sum_{n=0}^{+\infty}P(A_n)\qquad(\sigma\text{-additivité}).$$

> **En clair.** $\Omega$ contient toutes les issues possibles ; $\mathcal A$ contient les événements dont on a le droit de calculer la probabilité ; $P$ attribue à chacun une « masse » entre $0$ et $1$, de façon additive. La tribu est stable par les opérations dénombrables parce qu'on veut parler d'événements comme « il finit par arriver $6$ ».

> **Proposition (conséquences).** Pour $A,B\in\mathcal A$ et $(A_n)\in\mathcal A^{\mathbb N}$ : $P(\overline A)=1-P(A)$ ; $A\subset B\Rightarrow P(A)\le P(B)$ ; $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ ; $P\left(\bigcup_nA_n\right)\le\sum_nP(A_n)$.

> **Théorème (continuité monotone).** Si $(A_n)$ est croissante pour l'inclusion, $P\left(\bigcup_nA_n\right)=\lim_{n\to+\infty}P(A_n)$. Si $(A_n)$ est décroissante, $P\left(\bigcap_nA_n\right)=\lim_{n\to+\infty}P(A_n)$.

> **Définition (probabilité conditionnelle).** Si $B\in\mathcal A$ et $P(B)>0$, pour tout $A\in\mathcal A$, $P(A\mid B)=\frac{P(A\cap B)}{P(B)}$. L'application $P(\cdot\mid B)$ est une probabilité sur $(\Omega,\mathcal A)$.

> **En clair.** Savoir que $B$ est réalisé, c'est restreindre l'univers à $B$ et renormaliser pour que la masse totale vaille encore $1$.

> **Théorème (trois formules).**
> - Probabilités composées : si $P(A_1\cap\dots\cap A_{n-1})>0$, $P(A_1\cap\dots\cap A_n)=P(A_1)\,P(A_2\mid A_1)\cdots P(A_n\mid A_1\cap\dots\cap A_{n-1})$.
> - Probabilités totales : si $(B_i)_{i\in I}$ ($I$ fini ou dénombrable) est un système complet d'événements avec $P(B_i)>0$, alors $\forall A\in\mathcal A,\ P(A)=\sum_{i\in I}P(A\mid B_i)P(B_i)$.
> - Bayes : sous les mêmes hypothèses, si $P(A)>0$, $\forall j\in I,\ P(B_j\mid A)=\dfrac{P(A\mid B_j)P(B_j)}{\sum_{i\in I}P(A\mid B_i)P(B_i)}$.

> **En clair.** Composées : on suit un arbre branche par branche en multipliant. Totales : on découpe selon les causes possibles. Bayes : on remonte de l'effet observé $A$ vers la cause $B_j$.

> **Définition (indépendance).** $A,B\in\mathcal A$ sont indépendants si $P(A\cap B)=P(A)P(B)$. Une famille $(A_i)_{i\in I}$ est **mutuellement indépendante** si pour toute partie **finie** $J\subset I$, $P\left(\bigcap_{i\in J}A_i\right)=\prod_{i\in J}P(A_i)$.

> **Attention.** L'indépendance deux à deux n'implique pas l'indépendance mutuelle. Deux pièces équilibrées, $A$ : « la première donne pile », $B$ : « la seconde donne pile », $C$ : « les deux donnent le même résultat ». Elles sont deux à deux indépendantes, mais $P(A\cap B\cap C)=\frac14\neq\frac18$.

> **Théorème (Borel-Cantelli, premier lemme).** Soit $(A_n)\in\mathcal A^{\mathbb N}$. Si $\sum_nP(A_n)<+\infty$, alors $P\left(\limsup_nA_n\right)=0$, où $\limsup_nA_n=\bigcap_{n\in\mathbb N}\bigcup_{k\ge n}A_k$.

> **En clair.** $\limsup A_n$ est l'événement « une infinité des $A_n$ se réalisent ». Si les probabilités sont sommables, presque sûrement seuls un nombre fini des $A_n$ se produisent.

@demo Continuité croissante
@enonce
Soit $(A_n)$ une suite croissante d'événements. Montrer que $P\left(\bigcup_nA_n\right)=\lim P(A_n)$.
@etape
On rend les événements disjoints : $B_0=A_0$, $B_n=A_n\setminus A_{n-1}$. Les $B_n$ sont deux à deux disjoints, $\bigsqcup_{k\le n}B_k=A_n$ et $\bigsqcup_nB_n=\bigcup_nA_n$.
@etape
Par $\sigma$-additivité, $P\left(\bigcup A_n\right)=\sum_{k=0}^\infty P(B_k)=\lim_n\sum_{k\le n}P(B_k)=\lim_nP(A_n)$.

@demo Premier lemme de Borel-Cantelli
@enonce
Montrer que si $\sum P(A_n)<+\infty$, alors $P\left(\bigcap_N\bigcup_{n\ge N}A_n\right)=0$.
@etape
Notons $C_N=\bigcup_{n\ge N}A_n$ : suite décroissante, et l'événement étudié est $\bigcap_NC_N$. Donc sa probabilité vaut $\lim_NP(C_N)$ (continuité décroissante).
@etape
Par sous-additivité, $P(C_N)\le\sum_{n\ge N}P(A_n)$, reste d'une série convergente, qui tend vers $0$.

@demo Formule de Bayes
@enonce
Démontrer la formule de Bayes, puis l'appliquer : une maladie touche 1 % de la population ; un test détecte 99 % des malades et donne 2 % de faux positifs. Quelle est la probabilité d'être malade si le test est positif ?
@etape
$P(B_j\mid A)=\frac{P(A\cap B_j)}{P(A)}=\frac{P(A\mid B_j)P(B_j)}{P(A)}$, et $P(A)=\sum_iP(A\mid B_i)P(B_i)$ par la formule des probabilités totales.
@etape
Avec $M$ (malade) et $T$ (test positif) : $P(M\mid T)=\frac{0{,}99\times0{,}01}{0{,}99\times0{,}01+0{,}02\times0{,}99}=\frac{0{,}0099}{0{,}0099+0{,}0198}=\frac13$.
@etape
Seulement un tiers : la maladie est rare, et les faux positifs, nombreux en valeur absolue, dominent.

@q Définir une tribu.
Une partie de $\mathcal P(\Omega)$ qui contient $\Omega$, stable par complémentaire et par réunion dénombrable.
@q Énoncer la formule des probabilités totales.
Pour un système complet $(B_i)$ : $P(A)=\sum_iP(A\mid B_i)P(B_i)$ (avec $P(B_i)>0$).
@q L'indépendance deux à deux implique-t-elle l'indépendance mutuelle ?
Non : deux pièces, $A$ « pile à la 1re », $B$ « pile à la 2e », $C$ « résultats égaux ».
@q Énoncer le premier lemme de Borel-Cantelli.
Si $\sum P(A_n)<\infty$, presque sûrement seul un nombre fini des $A_n$ est réalisé.

@video OhYJrpmEfS4
@video jlBDx0eQ9dA
@video 8JFN-xWwtPw
@video li59wRIfCRE
@video Zla0kp9r1X4
@video SGC0tyN_oPQ indépendance et Borel-Cantelli (Alpha Math Agreg)
@video qqRq86e_jw8 une intersection de tribus est une tribu
@video 2kbOkEkDfUQ

@bib proba/espaceproba2-fini
@bib proba/espaceproba4-independance
@bib proba/espaceproba
@bib proba/espaceproba-3infini

@lire bib mathsup/cours/espaceproba.html | Probabilités sur un univers fini
@lire bib mathspe/cours/espacesproba.html | Espaces probabilisés dénombrables

@sous P1.2 | Variables discrètes, espérance, variance | heures=3
@cours
Soit $(\Omega,\mathcal A,P)$ un espace probabilisé.

> **Définition.** Une **variable aléatoire discrète** est une application $X:\Omega\to E$ telle que $X(\Omega)$ est fini ou dénombrable et $\forall x\in X(\Omega),\ \{X=x\}=X^{-1}(\{x\})\in\mathcal A$. Sa **loi** est la donnée de la famille $\big(P(X=x)\big)_{x\in X(\Omega)}$, qui est positive et de somme $1$.

> **En clair.** Une variable aléatoire est une quantité numérique qui dépend du hasard. On oublie souvent $\Omega$ : seule compte la loi, c'est-à-dire « quelle valeur avec quelle probabilité ».

> **Définition (espérance) et théorème de transfert.** Si $X$ est réelle discrète, $X$ admet une espérance si $\sum_{x\in X(\Omega)}|x|\,P(X=x)<+\infty$, et alors $E(X)=\sum_{x\in X(\Omega)}x\,P(X=x)$. Pour $f:X(\Omega)\to\mathbb R$, $f(X)$ admet une espérance si et seulement si $\sum_x|f(x)|P(X=x)<+\infty$, et alors $E(f(X))=\sum_{x\in X(\Omega)}f(x)\,P(X=x)$.

> **En clair.** L'espérance est la moyenne des valeurs pondérée par leurs probabilités : le centre de gravité de la loi. On exige l'absolue convergence pour que l'ordre de sommation n'ait pas d'importance. Le transfert dispense de calculer la loi de $f(X)$.

> **Proposition.** Si $X,Y$ admettent une espérance et $(a,b)\in\mathbb R^2$ : $E(aX+bY)=aE(X)+bE(Y)$ ; $X\le Y\Rightarrow E(X)\le E(Y)$.

> **Définition (variance).** Si $E(X^2)<+\infty$, $V(X)=E\big((X-E(X))^2\big)=E(X^2)-E(X)^2$ et $\sigma(X)=\sqrt{V(X)}$. Pour $(a,b)\in\mathbb R^2$, $V(aX+b)=a^2V(X)$. Pour $X,Y$ de carré intégrable, $\operatorname{Cov}(X,Y)=E\big((X-EX)(Y-EY)\big)$ et $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$.

> **En clair.** La variance mesure la dispersion autour de la moyenne : c'est l'écart quadratique moyen. L'écart-type la remet dans l'unité de $X$.

> **Théorème (indépendance).** Si $X$ et $Y$ sont indépendantes (c'est-à-dire $\forall(x,y),\ P(X=x,Y=y)=P(X=x)P(Y=y)$) et admettent une espérance, alors $XY$ admet une espérance et $E(XY)=E(X)E(Y)$. Si elles sont de carré intégrable, $\operatorname{Cov}(X,Y)=0$ et $V(X+Y)=V(X)+V(Y)$.

> **Proposition (lois usuelles).**
>
> | Loi | $X(\Omega)$ | $P(X=k)$ | $E(X)$ | $V(X)$ |
> |---|---|---|---|---|
> | Bernoulli $\mathcal B(p)$ | $\{0,1\}$ | $P(X=1)=p$ | $p$ | $p(1-p)$ |
> | Binomiale $\mathcal B(n,p)$ | $[\![0,n]\!]$ | $\binom nkp^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
> | Géométrique $\mathcal G(p)$ | $\mathbb N^*$ | $(1-p)^{k-1}p$ | $\frac1p$ | $\frac{1-p}{p^2}$ |
> | Poisson $\mathcal P(\lambda)$ | $\mathbb N$ | $e^{-\lambda}\frac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ |

> **En clair.** Binomiale : nombre de succès en $n$ essais indépendants. Géométrique : rang du premier succès. Poisson : nombre d'événements rares sur une période (limite de $\mathcal B(n,\frac\lambda n)$).

> **Définition et théorème (fonction génératrice).** Si $X(\Omega)\subset\mathbb N$, $G_X(t)=E(t^X)=\sum_{n=0}^{+\infty}P(X=n)t^n$ est une série entière de rayon $R\ge1$. Elle caractérise la loi : $P(X=n)=\frac{G_X^{(n)}(0)}{n!}$. $X$ admet une espérance si et seulement si $G_X$ est dérivable (à gauche) en $1$, et alors $E(X)=G_X'(1)$. Si $X,Y$ sont indépendantes, $G_{X+Y}=G_XG_Y$.

> **En clair.** On range toute la loi dans une seule fonction. Additionner des variables indépendantes revient à multiplier leurs fonctions génératrices : c'est souvent la façon la plus rapide de trouver la loi d'une somme.

> **Proposition (absence de mémoire).** Si $X\sim\mathcal G(p)$, alors $\forall(n,k)\in\mathbb N^2,\ P(X>n+k\mid X>n)=P(X>k)$. Réciproquement, c'est la seule loi sur $\mathbb N^*$ (avec $P(X>n)>0$ pour tout $n$) ayant cette propriété.

@demo Espérance et variance de la loi binomiale
@enonce
Calculer $E(X)$ et $V(X)$ pour $X\sim\mathcal B(n,p)$, sans calcul de somme.
@etape
$X$ a la loi de $X_1+\dots+X_n$, où les $X_i$ sont des Bernoulli $\mathcal B(p)$ indépendantes (nombre de succès dans $n$ épreuves indépendantes).
@etape
Linéarité : $E(X)=\sum E(X_i)=np$. Indépendance : $V(X)=\sum V(X_i)=np(1-p)$, avec $V(X_i)=E(X_i^2)-p^2=p-p^2$.

@demo Somme de deux Poisson indépendantes
@enonce
Soient $X\sim\mathcal P(\lambda)$ et $Y\sim\mathcal P(\mu)$ indépendantes. Montrer que $X+Y\sim\mathcal P(\lambda+\mu)$.
@etape
$G_X(t)=\sum_ne^{-\lambda}\frac{\lambda^n}{n!}t^n=e^{\lambda(t-1)}$, de même $G_Y(t)=e^{\mu(t-1)}$.
@etape
Par indépendance, $G_{X+Y}(t)=E(t^Xt^Y)=E(t^X)E(t^Y)=e^{(\lambda+\mu)(t-1)}$.
@etape
C'est la fonction génératrice de $\mathcal P(\lambda+\mu)$ ; la fonction génératrice caractérisant la loi (unicité du développement en série entière), $X+Y\sim\mathcal P(\lambda+\mu)$.

@q Énoncer le théorème de transfert (cas discret).
$E(f(X))=\sum_xf(x)P(X=x)$, sous réserve de convergence absolue.
@q Si $X$ et $Y$ sont indépendantes, que vaut $V(X+Y)$ ?
$V(X)+V(Y)$.
@q Espérance et variance de la loi géométrique de paramètre $p$ ?
$\frac1p$ et $\frac{1-p}{p^2}$.
@q Comment obtenir $E(X)$ à partir de $G_X$ ?
$E(X)=G_X'(1)$ (dérivée à gauche en 1 si le rayon vaut 1).

@video bx6yFFj5nm4
@video Vzeax4CDYdY
@video UGhCQ-uLcoA
@video bADOzGWOBus
@video 1EDsEKi8FT8 cours d'agreg de proba (1/15)
@video eGsrIfJktn0 cours d'agreg de proba (3/15) : espérance
@video Vg6d3uCuP8Q cours d'agreg de proba (4/15) : fonctions génératrices
@video 0UKzAP99R18 binomiale (Øljen)
@video CuOIDWudctk loi géométrique et absence de mémoire (Øljen)

@bib proba/va2-vadiscretefinie
@bib proba/va3-vadiscreteinfinie
@bib proba/vectalea | discrets

@lire bib mathsup/cours/va.html | Variables aléatoires finies
@lire bib mathspe/cours/vadiscrete.html | Variables aléatoires discrètes

@sous P1.3 | Inégalités et loi faible des grands nombres | heures=2
@cours
Soit $(\Omega,\mathcal A,P)$ un espace probabilisé et $X$ une variable aléatoire réelle.

> **Théorème (Markov).** Si $X\ge0$ admet une espérance, alors $\forall a>0,\ P(X\ge a)\le\dfrac{E(X)}{a}$.

> **En clair.** Une variable positive ne peut pas être souvent très grande devant sa moyenne. Preuve en une ligne : $a\,\mathbf 1_{\{X\ge a\}}\le X$, puis on prend l'espérance.

> **Théorème (Bienaymé-Tchebychev).** Si $E(X^2)<+\infty$, alors $\forall a>0,\ P\big(|X-E(X)|\ge a\big)\le\dfrac{V(X)}{a^2}$.

> **En clair.** C'est Markov appliqué à $(X-EX)^2$. Une variable de petite variance reste, avec grande probabilité, près de sa moyenne.

> **Théorème (loi faible des grands nombres).** Soit $(X_n)_{n\ge1}$ une suite de variables aléatoires **indépendantes**, de **même loi**, de carré intégrable, d'espérance $m$ et de variance $\sigma^2$. On pose $\bar X_n=\frac1n\sum_{k=1}^nX_k$. Alors
> $$\forall\varepsilon>0,\quad P\big(|\bar X_n-m|\ge\varepsilon\big)\le\frac{\sigma^2}{n\varepsilon^2}\xrightarrow[n\to+\infty]{}0.$$

> **En clair.** La moyenne empirique de $n$ répétitions indépendantes se rapproche de l'espérance théorique. C'est la justification de l'interprétation fréquentiste : la fréquence d'un événement dans une longue série d'essais approche sa probabilité. La borne $\frac{\sigma^2}{n\varepsilon^2}$ donne même un intervalle de confiance (grossier) : avec $X_k\sim\mathcal B(p)$, $\sigma^2\le\frac14$.

> **Théorème (Cauchy-Schwarz).** Si $X$ et $Y$ sont de carré intégrable, alors $XY$ admet une espérance et $|E(XY)|\le\sqrt{E(X^2)\,E(Y^2)}$. En conséquence, $|\operatorname{Cov}(X,Y)|\le\sigma(X)\sigma(Y)$, et si $\sigma(X)\sigma(Y)>0$, le coefficient de corrélation $\rho(X,Y)=\frac{\operatorname{Cov}(X,Y)}{\sigma(X)\sigma(Y)}$ est dans $[-1,1]$.

> **En clair.** La covariance est un produit scalaire sur les variables centrées. $|\rho|=1$ exactement quand $Y$ est (presque sûrement) une fonction affine de $X$.

@demo Inégalités de Markov et de Bienaymé-Tchebychev
@enonce
Démontrer Markov, puis en déduire Bienaymé-Tchebychev.
@etape
Pour $X\ge0$ : $X\ge a\mathbb 1_{\{X\ge a\}}$ (les deux membres sont nuls hors de $\{X\ge a\}$, et sur cet événement $X\ge a$).
@etape
Par croissance de l'espérance : $E(X)\ge aE(\mathbb 1_{\{X\ge a\}})=aP(X\ge a)$.
@etape
Bienaymé-Tchebychev : on applique Markov à $Y=(X-EX)^2\ge0$ et $a^2$ : $P(|X-EX|\ge a)=P(Y\ge a^2)\le\frac{E(Y)}{a^2}=\frac{V(X)}{a^2}$.

@demo Loi faible des grands nombres
@enonce
Démontrer la loi faible des grands nombres sous hypothèse de variance finie.
@etape
Notons $m=E(X_1)$, $\sigma^2=V(X_1)$. Par linéarité $E(\bar X_n)=m$ ; par indépendance $V(\bar X_n)=\frac1{n^2}\sum V(X_k)=\frac{\sigma^2}n$.
@etape
Bienaymé-Tchebychev : $P(|\bar X_n-m|\ge\varepsilon)\le\frac{\sigma^2}{n\varepsilon^2}\to0$.

@q Énoncer l'inégalité de Markov.
Si $X\ge0$ et $a>0$, $P(X\ge a)\le E(X)/a$.
@q Énoncer la loi faible des grands nombres.
Pour des variables i.i.d. de variance finie, $\bar X_n$ converge en probabilité vers l'espérance commune.
@q Combien de lancers d'une pièce pour que la fréquence de pile soit à $0{,}05$ près de $1/2$ avec probabilité $\ge0{,}95$, par Bienaymé-Tchebychev ?
$\frac{1/4}{n\cdot0{,}05^2}\le0{,}05$ donne $n\ge2000$ (le TCL donnera environ $385$).
@q Pourquoi le coefficient de corrélation est-il dans $[-1,1]$ ?
Par Cauchy-Schwarz appliquée aux variables centrées.

@video tLpWoHSEGS0 deux démonstrations de Markov
@video V8E72wEObmw
@video c7J-oucB1Qc
@video 15HjBHNzfpM
@video fIlJZ9GUwgE
@megy 17@1
@megy 15@*
@best P4:*
@lb lecon:190
@lb lecon:260
@lb lecon:264
@lb dev:Nombres de Bell

@bib proba/va6-vaineg
@bib proba/va7-thmslimites | grands nombres

@lire bib mathspe/cours/vadiscrete.html | Variables aléatoires discrètes
