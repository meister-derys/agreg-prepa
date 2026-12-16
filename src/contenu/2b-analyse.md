@chapitre B4 | Topologie et espaces vectoriels normés | phase=2 | heures=14
@intro
Le langage commun de toute l'analyse de l'agrégation (leçons 203, 204, 205, 206, 208). On travaille dans des espaces métriques, le plus souvent des espaces vectoriels normés. La série « Topologie » de Maths Adultes suit ce chapitre pas à pas.

@sous B4.1 | Espaces métriques : ouverts, fermés, suites | heures=3
@cours
Une **distance** sur $X$ : $d(x,y)=0\iff x=y$, symétrie, inégalité triangulaire. Une **norme** sur un espace vectoriel donne la distance $d(x,y)=\|x-y\|$.

> **Définitions.** $U$ est **ouvert** si pour tout $x\in U$, une boule $B(x,r)$, $r>0$, est incluse dans $U$. $F$ est **fermé** si son complémentaire est ouvert. **Adhérence** $\bar A$ : plus petit fermé contenant $A$. **Intérieur** $\mathring A$ : plus grand ouvert contenu dans $A$. $A$ est **dense** si $\bar A=X$.

> **Caractérisations séquentielles.** $x\in\bar A$ ssi $x$ est limite d'une suite de $A$. $F$ est fermé ssi toute suite de $F$ qui converge a sa limite dans $F$.

Une réunion quelconque d'ouverts est ouverte, une intersection **finie** d'ouverts est ouverte (et le contraire pour les fermés).

> **Continuité.** $f:X\to Y$ est continue ssi l'image réciproque de tout ouvert est un ouvert, ssi l'image réciproque de tout fermé est un fermé, ssi $x_n\to x\Rightarrow f(x_n)\to f(x)$.

Méthode très utilisée : $\{x\mid f(x)\le0\}$ est fermé et $\{x\mid f(x)<0\}$ ouvert si $f$ est continue. Ainsi $GL_n(\mathbb R)=\det^{-1}(\mathbb R^*)$ est ouvert, $O_n(\mathbb R)$ est fermé.

@demo Caractérisation séquentielle des fermés
@enonce
Montrer que $F$ est fermé si et seulement si la limite de toute suite convergente d'éléments de $F$ est dans $F$.
@etape
($\Rightarrow$) Soit $x_n\in F$, $x_n\to x$. Si $x\notin F$, comme $X\setminus F$ est ouvert, une boule $B(x,r)$ est hors de $F$. Mais $x_n\in B(x,r)$ pour $n$ grand : contradiction.
@etape
($\Leftarrow$) Par contraposée : si $X\setminus F$ n'est pas ouvert, il existe $x\notin F$ tel que toute boule $B(x,\frac1n)$ rencontre $F$. On choisit $x_n\in F\cap B(x,\frac1n)$ : $x_n\to x\notin F$.

@demo Image réciproque d'un ouvert
@enonce
Montrer que si $f$ est continue (définition $\varepsilon$-$\eta$), l'image réciproque d'un ouvert est ouverte.
@etape
Soit $V$ ouvert de $Y$ et $x\in f^{-1}(V)$. Comme $f(x)\in V$, il existe $\varepsilon>0$ avec $B(f(x),\varepsilon)\subset V$.
@etape
Par continuité en $x$, il existe $\eta>0$ tel que $d(y,x)<\eta\Rightarrow d(f(y),f(x))<\varepsilon$. Donc $B(x,\eta)\subset f^{-1}(V)$.

@q Une intersection infinie d'ouverts est-elle ouverte ?
Non : $\bigcap\,]-\frac1n,\frac1n[=\{0\}$.
@q Caractériser l'adhérence par les suites.
$x\in\bar A$ ssi $x$ est limite d'une suite d'éléments de $A$.
@q Pourquoi $GL_n(\mathbb R)$ est-il ouvert ?
C'est l'image réciproque de l'ouvert $\mathbb R^*$ par le déterminant, continu.
@q L'adhérence d'une boule ouverte est-elle la boule fermée ?
Dans un espace normé oui, pas dans un espace métrique quelconque (distance discrète).

@video J2wMxCysvJM
@video h7fxvyiB3Wk
@video lNDxubfVCBg
@video C1AtXG4sZmw
@video JhZAkiv9Fko
@video aqw-Qz1Ghr8
@video 5aZuw155RVw
@video IbSthrPTW7U
@video sWkPQZ4wPDQ
@video vHPqS_Bn9Wk la distance en images (Øljen)
@video h_5zSlvIcvE
@video B5gqNB8H5Ag

@sous B4.2 | Compacité | heures=3.5
@cours
> **Définition (Borel-Lebesgue).** $K$ est **compact** si de tout recouvrement de $K$ par des ouverts, on peut extraire un sous-recouvrement fini. Dans un espace **métrique**, c'est équivalent à (**Bolzano-Weierstrass**) : toute suite de $K$ a une sous-suite convergente dans $K$.

Propriétés : compact $\Rightarrow$ fermé et borné ; un fermé dans un compact est compact ; un produit fini de compacts est compact.

> **Théorème.** Dans $\mathbb R^n$ (et dans tout espace normé de dimension finie), les compacts sont les fermés bornés.

> **Théorème.** L'image d'un compact par une application continue est compacte. Une fonction continue sur un compact à valeurs réelles est bornée et atteint ses bornes ; elle y est uniformément continue (**Heine**).

Exemples : $O_n(\mathbb R)$ est compact (fermé, borné : colonnes unitaires). La boule unité fermée d'un espace normé est compacte **ssi** il est de dimension finie (**Riesz**).

Applications : existence d'extremums, équivalence des normes en dimension finie, distance à un fermé atteinte en dimension finie, théorème de Dini.

@demo Image continue d'un compact
@enonce
Montrer (version séquentielle) que si $K$ est compact et $f$ continue, $f(K)$ est compact.
@etape
Soit $(y_n)$ une suite de $f(K)$ : $y_n=f(x_n)$ avec $x_n\in K$.
@etape
$K$ compact : une sous-suite $x_{\varphi(n)}\to x\in K$. Par continuité, $y_{\varphi(n)}=f(x_{\varphi(n)})\to f(x)\in f(K)$.

@demo Un compact est fermé et borné
@enonce
Montrer qu'une partie compacte d'un espace métrique est fermée et bornée.
@etape
Fermé : si $x_n\in K$ et $x_n\to x$, une sous-suite converge dans $K$ ; sa limite est $x$ (unicité). Donc $x\in K$.
@etape
Borné : sinon, avec $a$ fixé, on trouve $x_n\in K$ avec $d(a,x_n)\ge n$. Aucune sous-suite ne converge (une suite convergente est bornée) : contradiction.

@q Définir un compact (Borel-Lebesgue) et (Bolzano-Weierstrass).
De tout recouvrement ouvert on extrait un sous-recouvrement fini ; toute suite a une valeur d'adhérence dans $K$. Équivalent dans un métrique.
@q Quels sont les compacts de $\mathbb R^n$ ?
Les fermés bornés.
@q La boule unité fermée de $\ell^2$ est-elle compacte ?
Non (suite des vecteurs de base, à distance $\sqrt2$ les uns des autres) : théorème de Riesz.
@q $O_n(\mathbb R)$ est-il compact ?
Oui : fermé (image réciproque de $I_n$ par $A\mapsto{}^tAA$) et borné.

@video qdzftwt53PQ
@video juItXBsEoLs
@video zVLXAyVxZ0E
@video nuQA4RJAIeE développement : théorème de Dini (Alpha Math Agreg)
@lb lecon:203
@lb annexe:Compacité en dimension finie

@sous B4.3 | Connexité | heures=2
@cours
> **Définition.** $X$ est **connexe** s'il n'est pas réunion de deux ouverts disjoints non vides ; de façon équivalente, toute fonction continue $X\to\{0,1\}$ est constante. Il est **connexe par arcs** si deux points sont toujours reliés par un chemin continu.

Connexe par arcs $\Rightarrow$ connexe (réciproque fausse en général, vraie pour les ouverts d'un espace normé). Les connexes de $\mathbb R$ sont les **intervalles**. L'image continue d'un connexe est connexe : c'est le TVI généralisé.

Exemples : $GL_n(\mathbb C)$ est connexe par arcs ; $GL_n(\mathbb R)$ a deux composantes connexes ($\det>0$, $\det<0$) ; $SO_n(\mathbb R)$ est connexe ; $\mathbb R^2\setminus\{0\}$ est connexe mais $\mathbb R\setminus\{0\}$ ne l'est pas, donc $\mathbb R$ et $\mathbb R^2$ ne sont pas homéomorphes.

**Fonctions localement constantes** : sur un connexe, une fonction localement constante est constante ; sur un ouvert connexe, $df=0\Rightarrow f$ constante.

@demo Les connexes de $\mathbb R$ sont les intervalles
@enonce
Montrer qu'une partie connexe $A$ de $\mathbb R$ est un intervalle.
@etape
Il suffit de montrer : si $a<c<b$ avec $a,b\in A$, alors $c\in A$. Par l'absurde, $c\notin A$.
@etape
Alors $A=(A\cap\,]-\infty,c[)\cup(A\cap\,]c,+\infty[)$ : deux ouverts de $A$, disjoints, non vides ($a$ dans l'un, $b$ dans l'autre). $A$ n'est pas connexe : contradiction.

@demo $GL_n(\mathbb C)$ est connexe par arcs
@enonce
Montrer que deux matrices $A,B\in GL_n(\mathbb C)$ sont reliées par un chemin dans $GL_n(\mathbb C)$.
@etape
$P(z)=\det((1-z)A+zB)$ est un polynôme en $z$, non nul ($P(0)=\det A\ne0$), donc il a un nombre fini de racines.
@etape
$\mathbb C$ privé d'un nombre fini de points est connexe par arcs : on choisit un chemin $\gamma$ de $0$ à $1$ qui les évite. Alors $t\mapsto(1-\gamma(t))A+\gamma(t)B$ reste dans $GL_n(\mathbb C)$.

@q Quels sont les connexes de $\mathbb R$ ?
Les intervalles.
@q Combien $GL_n(\mathbb R)$ a-t-il de composantes connexes ?
Deux : $\det>0$ et $\det<0$.
@q Connexe implique-t-il connexe par arcs ?
Non en général (sinus du topologiste), oui pour un ouvert d'un espace normé.
@q Pourquoi $\mathbb R$ et $\mathbb R^2$ ne sont-ils pas homéomorphes ?
$\mathbb R$ privé d'un point n'est pas connexe, $\mathbb R^2$ privé d'un point l'est.

@video 8ICh0fC7YMY
@video Ar_IitvVfsU
@video BLNqsCeSLQY
@video EfJz5K4hydA fonctions localement constantes (Øljen)

@sous B4.4 | Complétude, point fixe, Baire | heures=3
@cours
> **Définition.** Un espace métrique est **complet** si toute suite de Cauchy y converge. Un espace normé complet est un **espace de Banach**.

Exemples : $\mathbb R^n$, tout espace normé de dimension finie, $(C([a,b]),\|\cdot\|_\infty)$, $\ell^p$, $L^p$. Contre-exemple : $(C([0,1]),\|\cdot\|_1)$, $\mathbb Q$. Un fermé d'un complet est complet ; une partie complète est fermée.

> **Critère.** Un espace normé est complet ssi toute série absolument convergente y converge.

> **Théorème du point fixe (Picard).** Si $X$ est complet et $f:X\to X$ est **contractante** ($d(f(x),f(y))\le k\,d(x,y)$, $k<1$), $f$ a un unique point fixe, limite de toute suite $x_{n+1}=f(x_n)$, avec $d(x_n,\ell)\le\frac{k^n}{1-k}d(x_0,x_1)$.

Applications : Cauchy-Lipschitz, inversion locale, méthodes itératives.

> **Théorème de Baire.** Dans un espace complet, une intersection dénombrable d'ouverts denses est dense. Conséquences : $\mathbb R$ n'est pas dénombrable ; un Banach de dimension infinie n'a pas de base dénombrable ; Banach-Steinhaus.

@demo Théorème du point fixe de Picard
@enonce
Démontrer le théorème du point fixe pour une application $k$-contractante d'un espace complet.
@etape
Soit $x_0$ et $x_{n+1}=f(x_n)$. Par récurrence, $d(x_{n+1},x_n)\le k^nd(x_1,x_0)$.
@etape
Pour $p<q$ : $d(x_p,x_q)\le\sum_{n=p}^{q-1}k^nd(x_1,x_0)\le\frac{k^p}{1-k}d(x_1,x_0)\to0$. La suite est de Cauchy, donc converge vers $\ell$.
@etape
$f$ est continue (lipschitzienne) : $\ell=\lim x_{n+1}=\lim f(x_n)=f(\ell)$. Unicité : si $f(a)=a$, $f(b)=b$, $d(a,b)\le k\,d(a,b)$ donc $d(a,b)=0$.

@demo $C([0,1])$ n'est pas complet pour $\|\cdot\|_1$
@enonce
Construire une suite de Cauchy de $(C([0,1]),\|\cdot\|_1)$ qui ne converge pas.
@etape
$f_n$ vaut $0$ sur $[0,\frac12]$, $1$ sur $[\frac12+\frac1n,1]$ et est affine entre. Pour $m\ge n$, $\|f_n-f_m\|_1\le\frac1n$ : Cauchy.
@etape
Si $f_n\to f$ continue pour $\|\cdot\|_1$, alors $\int_0^{1/2}|f|\le\|f-f_n\|_1\to0$, donc $f=0$ sur $[0,\frac12]$ (continuité). De même $f=1$ sur $]\frac12,1]$. Impossible pour $f$ continue.

@q Énoncer le théorème du point fixe de Picard.
Une application contractante d'un espace métrique complet dans lui-même a un unique point fixe, limite de toute suite itérée.
@q Donner un espace normé non complet.
$(C([0,1]),\|\cdot\|_1)$, ou $\mathbb R[X]$ avec n'importe quelle norme.
@q Énoncer le théorème de Baire.
Dans un espace complet, une intersection dénombrable d'ouverts denses est dense.
@q Caractériser la complétude d'un espace normé par les séries.
Toute série absolument convergente converge.

@video o5bBfYspllQ
@video bIaQ0_7oFOI
@video RlWVTWAYhd4
@video oK6WxJRdtGI un evn non complet (Øljen)
@lb dev:Banach–Steinhaus

@sous B4.5 | Normes, applications linéaires continues | heures=2.5
@cours
> **Équivalence des normes.** $N$ et $N'$ sont équivalentes s'il existe $a,b>0$ avec $aN\le N'\le bN$. **En dimension finie, toutes les normes sont équivalentes.** En dimension infinie c'est faux ($\|\cdot\|_1$ et $\|\cdot\|_\infty$ sur $C([0,1])$).

> **Applications linéaires continues.** Pour $u$ linéaire entre espaces normés : continue $\iff$ continue en $0$ $\iff$ lipschitzienne $\iff\exists C,\ \|u(x)\|\le C\|x\|$. On pose $|||u|||=\sup_{\|x\|\le1}\|u(x)\|$ (norme subordonnée).

En dimension finie (au départ), toute application linéaire est continue. En dimension infinie, la dérivation $P\mapsto P'$ sur $\mathbb R[X]$ muni de $\|\cdot\|_\infty$ sur $[0,1]$ n'est pas continue ($\|X^n\|=1$, $\|nX^{n-1}\|=n$).

**Formes linéaires** : $\varphi$ est continue ssi $\ker\varphi$ est fermé. Un hyperplan est fermé ou dense.

@demo Toutes les normes sont équivalentes en dimension finie
@enonce
Soit $E$ de dimension finie, $(e_i)$ une base, $\|x\|_\infty=\max|x_i|$. Montrer que toute norme $N$ est équivalente à $\|\cdot\|_\infty$.
@etape
$N(x)=N\left(\sum x_ie_i\right)\le\sum|x_i|N(e_i)\le b\|x\|_\infty$ avec $b=\sum N(e_i)$. Donc $N$ est lipschitzienne, donc continue, pour $\|\cdot\|_\infty$.
@etape
La sphère $S=\{x\mid\|x\|_\infty=1\}$ est fermée bornée dans $(\mathbb K^n,\|\cdot\|_\infty)$, donc compacte (produit de segments ou de disques). $N$ y atteint son minimum $a$, et $a>0$ car $N$ ne s'annule qu'en $0$.
@etape
Pour $x\ne0$, $\frac x{\|x\|_\infty}\in S$, donc $N(x)\ge a\|x\|_\infty$.

@demo Caractérisation des applications linéaires continues
@enonce
Montrer que $u$ linéaire est continue en $0$ si et seulement s'il existe $C$ avec $\|u(x)\|\le C\|x\|$.
@etape
($\Leftarrow$) Alors $\|u(x)-u(y)\|=\|u(x-y)\|\le C\|x-y\|$ : $u$ est lipschitzienne.
@etape
($\Rightarrow$) Avec $\varepsilon=1$, il existe $\eta>0$ tel que $\|x\|\le\eta\Rightarrow\|u(x)\|\le1$. Pour $x\ne0$, on applique cela à $\frac{\eta x}{\|x\|}$ : $\|u(x)\|\le\frac1\eta\|x\|$.

@q Les normes sont-elles équivalentes en dimension infinie ?
Non : $\|\cdot\|_1$ et $\|\cdot\|_\infty$ sur $C([0,1])$.
@q Caractériser une application linéaire continue.
$\exists C,\ \forall x,\ \|u(x)\|\le C\|x\|$.
@q La dérivation est-elle continue sur $(\mathbb R[X],\|\cdot\|_\infty^{[0,1]})$ ?
Non : $\|X^n\|=1$ et $\|nX^{n-1}\|=n$.
@q Quand une forme linéaire est-elle continue ?
Quand son noyau est fermé.

@video BXefv0FBWRw
@video uyLXDmQyFr0
@video vI5hgxY6t80
@video OG8TBIu6u_g
@video _0USbKXo_IA
@video -75LY3J4_vg pourquoi parle-t-on de normes équivalentes ? (Øljen)
@video 506vqfyd74c toutes les normes sont équivalentes (Øljen)
@video tH0zJWdHpK0
@megy 19@*
@megy 9@1-2
@best C3:*
@lb lecon:208
@lb dev:Translatés d’une fonction
@lb dev:Morphismes d’algèbre
@lb annexe:Equivalence des normes
@comp 10.1
@comp 10.2
@comp 10.3
@comp 10.4
@comp 10.5
@comp 10.6

@chapitre B5 | Suites et séries de fonctions, séries entières, Fourier | phase=2 | heures=14
@intro
Les modes de convergence et les théorèmes d'interversion, puis deux familles de séries de fonctions centrales : les séries entières et les séries de Fourier (leçons 241, 243, 246).

@sous B5.1 | Convergence simple, uniforme, interversions | heures=3.5
@cours
$f_n\to f$ **simplement** si $f_n(x)\to f(x)$ pour chaque $x$ ; **uniformément** si $\|f_n-f\|_\infty\to0$.

> **Théorèmes d'interversion.**
> - **Continuité** : une limite uniforme de fonctions continues est continue.
> - **Intégration** : si $f_n\to f$ uniformément sur $[a,b]$, $\int_a^bf_n\to\int_a^bf$.
> - **Dérivation** : si $(f_n')$ converge uniformément et $(f_n(x_0))$ converge, alors $(f_n)$ converge uniformément (sur un segment) vers $f$ dérivable avec $f'=\lim f_n'$.
> - **Double limite** sous convergence uniforme.

Pour les séries : la **convergence normale** ($\sum\|u_n\|_\infty<\infty$) implique la convergence uniforme. Critère : la convergence uniforme peut souvent s'étudier via le reste (séries alternées).

> **Théorème de Dini.** Une suite **croissante** de fonctions continues sur un **compact** qui converge simplement vers une fonction **continue** converge uniformément.

> **Attention.** $x^n$ sur $[0,1]$ converge simplement vers une fonction discontinue : la convergence n'est pas uniforme. Les contre-exemples classiques sont des « bosses » qui glissent ou se concentrent.

@demo Une limite uniforme de fonctions continues est continue
@enonce
Soit $f_n\to f$ uniformément sur $I$, avec $f_n$ continues. Montrer que $f$ est continue en tout $a\in I$.
@etape
Soit $\varepsilon>0$. On fixe $n$ tel que $\|f_n-f\|_\infty\le\varepsilon$. Puis $\eta>0$ tel que $|x-a|\le\eta\Rightarrow|f_n(x)-f_n(a)|\le\varepsilon$.
@etape
L'astuce des « $3\varepsilon$ » : $|f(x)-f(a)|\le|f(x)-f_n(x)|+|f_n(x)-f_n(a)|+|f_n(a)-f(a)|\le3\varepsilon$.

@demo Théorème de Dini
@enonce
Démontrer le théorème de Dini sur un segment $[a,b]$.
@etape
$g_n=f-f_n\ge0$ est continue, décroissante en $n$, et tend simplement vers $0$. Par l'absurde, il existe $\varepsilon>0$ et $x_n$ avec $g_n(x_n)\ge\varepsilon$.
@etape
Bolzano-Weierstrass : $x_{\varphi(n)}\to c$. Pour $m$ fixé et $n$ assez grand ($\varphi(n)\ge m$), la décroissance donne $g_m(x_{\varphi(n)})\ge g_{\varphi(n)}(x_{\varphi(n)})\ge\varepsilon$.
@etape
En faisant $n\to\infty$, par continuité de $g_m$ : $g_m(c)\ge\varepsilon$ pour tout $m$. Contradiction avec $g_m(c)\to0$.

@q La convergence uniforme permet-elle d'intervertir limite et intégrale sur $\mathbb R$ ?
Non, seulement sur un segment : $f_n=\frac1n\mathbb 1_{[0,n]}$ converge uniformément vers 0 avec $\int f_n=1$.
@q Énoncer le théorème de Dini.
Suite monotone de fonctions continues sur un compact, de limite simple continue : convergence uniforme.
@q Quelle convergence implique la convergence uniforme d'une série de fonctions ?
La convergence normale.
@q La limite uniforme de fonctions dérivables est-elle dérivable ?
Non : $\sqrt{x^2+1/n}\to|x|$ uniformément.

@video NwqCpjNvArs
@video 6AFBk8pE4pA
@video SxCmIO7I1-E
@video 8gDDCN8GWCo
@video i9yJGq66AL4
@video CpsxQDVE4ok
@video faK9o74yTFc (Øljen)
@video pfXcKqgl0Vk limite uniforme de fonctions continues (Øljen)
@video UWb13-xTGpA quatre modes de convergence (Øljen)
@video nuQA4RJAIeE développement : Dini

@sous B5.2 | Théorèmes d'approximation | heures=2
@cours
> **Théorème de Weierstrass.** Toute fonction continue sur un segment est limite uniforme de polynômes.

Preuves classiques : **polynômes de Bernstein** (preuve probabiliste, loi faible des grands nombres) ; convolution par des noyaux polynomiaux (Landau).

> **Weierstrass trigonométrique.** Toute fonction continue $2\pi$-périodique est limite uniforme de polynômes trigonométriques (Fejér).

**Stone-Weierstrass** (énoncé) : une sous-algèbre de $C(K,\mathbb R)$ qui contient les constantes et sépare les points est dense.

Applications : si $\int_0^1f(t)t^n\,dt=0$ pour tout $n$, alors $f=0$ ; densité de $C$ dans $L^p$ ; le théorème est faux sur $\mathbb R$ entier (compilation, énoncé 6.3).

@demo Moments nuls implique fonction nulle
@enonce
Soit $f$ continue sur $[0,1]$ avec $\int_0^1f(t)t^ndt=0$ pour tout $n$. Montrer que $f=0$.
@etape
Par linéarité, $\int_0^1fP=0$ pour tout polynôme $P$. Par Weierstrass, soit $P_n\to f$ uniformément.
@etape
$\left|\int f^2-\int fP_n\right|\le\|f\|_\infty\|f-P_n\|_\infty\to0$, donc $\int_0^1f^2=\lim\int fP_n=0$.
@etape
$f^2$ est continue positive d'intégrale nulle : $f=0$.

@q Énoncer le théorème de Weierstrass.
Toute fonction continue sur $[a,b]$ est limite uniforme d'une suite de polynômes.
@q Weierstrass est-il vrai sur $\mathbb R$ ?
Non : une limite uniforme de polynômes sur $\mathbb R$ est un polynôme (la différence de deux d'entre eux, bornée, est constante), donc $\sin$ n'en est pas une.
@q Citer une preuve du théorème de Weierstrass.
Les polynômes de Bernstein $B_n(f)(x)=\sum_k\binom nkf(k/n)x^k(1-x)^{n-k}$.

@video JoX_wXAhlLo
@video oRctyTekZlM Weierstrass (Øljen)
@video _Z07z13Tol4 polynômes de Bernstein
@comp 6.3

@sous B5.3 | Séries entières | heures=4
@cours
> **Lemme d'Abel et rayon.** Si $(a_nz_0^n)$ est bornée, $\sum a_nz^n$ converge absolument pour $|z|<|z_0|$. Il existe donc $R\in[0,+\infty]$ (**rayon de convergence**) : convergence absolue pour $|z|<R$, divergence grossière pour $|z|>R$.

Calcul : d'Alembert ($\left|\frac{a_{n+1}}{a_n}\right|\to\ell\Rightarrow R=\frac1\ell$), **Hadamard** $\frac1R=\limsup|a_n|^{1/n}$, comparaison.

> **Régularité.** Convergence normale sur tout disque fermé $|z|\le r<R$. La somme est continue sur le disque ouvert ; sur $]-R,R[$ elle est $C^\infty$, se dérive terme à terme (même rayon) et $a_n=\frac{f^{(n)}(0)}{n!}$.

**Développements usuels** : $e^x$, $\cos$, $\sin$, $\frac1{1-x}$, $\ln(1+x)$, $(1+x)^\alpha$, $\arctan$. Une fonction $C^\infty$ n'est pas toujours développable : $e^{-1/x^2}$ (prolongée par 0).

**Au bord** : théorème d'Abel radial ($\sum a_n$ converge $\Rightarrow\lim_{x\to1^-}\sum a_nx^n=\sum a_n$). Applications : $\sum\frac{(-1)^n}{n+1}=\ln2$, séries génératrices en combinatoire et probabilités, résolution d'équations différentielles.

@demo Lemme d'Abel
@enonce
Montrer que si $|a_nz_0^n|\le M$ pour tout $n$, la série $\sum a_nz^n$ converge absolument pour $|z|<|z_0|$.
@etape
$|a_nz^n|=|a_nz_0^n|\left|\frac z{z_0}\right|^n\le M\left|\frac z{z_0}\right|^n$.
@etape
Avec $\left|\frac z{z_0}\right|<1$, c'est le terme d'une série géométrique convergente : comparaison.

@demo $\sum_{n\ge1}\frac{(-1)^{n+1}}n=\ln2$
@enonce
Montrer cette égalité en utilisant $\ln(1+x)=\sum_{n\ge1}\frac{(-1)^{n+1}}nx^n$ sur $]-1,1[$.
@etape
Pour $x\in[0,1]$, la série $\sum\frac{(-1)^{n+1}}nx^n$ est alternée, à terme décroissant en valeur absolue : reste $|R_N(x)|\le\frac{x^{N+1}}{N+1}\le\frac1{N+1}$.
@etape
La convergence est donc uniforme sur $[0,1]$ ; la somme est continue sur $[0,1]$, donc en $1$ : $\sum\frac{(-1)^{n+1}}n=\lim_{x\to1^-}\ln(1+x)=\ln2$.

@q Définir le rayon de convergence.
$R=\sup\{r\ge0\mid(a_nr^n)\text{ bornée}\}$.
@q La série dérivée a-t-elle le même rayon ?
Oui.
@q Toute fonction $C^\infty$ est-elle développable en série entière ?
Non : $e^{-1/x^2}$ prolongée par $0$ a toutes ses dérivées nulles en $0$.
@q Que dit le théorème d'Abel radial ?
Si $\sum a_n$ converge, $\sum a_nx^n\to\sum a_n$ quand $x\to1^-$.

@video rfgSGYXKuWI
@video JUFua-oaIAs
@video p_Ux2s8hhMQ
@video 1dVKAN_Cwqk
@video f3C9enLV5FQ
@video KouGQHwCU1k
@video KZ-i8NJYBFA
@video A0av4x9a4Ao
@video N0cjuOYWzEY
@video 8UEtDg3nhAw (Øljen)
@video x6_IGSnf0vg expansion du rayon de convergence (Maths*)
@lb lecon:243

@sous B5.4 | Séries de Fourier | heures=4.5
@cours
Pour $f$ $2\pi$-périodique, continue par morceaux : $c_n(f)=\frac1{2\pi}\int_0^{2\pi}f(t)e^{-int}dt$, sommes partielles $S_N(f)=\sum_{|n|\le N}c_ne^{inx}$.

> **Cadre hilbertien.** Les $e_n(x)=e^{inx}$ forment une famille orthonormée pour $\langle f,g\rangle=\frac1{2\pi}\int_0^{2\pi}f\bar g$. **Bessel** : $\sum|c_n|^2\le\|f\|_2^2$. **Parseval** : égalité, et $S_N(f)\to f$ en moyenne quadratique.

> **Dirichlet.** Si $f$ est $C^1$ par morceaux, $S_N(f)(x)\to\frac{f(x^+)+f(x^-)}2$ en tout point.

> **Convergence normale.** Si $f$ est continue et $C^1$ par morceaux, $\sum|c_n|<\infty$ et $S_N(f)\to f$ uniformément.

> **Fejér.** Pour $f$ continue, les moyennes de Césaro $\sigma_N(f)$ convergent uniformément vers $f$. (Les $S_N(f)$ peuvent diverger en un point : il existe des fonctions continues dont la série de Fourier diverge.)

**Riemann-Lebesgue** : $c_n(f)\to0$. Régularité et décroissance : si $f$ est $C^k$, $c_n=o(n^{-k})$.

Applications : $\zeta(2)=\frac{\pi^2}6$, $\zeta(4)=\frac{\pi^4}{90}$, équation de la chaleur, inégalité isopérimétrique, inégalité de Wirtinger.

@demo $\zeta(2)=\pi^2/6$ par Parseval
@enonce
Soit $f$ $2\pi$-périodique valant $x$ sur $]-\pi,\pi[$. Calculer ses coefficients de Fourier et en déduire $\sum\frac1{n^2}$.
@etape
$c_0=0$ ($f$ impaire). Pour $n\ne0$, intégration par parties : $c_n=\frac1{2\pi}\int_{-\pi}^\pi xe^{-inx}dx=\frac{(-1)^n i}n$.
@etape
Parseval : $\sum_{n\ne0}\frac1{n^2}=\frac1{2\pi}\int_{-\pi}^\pi x^2dx=\frac{\pi^2}3$.
@etape
Par parité, $2\sum_{n\ge1}\frac1{n^2}=\frac{\pi^2}3$, d'où $\zeta(2)=\frac{\pi^2}6$.

@demo Inégalité de Bessel
@enonce
Montrer que $\sum_{|n|\le N}|c_n|^2\le\|f\|_2^2$.
@etape
$S_N(f)$ est la projection orthogonale de $f$ sur $\operatorname{Vect}(e_n,|n|\le N)$, car $\langle f-S_N,e_k\rangle=c_k-c_k=0$.
@etape
Pythagore : $\|f\|_2^2=\|S_N\|_2^2+\|f-S_N\|_2^2\ge\|S_N\|_2^2=\sum_{|n|\le N}|c_n|^2$.

@q Énoncer l'égalité de Parseval.
$\sum_{n\in\mathbb Z}|c_n(f)|^2=\frac1{2\pi}\int_0^{2\pi}|f|^2$.
@q Énoncer le théorème de Dirichlet.
Si $f$ est $C^1$ par morceaux, sa série de Fourier converge en tout $x$ vers la demi-somme des limites à gauche et à droite.
@q La série de Fourier d'une fonction continue converge-t-elle partout ?
Non (du Bois-Reymond) ; mais les moyennes de Fejér convergent uniformément.
@q Que dit le lemme de Riemann-Lebesgue ?
$c_n(f)\to0$ quand $|n|\to\infty$.

@video 2XvkiMMOLkM
@video WKYAFoKIBRE
@video RvZakVo2TeE
@video uKhyXAfLqJw
@video iD5KAsWsJd8
@video BJPFdqprXwQ
@video qH8ir4pEt1k
@video CPD4Cn0SR2o
@video 81B-5r1sXrg
@video OtglJmkxRLc
@video 7bjmrZOO0hY
@video Vrygl5u8Szc Parseval et ζ(2) (Øljen)
@megy 11@3-4
@best C8:*
@lb lecon:246
@lb dev:Formule de Poisson et fonction
@lb dev:Formule de Poisson et équivalent
@comp 6.4

@chapitre B6 | Calcul différentiel et équations différentielles | phase=2 | heures=14
@intro
Fonctions de plusieurs variables (différentielle, extrémums, inversion locale), puis équations différentielles : linéaires, et le théorème de Cauchy-Lipschitz (leçons 214, 215, 219, 220, 221).

@sous B6.1 | Différentielle, extrémums | heures=4
@cours
> **Définition.** $f:U\subset E\to F$ est différentiable en $a$ s'il existe $L$ linéaire continue avec $f(a+h)=f(a)+L(h)+o(\|h\|)$. On note $L=df(a)$.

Dérivées partielles, matrice jacobienne ; $f$ est $C^1$ ssi ses dérivées partielles existent et sont continues (dimension finie). Existence des dérivées partielles $\not\Rightarrow$ différentiable, ni même continue ($\frac{xy}{x^2+y^2}$).

**Règle de la chaîne** : $d(g\circ f)(a)=dg(f(a))\circ df(a)$. Exemples : $d(\det)(A)(H)=\operatorname{tr}({}^t\operatorname{com}(A)H)$, $d(A\mapsto A^{-1})(A)(H)=-A^{-1}HA^{-1}$.

**Inégalité des accroissements finis** : sur un convexe, $\|f(b)-f(a)\|\le\sup\|df\|\,\|b-a\|$.

> **Extrémums.** Un extremum local en un point **intérieur** est un point critique ($df(a)=0$). Avec $f$ de classe $C^2$ : si $df(a)=0$ et la **hessienne** est définie positive, minimum local strict ; si elle a une valeur propre $<0$, ce n'est pas un minimum.

> **Extrémums liés.** Si $f$ a un extremum sur $\{g_1=\dots=g_k=0\}$ en $a$ avec $dg_1(a),\dots,dg_k(a)$ indépendantes, alors $df(a)=\sum\lambda_idg_i(a)$ (multiplicateurs de Lagrange).

Méthode pour un extremum global : compacité pour l'existence, puis points critiques et bord. Convexité : un point critique d'une fonction convexe est un minimum global.

@demo Différentielle du déterminant en $I_n$
@enonce
Montrer que $\det(I_n+H)=1+\operatorname{tr}(H)+o(\|H\|)$.
@etape
$\det(I_n+H)=\sum_\sigma\varepsilon(\sigma)\prod_i(\delta_{\sigma(i)i}+h_{\sigma(i)i})$. Pour $\sigma\ne\mathrm{id}$, au moins deux indices vérifient $\sigma(i)\ne i$ : le produit contient au moins deux facteurs $h$, il est $O(\|H\|^2)$.
@etape
Pour $\sigma=\mathrm{id}$ : $\prod(1+h_{ii})=1+\sum h_{ii}+O(\|H\|^2)$. D'où $d(\det)(I_n)=\operatorname{tr}$.
@etape
Pour $A$ inversible : $\det(A+H)=\det A\det(I_n+A^{-1}H)=\det A+\det A\operatorname{tr}(A^{-1}H)+o(\|H\|)$.

@demo Condition nécessaire d'extremum
@enonce
Montrer que si $f:U\to\mathbb R$ ($U$ ouvert) est différentiable en $a$ et a un minimum local en $a$, alors $df(a)=0$.
@etape
Soit $h$ fixé. $\varphi(t)=f(a+th)$ est définie près de $0$ ($U$ ouvert), dérivable en $0$ de dérivée $df(a)(h)$, et a un minimum local en $0$.
@etape
En une variable : $\varphi'(0)=0$ (taux d'accroissement de signes opposés à gauche et à droite). Donc $df(a)(h)=0$ pour tout $h$.

@q Les dérivées partielles suffisent-elles pour la différentiabilité ?
Non ; il faut par exemple qu'elles soient continues (fonction $C^1$).
@q Que vaut la différentielle de $A\mapsto A^{-1}$ ?
$H\mapsto-A^{-1}HA^{-1}$.
@q CNS pour un minimum local d'une fonction $C^2$ ?
Condition nécessaire : $df(a)=0$, hessienne positive. Suffisante : $df(a)=0$, hessienne définie positive.
@q Énoncer le théorème des extrémums liés.
En un extremum de $f$ sur $\{g=0\}$, avec les $dg_i(a)$ libres, $df(a)$ est combinaison linéaire des $dg_i(a)$.

@video S45T4tBjPRE la différentielle (Øljen)
@video Hq049xg_qjU gradient et dérivées directionnelles (Øljen)
@video p-B8jj2Jrbw
@lb dev:Théorème des extrema liés

@sous B6.2 | Inversion locale et fonctions implicites | heures=3
@cours
> **Théorème d'inversion locale.** Si $f:U\to\mathbb R^n$ est $C^1$ et $df(a)$ est inversible, $f$ réalise un $C^1$-difféomorphisme d'un voisinage de $a$ sur un voisinage de $f(a)$.

> **Inversion globale.** Si $f$ est $C^1$, **injective** et $df(x)$ inversible partout, $f$ est un $C^1$-difféomorphisme de $U$ sur $f(U)$ (ouvert).

> **Fonctions implicites.** Si $F:\mathbb R^n\times\mathbb R^p\to\mathbb R^p$ est $C^1$, $F(a,b)=0$ et $\partial_yF(a,b)$ inversible, il existe des voisinages $V$ de $a$, $W$ de $b$ et $\varphi:V\to W$ de classe $C^1$ tels que : $(x,y)\in V\times W$ et $F(x,y)=0$ $\iff y=\varphi(x)$.

La preuve de l'inversion locale utilise le point fixe de Picard ; les fonctions implicites s'en déduisent avec $(x,y)\mapsto(x,F(x,y))$.

Applications : racines d'un polynôme fonctions $C^\infty$ des coefficients (racines simples), sous-variétés, coordonnées polaires, $\exp$ est un difféomorphisme local en $0$ sur $\mathcal M_n$, existence de racines carrées de matrices proches de $I_n$.

@demo Les racines simples dépendent régulièrement des coefficients
@enonce
Soit $P_0$ de degré $n$ et $x_0$ racine simple. Montrer que pour $P$ proche de $P_0$ (dans $\mathbb R_n[X]$), il existe une racine $x(P)$ proche de $x_0$, fonction $C^1$ de $P$.
@etape
$F:\mathbb R_n[X]\times\mathbb R\to\mathbb R$, $F(P,x)=P(x)$ est polynomiale en les coefficients et en $x$, donc $C^1$. $F(P_0,x_0)=0$.
@etape
$\partial_xF(P_0,x_0)=P_0'(x_0)\ne0$ (racine simple). Le théorème des fonctions implicites donne $\varphi$ de classe $C^1$ avec $P(\varphi(P))=0$ près de $(P_0,x_0)$.

@q Énoncer le théorème d'inversion locale.
$f$ de classe $C^1$, $df(a)$ inversible : $f$ est un difféomorphisme local au voisinage de $a$.
@q Une fonction $C^1$ à différentielle partout inversible est-elle injective ?
Non : $(r,\theta)\mapsto(r\cos\theta,r\sin\theta)$ sur $]0,+\infty[\times\mathbb R$.
@q Quelle hypothèse dans le théorème des fonctions implicites ?
$\partial_yF(a,b)$ inversible.

@lb lecon:214
@best C9:*

@sous B6.3 | Équations différentielles linéaires | heures=3.5
@cours
**Ordre 1 scalaire.** $y'=a(t)y+b(t)$ ($a,b$ continues sur $I$) : $y=Ce^{A(t)}+y_p$, avec $A'=a$ et $y_p$ par **variation de la constante**.

**Systèmes.** $X'=A(t)X+B(t)$, $A,B$ continues sur $I$ : pour tout $(t_0,X_0)$, solution unique sur **tout** $I$ (Cauchy-Lipschitz linéaire). L'ensemble des solutions de l'équation homogène est un espace vectoriel de dimension $n$.

**Coefficients constants.** $X'=AX$ : $X(t)=e^{(t-t_0)A}X_0$. Ordre 2 scalaire $y''+ay'+by=0$ : équation caractéristique $r^2+ar+b=0$.

> **Wronskien.** Pour $n$ solutions de $X'=A(t)X$, $W(t)=\det(X_1,\dots,X_n)$ vérifie $W'=\operatorname{tr}(A)W$ (**Liouville**) ; donc $W$ est nul partout ou nulle part.

**Variation des constantes** (ordre 2, systèmes), **méthode de Lagrange**. Équations à coefficients non constants : séries entières, changements de variable ou d'inconnue, recollement aux points où le coefficient dominant s'annule.

**Étude qualitative** : zéros des solutions de $y''+q(t)y=0$ (Sturm), stabilité de $X'=AX$ (valeurs propres de partie réelle $<0$).

@demo Variation de la constante (ordre 1)
@enonce
Résoudre $y'=a(t)y+b(t)$ sur $I$, $a,b$ continues.
@etape
Soit $A$ une primitive de $a$. Pour toute $y$ dérivable, posons $z=ye^{-A}$ : $z'=(y'-ay)e^{-A}$. Donc $y$ est solution ssi $z'=be^{-A}$.
@etape
Soit $z(t)=C+\int_{t_0}^tb(s)e^{-A(s)}ds$, d'où $y(t)=Ce^{A(t)}+e^{A(t)}\int_{t_0}^tb(s)e^{-A(s)}ds$, $C\in\mathbb R$. Toutes les étapes sont des équivalences.

@demo Formule de Liouville
@enonce
Soient $X_1,\dots,X_n$ des solutions de $X'=A(t)X$. Montrer que $W=\det(X_1,\dots,X_n)$ vérifie $W'=\operatorname{tr}(A)W$.
@etape
Si $W(t_0)\ne0$, notons $M(t)$ la matrice des $X_i$ : $M'=AM$. Par la différentielle du déterminant, $W'(t)=\det M\operatorname{tr}(M^{-1}M')=W\operatorname{tr}(M^{-1}AM)=W\operatorname{tr}A$.
@etape
Pour traiter aussi les points où $W=0$ : on développe la dérivée du déterminant colonne par colonne ($W'=\sum_j\det(\dots,X_j',\dots)$) et on remplace $X_j'=AX_j$ ; un calcul de forme multilinéaire alternée donne $\operatorname{tr}(A)W$.
@etape
Conséquence : $W(t)=W(t_0)e^{\int_{t_0}^t\operatorname{tr}A}$, nul partout ou nulle part.

@q Dimension de l'espace des solutions de $X'=A(t)X$ en dimension $n$ ?
$n$.
@q Que dit la formule de Liouville ?
$W(t)=W(t_0)\exp\int_{t_0}^t\operatorname{tr}A(s)ds$.
@q Solutions de $y''+\omega^2y=0$ ?
$y=A\cos\omega t+B\sin\omega t$.
@q Les solutions d'une équation linéaire sont-elles définies sur tout l'intervalle ?
Oui, contrairement au cas non linéaire ($y'=y^2$ explose).

@video BtWqkWzjS6c
@video XV6wxwZhyeo
@video 0PlIL8do8Rc (Øljen)
@video i0U9uT4YH08
@video L-5khrMhnbc
@lb lecon:221
@lb dev:Nombres de zéros des solutions

@sous B6.4 | Théorème de Cauchy-Lipschitz | heures=3.5
@cours
On considère $y'=f(t,y)$, $f:U\subset\mathbb R\times\mathbb R^n\to\mathbb R^n$ continue.

> **Cauchy-Lipschitz.** Si $f$ est continue et **localement lipschitzienne en $y$** (par exemple $C^1$), pour tout $(t_0,y_0)\in U$ il existe une unique **solution maximale**, définie sur un intervalle ouvert.

> **Sortie de tout compact (explosion).** Si la solution maximale est définie sur $]\alpha,\beta[$ avec $\beta<+\infty$, alors $(t,y(t))$ sort de tout compact de $U$ quand $t\to\beta$. Pour $U=I\times\mathbb R^n$ : $\|y(t)\|\to+\infty$.

> **Lemme de Grönwall.** Si $u(t)\le a+\int_{t_0}^tk(s)u(s)ds$ avec $k\ge0$, alors $u(t)\le a\exp\int_{t_0}^tk$.

Conséquences : unicité, dépendance continue en la condition initiale, solutions globales quand $f$ est sous-linéaire ($\|f(t,y)\|\le a(t)\|y\|+b(t)$).

Sans Lipschitz : $y'=2\sqrt{|y|}$, $y(0)=0$ a une infinité de solutions (Peano garantit seulement l'existence).

**Étude qualitative** : équations autonomes, points d'équilibre, stabilité (Lyapunov, linéarisé), portraits de phase (Lotka-Volterra, pendule), intégrales premières.

@demo Lemme de Grönwall
@enonce
Soient $u,k$ continues, $k\ge0$, $u(t)\le a+\int_{t_0}^tk(s)u(s)ds$ pour $t\ge t_0$. Montrer $u(t)\le a\exp\int_{t_0}^tk$.
@etape
Posons $v(t)=a+\int_{t_0}^tku$, de sorte que $u\le v$ et $v'=ku\le kv$ (car $k\ge0$).
@etape
Avec $K(t)=\int_{t_0}^tk$ : $(ve^{-K})'=(v'-kv)e^{-K}\le0$. Donc $v(t)e^{-K(t)}\le v(t_0)=a$.
@etape
D'où $u(t)\le v(t)\le ae^{K(t)}$.

@demo Une solution qui explose
@enonce
Résoudre $y'=y^2$, $y(0)=1$, et décrire la solution maximale.
@etape
$f(y)=y^2$ est $C^1$ : Cauchy-Lipschitz s'applique. Sur l'intervalle où $y\ne0$, $\left(-\frac1y\right)'=1$, d'où $-\frac1y=t-1$, soit $y=\frac1{1-t}$.
@etape
Cette fonction est solution sur $]-\infty,1[$ et tend vers $+\infty$ en $1$ : c'est la solution maximale (on ne peut pas la prolonger), conformément au théorème d'explosion.

@q Énoncer le théorème de Cauchy-Lipschitz.
$f$ continue, localement lipschitzienne en $y$ : existence et unicité d'une solution maximale pour chaque condition initiale.
@q Énoncer le lemme de Grönwall.
$u\le a+\int ku$ avec $k\ge0$ implique $u\le a\,e^{\int k}$.
@q Donner une équation sans unicité.
$y'=2\sqrt{|y|}$, $y(0)=0$ : $y=0$ et $y=t^2$ ($t\ge0$) sont solutions.
@q Que dit le théorème de sortie de tout compact ?
Une solution maximale non globale sort de tout compact de l'ouvert de définition aux bornes finies de son intervalle.

@megy 12@*
@megy 14@*
@best C10:*
@lb lecon:220
@lb dev:Cauchy–Lipschitz et lemme de Gronwall
@comp 11.1

@chapitre B7 | Intégration de Lebesgue et analyse hilbertienne | phase=2 | heures=16
@intro
Indispensable pour votre option A : les probabilités générales sont de la théorie de la mesure. Les séries « Lebesgue » de Maths Adultes et « espaces Lp » d'Alpha Math Agreg couvrent tout le chapitre.

@sous B7.1 | Tribus, mesures, fonctions mesurables | heures=3
@cours
> **Définitions.** Une **tribu** $\mathcal A$ sur $X$ contient $X$, est stable par complémentaire et réunion dénombrable. Une **mesure** $\mu:\mathcal A\to[0,+\infty]$ vérifie $\mu(\varnothing)=0$ et la $\sigma$-additivité. La tribu **engendrée** par une famille est la plus petite tribu qui la contient ; la tribu **borélienne** de $\mathbb R$ est engendrée par les ouverts (ou par les intervalles $]-\infty,a]$).

> **Mesure de Lebesgue.** Il existe une unique mesure $\lambda$ sur les boréliens de $\mathbb R$ telle que $\lambda([a,b])=b-a$. Elle est invariante par translation.

**Unicité des mesures** (lemme des classes monotones, ou de Dynkin) : deux mesures finies qui coïncident sur une famille stable par intersection finie qui engendre la tribu sont égales. C'est pourquoi la fonction de répartition caractérise une loi.

Continuité monotone, sous-additivité, Borel-Cantelli (comme en P1.1). Ensembles **négligeables** : $\mathbb Q$ est de mesure nulle ; l'ensemble de Cantor est non dénombrable et de mesure nulle.

> **Fonctions mesurables.** $f:(X,\mathcal A)\to\mathbb R$ est mesurable si $f^{-1}(B)\in\mathcal A$ pour tout borélien $B$ (il suffit pour $B=]-\infty,a]$). Les fonctions continues, les limites simples de fonctions mesurables, les sup et inf dénombrables le sont.

@demo Une intersection de tribus est une tribu
@enonce
Montrer qu'une intersection quelconque de tribus sur $X$ est une tribu, et en déduire l'existence de la tribu engendrée par $\mathcal C\subset\mathcal P(X)$.
@etape
Soit $(\mathcal A_i)_{i\in I}$ des tribus et $\mathcal A=\bigcap_i\mathcal A_i$. $X\in\mathcal A_i$ pour tout $i$, donc $X\in\mathcal A$.
@etape
Si $A\in\mathcal A$, alors $A\in\mathcal A_i$ pour tout $i$, donc $X\setminus A\in\mathcal A_i$ pour tout $i$. Même raisonnement pour une réunion dénombrable.
@etape
La tribu engendrée par $\mathcal C$ est l'intersection de toutes les tribus contenant $\mathcal C$ (il y en a au moins une : $\mathcal P(X)$).

@q Définir une mesure.
$\mu:\mathcal A\to[0,+\infty]$ avec $\mu(\varnothing)=0$ et $\mu(\bigsqcup A_n)=\sum\mu(A_n)$.
@q Une réunion de deux tribus est-elle une tribu ?
Non en général.
@q Donner un ensemble non dénombrable de mesure nulle.
L'ensemble triadique de Cantor.
@q Pourquoi suffit-il de tester $f^{-1}(]-\infty,a])$ pour la mesurabilité ?
Les intervalles $]-\infty,a]$ engendrent la tribu borélienne, et $\{B\mid f^{-1}(B)\in\mathcal A\}$ est une tribu.

@video OmhEVOrHNZY
@video JGrpKYOyeN8
@video yH8abQTgkDE
@video VU1ZfbI0NP8
@video yBLpevxCicE
@video 8KaFk972ceg
@best C3:Un espace de Baire A ⊂ R non dénombrable et de mesure nulle

@sous B7.2 | Intégrale et théorèmes de convergence | heures=4
@cours
Construction : fonctions étagées positives, puis $\int f=\sup\{\int\varphi\mid\varphi\text{ étagée},0\le\varphi\le f\}$ pour $f\ge0$ mesurable, puis $f=f^+-f^-$ **intégrable** si $\int|f|<\infty$.

> **Convergence monotone (Beppo Levi).** Si $0\le f_n\uparrow f$, alors $\int f_n\to\int f$.

> **Lemme de Fatou.** Pour $f_n\ge0$ : $\int\liminf f_n\le\liminf\int f_n$.

> **Convergence dominée.** Si $f_n\to f$ presque partout et $|f_n|\le g$ avec $g$ intégrable, alors $\int|f_n-f|\to0$, en particulier $\int f_n\to\int f$.

Conséquences : interversion série-intégrale ($\sum\int|f_n|<\infty\Rightarrow\int\sum f_n=\sum\int f_n$), l'intégrale de Riemann d'une fonction continue sur un segment coïncide avec celle de Lebesgue, et une fonction absolument intégrable au sens généralisé est Lebesgue-intégrable.

**Presque partout.** $\int|f|=0\iff f=0$ presque partout. L'espace $L^1$ est formé des classes de fonctions intégrables modulo l'égalité presque partout.

@demo Convergence dominée, à partir de Fatou
@enonce
Démontrer le théorème de convergence dominée à partir du lemme de Fatou.
@etape
$|f|\le g$ presque partout, donc $f$ est intégrable. Les fonctions $2g-|f_n-f|$ sont positives (car $|f_n-f|\le2g$).
@etape
Fatou : $\int\liminf(2g-|f_n-f|)\le\liminf\int(2g-|f_n-f|)$, soit $\int2g\le\int2g-\limsup\int|f_n-f|$ (la $\liminf$ de $2g-|f_n-f|$ vaut $2g$ presque partout).
@etape
$\int2g$ étant fini, $\limsup\int|f_n-f|\le0$ : donc $\int|f_n-f|\to0$.

@demo Interversion série-intégrale
@enonce
Montrer que si $\sum_n\int|f_n|<\infty$, alors $\sum f_n$ converge presque partout et $\int\sum f_n=\sum\int f_n$. (Compilation, énoncé 6.5.)
@etape
Par convergence monotone, $\int\sum_n|f_n|=\sum_n\int|f_n|<\infty$. Donc $g=\sum|f_n|$ est finie presque partout : la série converge absolument presque partout.
@etape
Les sommes partielles $S_N=\sum_{n\le N}f_n$ vérifient $|S_N|\le g$, intégrable. Convergence dominée : $\int S_N\to\int\sum f_n$, et $\int S_N=\sum_{n\le N}\int f_n$.

@q Énoncer le théorème de convergence monotone.
Si $0\le f_n$ croît vers $f$ (presque partout), $\int f_n\to\int f$.
@q Énoncer le lemme de Fatou.
Pour $f_n\ge0$ mesurables : $\int\liminf f_n\le\liminf\int f_n$.
@q Énoncer le théorème de convergence dominée.
$f_n\to f$ p.p., $|f_n|\le g$ intégrable : $\int f_n\to\int f$.
@q Donner une suite qui converge simplement vers $0$ sans que les intégrales tendent vers $0$.
$f_n=n\mathbb 1_{]0,1/n]}$ (pas de domination intégrable).

@video 3iEP_tXDc_s
@video 3qkRLnVIT9Y
@video IWP0vyiNpAE
@video DMbFBNiLboA
@video nD_5dKJ_WA8
@video WV6dRoOMOZI
@video Sw7tsJl_kh4 problème d'interversion (Øljen)
@comp 6.5
@comp 6.7

@sous B7.3 | Intégrales à paramètre, Fubini | heures=3
@cours
> **Continuité sous l'intégrale.** $F(x)=\int f(x,t)\,d\mu(t)$ est continue si $f(\cdot,t)$ est continue pour presque tout $t$ et $|f(x,t)|\le g(t)$ intégrable (domination **indépendante de $x$**, au moins localement).

> **Dérivation sous l'intégrale.** Si de plus $\partial_xf$ existe et $|\partial_xf(x,t)|\le h(t)$ intégrable, alors $F'(x)=\int\partial_xf(x,t)\,dt$.

Exemples : $\Gamma$ est $C^\infty$ sur $]0,+\infty[$ ; transformée de Fourier ; $\int_0^{+\infty}e^{-t^2}\cos(xt)dt=\frac{\sqrt\pi}2e^{-x^2/4}$ (équation différentielle).

> **Fubini-Tonelli.** Pour $f\ge0$ mesurable sur $X\times Y$ ($\sigma$-finis), $\iint f=\int_X\left(\int_Yf\right)=\int_Y\left(\int_Xf\right)$ (Tonelli). Si $\iint|f|<\infty$, l'égalité vaut pour $f$ de signe quelconque (Fubini).

**Changement de variables** dans $\mathbb R^n$ : $\int_{\varphi(U)}f=\int_Uf\circ\varphi\,|\det d\varphi|$. Coordonnées polaires : $\int_{\mathbb R^2}e^{-(x^2+y^2)}=\pi$, d'où l'intégrale de Gauss.

@demo L'intégrale de Gauss par Fubini
@enonce
Montrer que $I=\int_{-\infty}^{+\infty}e^{-x^2}dx=\sqrt\pi$.
@etape
Par Tonelli (fonction positive), $I^2=\iint_{\mathbb R^2}e^{-(x^2+y^2)}dx\,dy$.
@etape
Coordonnées polaires (jacobien $r$) : $I^2=\int_0^{2\pi}\int_0^{+\infty}e^{-r^2}r\,dr\,d\theta=2\pi\left[-\frac{e^{-r^2}}2\right]_0^{+\infty}=\pi$.
@etape
$I>0$, donc $I=\sqrt\pi$.

@q Quelle hypothèse pour la continuité d'une intégrale à paramètre ?
Continuité en $x$ pour presque tout $t$ et domination $|f(x,t)|\le g(t)$, $g$ intégrable indépendante de $x$.
@q Quelle différence entre Fubini et Tonelli ?
Tonelli : fonctions positives, sans condition. Fubini : fonctions intégrables sur le produit.
@q Donner un exemple où l'on ne peut pas intervertir les intégrales.
$f(x,y)=\frac{x^2-y^2}{(x^2+y^2)^2}$ sur $[0,1]^2$ : les deux intégrales itérées valent $\pm\frac\pi4$.

@video gka1kMe_sis
@video RubHGfHttQc
@video VifABwgO0fQ
@video 5k7IR5K9sO0
@video HrFIGCN6SjY
@video i_56GPebNao
@video iA64QaK9R9s
@lb lecon:239

@sous B7.4 | Espaces $L^p$, Hilbert, convolution | heures=3
@cours
$L^p$ ($1\le p<\infty$) : classes de fonctions avec $\int|f|^p<\infty$, normé par $\|f\|_p=(\int|f|^p)^{1/p}$ ; $L^\infty$ : fonctions essentiellement bornées.

> **Hölder.** $\|fg\|_1\le\|f\|_p\|g\|_q$ si $\frac1p+\frac1q=1$. **Minkowski** : inégalité triangulaire de $\|\cdot\|_p$.

> **Riesz-Fischer.** $L^p$ est complet. Toute suite convergente dans $L^p$ a une sous-suite qui converge presque partout.

Sur une mesure **finie** (probabilité !), $L^q\subset L^p$ si $p\le q$. Sur $\mathbb R$, aucune inclusion. Densités : fonctions continues à support compact, fonctions étagées, $C^\infty_c$ sont denses dans $L^p$ ($p<\infty$).

> **Espaces de Hilbert.** $L^2$ est un Hilbert. **Projection sur un convexe fermé**, théorème de **représentation de Riesz** ($\varphi(x)=\langle x,a\rangle$), **bases hilbertiennes** (Fourier, polynômes orthogonaux), Parseval.

**Convolution.** $(f*g)(x)=\int f(x-t)g(t)dt$ ; $\|f*g\|_1\le\|f\|_1\|g\|_1$ ; la convolution par une **approximation de l'unité** $\rho_n$ donne des fonctions régulières qui convergent vers $f$ (dans $L^p$, uniformément si $f$ est uniformément continue).

@demo Inégalité de Hölder
@enonce
Montrer que $\int|fg|\le\|f\|_p\|g\|_q$ pour $\frac1p+\frac1q=1$, $p>1$.
@etape
Inégalité de Young : $ab\le\frac{a^p}p+\frac{b^q}q$ pour $a,b\ge0$ (concavité du logarithme : $\ln(\frac{a^p}p+\frac{b^q}q)\ge\frac1p\ln a^p+\frac1q\ln b^q$).
@etape
Si $\|f\|_p$ ou $\|g\|_q$ est nul, $fg=0$ p.p. Sinon, quitte à normaliser, $\|f\|_p=\|g\|_q=1$. Alors $\int|fg|\le\frac1p\int|f|^p+\frac1q\int|g|^q=\frac1p+\frac1q=1$.

@q Énoncer l'inégalité de Hölder.
$\|fg\|_1\le\|f\|_p\|g\|_q$ avec $\frac1p+\frac1q=1$.
@q $L^2(\mathbb R)\subset L^1(\mathbb R)$ ?
Non ($\frac1{1+|x|}$), et $L^1\not\subset L^2$ non plus ($\frac{\mathbb 1_{]0,1]}}{\sqrt x}$). Sur un espace de probabilité, $L^2\subset L^1$.
@q La convergence dans $L^p$ implique-t-elle la convergence presque partout ?
Pour une sous-suite seulement (la « bosse glissante » converge dans $L^1$ et nulle part).
@q Énoncer le théorème de représentation de Riesz.
Toute forme linéaire continue sur un Hilbert $H$ s'écrit $x\mapsto\langle x,a\rangle$ pour un unique $a\in H$.

@video -hhFWDMFW_g
@video xCT4WsRyEM0
@video ZM9W_oP9pb4
@video 8M6e_IdncD0
@video 3QHLNtKlypo introduction aux distributions (Øljen, hors programme)
@video vO3coCDAKoE développement : H1 est un Hilbert
@lb annexe:Théorèmes de densité dans les Lp

@sous B7.5 | Transformée de Fourier | heures=3
@cours
Pour $f\in L^1(\mathbb R)$ : $\hat f(\xi)=\int_{\mathbb R}f(x)e^{-ix\xi}dx$ (les conventions varient : voir l'annexe de Le Barbenchon).

> **Propriétés.** $\hat f$ est continue, bornée par $\|f\|_1$, et tend vers $0$ à l'infini (**Riemann-Lebesgue**). $\widehat{f*g}=\hat f\hat g$. Régularité $\leftrightarrow$ décroissance : $\widehat{f'}(\xi)=i\xi\hat f(\xi)$, $\widehat{xf}=i\hat f'$.

> **Gaussienne.** $\widehat{e^{-x^2/2}}(\xi)=\sqrt{2\pi}\,e^{-\xi^2/2}$.

> **Inversion.** Si $f$ et $\hat f$ sont intégrables, $f(x)=\frac1{2\pi}\int\hat f(\xi)e^{ix\xi}d\xi$ presque partout. Donc $\mathcal F$ est injective sur $L^1$.

**Plancherel** : $\mathcal F$ se prolonge en une isométrie (à constante près) de $L^2$. **Formule de Poisson** : $\sum_nf(n)=\sum_k\hat f(2\pi k)$ sous hypothèses. Lien avec les probabilités : la fonction caractéristique $\varphi_X(t)=E(e^{itX})$ est une transformée de Fourier.

@demo Transformée de la gaussienne
@enonce
Calculer $\hat g$ pour $g(x)=e^{-x^2/2}$.
@etape
$\hat g(\xi)=\int e^{-x^2/2}e^{-ix\xi}dx$. Dérivation sous l'intégrale (domination par $|x|e^{-x^2/2}$) : $\hat g'(\xi)=\int-ixe^{-x^2/2}e^{-ix\xi}dx$.
@etape
Intégration par parties avec $-xe^{-x^2/2}=(e^{-x^2/2})'$ : $\hat g'(\xi)=i\left[e^{-x^2/2}e^{-ix\xi}\right]-i\int e^{-x^2/2}(-i\xi)e^{-ix\xi}dx=-\xi\hat g(\xi)$.
@etape
Donc $\hat g(\xi)=\hat g(0)e^{-\xi^2/2}$, et $\hat g(0)=\int e^{-x^2/2}=\sqrt{2\pi}$.

@q Énoncer le lemme de Riemann-Lebesgue.
Si $f\in L^1(\mathbb R)$, $\hat f$ tend vers $0$ en $\pm\infty$.
@q Que vaut $\widehat{f*g}$ ?
$\hat f\,\hat g$.
@q L'inclusion $\mathcal F(L^1)\subset C_0$ est-elle une égalité ?
Non (bestiaire, « L'inclusion $\mathcal F(L^1(\mathbb R))\subset C_0(\mathbb R)$ est stricte »).

@video 6Oi_jzUNwB4
@video 9yK5EEMnmS0
@video E217GUogii8
@megy 10@3-4
@megy 9@3
@best C12:*
@lb lecon:250
@lb annexe:Conventions Transformation de Fourier
@lb dev:Formule de Poisson et Shannon
@comp 6.6
@comp 6.8

@chapitre B8 | Analyse complexe | phase=2 | heures=10
@intro
Les fonctions holomorphes ont des propriétés « magiques » : analytiques, déterminées par leurs valeurs sur un petit ensemble, calcul d'intégrales réelles par les résidus (leçons 235, 236, 243, 245). Les séries « Analyse complexe » de Maths* et « fonctions holomorphes » d'Alpha Math Agreg sont excellentes.

@sous B8.1 | Holomorphie, séries entières, Cauchy-Riemann | heures=3
@cours
> **Définition.** $f:U\to\mathbb C$ ($U$ ouvert de $\mathbb C$) est **holomorphe** si $\frac{f(z+h)-f(z)}h$ a une limite quand $h\to0$ dans $\mathbb C$, en tout $z\in U$.

> **Cauchy-Riemann.** $f=P+iQ$ est holomorphe ssi elle est $\mathbb R$-différentiable et $\partial_xP=\partial_yQ$, $\partial_yP=-\partial_xQ$ ; autrement dit $\partial_{\bar z}f=0$. Alors $P$ et $Q$ sont harmoniques.

Une série entière est holomorphe sur son disque de convergence. **Exponentielle complexe**, $\cos$, $\sin$ ; **logarithmes** : il n'existe pas de logarithme continu sur $\mathbb C^*$, mais il en existe sur $\mathbb C\setminus\mathbb R_-$ (détermination principale).

**Intégrale curviligne** $\int_\gamma f(z)dz=\int_a^bf(\gamma(t))\gamma'(t)dt$. Si $f$ a une primitive holomorphe $F$, $\int_\gamma f=F(\gamma(b))-F(\gamma(a))$ ; donc l'intégrale sur un lacet est nulle. $\int_{|z|=1}\frac{dz}z=2i\pi\ne0$ : $\frac1z$ n'a pas de primitive sur $\mathbb C^*$.

@demo $\int_{|z|=r}\frac{dz}z=2i\pi$
@enonce
Calculer $\int_\gamma\frac{dz}z$ pour $\gamma(t)=re^{it}$, $t\in[0,2\pi]$, et en déduire que $z\mapsto\frac1z$ n'a pas de primitive holomorphe sur $\mathbb C^*$.
@etape
$\gamma'(t)=ire^{it}$, donc $\int_\gamma\frac{dz}z=\int_0^{2\pi}\frac{ire^{it}}{re^{it}}dt=2i\pi$.
@etape
Si $F$ était une primitive, l'intégrale sur le lacet fermé vaudrait $F(\gamma(2\pi))-F(\gamma(0))=0$. Contradiction.

@q Énoncer les équations de Cauchy-Riemann.
$\partial_xP=\partial_yQ$ et $\partial_yP=-\partial_xQ$.
@q $z\mapsto\bar z$ est-elle holomorphe ?
Non ($\partial_{\bar z}\bar z=1$).
@q Existe-t-il un logarithme continu sur $\mathbb C^*$ ?
Non ; il en existe sur $\mathbb C\setminus\mathbb R_-$, ou sur tout ouvert simplement connexe ne contenant pas $0$.

@video RWEi_8ZtFNA
@video aodAeFaFv-w Cauchy-Riemann (Øljen)
@video rTjdP4eBrow
@video fp2OgEOP9pU
@video Bxw3iqXECR0
@video IVE0GaWeyww holomorphie des fonctions analytiques (Øljen)
@video uqwhnDRAhyU graphes de fonctions complexes en 3D

@sous B8.2 | Formule de Cauchy et conséquences | heures=4
@cours
> **Théorème de Cauchy.** Si $f$ est holomorphe sur un ouvert **étoilé** (ou simplement connexe) $U$, $\int_\gamma f=0$ pour tout lacet $\gamma$ de $U$.

> **Formule de Cauchy.** Si $\bar D(a,r)\subset U$, pour $|z-a|<r$ : $f(z)=\frac1{2i\pi}\int_{|w-a|=r}\frac{f(w)}{w-z}dw$.

> **Conséquences.**
> - **Analyticité** : $f$ est développable en série entière sur tout disque inclus dans $U$ ; donc $C^\infty$, et $f'$ est holomorphe.
> - **Inégalités de Cauchy** : $|a_n|\le\frac{M(r)}{r^n}$.
> - **Liouville** : une fonction entière bornée est constante. D'où d'Alembert-Gauss.
> - **Zéros isolés / prolongement analytique** : sur un ouvert **connexe**, si $f$ s'annule sur une partie ayant un point d'accumulation, $f=0$.
> - **Principe du maximum** : $|f|$ n'a pas de maximum local sur un ouvert connexe, sauf si $f$ est constante.
> - **Weierstrass** : une limite uniforme sur tout compact de fonctions holomorphes est holomorphe.

@demo Le théorème de Liouville et d'Alembert-Gauss
@enonce
Montrer qu'une fonction entière bornée est constante, et en déduire que tout polynôme non constant a une racine dans $\mathbb C$.
@etape
$f(z)=\sum a_nz^n$ sur $\mathbb C$. Inégalités de Cauchy : $|a_n|\le\frac M{r^n}$ pour tout $r>0$, où $|f|\le M$.
@etape
Pour $n\ge1$, $r\to+\infty$ donne $a_n=0$ : $f=a_0$ est constante.
@etape
Si $P$ non constant n'a pas de racine, $\frac1P$ est entière. $|P(z)|\to+\infty$ quand $|z|\to\infty$, donc $\frac1P$ est bornée (petite hors d'un grand disque, continue sur le disque compact). Liouville : $\frac1P$ constante, donc $P$ aussi. Contradiction.

@demo Principe des zéros isolés
@enonce
Soit $f$ holomorphe sur $D(a,r)$, non identiquement nulle, avec $f(a)=0$. Montrer que $a$ est un zéro isolé.
@etape
$f(z)=\sum_na_n(z-a)^n$ sur $D(a,r)$, et les $a_n$ ne sont pas tous nuls. Soit $k$ le plus petit indice avec $a_k\ne0$ ($k\ge1$).
@etape
$f(z)=(z-a)^kg(z)$ avec $g(z)=\sum_{n\ge k}a_n(z-a)^{n-k}$, continue et $g(a)=a_k\ne0$. Donc $g\ne0$ près de $a$.
@etape
Ainsi $f(z)\ne0$ pour $0<|z-a|<\delta$. Sur un ouvert connexe, un argument de connexité étend cela : l'ensemble des points où toutes les dérivées s'annulent est ouvert et fermé.

@q Énoncer la formule de Cauchy pour un disque.
$f(z)=\frac1{2i\pi}\int_{|w-a|=r}\frac{f(w)}{w-z}dw$ pour $|z-a|<r$, si $\bar D(a,r)\subset U$.
@q Énoncer le théorème de Liouville.
Une fonction entière bornée est constante.
@q Énoncer le principe du prolongement analytique.
Deux fonctions holomorphes sur un ouvert connexe qui coïncident sur un ensemble ayant un point d'accumulation sont égales.
@q $\sin$ est-elle bornée sur $\mathbb C$ ?
Non (Liouville) : $\sin(iy)=i\sinh y$.

@video mjgffgCJBfs
@video mzG6cai1uaA
@video -pYdJg9WUbA
@video 7gLFX2myFBQ
@video Lb5q4YxpizI
@video xVGAbZ9ueuU
@video mXgdfwP0BbA
@video NAIWvdMwyGo
@video SzBet_NDR5c Liouville (oral X-ENS, Maths*)

@sous B8.3 | Singularités et théorème des résidus | heures=3
@cours
Une **singularité isolée** $a$ de $f$ est : **éliminable** ($f$ bornée près de $a$), un **pôle** ($|f|\to\infty$), ou **essentielle** (sinon ; Casorati-Weierstrass : l'image d'un voisinage épointé est dense). Développement de **Laurent** $f(z)=\sum_{n\in\mathbb Z}a_n(z-a)^n$ ; le **résidu** est $a_{-1}$.

Calcul : pôle simple $\operatorname{Res}(f,a)=\lim(z-a)f(z)$ ; pour $f=\frac gh$ avec $h(a)=0$, $h'(a)\ne0$ : $\frac{g(a)}{h'(a)}$.

> **Théorème des résidus.** Si $f$ est holomorphe sur $U$ étoilé privé d'un ensemble fini $S$, et $\gamma$ un lacet de $U\setminus S$ : $\int_\gamma f=2i\pi\sum_{a\in S}\operatorname{Ind}_\gamma(a)\operatorname{Res}(f,a)$.

Applications : intégrales $\int_0^{2\pi}R(\cos t,\sin t)dt$, $\int_{\mathbb R}\frac{P}{Q}$, $\int_{\mathbb R}\frac{e^{ix}}{1+x^2}dx=\frac\pi e$, sommes de séries ($\zeta(2)$), **principe de l'argument**, théorème de Rouché.

Fonctions spéciales : $\Gamma$ (prolongement méromorphe, **formule des compléments** $\Gamma(z)\Gamma(1-z)=\frac\pi{\sin\pi z}$), $\zeta$.

@demo $\int_{-\infty}^{+\infty}\frac{dx}{1+x^2}=\pi$ par les résidus
@enonce
Retrouver cette intégrale avec le théorème des résidus.
@etape
$f(z)=\frac1{1+z^2}$ a des pôles simples en $\pm i$. Lacet : segment $[-R,R]$ puis demi-cercle $C_R$ supérieur ($R>1$). Il entoure $i$ une fois.
@etape
$\operatorname{Res}(f,i)=\frac1{2i}$ (formule $\frac g{h'}$). Donc $\int_{-R}^R\frac{dx}{1+x^2}+\int_{C_R}f=2i\pi\cdot\frac1{2i}=\pi$.
@etape
$\left|\int_{C_R}f\right|\le\pi R\cdot\frac1{R^2-1}\to0$. En faisant $R\to\infty$ : l'intégrale vaut $\pi$.

@q Quels sont les trois types de singularités isolées ?
Éliminable, pôle, essentielle.
@q Énoncer le théorème des résidus.
$\int_\gamma f=2i\pi\sum\operatorname{Ind}_\gamma(a)\operatorname{Res}(f,a)$.
@q Comment calculer le résidu en un pôle simple de $g/h$ ?
$\frac{g(a)}{h'(a)}$.
@q Énoncer la formule des compléments.
$\Gamma(z)\Gamma(1-z)=\frac\pi{\sin(\pi z)}$.

@video 0wqbvkkxXr0
@video qLHWldn25uU
@video PkzLluR7L7I
@video xDRDW_osCRg
@video fuQTXn46tuU
@video i3RlmDwyVfo
@video lHUfnD7vyL0
@video Cjk3GHNST10
@video 08TsOJuWVLs
@megy 8@*
@best C11:*
@lb dev:Formule des compléments
@lb dev:Prolongement de la fonction Zéta
@lb lecon:265
