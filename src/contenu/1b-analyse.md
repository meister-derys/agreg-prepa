@chapitre B1 | Suites et séries numériques | phase=1 | heures=8
@intro
Comparer des suites (négligeabilité, équivalents), puis étudier la convergence des séries. Le reste et la somme partielle d'une série sont des sujets favoris du jury (leçons 223, 224, 230).

@sous B1.1 | Relations de comparaison | heures=2
@cours
> **Définition.** Pour des suites $(u_n)$, $(v_n)$, avec $v_n\ne0$ à partir d'un certain rang :
> - $u_n=O(v_n)$ si $(u_n/v_n)$ est bornée ;
> - $u_n=o(v_n)$ si $u_n/v_n\to0$ ;
> - $u_n\sim v_n$ si $u_n/v_n\to1$, c'est-à-dire $u_n=v_n+o(v_n)$.

Équivalents usuels quand $x\to0$ : $\sin x\sim x$, $\ln(1+x)\sim x$, $e^x-1\sim x$, $1-\cos x\sim\frac{x^2}2$, $(1+x)^\alpha-1\sim\alpha x$, $\tan x\sim x$.

> **Règles.** On peut multiplier, diviser et élever à une puissance fixe des équivalents. On **ne peut pas** les ajouter, ni les composer à gauche par une fonction quelconque ($u_n\sim v_n$ n'implique pas $e^{u_n}\sim e^{v_n}$ : prendre $u_n=n+1$, $v_n=n$).

Deux suites équivalentes ont le même signe à partir d'un certain rang et la même limite éventuelle.

**Formule de Stirling.** $n!\sim\sqrt{2\pi n}\left(\frac ne\right)^n$.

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

@sous B1.2 | Séries à termes positifs | heures=3
@cours
La série $\sum u_n$ converge si la suite des sommes partielles $S_N=\sum_{n=0}^Nu_n$ converge. Condition nécessaire : $u_n\to0$ (sinon divergence **grossière**).

Pour $u_n\ge0$, $(S_N)$ est croissante : la série converge ssi $(S_N)$ est majorée.

> **Théorème (comparaison, termes positifs).** Si $0\le u_n\le v_n$ (ou $u_n=O(v_n)$) et $\sum v_n$ converge, alors $\sum u_n$ converge. Si $u_n\sim v_n$ (avec $v_n\ge0$), les deux séries ont même nature.

**Séries de référence.** Géométriques $\sum q^n$ (convergent ssi $|q|<1$) ; **Riemann** $\sum\frac1{n^\alpha}$ (converge ssi $\alpha>1$) ; Bertrand $\sum\frac1{n^\alpha\ln^\beta n}$.

> **Comparaison série-intégrale.** Si $f$ est positive décroissante sur $[1,+\infty[$, $\sum f(n)$ et $\int_1^{+\infty}f$ ont même nature, et $\int_{n}^{n+1}f\le f(n)\le\int_{n-1}^nf$.

**Règle de d'Alembert.** Si $u_n>0$ et $\frac{u_{n+1}}{u_n}\to\ell$ : convergence si $\ell<1$, divergence si $\ell>1$, on ne peut rien dire si $\ell=1$.

**Sommation des relations de comparaison.** Si $u_n\sim v_n$, termes positifs : en cas de divergence, les sommes partielles sont équivalentes ; en cas de convergence, les restes sont équivalents. Exemple : $\sum_{k=1}^n\frac1k\sim\ln n$, et même $\sum_{k=1}^n\frac1k=\ln n+\gamma+o(1)$.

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

@sous B1.3 | Séries quelconques | heures=3
@cours
> **Théorème.** Une série **absolument convergente** ($\sum|u_n|$ converge) est convergente. Dans $\mathbb R$ ou $\mathbb C$ (et plus généralement dans un espace complet).

Une série convergente mais pas absolument convergente est **semi-convergente** : $\sum\frac{(-1)^n}n$.

> **Critère des séries alternées.** Si $(a_n)$ décroît vers $0$, $\sum(-1)^na_n$ converge et le reste vérifie $|R_n|\le a_{n+1}$, avec le signe de son premier terme.

**Transformation d'Abel.** Pour $\sum a_nb_n$ avec $(a_n)$ décroissante vers $0$ et les sommes partielles de $(b_n)$ bornées (comme $b_n=e^{in\theta}$, $\theta\notin2\pi\mathbb Z$), la série converge.

**Produit de Cauchy.** Si $\sum a_n$ et $\sum b_n$ convergent absolument, $c_n=\sum_{k=0}^na_kb_{n-k}$ donne une série absolument convergente de somme $\left(\sum a_n\right)\left(\sum b_n\right)$.

**Sommation par paquets et permutation des termes.** Une série absolument convergente peut être réordonnée sans changer sa somme ; une série semi-convergente réelle peut, par réordonnement, avoir n'importe quelle somme (Riemann).

> **Méthode (nature d'une série).** 1) Le terme général tend-il vers 0 ? 2) Est-il de signe constant ? Alors comparaisons, équivalents, Riemann. 3) Sinon : convergence absolue ? Critère alterné ? Développement asymptotique du terme général (voir l'exemple $\sum\frac{(-1)^n}{\sqrt n+(-1)^n}$, qui diverge).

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

@chapitre B2 | Fonctions d'une variable réelle | phase=1 | heures=10
@intro
Continuité, dérivabilité, formules de Taylor, convexité : la boîte à outils de l'analyse. Les théorèmes « valeurs intermédiaires », « bornes atteintes », « Rolle » et « accroissements finis » doivent être démontrés sans hésitation.

@sous B2.1 | Limites et continuité | heures=3
@cours
$f$ est continue en $a$ si $\forall\varepsilon>0,\ \exists\eta>0,\ |x-a|\le\eta\Rightarrow|f(x)-f(a)|\le\varepsilon$. **Caractérisation séquentielle** : $f$ est continue en $a$ ssi pour toute suite $x_n\to a$, $f(x_n)\to f(a)$. Très utile pour montrer une **discontinuité** (deux suites de limites différentes).

> **Théorème des valeurs intermédiaires.** Si $f$ est continue sur un intervalle $I$, $f(I)$ est un intervalle.

> **Théorème des bornes atteintes.** Une fonction continue sur un **segment** $[a,b]$ est bornée et atteint ses bornes : $f([a,b])=[m,M]$.

> **Théorème de Heine.** Une fonction continue sur un segment y est **uniformément continue** : $\forall\varepsilon,\ \exists\eta,\ \forall x,y,\ |x-y|\le\eta\Rightarrow|f(x)-f(y)|\le\varepsilon$ (le même $\eta$ pour tous les points).

**Bijections continues.** Une fonction continue strictement monotone sur un intervalle est une bijection sur son image, et sa réciproque est continue (et de même monotonie).

**Lipschitz.** $|f(x)-f(y)|\le k|x-y|$ : lipschitzienne $\Rightarrow$ uniformément continue $\Rightarrow$ continue.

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

@sous B2.2 | Dérivabilité, Rolle, accroissements finis | heures=2.5
@cours
$f$ est dérivable en $a$ si $\frac{f(x)-f(a)}{x-a}$ a une limite finie $f'(a)$. Dérivable implique continue. Formules : somme, produit, quotient, composée $(g\circ f)'=f'\cdot g'\circ f$, réciproque $(f^{-1})'=\frac1{f'\circ f^{-1}}$.

> **Extremum.** Si $f$ dérivable a un extremum local en un point **intérieur** $c$, alors $f'(c)=0$.

> **Théorème de Rolle.** $f$ continue sur $[a,b]$, dérivable sur $]a,b[$, $f(a)=f(b)$ : il existe $c\in\,]a,b[$ avec $f'(c)=0$.

> **Accroissements finis.** Sous les mêmes hypothèses sans $f(a)=f(b)$ : $\exists c,\ f(b)-f(a)=f'(c)(b-a)$. **Inégalité** : si $|f'|\le M$, alors $|f(b)-f(a)|\le M|b-a|$.

Conséquences : $f'\ge0$ sur un intervalle $\Rightarrow f$ croissante ; $f'=0\Rightarrow f$ constante (sur un **intervalle** !) ; **limite de la dérivée** : si $f$ est continue en $a$ et $f'(x)\to\ell$ quand $x\to a$, alors $f$ est dérivable en $a$ et $f'(a)=\ell$.

**Darboux.** Une dérivée vérifie la propriété des valeurs intermédiaires, même si elle n'est pas continue.

> **Attention.** Rolle est faux pour les fonctions à valeurs complexes : $t\mapsto e^{it}$ sur $[0,2\pi]$. L'inégalité des accroissements finis, elle, reste vraie.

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

@sous B2.3 | Formules de Taylor, développements limités | heures=2.5
@cours
Trois formules, trois usages :

> **Taylor avec reste intégral.** Si $f$ est $C^{n+1}$ sur $[a,x]$ : $f(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k+\int_a^x\frac{(x-t)^n}{n!}f^{(n+1)}(t)\,dt$. (Exact, global.)

> **Inégalité de Taylor-Lagrange.** Si $|f^{(n+1)}|\le M$ : $\left|f(x)-\sum_{k\le n}\frac{f^{(k)}(a)}{k!}(x-a)^k\right|\le M\frac{|x-a|^{n+1}}{(n+1)!}$. (Majoration globale.)

> **Taylor-Young.** Si $f$ est $n$ fois dérivable en $a$ : $f(x)=\sum_{k\le n}\frac{f^{(k)}(a)}{k!}(x-a)^k+o\big((x-a)^n\big)$. (Local.)

**Développements limités usuels en 0** (à savoir par cœur) : $e^x$, $\sin$, $\cos$, $\ln(1+x)$, $(1+x)^\alpha$, $\frac1{1-x}$, $\arctan$, $\tan$ à l'ordre 3. On les combine par somme, produit, composition, et on **intègre** un DL (on ne peut pas le dériver sans justification).

Usages : calculs de limites, position d'une courbe par rapport à sa tangente, équivalents, nature de séries.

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

@sous B2.4 | Convexité | heures=2
@cours
> **Définition.** $f$ est convexe sur $I$ si $\forall x,y\in I,\ \forall t\in[0,1],\ f(tx+(1-t)y)\le tf(x)+(1-t)f(y)$ : la corde est au-dessus de la courbe.

> **Inégalité des pentes.** $f$ est convexe ssi pour tout $a$, $x\mapsto\frac{f(x)-f(a)}{x-a}$ est croissante sur $I\setminus\{a\}$.

Une fonction convexe sur un intervalle ouvert est continue, et dérivable à gauche et à droite en tout point.

> **Caractérisations.** Si $f$ est dérivable : convexe $\iff f'$ croissante $\iff$ la courbe est au-dessus de ses tangentes. Si $f$ est deux fois dérivable : convexe $\iff f''\ge0$.

> **Inégalité de Jensen.** $f$ convexe, $\lambda_i\ge0$, $\sum\lambda_i=1$ : $f\left(\sum\lambda_ix_i\right)\le\sum\lambda_if(x_i)$.

Applications : inégalité arithmético-géométrique ($\sqrt[n]{x_1\cdots x_n}\le\frac{x_1+\dots+x_n}n$, par concavité du $\ln$), inégalités de Hölder et Minkowski, $\sin x\ge\frac2\pi x$ sur $[0,\frac\pi2]$.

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

@chapitre B3 | Intégrale de Riemann et intégrales généralisées | phase=1 | heures=7
@intro
L'intégrale de Riemann (fonctions continues par morceaux sur un segment), puis les intégrales sur un intervalle quelconque. L'intégrale de Lebesgue (B7) prendra le relais pour les théorèmes d'interversion.

@sous B3.1 | Intégrale sur un segment | heures=3
@cours
On définit l'intégrale des fonctions **en escalier**, puis on l'étend aux fonctions **continues par morceaux** par approximation uniforme : toute fonction continue par morceaux sur $[a,b]$ est limite uniforme de fonctions en escalier.

> **Propriétés.** Linéarité, positivité (donc croissance), relation de Chasles, $\left|\int f\right|\le\int|f|$. Si $f$ est **continue, positive** et d'intégrale nulle sur $[a,b]$, alors $f=0$.

> **Sommes de Riemann.** Pour $f$ continue par morceaux sur $[a,b]$ : $\frac{b-a}n\sum_{k=0}^{n-1}f\left(a+k\frac{b-a}n\right)\to\int_a^bf$. Si $f$ est lipschitzienne, l'erreur est en $O(1/n)$.

> **Théorème fondamental de l'analyse.** Si $f$ est continue sur $I$ et $a\in I$, $F(x)=\int_a^xf$ est l'unique primitive de $f$ qui s'annule en $a$.

Outils de calcul : intégration par parties, changement de variable (avec $\varphi$ de classe $C^1$). Inégalité de **Cauchy-Schwarz** : $\left(\int fg\right)^2\le\int f^2\int g^2$.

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

@sous B3.2 | Intégrales généralisées | heures=2.5
@cours
Pour $f$ continue par morceaux sur $[a,b[$ ($b$ fini ou $+\infty$), $\int_a^bf$ **converge** si $\int_a^xf$ a une limite finie quand $x\to b$.

> **Intégrales de référence.** $\int_1^{+\infty}\frac{dt}{t^\alpha}$ converge ssi $\alpha>1$ ; $\int_0^1\frac{dt}{t^\alpha}$ converge ssi $\alpha<1$ ; $\int_0^{+\infty}e^{-at}dt$ converge ssi $a>0$.

> **Fonctions positives.** Comparaison ($0\le f\le g$, $f=O(g)$, $f\sim g$) exactement comme pour les séries.

**Absolue convergence.** $\int|f|$ converge $\Rightarrow\int f$ converge. Une fonction **intégrable** sur $I$ est une fonction dont l'intégrale converge absolument.

> **Attention.** $\int_0^{+\infty}f$ convergente n'implique pas $f\to0$ en $+\infty$ (« pics » de largeur $1/n^3$). Et $\int_0^{+\infty}\frac{\sin t}tdt$ converge sans converger absolument.

**Intégration par parties et changement de variable** se font d'abord sur un segment $[a,x]$, puis on passe à la limite (ou on vérifie que les crochets ont une limite finie).

Exemples à connaître : la fonction $\Gamma(x)=\int_0^{+\infty}t^{x-1}e^{-t}dt$ ($x>0$), avec $\Gamma(x+1)=x\Gamma(x)$ et $\Gamma(n+1)=n!$ ; l'intégrale de Gauss $\int_{-\infty}^{+\infty}e^{-t^2}dt=\sqrt\pi$.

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

@chapitre P1 | Probabilités : les bases | phase=1 | heures=8
@intro
Votre point fort : vous connaissez les statistiques. Il s'agit ici de reprendre les probabilités **avec les démonstrations** : espaces probabilisés, conditionnement, variables discrètes, espérance, inégalités. La théorie générale (mesure, densités, convergences, TCL) viendra en P2.

@sous P1.1 | Espaces probabilisés, conditionnement, indépendance | heures=3
@cours
> **Définition.** Un espace probabilisé $(\Omega,\mathcal A,P)$ : $\mathcal A$ est une **tribu** (contient $\Omega$, stable par complémentaire et réunion dénombrable), $P:\mathcal A\to[0,1]$ vérifie $P(\Omega)=1$ et la **$\sigma$-additivité** : $P\left(\bigsqcup A_n\right)=\sum P(A_n)$ pour des événements deux à deux disjoints.

Conséquences : $P(\overline A)=1-P(A)$ ; croissance ; $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ ; sous-additivité $P(\bigcup A_n)\le\sum P(A_n)$.

> **Continuité monotone.** Si $(A_n)$ est croissante, $P(\bigcup A_n)=\lim P(A_n)$ ; si décroissante, $P(\bigcap A_n)=\lim P(A_n)$.

> **Probabilités conditionnelles.** $P(A\mid B)=\frac{P(A\cap B)}{P(B)}$ si $P(B)>0$.
> - **Probabilités composées** : $P(A_1\cap\dots\cap A_n)=P(A_1)P(A_2\mid A_1)\cdots P(A_n\mid A_1\cap\dots\cap A_{n-1})$.
> - **Probabilités totales** : si $(B_i)$ est un système complet, $P(A)=\sum_iP(A\mid B_i)P(B_i)$.
> - **Bayes** : $P(B_j\mid A)=\frac{P(A\mid B_j)P(B_j)}{\sum_iP(A\mid B_i)P(B_i)}$.

**Indépendance.** $A$ et $B$ indépendants si $P(A\cap B)=P(A)P(B)$. Une famille est **mutuellement** indépendante si $P(\bigcap_{i\in J}A_i)=\prod_{i\in J}P(A_i)$ pour **toute** sous-famille finie $J$ ; c'est plus fort que deux à deux.

> **Lemme de Borel-Cantelli (premier).** Si $\sum P(A_n)<\infty$, alors $P(\limsup A_n)=0$ : presque sûrement, seul un nombre fini de $A_n$ se réalisent.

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

@sous P1.2 | Variables discrètes, espérance, variance | heures=3
@cours
Une **variable aléatoire discrète** $X$ prend un ensemble au plus dénombrable de valeurs, et $\{X=x\}\in\mathcal A$. Sa **loi** est donnée par les $P(X=x)$.

> **Espérance.** $E(X)=\sum_xxP(X=x)$, définie si la série converge absolument. **Théorème de transfert** : $E(f(X))=\sum_xf(x)P(X=x)$ (sous réserve d'absolue convergence). L'espérance est linéaire et croissante.

> **Variance.** $V(X)=E\big((X-E X)^2\big)=E(X^2)-E(X)^2$ ; $V(aX+b)=a^2V(X)$. Si $X$ et $Y$ sont **indépendantes**, $E(XY)=E(X)E(Y)$ et $V(X+Y)=V(X)+V(Y)$. En général $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$.

**Lois usuelles** (espérance ; variance) : Bernoulli $\mathcal B(p)$ : $p$ ; $p(1-p)$. Binomiale $\mathcal B(n,p)$ : $np$ ; $np(1-p)$. Géométrique $\mathcal G(p)$ sur $\mathbb N^*$ : $\frac1p$ ; $\frac{1-p}{p^2}$. Poisson $\mathcal P(\lambda)$ : $\lambda$ ; $\lambda$.

> **Fonction génératrice.** Pour $X$ à valeurs dans $\mathbb N$, $G_X(t)=E(t^X)=\sum P(X=n)t^n$, de rayon $\ge1$. Elle caractérise la loi ; $E(X)=G_X'(1)$ si $X$ admet une espérance ; $G_{X+Y}=G_XG_Y$ si $X$ et $Y$ sont indépendantes.

**Absence de mémoire.** La loi géométrique est la seule loi sur $\mathbb N^*$ telle que $P(X>n+k\mid X>n)=P(X>k)$.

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

@sous P1.3 | Inégalités et loi faible des grands nombres | heures=2
@cours
> **Inégalité de Markov.** Si $X\ge0$ et $a>0$ : $P(X\ge a)\le\frac{E(X)}a$.

> **Inégalité de Bienaymé-Tchebychev.** Si $X$ a une variance : $P(|X-E X|\ge a)\le\frac{V(X)}{a^2}$.

> **Loi faible des grands nombres.** Si $(X_n)$ sont indépendantes, de même loi, de variance finie, et $\bar X_n=\frac1n\sum_{k=1}^nX_k$, alors pour tout $\varepsilon>0$, $P(|\bar X_n-E X_1|\ge\varepsilon)\to0$.

C'est la justification mathématique de l'interprétation fréquentiste. L'inégalité donne même une vitesse : $\le\frac{V(X_1)}{n\varepsilon^2}$, d'où des **intervalles de confiance** (grossiers) pour une proportion.

**Inégalité de Cauchy-Schwarz** : $|E(XY)|\le\sqrt{E(X^2)E(Y^2)}$ ; d'où $|\operatorname{Cov}(X,Y)|\le\sigma_X\sigma_Y$ et le coefficient de corrélation dans $[-1,1]$.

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
