@chapitre B4 | Topologie et espaces vectoriels normés | phase=2 | heures=14
@intro
Le langage commun de toute l'analyse de l'agrégation (leçons 203, 204, 205, 206, 208). On travaille dans des espaces métriques, le plus souvent des espaces vectoriels normés. La série « Topologie » de Maths Adultes suit ce chapitre pas à pas.

@sous B4.1 | Espaces métriques : ouverts, fermés, suites | heures=3
@cours
> **Définition (distance, norme).** Une **distance** sur un ensemble $X$ est une application $d:X^2\to\mathbb R_+$ telle que, pour tous $x,y,z\in X$ : $d(x,y)=0\iff x=y$ ; $d(x,y)=d(y,x)$ ; $d(x,z)\le d(x,y)+d(y,z)$. Une **norme** sur un $\mathbb K$-espace vectoriel $E$ est une application $N:E\to\mathbb R_+$ telle que $N(x)=0\iff x=0$, $N(\lambda x)=|\lambda|N(x)$, $N(x+y)\le N(x)+N(y)$ ; elle définit la distance $d(x,y)=N(x-y)$.

> **Définition (topologie).** Soit $(X,d)$ métrique, $B(x,r)=\{y:d(x,y)<r\}$.
> - $U\subset X$ est **ouvert** si $\forall x\in U,\ \exists r>0,\ B(x,r)\subset U$ ; $F$ est **fermé** si $X\setminus F$ est ouvert.
> - L'**intérieur** $\mathring A$ est la réunion des ouverts contenus dans $A$ ; l'**adhérence** $\bar A$ est l'intersection des fermés contenant $A$.
> - $A$ est **dense** dans $X$ si $\bar A=X$.

> **En clair.** Un ouvert est un ensemble où chaque point a « de la marge » : on peut bouger un peu sans sortir. L'adhérence ajoute les points qu'on peut approcher d'aussi près qu'on veut depuis $A$.

> **Proposition.** Toute réunion d'ouverts est ouverte ; toute intersection **finie** d'ouverts est ouverte. Dualement, toute intersection de fermés est fermée, toute réunion finie de fermés est fermée. ($\bigcap_{n\ge1}\left]-\frac1n,\frac1n\right[=\{0\}$ n'est pas ouvert.)

> **Théorème (caractérisations séquentielles).** Pour $A\subset X$ et $x\in X$ : $x\in\bar A\iff\exists(a_n)\in A^{\mathbb N},\ a_n\to x$. Et $F$ est fermé $\iff$ pour toute suite $(x_n)\in F^{\mathbb N}$ convergente dans $X$, $\lim x_n\in F$.

> **Théorème (continuité).** Pour $f:(X,d)\to(Y,d')$, les assertions suivantes sont équivalentes : (i) $f$ est continue en tout point ($\forall x,\forall\varepsilon>0,\exists\eta>0,\forall y,\ d(x,y)<\eta\Rightarrow d'(f(x),f(y))<\varepsilon$) ; (ii) pour tout ouvert $V$ de $Y$, $f^{-1}(V)$ est ouvert ; (iii) pour tout fermé $G$ de $Y$, $f^{-1}(G)$ est fermé ; (iv) $\forall(x_n),\ x_n\to x\Rightarrow f(x_n)\to f(x)$.

> **En clair.** L'image réciproque d'un ouvert par une fonction continue est ouverte : c'est l'outil le plus rapide pour prouver qu'un ensemble est ouvert ou fermé. $\{x:f(x)<0\}$ est ouvert et $\{x:f(x)\le0\}$ fermé si $f$ est continue. Ainsi $GL_n(\mathbb R)=\det^{-1}(\mathbb R^*)$ est ouvert et $O_n(\mathbb R)=\{A:{}^t\!AA=I_n\}$ est fermé.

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

@bib analyse/topologie/em
@bib analyse/topologie/topoevn

@lire bib mathspe/cours/topoevn.html | Topologie des espaces vectoriels normés

@sous B4.2 | Compacité | heures=3.5
@cours
> **Définition (Borel-Lebesgue).** Une partie $K$ d'un espace métrique est **compacte** si de tout recouvrement de $K$ par des ouverts on peut extraire un sous-recouvrement fini : $K\subset\bigcup_{i\in I}U_i\Rightarrow\exists J\subset I$ fini, $K\subset\bigcup_{i\in J}U_i$.

> **Théorème (Bolzano-Weierstrass).** Dans un espace **métrique**, $K$ est compact $\iff$ toute suite de $K$ admet une sous-suite convergeant dans $K$.

> **En clair.** Compact = « on ne peut pas s'échapper » : ni vers l'infini, ni vers un trou du bord. Toute suite finit par s'accumuler quelque part **dans** $K$. C'est la notion qui remplace « fini » quand on veut qu'un sup soit atteint.

> **Proposition.** Une partie compacte est fermée et bornée. Un fermé contenu dans un compact est compact. Un produit fini de compacts est compact.

> **Théorème.** Dans un espace vectoriel normé de **dimension finie**, les compacts sont exactement les fermés bornés.

> **Théorème (image continue).** Si $f:X\to Y$ est continue et $K\subset X$ est compact, $f(K)$ est compact. Si $f:K\to\mathbb R$ est continue et $K$ compact non vide : $\exists(a,b)\in K^2,\ \forall x\in K,\ f(a)\le f(x)\le f(b)$. De plus (Heine), $f$ continue sur $K$ compact est uniformément continue.

> **Théorème (Riesz).** La boule unité fermée d'un espace vectoriel normé est compacte $\iff$ l'espace est de dimension finie.

> **En clair.** En dimension infinie, « fermé borné » ne suffit plus : dans $\ell^2$, la suite des vecteurs de base $(e_n)$ reste dans la boule unité mais vérifie $\|e_n-e_m\|=\sqrt2$, elle n'a aucune sous-suite convergente. Exemples de compacts : $O_n(\mathbb R)$ (fermé et borné : colonnes unitaires).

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

@bib analyse/topologie/compacite
@bib analyse/topologie/compacite_em

@lire bib mathspe/cours/complementstopo.html | Compléments de topologie : compacité, connexité

@sous B4.3 | Connexité | heures=2
@cours
> **Définition.** Un espace métrique $X$ est **connexe** si les seules parties à la fois ouvertes et fermées sont $\varnothing$ et $X$ ; de façon équivalente, toute application continue $X\to\{0,1\}$ est constante. $X$ est **connexe par arcs** si $\forall(x,y)\in X^2,\ \exists\gamma:[0,1]\to X$ continue, $\gamma(0)=x$, $\gamma(1)=y$.

> **En clair.** Connexe : « d'un seul tenant », on ne peut pas le couper en deux morceaux séparés. Connexe par arcs : on peut aller de tout point à tout autre sans lever le crayon.

> **Théorème.** (i) Connexe par arcs $\Rightarrow$ connexe ; la réciproque est vraie pour un ouvert d'un espace vectoriel normé. (ii) Les parties connexes de $\mathbb R$ sont exactement les intervalles. (iii) Si $f:X\to Y$ est continue et $X$ connexe, $f(X)$ est connexe.

> **En clair.** (ii) + (iii), c'est le théorème des valeurs intermédiaires dans sa forme la plus générale : l'image continue d'un connexe dans $\mathbb R$ est un intervalle.

> **Exemples.** $GL_n(\mathbb C)$ est connexe par arcs ; $GL_n(\mathbb R)$ a deux composantes connexes, $\{\det>0\}$ et $\{\det<0\}$ ; $SO_n(\mathbb R)$ est connexe par arcs. $\mathbb R^2\setminus\{0\}$ est connexe, $\mathbb R\setminus\{0\}$ ne l'est pas : $\mathbb R$ et $\mathbb R^2$ ne sont donc pas homéomorphes.

> **Proposition.** Sur un connexe, une fonction localement constante est constante. Si $U$ est un ouvert connexe d'un espace normé et $f:U\to F$ est différentiable avec $\forall x\in U,\ df(x)=0$, alors $f$ est constante.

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

@bib analyse/topologie/connexe

@lire bib mathspe/cours/complementstopo.html | Compléments de topologie : compacité, connexité

@sous B4.4 | Complétude, point fixe, Baire | heures=3
@cours
> **Définition.** Une suite $(x_n)$ d'un espace métrique est **de Cauchy** si $\forall\varepsilon>0,\ \exists N,\ \forall p,q\ge N,\ d(x_p,x_q)\le\varepsilon$. L'espace est **complet** si toute suite de Cauchy converge. Un espace vectoriel normé complet est un **espace de Banach**.

> **En clair.** Complet : « pas de trous ». Toute suite dont les termes se resserrent finit par converger vers un point **de l'espace**. $\mathbb Q$ n'est pas complet ; $\big(C([0,1]),\|\cdot\|_1\big)$ non plus (des fonctions continues peuvent approcher une fonction en escalier).

> **Proposition.** Sont complets : $\mathbb R^n$, tout espace normé de dimension finie, $\big(C([a,b]),\|\cdot\|_\infty\big)$, $\ell^p$, $L^p$ ($1\le p\le\infty$). Une partie fermée d'un complet est complète ; une partie complète d'un espace métrique est fermée.

> **Théorème.** Un espace vectoriel normé $E$ est complet $\iff$ toute série absolument convergente ($\sum\|u_n\|<\infty$) de $E$ converge.

> **Théorème (point fixe de Picard).** Soit $(X,d)$ complet non vide et $f:X\to X$ telle que $\exists k\in[0,1[,\ \forall(x,y)\in X^2,\ d(f(x),f(y))\le k\,d(x,y)$. Alors $f$ a un unique point fixe $\ell$, et pour tout $x_0\in X$, la suite $x_{n+1}=f(x_n)$ converge vers $\ell$ avec
> $$\forall n\in\mathbb N,\quad d(x_n,\ell)\le\frac{k^n}{1-k}\,d(x_0,x_1).$$

> **En clair.** Une application qui rapproche les points d'un facteur fixe $k<1$ finit par tout concentrer en un seul point. C'est le moteur de Cauchy-Lipschitz, de l'inversion locale et de nombreuses méthodes numériques.

> **Théorème (Baire).** Dans un espace métrique complet, toute intersection dénombrable d'ouverts denses est dense. De façon équivalente, une réunion dénombrable de fermés d'intérieur vide est d'intérieur vide.

> **En clair.** Un espace complet ne peut pas être « petit » au sens de Baire. Conséquences : $\mathbb R$ n'est pas dénombrable ; un Banach de dimension infinie n'a pas de base algébrique dénombrable ; théorème de Banach-Steinhaus.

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

@bib analyse/topologie/complet | Espaces complets
@bib analyse/topologie/complet | point fixe
@bib analyse/topologie/complet | Propriétés topologiques

@sous B4.5 | Normes, applications linéaires continues | heures=2.5
@cours
> **Définition et théorème (équivalence des normes).** Deux normes $N,N'$ sur $E$ sont **équivalentes** si $\exists(a,b)\in(\mathbb R_+^*)^2,\ \forall x\in E,\ aN(x)\le N'(x)\le bN(x)$. Si $\dim E<+\infty$, toutes les normes sur $E$ sont équivalentes.

> **En clair.** En dimension finie, la notion de convergence ne dépend pas de la norme choisie. En dimension infinie, c'est faux : sur $C([0,1])$, $f_n(x)=x^n$ vérifie $\|f_n\|_1=\frac1{n+1}\to0$ mais $\|f_n\|_\infty=1$.

> **Théorème (applications linéaires continues).** Soient $E,F$ normés et $u\in\mathcal L(E,F)$. Sont équivalents : (i) $u$ est continue ; (ii) $u$ est continue en $0$ ; (iii) $u$ est lipschitzienne ; (iv) $\exists C\ge0,\ \forall x\in E,\ \|u(x)\|\le C\|x\|$. On pose alors
> $$|||u|||=\sup_{x\neq0}\frac{\|u(x)\|}{\|x\|}=\sup_{\|x\|\le1}\|u(x)\|,$$
> norme sur l'espace $\mathcal L_c(E,F)$ des applications linéaires continues, vérifiant $|||v\circ u|||\le|||v|||\,|||u|||$.

> **En clair.** Pour une application linéaire, être continue, c'est ne pas pouvoir agrandir les vecteurs plus que d'un facteur fixe. $|||u|||$ est ce facteur d'agrandissement maximal.

> **Proposition.** Si $\dim E<+\infty$, toute application linéaire $E\to F$ est continue. En dimension infinie, c'est faux : sur $\mathbb R[X]$ normé par $\|P\|=\sup_{[0,1]}|P|$, la dérivation n'est pas continue ($\|X^n\|=1$, $\|nX^{n-1}\|=n$).

> **Proposition.** Une forme linéaire $\varphi$ sur $E$ normé est continue $\iff\ker\varphi$ est fermé. Un hyperplan de $E$ est soit fermé, soit dense.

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

@bib analyse/topologie/evn
@bib analyse/topologie/evndimensionfinie | Espaces de dimension finie
@bib analyse/topologie/evndimensionfinie | norme des applications
@bib analyse/topologie/alcontinues

@lire bib mathspe/cours/evn.html | Espaces vectoriels normés

@chapitre B5 | Suites et séries de fonctions, séries entières, Fourier | phase=2 | heures=14
@intro
Les modes de convergence et les théorèmes d'interversion, puis deux familles de séries de fonctions centrales : les séries entières et les séries de Fourier (leçons 241, 243, 246).

@sous B5.1 | Convergence simple, uniforme, interversions | heures=3.5
@cours
Soient $X$ un ensemble, $(f_n)$ une suite de fonctions $X\to\mathbb K$ et $f:X\to\mathbb K$.

> **Définition.** $(f_n)$ converge **simplement** vers $f$ si $\forall x\in X,\ f_n(x)\xrightarrow[n\to+\infty]{}f(x)$, soit $\forall x,\ \forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ |f_n(x)-f(x)|\le\varepsilon$. Elle converge **uniformément** si $\|f_n-f\|_\infty=\sup_{x\in X}|f_n(x)-f(x)|\xrightarrow[n\to+\infty]{}0$, soit $\forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ \forall x\in X,\ |f_n(x)-f(x)|\le\varepsilon$.

> **En clair.** Toute la différence est dans la place de « $\forall x$ ». Simple : chaque point converge à son rythme ($N$ dépend de $x$). Uniforme : un même $N$ pour tous les points ; le graphe de $f_n$ finit dans un tube de largeur $\varepsilon$ autour de celui de $f$.

> **Théorème (interversions).** Soit $I$ un intervalle de $\mathbb R$.
> - Continuité : si les $f_n$ sont continues sur $I$ et $f_n\to f$ uniformément sur $I$ (ou sur tout segment de $I$), alors $f$ est continue sur $I$.
> - Intégration : si les $f_n$ sont continues sur $[a,b]$ et $f_n\to f$ uniformément sur $[a,b]$, alors $\int_a^bf_n\to\int_a^bf$.
> - Dérivation : si les $f_n$ sont $C^1$ sur $I$, $(f_n(x_0))$ converge pour un $x_0\in I$, et $(f_n')$ converge uniformément sur tout segment de $I$ vers $g$, alors $(f_n)$ converge uniformément sur tout segment vers une fonction $f$ de classe $C^1$, et $f'=g$.
> - Double limite : si $f_n\to f$ uniformément sur $X$ et $\forall n,\ f_n(x)\xrightarrow[x\to a]{}\ell_n$, alors $(\ell_n)$ converge et $f(x)\xrightarrow[x\to a]{}\lim\ell_n$.

> **Définition et proposition (séries de fonctions).** $\sum u_n$ converge **normalement** sur $X$ si $\sum\|u_n\|_\infty<+\infty$. La convergence normale implique la convergence uniforme (et absolue en chaque point).

> **Théorème (Dini).** Si $K$ est compact, les $f_n:K\to\mathbb R$ continues, $(f_n)$ croissante ($\forall x,\ f_n(x)\le f_{n+1}(x)$) et convergeant simplement vers $f$ **continue**, alors la convergence est uniforme.

> **Attention.** $f_n(x)=x^n$ sur $[0,1]$ converge simplement vers $\mathbf 1_{\{1\}}$, discontinue : la convergence n'est pas uniforme. Les contre-exemples classiques sont des bosses qui glissent ($\mathbf 1_{[n,n+1]}$) ou se concentrent ($n\mathbf 1_{[0,1/n]}$).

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

@bib analyse/suitesseries/suitefonc | Convergence
@bib analyse/suitesseries/suitefonc | théoriques
@bib analyse/suitesseries/seriefonc
@bib analyse/integration/permutationlimites | Permutation suites
@bib analyse/integration/permutationlimites | Permutation séries

@lire bib mathspe/cours/suiserfonc.html | Suites et séries de fonctions

@sous B5.2 | Théorèmes d'approximation | heures=2
@cours
> **Théorème (Weierstrass).** Soient $a<b$ et $f:[a,b]\to\mathbb K$ continue. Alors $\forall\varepsilon>0,\ \exists P\in\mathbb K[X],\ \forall x\in[a,b],\ |f(x)-P(x)|\le\varepsilon$.

> **En clair.** Les polynômes sont denses dans $\big(C([a,b]),\|\cdot\|_\infty\big)$ : toute fonction continue sur un segment se dessine, aussi précisément qu'on veut, avec un polynôme. Preuve classique par les polynômes de Bernstein $B_n(f)(x)=\sum_{k=0}^n\binom nkf\!\left(\frac kn\right)x^k(1-x)^{n-k}$, qui sont l'espérance de $f(S_n/n)$ pour $S_n\sim\mathcal B(n,x)$ : c'est la loi faible des grands nombres.

> **Théorème (Weierstrass trigonométrique, Fejér).** Si $f:\mathbb R\to\mathbb C$ est continue et $2\pi$-périodique, $\forall\varepsilon>0$, il existe un polynôme trigonométrique $T=\sum_{|k|\le N}c_ke^{ikx}$ tel que $\|f-T\|_\infty\le\varepsilon$.

> **Théorème (Stone-Weierstrass).** Soit $K$ un espace métrique compact et $\mathcal A$ une sous-algèbre de $C(K,\mathbb R)$ qui contient les constantes et **sépare les points** ($\forall x\neq y,\ \exists f\in\mathcal A,\ f(x)\neq f(y)$). Alors $\mathcal A$ est dense dans $\big(C(K,\mathbb R),\|\cdot\|_\infty\big)$.

> **En clair.** Pour approcher toutes les fonctions continues, il suffit d'une famille stable par somme et produit, assez riche pour distinguer deux points quelconques. Application : si $f\in C([0,1])$ et $\forall n,\ \int_0^1f(t)t^n\,dt=0$, alors $\int f\cdot P=0$ pour tout polynôme, donc $\int f^2=0$ par densité, donc $f=0$. Attention : c'est faux sur $\mathbb R$ entier (non compact).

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

@bib analyse/suitesseries/suitefonc | Weierstrass
@bib analyse/topologie/compacite_swa

@lire bib mathspe/cours/suiserfonc.html | Suites et séries de fonctions

@sous B5.3 | Séries entières | heures=4
@cours
> **Théorème (lemme d'Abel, rayon de convergence).** Soit $(a_n)\in\mathbb C^{\mathbb N}$. Si $(a_nz_0^n)$ est bornée, alors $\sum a_nz^n$ converge absolument pour tout $|z|<|z_0|$. Par conséquent, $R=\sup\{r\ge0:(a_nr^n)\text{ bornée}\}\in[0,+\infty]$ vérifie : $\sum a_nz^n$ converge absolument si $|z|<R$ et diverge grossièrement si $|z|>R$.

> **En clair.** Le domaine de convergence d'une série entière est un disque (au bord près) : c'est une conséquence de la comparaison avec une série géométrique. Sur le cercle $|z|=R$, tout peut arriver.

> **Proposition (calcul de $R$).** Si $a_n\neq0$ et $\left|\frac{a_{n+1}}{a_n}\right|\to\ell\in[0,+\infty]$, alors $R=\frac1\ell$. Dans tous les cas (Hadamard), $\frac1R=\limsup_{n\to+\infty}|a_n|^{1/n}$.

> **Théorème (régularité).** La série converge normalement sur tout disque fermé $\{|z|\le r\}$ avec $r<R$ ; sa somme $S$ est continue sur le disque ouvert. Sur $]-R,R[$, $S$ est de classe $C^\infty$, ses dérivées s'obtiennent en dérivant terme à terme (même rayon), et $\forall n,\ a_n=\frac{S^{(n)}(0)}{n!}$.

> **En clair.** À l'intérieur du disque, une série entière se manipule comme un polynôme infini. Ses coefficients sont ceux de Taylor ; une fonction $C^\infty$ n'est pas pour autant toujours développable : $x\mapsto e^{-1/x^2}$ (prolongée par $0$) a toutes ses dérivées nulles en $0$.

> **Proposition (développements usuels).** Pour $x$ réel (ou complexe) :
> $$e^x=\sum_{n\ge0}\frac{x^n}{n!}\ (R=\infty),\quad \frac1{1-x}=\sum_{n\ge0}x^n\ (R=1),\quad \ln(1+x)=\sum_{n\ge1}\frac{(-1)^{n-1}x^n}{n}\ (R=1),$$
> $$(1+x)^\alpha=\sum_{n\ge0}\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}x^n\ (R=1\text{ si }\alpha\notin\mathbb N),\quad \arctan x=\sum_{n\ge0}\frac{(-1)^nx^{2n+1}}{2n+1}\ (R=1).$$

> **Théorème (Abel radial).** Si $\sum a_n$ converge (avec $R\ge1$), alors $\lim_{x\to1^-}\sum_{n\ge0}a_nx^n=\sum_{n\ge0}a_n$. Exemple : $\sum_{n\ge0}\frac{(-1)^n}{n+1}=\ln2$.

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

@bib analyse/suitesseries/serieent

@lire bib mathspe/cours/serieent.html | Séries entières

@sous B5.4 | Séries de Fourier | heures=4.5
@cours
Soit $f:\mathbb R\to\mathbb C$ $2\pi$-périodique et continue par morceaux. Pour $n\in\mathbb Z$, $c_n(f)=\frac1{2\pi}\int_0^{2\pi}f(t)e^{-int}\,dt$, et $S_N(f)(x)=\sum_{n=-N}^Nc_n(f)e^{inx}$.

> **Théorème (cadre hilbertien).** Pour $\langle f,g\rangle=\frac1{2\pi}\int_0^{2\pi}f\bar g$, la famille $(e_n)_{n\in\mathbb Z}$, $e_n(x)=e^{inx}$, est orthonormée, et $c_n(f)=\langle f,e_n\rangle$. On a :
> - Bessel : $\sum_{n\in\mathbb Z}|c_n(f)|^2\le\|f\|_2^2$ ;
> - Parseval : $\sum_{n\in\mathbb Z}|c_n(f)|^2=\|f\|_2^2=\frac1{2\pi}\int_0^{2\pi}|f|^2$, et $\|S_N(f)-f\|_2\xrightarrow[N\to+\infty]{}0$.

> **En clair.** On décompose un signal périodique en ondes pures $e^{inx}$ ; $c_n(f)$ est la « quantité de fréquence $n$ » dans $f$. $S_N(f)$ est la projection orthogonale de $f$ sur les fréquences $|n|\le N$ : la meilleure approximation en moyenne quadratique. Parseval dit que l'énergie se conserve.

> **Théorème (Dirichlet).** Si $f$ est de classe $C^1$ par morceaux, alors pour tout $x\in\mathbb R$, $S_N(f)(x)\xrightarrow[N\to+\infty]{}\frac{f(x^+)+f(x^-)}{2}$.

> **Théorème (convergence normale).** Si $f$ est continue et $C^1$ par morceaux, alors $\sum_{n\in\mathbb Z}|c_n(f)|<+\infty$ et $S_N(f)\to f$ uniformément sur $\mathbb R$.

> **Théorème (Fejér).** Si $f$ est continue, les moyennes de Cesàro $\sigma_N(f)=\frac1{N+1}\sum_{k=0}^NS_k(f)$ convergent uniformément vers $f$. (Il existe des fonctions continues dont la série de Fourier diverge en un point.)

> **Proposition.** Riemann-Lebesgue : $c_n(f)\xrightarrow[|n|\to+\infty]{}0$. Si $f$ est de classe $C^k$, $c_n(f')=in\,c_n(f)$ et $c_n(f)=o(|n|^{-k})$.

> **En clair.** Plus $f$ est régulière, plus ses coefficients décroissent vite : les hautes fréquences portent les irrégularités. Applications : $\sum_{n\ge1}\frac1{n^2}=\frac{\pi^2}6$ (Parseval pour $f(x)=x$ sur $]-\pi,\pi[$), $\sum\frac1{n^4}=\frac{\pi^4}{90}$, équation de la chaleur, inégalité de Wirtinger.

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

@bib analyse/suitesseries/seriefour

@chapitre B6 | Calcul différentiel et équations différentielles | phase=2 | heures=14
@intro
Fonctions de plusieurs variables (différentielle, extrémums, inversion locale), puis équations différentielles : linéaires, et le théorème de Cauchy-Lipschitz (leçons 214, 215, 219, 220, 221).

@sous B6.1 | Différentielle, extrémums | heures=4
@cours
Soient $E,F$ des espaces normés de dimension finie, $U$ un ouvert de $E$, $f:U\to F$.

> **Définition.** $f$ est **différentiable** en $a\in U$ s'il existe $L\in\mathcal L(E,F)$ telle que
> $$f(a+h)=f(a)+L(h)+o(\|h\|)\quad(h\to0).$$
> $L$ est unique ; c'est la **différentielle** $df(a)$. Pour $v\in E$, la dérivée selon $v$ est alors $D_vf(a)=\lim_{t\to0}\frac{f(a+tv)-f(a)}t=df(a)(v)$.

> **En clair.** Comme en dimension $1$ : près de $a$, $f$ est approchée par une application affine, avec une erreur négligeable devant $\|h\|$. Dans des bases, $df(a)$ a pour matrice la jacobienne $\left(\frac{\partial f_i}{\partial x_j}(a)\right)$.

> **Théorème.** $f$ est de classe $C^1$ sur $U$ $\iff$ ses dérivées partielles existent et sont continues sur $U$. L'existence des dérivées partielles en $a$ n'implique ni la différentiabilité ni la continuité en $a$ : $f(x,y)=\frac{xy}{x^2+y^2}$, $f(0,0)=0$.

> **Proposition (chaîne et exemples).** Si $f$ est différentiable en $a$ et $g$ en $f(a)$, $d(g\circ f)(a)=dg(f(a))\circ df(a)$. Exemples : $d(\det)(A)(H)=\operatorname{tr}\big({}^t\!\operatorname{com}(A)\,H\big)$ ; sur $GL_n$, $d(A\mapsto A^{-1})(A)(H)=-A^{-1}HA^{-1}$.

> **Théorème (accroissements finis).** Si $U$ est convexe, $f$ différentiable sur $U$ et $\forall x\in U,\ |||df(x)|||\le M$, alors $\forall(a,b)\in U^2,\ \|f(b)-f(a)\|\le M\|b-a\|$.

> **Théorème (extremums libres).** Soit $f:U\to\mathbb R$. (i) Si $f$ est différentiable en $a$ et admet un extremum local en $a$ ($U$ ouvert), alors $df(a)=0$. (ii) Si $f$ est $C^2$, $df(a)=0$ et la hessienne $H_f(a)=\left(\frac{\partial^2f}{\partial x_i\partial x_j}(a)\right)$ est définie positive, $a$ est un minimum local strict ; si $H_f(a)$ a une valeur propre strictement négative, $a$ n'est pas un minimum local.

> **En clair.** Au fond d'une cuvette, le plan tangent est horizontal, et la hessienne décrit la courbure : positive dans toutes les directions, c'est un minimum ; de signes mêlés, c'est un col.

> **Théorème (extremums liés).** Soient $f,g_1,\dots,g_k:U\to\mathbb R$ de classe $C^1$ et $\Gamma=\{x\in U:g_1(x)=\dots=g_k(x)=0\}$. Si $f_{|\Gamma}$ admet un extremum local en $a$ et $(dg_1(a),\dots,dg_k(a))$ est libre, alors $\exists(\lambda_1,\dots,\lambda_k)\in\mathbb R^k,\ df(a)=\sum_{i=1}^k\lambda_i\,dg_i(a)$.

> **En clair.** En un extremum sous contrainte, le gradient de $f$ est orthogonal à la contrainte : il est combinaison des gradients des $g_i$. Méthode pour un extremum global : compacité pour l'existence, puis comparaison des points critiques intérieurs et du bord. Pour $f$ convexe, tout point critique est un minimum global.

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

@lire bib mathspe/cours/calculdiff.html | Calcul différentiel
@lire hindry 189 | Chapitre 21 : fonctions de plusieurs variables
@bib analyse/calculdiff/continuite
@bib analyse/calculdiff/deriveepartielle
@bib analyse/calculdiff/differentielle
@bib analyse/calculdiff/extrema

@sous B6.2 | Inversion locale et fonctions implicites | heures=3
@cours
> **Théorème (inversion locale).** Soient $U$ un ouvert de $\mathbb R^n$, $f:U\to\mathbb R^n$ de classe $C^k$ ($k\ge1$) et $a\in U$ tel que $df(a)$ soit inversible. Alors il existe un ouvert $V\ni a$ et un ouvert $W\ni f(a)$ tels que $f_{|V}:V\to W$ soit bijective et $(f_{|V})^{-1}:W\to V$ de classe $C^k$.

> **En clair.** Si l'approximation linéaire $df(a)$ est inversible, alors $f$ elle-même est inversible près de $a$, avec une réciproque régulière. On inverse localement une fonction non linéaire en inversant sa partie linéaire, puis en corrigeant par un point fixe.

> **Théorème (inversion globale).** Si $f:U\to\mathbb R^n$ est $C^k$, **injective**, et $\forall x\in U,\ df(x)$ inversible, alors $f(U)$ est ouvert et $f$ est un $C^k$-difféomorphisme de $U$ sur $f(U)$.

> **Théorème (fonctions implicites).** Soient $U$ ouvert de $\mathbb R^n\times\mathbb R^p$, $F:U\to\mathbb R^p$ de classe $C^k$, $(a,b)\in U$ avec $F(a,b)=0$ et $\partial_yF(a,b)\in\mathcal L(\mathbb R^p)$ inversible. Alors il existe des ouverts $V\ni a$, $W\ni b$ et $\varphi:V\to W$ de classe $C^k$ tels que
> $$\forall(x,y)\in V\times W,\quad F(x,y)=0\iff y=\varphi(x).$$

> **En clair.** Une équation $F(x,y)=0$ définit localement $y$ comme fonction de $x$ dès que l'équation « dépend vraiment de $y$ » (dérivée partielle inversible). Le cercle $x^2+y^2=1$ est localement un graphe $y=\pm\sqrt{1-x^2}$, sauf aux points $(\pm1,0)$ où $\partial_yF=0$. Preuve : inversion locale appliquée à $(x,y)\mapsto(x,F(x,y))$.

> **Exemples d'application.** Les racines simples d'un polynôme sont des fonctions $C^\infty$ de ses coefficients ; $\exp$ est un difféomorphisme local au voisinage de $0$ dans $\mathcal M_n(\mathbb R)$ ; toute matrice assez proche de $I_n$ a une racine carrée.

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

@bib analyse/calculdiff/thmimplicite
@bib geo/geodiff

@lire bib mathspe/cours/calculdiff.html | Calcul différentiel

@sous B6.3 | Équations différentielles linéaires | heures=3.5
@cours
Soit $I$ un intervalle de $\mathbb R$.

> **Théorème (ordre 1 scalaire).** Soient $a,b:I\to\mathbb K$ continues, $A$ une primitive de $a$. Les solutions de $y'=a(t)y+b(t)$ sur $I$ sont les $y(t)=Ce^{A(t)}+y_p(t)$, $C\in\mathbb K$, où $y_p(t)=e^{A(t)}\int_{t_0}^te^{-A(s)}b(s)\,ds$ (variation de la constante).

> **Théorème (Cauchy-Lipschitz linéaire).** Soient $A:I\to\mathcal M_n(\mathbb K)$ et $B:I\to\mathbb K^n$ continues. Pour tout $(t_0,X_0)\in I\times\mathbb K^n$, le problème $X'=A(t)X+B(t)$, $X(t_0)=X_0$ a une unique solution définie sur **tout** $I$. L'ensemble $\mathcal S_0$ des solutions de l'équation homogène $X'=A(t)X$ est un espace vectoriel de dimension $n$, et $X\mapsto X(t_0)$ est un isomorphisme $\mathcal S_0\to\mathbb K^n$.

> **En clair.** Pour une équation linéaire, pas d'explosion : les solutions vivent sur tout l'intervalle où les coefficients sont définis. Résoudre l'équation homogène, c'est trouver $n$ solutions indépendantes ; la solution générale de l'équation complète est une solution particulière plus la solution générale homogène.

> **Proposition (coefficients constants).** Pour $A\in\mathcal M_n(\mathbb K)$, la solution de $X'=AX$, $X(t_0)=X_0$ est $X(t)=e^{(t-t_0)A}X_0$. Pour $y''+ay'+by=0$ ($a,b\in\mathbb C$), si $r_1\neq r_2$ sont les racines de $r^2+ar+b$, les solutions sont $\lambda e^{r_1t}+\mu e^{r_2t}$ ; si $r$ est racine double, ce sont $(\lambda+\mu t)e^{rt}$.

> **Théorème (wronskien, Liouville).** Si $X_1,\dots,X_n$ sont solutions de $X'=A(t)X$ et $W(t)=\det(X_1(t),\dots,X_n(t))$, alors $W'(t)=\operatorname{tr}(A(t))\,W(t)$, donc $W(t)=W(t_0)\exp\int_{t_0}^t\operatorname{tr}A$. En particulier $W$ est soit identiquement nul, soit jamais nul.

> **En clair.** Le wronskien mesure le volume engendré par les solutions ; il évolue selon la trace (la « divergence » du champ). Pour tester si $n$ solutions forment une base, il suffit de regarder en un seul instant.

> **Méthodes.** Variation des constantes (ordre $2$, systèmes) ; recherche de solutions développables en série entière ; changement de variable ou d'inconnue ; recollement en un point où le coefficient de $y'$ (ou $y''$) s'annule. Étude qualitative : zéros des solutions de $y''+q(t)y=0$ (Sturm) ; $X'=AX$ est asymptotiquement stable $\iff$ toutes les valeurs propres de $A$ sont de partie réelle $<0$.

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

@lire bib mathsup/cours/equadiffs.html | Équations différentielles (sup)
@lire bib mathspe/cours/equadiffs.html | Équations différentielles linéaires (spé)
@lire hindry 178 | Chapitre 20 : équations différentielles
@lire pierron 405 | Chapitre 43 : équations différentielles
@exo hindry 188 | Méthode de variation des constantes pour les équations d’ordre deux
@bib analyse/equadiff/eqlineairestheorie
@bib analyse/equadiff/eqlineairespremordre | Résolution
@bib analyse/equadiff/eqlineairespremordre | Applications
@bib analyse/equadiff/eqlineairessecordre | Équations
@bib analyse/equadiff/eqlineairessecordre | Applications
@bib analyse/equadiff/systemediff

@sous B6.4 | Théorème de Cauchy-Lipschitz | heures=3.5
@cours
Soient $U$ un ouvert de $\mathbb R\times\mathbb R^n$ et $f:U\to\mathbb R^n$ continue. On considère $y'=f(t,y)$.

> **Définition.** $f$ est **localement lipschitzienne en $y$** si pour tout $(t_0,y_0)\in U$, il existe un voisinage $V$ de $(t_0,y_0)$ et $k\ge0$ tels que $\forall(t,y),(t,z)\in V,\ \|f(t,y)-f(t,z)\|\le k\|y-z\|$. C'est le cas si $f$ est de classe $C^1$.

> **Théorème (Cauchy-Lipschitz).** Si $f$ est continue et localement lipschitzienne en $y$, alors pour tout $(t_0,y_0)\in U$, il existe une unique solution maximale $y:J\to\mathbb R^n$ du problème $y'=f(t,y)$, $y(t_0)=y_0$ ; $J$ est un intervalle ouvert contenant $t_0$, et toute autre solution est une restriction de celle-ci.

> **En clair.** Une condition initiale détermine toute la trajectoire, et deux trajectoires distinctes ne se croisent jamais. Sans l'hypothèse de Lipschitz, l'unicité tombe : $y'=2\sqrt{|y|}$, $y(0)=0$ admet $y=0$ et $y=t^2\mathbf 1_{t\ge0}$ (Peano garantit seulement l'existence).

> **Théorème (sortie de tout compact).** Si la solution maximale est définie sur $]\alpha,\beta[$ avec $\beta<+\infty$, alors pour tout compact $K\subset U$, $\exists t_1<\beta,\ \forall t\in\,]t_1,\beta[,\ (t,y(t))\notin K$. Si $U=I\times\mathbb R^n$ et $\beta<\sup I$, alors $\|y(t)\|\xrightarrow[t\to\beta]{}+\infty$.

> **En clair.** Une solution ne peut s'arrêter avant la fin que si elle explose ou atteint le bord du domaine : $y'=y^2$, $y(0)=1$ donne $y=\frac1{1-t}$, définie seulement sur $]-\infty,1[$.

> **Lemme (Grönwall).** Soient $u,k:[t_0,t_1]\to\mathbb R_+$ continues et $a\ge0$ tels que $\forall t,\ u(t)\le a+\int_{t_0}^tk(s)u(s)\,ds$. Alors $\forall t\in[t_0,t_1],\ u(t)\le a\exp\left(\int_{t_0}^tk(s)\,ds\right)$.

> **Corollaire.** Si $\|f(t,y)\|\le\alpha(t)\|y\|+\beta(t)$ avec $\alpha,\beta$ continues sur $I$ et $U=I\times\mathbb R^n$, les solutions maximales sont définies sur $I$ tout entier. Les solutions dépendent continûment de la condition initiale.

> **Étude qualitative.** Équations autonomes $y'=f(y)$, points d'équilibre, stabilité (linéarisation, fonctions de Lyapunov), portraits de phase (pendule, Lotka-Volterra), intégrales premières.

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

@bib analyse/equadiff/eqnonlineaires

@lire bib mathspe/cours/equadiffs.html | Équations différentielles linéaires (spé)

@chapitre B7 | Intégration de Lebesgue et analyse hilbertienne | phase=2 | heures=16
@intro
Indispensable pour votre option A : les probabilités générales sont de la théorie de la mesure. Les séries « Lebesgue » de Maths Adultes et « espaces Lp » d'Alpha Math Agreg couvrent tout le chapitre.

@sous B7.1 | Tribus, mesures, fonctions mesurables | heures=3
@cours
> **Définition.** Une **tribu** sur $X$ est une partie $\mathcal A\subset\mathcal P(X)$ contenant $X$, stable par complémentaire et par réunion dénombrable. Une **mesure** sur $(X,\mathcal A)$ est une application $\mu:\mathcal A\to[0,+\infty]$ telle que $\mu(\varnothing)=0$ et, pour toute suite $(A_n)$ d'éléments de $\mathcal A$ deux à deux disjoints, $\mu\left(\bigcup_nA_n\right)=\sum_n\mu(A_n)$. La **tribu engendrée** par $\mathcal C\subset\mathcal P(X)$, $\sigma(\mathcal C)$, est l'intersection des tribus contenant $\mathcal C$. La **tribu borélienne** $\mathcal B(\mathbb R)$ est engendrée par les ouverts, ou de façon équivalente par les $]-\infty,a]$, $a\in\mathbb R$.

> **En clair.** Une mesure généralise la longueur, l'aire, le volume, la probabilité : une façon additive d'attribuer une taille aux parties. On ne peut pas mesurer toutes les parties de $\mathbb R$ de façon cohérente : d'où la tribu, qui dit lesquelles sont mesurables.

> **Théorème (mesure de Lebesgue).** Il existe une unique mesure $\lambda$ sur $(\mathbb R,\mathcal B(\mathbb R))$ telle que $\forall a\le b,\ \lambda([a,b])=b-a$. Elle est invariante par translation.

> **Théorème (unicité des mesures).** Si deux mesures **finies** $\mu,\nu$ sur $(X,\sigma(\mathcal C))$ coïncident sur $\mathcal C$, où $\mathcal C$ est stable par intersection finie et contient $X$, alors $\mu=\nu$.

> **En clair.** Pour identifier deux mesures, il suffit de les comparer sur une petite famille génératrice. C'est pourquoi une loi de probabilité sur $\mathbb R$ est déterminée par sa fonction de répartition $x\mapsto P(X\le x)$.

> **Proposition.** Continuité monotone, sous-additivité dénombrable et lemme de Borel-Cantelli valent pour toute mesure (pour la continuité décroissante, il faut $\mu(A_0)<\infty$). Une partie $N$ est **négligeable** si elle est contenue dans un $A\in\mathcal A$ avec $\mu(A)=0$. Tout ensemble dénombrable est Lebesgue-négligeable ; l'ensemble de Cantor est non dénombrable et négligeable.

> **Définition et proposition (mesurabilité).** $f:(X,\mathcal A)\to\mathbb R$ est **mesurable** si $\forall B\in\mathcal B(\mathbb R),\ f^{-1}(B)\in\mathcal A$ ; il suffit que $\forall a\in\mathbb R,\ f^{-1}(]-\infty,a])\in\mathcal A$. Les fonctions continues sont boréliennes ; sommes, produits, $\sup_n$, $\inf_n$, $\limsup$ et limites simples de fonctions mesurables sont mesurables.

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

@bib analyse/integration/mesurable

@sous B7.2 | Intégrale et théorèmes de convergence | heures=4
@cours
Soit $(X,\mathcal A,\mu)$ un espace mesuré.

> **Définition (intégrale).** Pour $\varphi=\sum_{i=1}^k\alpha_i\mathbf 1_{A_i}$ étagée positive, $\int\varphi\,d\mu=\sum_i\alpha_i\mu(A_i)$. Pour $f:X\to[0,+\infty]$ mesurable, $\int f\,d\mu=\sup\left\{\int\varphi\,d\mu:\varphi\text{ étagée},\ 0\le\varphi\le f\right\}$. $f$ réelle mesurable est **intégrable** si $\int|f|\,d\mu<+\infty$, et alors $\int f=\int f^+-\int f^-$.

> **En clair.** Riemann découpe l'axe des abscisses ; Lebesgue découpe l'axe des ordonnées : on regroupe les points où $f$ prend à peu près la même valeur, et on mesure l'ensemble correspondant. Cela permet d'intégrer beaucoup plus de fonctions et, surtout, d'avoir de bons théorèmes de passage à la limite.

> **Théorème (convergence monotone, Beppo Levi).** Si $(f_n)$ est une suite croissante de fonctions mesurables positives et $f=\lim f_n$, alors $\int f_n\,d\mu\xrightarrow[n\to+\infty]{}\int f\,d\mu$. En particulier, pour $u_n\ge0$ mesurables, $\int\sum_nu_n=\sum_n\int u_n$.

> **Lemme (Fatou).** Pour $(f_n)$ mesurables positives : $\int\liminf_nf_n\,d\mu\le\liminf_n\int f_n\,d\mu$.

> **Théorème (convergence dominée).** Soient $(f_n)$ mesurables telles que $f_n\to f$ $\mu$-presque partout, et $g$ intégrable avec $\forall n,\ |f_n|\le g$ presque partout. Alors $f$ est intégrable et $\int|f_n-f|\,d\mu\to0$ ; en particulier $\int f_n\to\int f$.

> **En clair.** On peut passer à la limite sous l'intégrale dès qu'une seule fonction intégrable majore toute la suite. La domination empêche la masse de « s'échapper » : $n\mathbf 1_{[0,1/n]}\to0$ presque partout mais d'intégrale $1$, et aucune fonction intégrable ne la domine.

> **Corollaire.** Si $\sum_n\int|u_n|<+\infty$, alors $\sum u_n$ converge presque partout, est intégrable, et $\int\sum_nu_n=\sum_n\int u_n$. Pour $f$ continue sur $[a,b]$, intégrales de Riemann et de Lebesgue coïncident ; une fonction absolument intégrable au sens des intégrales généralisées est Lebesgue-intégrable, avec la même intégrale.

> **Proposition.** Pour $f$ mesurable, $\int|f|\,d\mu=0\iff f=0$ presque partout. $L^1(\mu)$ est l'espace des fonctions intégrables, quotienté par l'égalité presque partout.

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

@bib analyse/integration/integration-lebesgue
@bib analyse/integration/permutationlimites | monotone
@bib analyse/integration/permutationlimites | Fatou
@bib analyse/integration/permutationlimites | Équivalent

@sous B7.3 | Intégrales à paramètre, Fubini | heures=3
@cours
Soient $(T,\mathcal T,\mu)$ un espace mesuré, $I$ un intervalle de $\mathbb R$ (ou un ouvert d'un espace normé) et $f:I\times T\to\mathbb K$, avec $f(x,\cdot)$ intégrable pour tout $x$. On pose $F(x)=\int_Tf(x,t)\,d\mu(t)$.

> **Théorème (continuité sous l'intégrale).** Si pour presque tout $t$, $x\mapsto f(x,t)$ est continue sur $I$, et s'il existe $g:T\to\mathbb R_+$ intégrable avec $\forall x\in I,\ |f(x,t)|\le g(t)$ pour presque tout $t$, alors $F$ est continue sur $I$. (Il suffit d'une telle domination sur tout segment de $I$.)

> **Théorème (dérivation sous l'intégrale).** Si de plus, pour presque tout $t$, $x\mapsto f(x,t)$ est $C^1$ sur $I$ et $\exists h$ intégrable, $\forall x\in I,\ |\partial_xf(x,t)|\le h(t)$, alors $F$ est $C^1$ sur $I$ et $F'(x)=\int_T\partial_xf(x,t)\,d\mu(t)$.

> **En clair.** On peut passer la limite ou la dérivée sous le signe intégrale dès qu'une **même** fonction intégrable, indépendante de $x$, domine. C'est la convergence dominée appliquée aux suites $x_n\to x$. Exemples : $\Gamma$ est $C^\infty$ sur $]0,+\infty[$ ; $\int_0^{+\infty}e^{-t^2}\cos(xt)\,dt=\frac{\sqrt\pi}2e^{-x^2/4}$ en dérivant puis en résolvant une équation différentielle.

> **Théorème (Fubini-Tonelli).** Soient $(X,\mu)$, $(Y,\nu)$ deux espaces mesurés $\sigma$-finis.
> - Tonelli : si $f:X\times Y\to[0,+\infty]$ est mesurable, $\int_{X\times Y}f\,d(\mu\otimes\nu)=\int_X\left(\int_Yf(x,y)\,d\nu(y)\right)d\mu(x)=\int_Y\left(\int_Xf(x,y)\,d\mu(x)\right)d\nu(y)$.
> - Fubini : si $\int_{X\times Y}|f|<+\infty$, les mêmes égalités valent pour $f$ à valeurs réelles ou complexes.

> **En clair.** Pour une fonction positive, on intègre dans l'ordre qu'on veut. Pour une fonction de signe quelconque, il faut d'abord vérifier l'intégrabilité absolue (souvent avec Tonelli sur $|f|$) ; sinon l'interversion peut être fausse.

> **Théorème (changement de variables).** Si $\varphi:U\to V$ est un $C^1$-difféomorphisme entre ouverts de $\mathbb R^n$ et $f:V\to\mathbb R_+$ mesurable (ou $f$ intégrable), alors $\int_Vf(y)\,dy=\int_Uf(\varphi(x))\,|\det d\varphi(x)|\,dx$. En polaires : $\int_{\mathbb R^2}e^{-(x^2+y^2)}\,dx\,dy=\int_0^{2\pi}\!\!\int_0^{+\infty}e^{-r^2}r\,dr\,d\theta=\pi$, d'où $\int_{\mathbb R}e^{-x^2}dx=\sqrt\pi$.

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

@bib analyse/integration/foncdefintegrales
@bib analyse/integration/integrales-multiples
@bib analyse/integration/integration-espaceproduit

@lire bib mathspe/cours/foncdefintegrales.html | Fonctions définies par une intégrale

@sous B7.4 | Espaces $L^p$, Hilbert, convolution | heures=3
@cours
Soit $(X,\mathcal A,\mu)$ un espace mesuré et $p\in[1,+\infty[$.

> **Définition.** $L^p(\mu)$ est l'ensemble des (classes presque partout de) fonctions mesurables $f$ telles que $\int|f|^p\,d\mu<+\infty$, normé par $\|f\|_p=\left(\int|f|^p\,d\mu\right)^{1/p}$. $L^\infty(\mu)$ est l'ensemble des $f$ telles que $\|f\|_\infty=\inf\{M\ge0:|f|\le M\text{ p.p.}\}<+\infty$.

> **Théorème (Hölder, Minkowski).** Si $p,q\in[1,+\infty]$ vérifient $\frac1p+\frac1q=1$, $f\in L^p$ et $g\in L^q$, alors $fg\in L^1$ et $\|fg\|_1\le\|f\|_p\|g\|_q$. Pour $f,g\in L^p$ : $\|f+g\|_p\le\|f\|_p+\|g\|_p$.

> **Théorème (Riesz-Fischer).** $\big(L^p(\mu),\|\cdot\|_p\big)$ est complet pour tout $p\in[1,+\infty]$. Si $f_n\to f$ dans $L^p$ ($p<\infty$), une sous-suite converge vers $f$ presque partout.

> **Proposition.** Si $\mu(X)<+\infty$ et $1\le p\le q\le+\infty$, alors $L^q(\mu)\subset L^p(\mu)$ et $\|f\|_p\le\mu(X)^{\frac1p-\frac1q}\|f\|_q$. Sur $(\mathbb R,\lambda)$, aucune inclusion n'a lieu. Pour $p<\infty$, les fonctions continues à support compact (et les $C_c^\infty$) sont denses dans $L^p(\mathbb R^n)$.

> **En clair.** Sur un espace de mesure finie (une probabilité), avoir un moment d'ordre élevé est plus exigeant : $L^2\subset L^1$. Sur $\mathbb R$, $\frac1{1+|x|}$ est dans $L^2$ mais pas dans $L^1$, et $\frac{\mathbf 1_{]0,1]}}{\sqrt x}$ est dans $L^1$ mais pas dans $L^2$.

> **Théorème (espaces de Hilbert).** $L^2(\mu)$ muni de $\langle f,g\rangle=\int f\bar g\,d\mu$ est un espace de Hilbert. Dans un Hilbert $H$ : (i) pour $C$ convexe fermé non vide et $x\in H$, il existe un unique $p_C(x)\in C$ tel que $\|x-p_C(x)\|=d(x,C)$ ; (ii) (Riesz) pour toute forme linéaire continue $\varphi$, $\exists!a\in H,\ \forall x,\ \varphi(x)=\langle x,a\rangle$ ; (iii) si $(e_n)$ est une base hilbertienne, $\forall x,\ x=\sum_n\langle x,e_n\rangle e_n$ et $\|x\|^2=\sum_n|\langle x,e_n\rangle|^2$.

> **Définition et proposition (convolution).** Pour $f,g\in L^1(\mathbb R)$, $(f*g)(x)=\int_{\mathbb R}f(x-t)g(t)\,dt$ est définie presque partout, $f*g\in L^1$ et $\|f*g\|_1\le\|f\|_1\|g\|_1$. Si $(\rho_n)$ est une approximation de l'unité ($\rho_n\ge0$, $\int\rho_n=1$, $\forall\delta>0,\ \int_{|t|>\delta}\rho_n\to0$), alors $\rho_n*f\to f$ dans $L^p$ pour $f\in L^p$ ($p<\infty$), et uniformément si $f$ est uniformément continue et bornée.

> **En clair.** $f*\rho_n$ est une moyenne de $f$ pondérée par $\rho_n$ autour de chaque point : on « floute » $f$. La convolée hérite de la régularité de $\rho_n$, et redonne $f$ quand le flou disparaît.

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

@bib analyse/integration/espacesLp
@bib analyse/integration/convolution
@bib analyse/topologie/hilbert

@sous B7.5 | Transformée de Fourier | heures=3
@cours
Pour $f\in L^1(\mathbb R)$, $\hat f(\xi)=\int_{\mathbb R}f(x)e^{-ix\xi}\,dx$ (les conventions varient d'un livre à l'autre : vérifier les constantes).

> **Théorème (propriétés).** Pour $f,g\in L^1(\mathbb R)$ :
> - $\hat f$ est continue, $\|\hat f\|_\infty\le\|f\|_1$, et $\hat f(\xi)\xrightarrow[|\xi|\to+\infty]{}0$ (Riemann-Lebesgue) ;
> - $\widehat{f*g}=\hat f\,\hat g$ ;
> - si $x\mapsto xf(x)$ est intégrable, $\hat f$ est $C^1$ et $(\hat f)'=\widehat{-ixf}$ ; si $f$ est $C^1$ avec $f'\in L^1$, $\widehat{f'}(\xi)=i\xi\hat f(\xi)$.

> **En clair.** La transformée de Fourier décompose une fonction non périodique en fréquences continues. Elle échange régularité et décroissance, et transforme la convolution (difficile) en produit (facile).

> **Proposition.** $\widehat{e^{-x^2/2}}(\xi)=\sqrt{2\pi}\,e^{-\xi^2/2}$ : la gaussienne est, à constante près, sa propre transformée.

> **Théorème (inversion).** Si $f\in L^1(\mathbb R)$ et $\hat f\in L^1(\mathbb R)$, alors pour presque tout $x$, $f(x)=\frac1{2\pi}\int_{\mathbb R}\hat f(\xi)e^{ix\xi}\,d\xi$. En particulier $f\mapsto\hat f$ est injective sur $L^1(\mathbb R)$.

> **Théorème (Plancherel).** Pour $f\in L^1\cap L^2$, $\|\hat f\|_2=\sqrt{2\pi}\,\|f\|_2$ ; $f\mapsto\hat f$ se prolonge en une bijection de $L^2(\mathbb R)$ qui multiplie la norme par $\sqrt{2\pi}$.

> **En clair.** Lien avec les probabilités : la fonction caractéristique $\varphi_X(t)=E(e^{itX})$ d'une variable de densité $f$ est $\hat f(-t)$. Formule de Poisson (sous hypothèses) : $\sum_{n\in\mathbb Z}f(n)=\sum_{k\in\mathbb Z}\hat f(2\pi k)$.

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

@bib analyse/transformees/fourier

@chapitre B8 | Analyse complexe | phase=2 | heures=10
@intro
Les fonctions holomorphes ont des propriétés « magiques » : analytiques, déterminées par leurs valeurs sur un petit ensemble, calcul d'intégrales réelles par les résidus (leçons 235, 236, 243, 245). Les séries « Analyse complexe » de Maths* et « fonctions holomorphes » d'Alpha Math Agreg sont excellentes.

@sous B8.1 | Holomorphie, séries entières, Cauchy-Riemann | heures=3
@cours
> **Définition.** Soit $U$ un ouvert de $\mathbb C$. $f:U\to\mathbb C$ est **holomorphe** sur $U$ si en tout $z\in U$, $\frac{f(z+h)-f(z)}{h}$ admet une limite (notée $f'(z)$) quand $h\to0$, $h\in\mathbb C^*$.

> **Théorème (Cauchy-Riemann).** Écrivons $f=P+iQ$ avec $P,Q$ réelles. $f$ est holomorphe sur $U$ $\iff f$ est $\mathbb R$-différentiable sur $U$ et
> $$\frac{\partial P}{\partial x}=\frac{\partial Q}{\partial y},\qquad\frac{\partial P}{\partial y}=-\frac{\partial Q}{\partial x},$$
> c'est-à-dire $\frac{\partial f}{\partial\bar z}=\frac12\left(\frac{\partial f}{\partial x}+i\frac{\partial f}{\partial y}\right)=0$. Dans ce cas, si $P,Q$ sont $C^2$, elles sont harmoniques ($\Delta P=\Delta Q=0$).

> **En clair.** Être dérivable au sens complexe est très contraignant : la différentielle doit être une similitude (une rotation suivie d'une homothétie). $z\mapsto\bar z$ est $\mathbb R$-linéaire mais pas holomorphe.

> **Proposition.** Une série entière $\sum a_nz^n$ de rayon $R>0$ est holomorphe sur $D(0,R)$, de dérivée $\sum na_nz^{n-1}$. Il n'existe pas de logarithme continu sur $\mathbb C^*$, mais il en existe un, holomorphe, sur $\mathbb C\setminus\mathbb R_-$ (détermination principale).

> **Définition et proposition (intégrale curviligne).** Pour $\gamma:[a,b]\to U$ de classe $C^1$ par morceaux et $f$ continue sur $U$, $\int_\gamma f(z)\,dz=\int_a^bf(\gamma(t))\gamma'(t)\,dt$. Si $f$ admet une primitive holomorphe $F$ sur $U$, $\int_\gamma f=F(\gamma(b))-F(\gamma(a))$, donc $\int_\gamma f=0$ sur tout lacet.

> **En clair.** $\int_{|z|=1}\frac{dz}{z}=\int_0^{2\pi}\frac{ie^{it}}{e^{it}}\,dt=2i\pi\neq0$ : $\frac1z$ n'a pas de primitive sur $\mathbb C^*$. Le « trou » en $0$ est détecté par l'intégrale : c'est l'idée des résidus.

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

@bib analyse/vc/cauchyriemann
@bib analyse/vc/topo

@sous B8.2 | Formule de Cauchy et conséquences | heures=4
@cours
Soit $U$ un ouvert de $\mathbb C$ et $f:U\to\mathbb C$ holomorphe.

> **Théorème (Cauchy).** Si $U$ est **étoilé** (ou plus généralement simplement connexe), alors $\int_\gamma f(z)\,dz=0$ pour tout lacet $\gamma$ de $U$ $C^1$ par morceaux ; $f$ admet une primitive holomorphe sur $U$.

> **Théorème (formule de Cauchy).** Si $\bar D(a,r)\subset U$, alors
> $$\forall z\in D(a,r),\quad f(z)=\frac1{2i\pi}\int_{|w-a|=r}\frac{f(w)}{w-z}\,dw.$$

> **En clair.** Les valeurs d'une fonction holomorphe à l'intérieur d'un disque sont entièrement déterminées par ses valeurs sur le bord. Rien de tel pour les fonctions réelles, même $C^\infty$.

> **Théorème (conséquences).**
> - Analyticité : sur tout disque $D(a,r)\subset U$, $f(z)=\sum_{n\ge0}a_n(z-a)^n$ ; donc $f$ est $C^\infty$ et $f'$ est holomorphe.
> - Inégalités de Cauchy : si $|f|\le M(r)$ sur $|z-a|=r$, alors $|a_n|\le\frac{M(r)}{r^n}$.
> - Liouville : une fonction holomorphe sur $\mathbb C$ et bornée est constante. (D'où d'Alembert-Gauss : si $P$ n'a pas de racine, $\frac1P$ est entière et bornée.)
> - Zéros isolés : si $U$ est **connexe** et $f$ s'annule sur une partie de $U$ ayant un point d'accumulation dans $U$, alors $f=0$ sur $U$.
> - Principe du maximum : si $U$ est connexe et $|f|$ admet un maximum local en un point de $U$, $f$ est constante.
> - Weierstrass : si $f_n\to f$ uniformément sur tout compact de $U$ et les $f_n$ sont holomorphes, $f$ est holomorphe et $f_n'\to f'$ uniformément sur tout compact.

> **En clair.** Une fonction holomorphe est extrêmement rigide : connaître $f$ sur un petit segment suffit à la connaître partout (prolongement analytique). C'est ce qui rend l'analyse complexe si puissante pour calculer.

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

@bib analyse/vc/cauchy
@bib analyse/vc/gdsthms
@bib analyse/vc/zeros
@bib analyse/vc/suites

@sous B8.3 | Singularités et théorème des résidus | heures=3
@cours
> **Définition (singularités isolées).** Soit $f$ holomorphe sur $D(a,r)\setminus\{a\}$. Le point $a$ est une singularité **éliminable** si $f$ se prolonge holomorphiquement en $a$ (de façon équivalente : $f$ est bornée près de $a$) ; un **pôle** si $|f(z)|\to+\infty$ quand $z\to a$ ; une singularité **essentielle** sinon. Dans tous les cas, $f(z)=\sum_{n\in\mathbb Z}a_n(z-a)^n$ (série de Laurent) sur $D(a,r)\setminus\{a\}$, et le **résidu** est $\operatorname{Res}(f,a)=a_{-1}$.

> **En clair.** Un pôle est un point où $f$ explose comme $\frac1{(z-a)^k}$ ; une singularité essentielle est bien pire : $e^{1/z}$ en $0$ prend toutes les valeurs non nulles près de $0$ (Casorati-Weierstrass : l'image d'un voisinage épointé est dense).

> **Proposition (calcul des résidus).** Si $a$ est un pôle simple, $\operatorname{Res}(f,a)=\lim_{z\to a}(z-a)f(z)$. Si $f=\frac gh$ avec $g,h$ holomorphes près de $a$, $h(a)=0$ et $h'(a)\neq0$, alors $\operatorname{Res}(f,a)=\frac{g(a)}{h'(a)}$.

> **Théorème (des résidus).** Soient $U$ un ouvert étoilé, $S\subset U$ fini, $f$ holomorphe sur $U\setminus S$, et $\gamma$ un lacet $C^1$ par morceaux de $U\setminus S$. Alors
> $$\int_\gamma f(z)\,dz=2i\pi\sum_{a\in S}\operatorname{Ind}_\gamma(a)\,\operatorname{Res}(f,a),\qquad\text{où }\operatorname{Ind}_\gamma(a)=\frac1{2i\pi}\int_\gamma\frac{dz}{z-a}\in\mathbb Z.$$

> **En clair.** Pour calculer une intégrale sur un contour, il suffit de connaître le coefficient $a_{-1}$ de chaque singularité entourée, compté autant de fois que le contour tourne autour. Applications : $\int_0^{2\pi}R(\cos t,\sin t)\,dt$, $\int_{\mathbb R}\frac{P}{Q}$, $\int_{\mathbb R}\frac{\cos x}{1+x^2}\,dx=\frac\pi e$, sommes de séries, principe de l'argument, théorème de Rouché.

> **Proposition (fonction $\Gamma$).** $\Gamma$ se prolonge en une fonction méromorphe sur $\mathbb C$, avec des pôles simples en $0,-1,-2,\dots$, et vérifie la formule des compléments : $\forall z\in\mathbb C\setminus\mathbb Z,\ \Gamma(z)\Gamma(1-z)=\frac{\pi}{\sin(\pi z)}$.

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

@bib analyse/vc/singularites
@bib analyse/vc/residus

