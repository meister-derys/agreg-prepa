@chapitre A1 | Algèbre linéaire en dimension finie | phase=1 | heures=12
@intro
Le chapitre le plus rentable du concours : l'algèbre linéaire intervient dans un tiers des leçons. On fixe un corps $\mathbb K$ ($\mathbb R$ ou $\mathbb C$, parfois un corps fini). Objectif : savoir démontrer le théorème du rang et toutes les conséquences « dimension finie ».

@sous A1.1 | Espaces vectoriels, sous-espaces, sommes | heures=2
@cours
> **Définition.** Un $\mathbb K$-espace vectoriel est un ensemble $E$ muni d'une addition qui en fait un groupe commutatif et d'une multiplication par les scalaires vérifiant : $1\cdot x=x$, $\lambda(\mu x)=(\lambda\mu)x$, $(\lambda+\mu)x=\lambda x+\mu x$, $\lambda(x+y)=\lambda x+\lambda y$.

Exemples à avoir en tête : $\mathbb K^n$, $\mathcal M_{n,p}(\mathbb K)$, $\mathbb K[X]$, $\mathbb K_n[X]$, les fonctions $\mathbb R\to\mathbb R$, les suites.

> **Proposition (sous-espace).** $F\subset E$ est un sous-espace vectoriel si et seulement si $0\in F$ et $\forall x,y\in F,\ \forall\lambda\in\mathbb K,\ \lambda x+y\in F$.

Une intersection de sous-espaces est un sous-espace ; une réunion **ne l'est pas** en général ($F\cup G$ est un sous-espace ssi $F\subset G$ ou $G\subset F$).

> **Définition.** $\operatorname{Vect}(A)$ est le plus petit sous-espace contenant $A$ : l'ensemble des combinaisons linéaires **finies** d'éléments de $A$. La somme $F+G=\{x+y\mid x\in F,y\in G\}=\operatorname{Vect}(F\cup G)$. Elle est **directe** ($F\oplus G$) si tout élément de $F+G$ s'écrit de façon unique $x+y$, ce qui équivaut à $F\cap G=\{0\}$. $F$ et $G$ sont **supplémentaires** si $F\oplus G=E$.

> **Attention.** Pour trois sous-espaces ou plus, « en somme directe » ne se réduit pas aux intersections deux à deux : il faut que $x_1+\dots+x_k=0$ avec $x_i\in F_i$ entraîne $x_i=0$ pour tout $i$.

@demo Somme directe et intersection
@enonce
Montrer que la somme $F+G$ est directe si et seulement si $F\cap G=\{0\}$.
@etape
($\Rightarrow$) Soit $x\in F\cap G$. Alors $0=0+0=x+(-x)$ avec $x\in F$, $-x\in G$. Par unicité de l'écriture, $x=0$.
@etape
($\Leftarrow$) Si $x+y=x'+y'$ avec $x,x'\in F$, $y,y'\in G$, alors $x-x'=y'-y\in F\cap G=\{0\}$. Donc $x=x'$ et $y=y'$.

@demo Une réunion de deux sous-espaces
@enonce
Montrer que $F\cup G$ est un sous-espace si et seulement si $F\subset G$ ou $G\subset F$.
@etape
($\Leftarrow$) Évident : $F\cup G$ vaut alors $G$ ou $F$.
@etape
($\Rightarrow$) Par contraposée, supposons $F\not\subset G$ et $G\not\subset F$ : prenons $x\in F\setminus G$ et $y\in G\setminus F$. Si $F\cup G$ était un sous-espace, $x+y$ y serait.
@etape
Si $x+y\in F$, alors $y=(x+y)-x\in F$ : faux. Si $x+y\in G$, alors $x\in G$ : faux. Donc $F\cup G$ n'est pas un sous-espace.

@q Caractériser un sous-espace vectoriel.
$0\in F$ et $F$ est stable par combinaisons linéaires : $\lambda x+y\in F$ pour $x,y\in F$, $\lambda\in\mathbb K$.
@q Quand la somme $F+G$ est-elle directe ?
Quand $F\cap G=\{0\}$ (pour deux sous-espaces).
@q $F\cup G$ est-il un sous-espace ?
Seulement si l'un est inclus dans l'autre.
@q Que contient $\operatorname{Vect}(A)$ ?
Les combinaisons linéaires finies d'éléments de $A$ ; c'est le plus petit sous-espace contenant $A$.

@video AFdeofSJEW0
@video _vqRbp96jsc
@video AHlWLCNJOQg
@video QIu4EgHlGcI espaces vectoriels par Maths*
@video 2BMlHEQXjLA

@sous A1.2 | Familles libres, bases, dimension | heures=3
@cours
> **Définition.** Une famille $(x_1,\dots,x_n)$ est **libre** si $\lambda_1x_1+\dots+\lambda_nx_n=0\Rightarrow\lambda_1=\dots=\lambda_n=0$ ; **génératrice** si $\operatorname{Vect}(x_1,\dots,x_n)=E$ ; une **base** si elle est libre et génératrice (tout vecteur s'écrit de façon unique dans la base).

> **Lemme fondamental.** Dans un espace engendré par $n$ vecteurs, toute famille de $n+1$ vecteurs est liée.

> **Théorème.** Si $E$ admet une famille génératrice finie :
> 1. $E$ admet une base (on peut **extraire** une base de toute famille génératrice) ;
> 2. toute famille libre se **complète** en une base (théorème de la base incomplète) ;
> 3. toutes les bases ont le même cardinal, la **dimension** de $E$.

**Conséquences en dimension $n$.** Une famille libre a au plus $n$ éléments ; une génératrice au moins $n$. Une famille de **$n$ vecteurs** est une base dès qu'elle est libre **ou** génératrice.

**Sous-espaces.** Si $F\subset E$, alors $\dim F\le\dim E$, avec égalité si et seulement si $F=E$. Tout sous-espace admet un supplémentaire.

> **Théorème (formule de Grassmann).** $\dim(F+G)=\dim F+\dim G-\dim(F\cap G)$.

@demo Le lemme fondamental
@enonce
Montrer par récurrence sur $n$ : si $E=\operatorname{Vect}(e_1,\dots,e_n)$, toute famille $(x_1,\dots,x_{n+1})$ de $E$ est liée.
@etape
$n=0$ : $E=\{0\}$, et la famille $(x_1)=(0)$ est liée. Supposons le résultat pour $n-1$. Écrivons $x_j=\sum_{i=1}^n a_{ij}e_i$.
@etape
Si $a_{nj}=0$ pour tout $j$, les $x_1,\dots,x_n$ sont dans $\operatorname{Vect}(e_1,\dots,e_{n-1})$ : par récurrence, ils sont liés, donc la famille aussi.
@etape
Sinon, quitte à renuméroter, $a_{n,n+1}\ne0$. Pour $j\le n$, posons $y_j=x_j-\frac{a_{nj}}{a_{n,n+1}}x_{n+1}$ : on a tué la composante sur $e_n$, donc $y_1,\dots,y_n\in\operatorname{Vect}(e_1,\dots,e_{n-1})$.
@etape
Par récurrence, il existe $(\lambda_j)$ non tous nuls avec $\sum_j\lambda_jy_j=0$, soit $\sum_{j\le n}\lambda_jx_j-\big(\sum_j\lambda_j\frac{a_{nj}}{a_{n,n+1}}\big)x_{n+1}=0$ : une relation non triviale entre les $x_j$.

@demo Formule de Grassmann
@enonce
Montrer $\dim(F+G)=\dim F+\dim G-\dim(F\cap G)$.
@etape
Soit $(u_1,\dots,u_k)$ une base de $F\cap G$. On la complète en une base $(u,f_1,\dots,f_p)$ de $F$ et en une base $(u,g_1,\dots,g_q)$ de $G$.
@etape
La famille $(u,f,g)$ engendre $F+G$. Elle est libre : si $\sum\alpha_iu_i+\sum\beta_jf_j+\sum\gamma_lg_l=0$, alors $\sum\gamma_lg_l=-(\dots)\in F\cap G$, donc s'écrit $\sum\delta_iu_i$.
@etape
$(u,g)$ étant libre, $\gamma=0$ et $\delta=0$. Il reste $\sum\alpha_iu_i+\sum\beta_jf_j=0$, donc $\alpha=\beta=0$ car $(u,f)$ est libre. D'où $\dim(F+G)=k+p+q=(k+p)+(k+q)-k$.

@q Définir une famille libre.
$\sum\lambda_ix_i=0$ implique que tous les $\lambda_i$ sont nuls.
@q Dans un espace de dimension $n$, quand $n$ vecteurs forment-ils une base ?
Dès qu'ils forment une famille libre, ou dès qu'ils forment une famille génératrice.
@q Énoncer le théorème de la base incomplète.
Toute famille libre d'un espace de dimension finie se complète, avec des vecteurs d'une famille génératrice donnée, en une base.
@q Énoncer la formule de Grassmann.
$\dim(F+G)=\dim F+\dim G-\dim(F\cap G)$.
@q Si $F\subset E$ et $\dim F=\dim E<\infty$, que dire ?
$F=E$.

@video itfmEiw9UZI
@video s49NjJ7--iY
@video cloUp6BKMQE
@video fK6DxVE8FL4
@video ENqi2Zs9MUQ
@video CLNllbtFh7c la base incomplète
@video -R5KgprItiQ la formule de Grassmann

@sous A1.3 | Applications linéaires et théorème du rang | heures=3
@cours
> **Définition.** $u:E\to F$ est linéaire si $u(\lambda x+y)=\lambda u(x)+u(y)$. $\ker u=u^{-1}(\{0\})$ et $\operatorname{Im}u=u(E)$ sont des sous-espaces ; $u$ est injective ssi $\ker u=\{0\}$.

> **Théorème du rang.** Si $E$ est de dimension finie, $\dim E=\dim\ker u+\operatorname{rg}u$, où $\operatorname{rg}u=\dim\operatorname{Im}u$. Plus précisément, tout supplémentaire de $\ker u$ est isomorphe à $\operatorname{Im}u$ par $u$.

> **Corollaire.** Si $\dim E=\dim F<\infty$ : $u$ injective $\iff$ $u$ surjective $\iff$ $u$ bijective. En particulier, pour un endomorphisme en dimension finie, inversible à gauche $\iff$ inversible.

Une application linéaire est **déterminée par l'image d'une base**, et on peut choisir ces images librement. Deux espaces de dimension finie sont isomorphes ssi ils ont la même dimension.

**Projecteurs et symétries.** $p$ est un projecteur si $p\circ p=p$ ; alors $E=\ker p\oplus\operatorname{Im}p$ et $p$ est la projection sur $\operatorname{Im}p$ parallèlement à $\ker p$. $s$ est une symétrie si $s^2=\mathrm{id}$ ; alors $E=\ker(s-\mathrm{id})\oplus\ker(s+\mathrm{id})$ (en caractéristique $\ne2$).

@demo Le théorème du rang
@enonce
Soit $u:E\to F$ linéaire, $E$ de dimension finie, et $S$ un supplémentaire de $\ker u$. Montrer que $u$ induit un isomorphisme de $S$ sur $\operatorname{Im}u$, et en déduire la formule du rang.
@etape
Notons $v:S\to\operatorname{Im}u$, $x\mapsto u(x)$. Injectivité : si $x\in S$ et $v(x)=0$, alors $x\in\ker u\cap S=\{0\}$.
@etape
Surjectivité : soit $y=u(x)\in\operatorname{Im}u$. On décompose $x=k+s$ avec $k\in\ker u$, $s\in S$. Alors $y=u(k)+u(s)=u(s)=v(s)$.
@etape
Donc $\dim S=\operatorname{rg}u$. Comme $E=\ker u\oplus S$, $\dim E=\dim\ker u+\dim S=\dim\ker u+\operatorname{rg}u$.

@demo Caractérisation des projecteurs
@enonce
Soit $p\in\mathcal L(E)$ avec $p\circ p=p$. Montrer que $E=\ker p\oplus\operatorname{Im}p$ et que $p$ est l'identité sur $\operatorname{Im}p$.
@etape
Si $y\in\operatorname{Im}p$, $y=p(x)$, alors $p(y)=p(p(x))=p(x)=y$. Donc $\operatorname{Im}p=\ker(p-\mathrm{id})$ et $p$ vaut l'identité dessus.
@etape
$\ker p\cap\operatorname{Im}p$ : si $y$ est dans les deux, $y=p(y)=0$. Somme : pour $x\in E$, $x=(x-p(x))+p(x)$ avec $p(x-p(x))=p(x)-p(x)=0$.
@etape
Donc $E=\ker p\oplus\operatorname{Im}p$, et $p$ est la projection sur $\operatorname{Im}p$ parallèlement à $\ker p$.

@q Énoncer le théorème du rang.
Pour $u:E\to F$ linéaire, $E$ de dimension finie : $\dim E=\dim\ker u+\operatorname{rg}u$.
@q Un endomorphisme injectif d'un espace de dimension finie est-il bijectif ? Et en dimension infinie ?
Oui en dimension finie. Non en dimension infinie : sur $\mathbb K[X]$, $P\mapsto XP$ est injective, non surjective.
@q Qu'est-ce qu'un projecteur ? Que vaut $E$ ?
$p\circ p=p$ ; $E=\ker p\oplus\operatorname{Im}p$.
@q Comment montrer qu'une application linéaire est injective ?
Montrer que son noyau est réduit à $\{0\}$.

@video c5z5Xuseu4w
@video 4H4VgJNTcjE
@video NOo3YfCBadY
@video Kmaf_YELLwU
@video I7T4JzjyVsE applications linéaires par Maths*
@video JsIxqVj-RuQ caractérisation des projecteurs (Øljen)
@video 99j39V5ycPg caractérisation des symétries (Øljen)

@sous A1.4 | Matrices, changements de base, rang | heures=2
@cours
Une application linéaire $u:E\to F$, avec des bases $\mathcal B$ de $E$ et $\mathcal C$ de $F$, a une matrice $\operatorname{Mat}_{\mathcal B,\mathcal C}(u)$ : la colonne $j$ contient les coordonnées de $u(e_j)$ dans $\mathcal C$. Composer revient à multiplier les matrices.

> **Changement de base.** Si $P$ est la matrice de passage de $\mathcal B$ à $\mathcal B'$ (colonnes : les vecteurs de $\mathcal B'$ dans $\mathcal B$), un vecteur de coordonnées $X'$ dans $\mathcal B'$ a les coordonnées $X=PX'$ dans $\mathcal B$. Pour un endomorphisme : $A'=P^{-1}AP$.

Deux matrices sont **semblables** si $A'=P^{-1}AP$ (même endomorphisme, deux bases) et **équivalentes** si $A'=QAP$ avec $P,Q$ inversibles.

> **Théorème.** Deux matrices de $\mathcal M_{n,p}(\mathbb K)$ sont équivalentes si et seulement si elles ont le même rang. Toute matrice de rang $r$ est équivalente à $J_r=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$.

Le rang d'une matrice est celui de ses colonnes, et aussi celui de ses lignes : $\operatorname{rg}A={}^t\!\operatorname{rg}A$. Il se calcule par le **pivot de Gauss**, qui ne change pas le rang.

**Invariants de similitude** élémentaires : trace, déterminant, rang, polynôme caractéristique. La trace vérifie $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.

@demo Toute matrice de rang $r$ est équivalente à $J_r$
@enonce
Soit $u:E\to F$ de rang $r$. Construire des bases dans lesquelles la matrice de $u$ est $J_r$.
@etape
Soit $S$ un supplémentaire de $\ker u$ et $(e_1,\dots,e_r)$ une base de $S$ ($\dim S=r$ par le théorème du rang). On complète par une base $(e_{r+1},\dots,e_p)$ de $\ker u$.
@etape
Les $f_i=u(e_i)$, $i\le r$, forment une base de $\operatorname{Im}u$ (isomorphisme $S\to\operatorname{Im}u$). On les complète en une base $(f_1,\dots,f_n)$ de $F$.
@etape
Alors $u(e_j)=f_j$ pour $j\le r$ et $u(e_j)=0$ pour $j>r$ : la matrice est $J_r$. Deux matrices de même rang étant équivalentes à $J_r$, elles sont équivalentes entre elles.

@demo $\operatorname{tr}(AB)=\operatorname{tr}(BA)$
@enonce
Montrer que $\operatorname{tr}(AB)=\operatorname{tr}(BA)$ pour $A\in\mathcal M_{n,p}$, $B\in\mathcal M_{p,n}$. En déduire que deux matrices semblables ont la même trace.
@etape
$\operatorname{tr}(AB)=\sum_{i=1}^n(AB)_{ii}=\sum_{i=1}^n\sum_{k=1}^pa_{ik}b_{ki}$.
@etape
De même $\operatorname{tr}(BA)=\sum_{k=1}^p\sum_{i=1}^nb_{ki}a_{ik}$ : c'est la même somme finie. Puis $\operatorname{tr}(P^{-1}AP)=\operatorname{tr}(APP^{-1})=\operatorname{tr}A$.

@q Formule de changement de base pour un endomorphisme.
$A'=P^{-1}AP$, où $P$ est la matrice de passage de l'ancienne base à la nouvelle.
@q Quand deux matrices sont-elles équivalentes ?
Quand elles ont la même taille et le même rang.
@q $\operatorname{tr}(ABC)=\operatorname{tr}(BAC)$ ?
Non en général (seules les permutations circulaires sont permises) : voir Mégy 1.8.
@q Que dire du rang d'une matrice et de sa transposée ?
Ils sont égaux.

@video CKFq_nO8JFM
@video bq_X83YGqHc
@video --w2c-HvnMk
@video yUqTyZsOHw0
@video TMEW5NNL6ak
@video Q8u1YOAdyss
@video fj115x7ja98 formules de changement de base : d'où viennent-elles ?
@video b3W_-ux1kwM le pivot de Gauss

@sous A1.5 | Déterminant | heures=2
@cours
> **Théorème (définition).** Il existe une unique forme $n$-linéaire alternée $\det_{\mathcal B}$ sur $E$ (de dimension $n$) qui vaut $1$ sur la base $\mathcal B$. Toute forme $n$-linéaire alternée lui est proportionnelle.

Pour une matrice : $\det A=\sum_{\sigma\in\mathfrak S_n}\varepsilon(\sigma)\prod_{i=1}^na_{\sigma(i),i}$.

> **Propriétés.** $\det(AB)=\det A\det B$ ; $\det{}^tA=\det A$ ; $A$ est inversible ssi $\det A\ne0$ ; le déterminant d'une matrice triangulaire est le produit de la diagonale ; développement selon une ligne ou une colonne ; $A\,{}^t\!\operatorname{com}(A)=\det(A)I_n$.

**Calcul.** Opérations élémentaires (ajouter à une ligne un multiple d'une autre ne change rien ; échanger deux lignes change le signe), développement, factorisations. Classiques : **Vandermonde** $\det(x_i^{j-1})=\prod_{i<j}(x_j-x_i)$, matrices circulantes, déterminants tridiagonaux (récurrence linéaire).

@demo Le déterminant de Vandermonde
@enonce
Montrer que $V(x_1,\dots,x_n)=\det\big(x_i^{j-1}\big)_{1\le i,j\le n}=\prod_{1\le i<j\le n}(x_j-x_i)$.
@etape
Récurrence sur $n$ ; $n=1$ : $V=1$. Si deux $x_i$ sont égaux, deux lignes sont égales, $V=0$ et la formule est vraie. Supposons les $x_i$ distincts.
@etape
Considérons $P(X)=V(x_1,\dots,x_{n-1},X)$ : en développant selon la dernière ligne, c'est un polynôme de degré au plus $n-1$, de coefficient dominant $V(x_1,\dots,x_{n-1})$.
@etape
$P(x_i)=0$ pour $i\le n-1$ (deux lignes égales). Les $x_i$ étant distincts, $P=V(x_1,\dots,x_{n-1})\prod_{i<n}(X-x_i)$.
@etape
En évaluant en $x_n$ et avec l'hypothèse de récurrence : $V(x_1,\dots,x_n)=\prod_{i<j\le n-1}(x_j-x_i)\prod_{i<n}(x_n-x_i)$, la formule voulue.

@demo Inversible si et seulement si déterminant non nul
@enonce
Montrer que $A\in\mathcal M_n(\mathbb K)$ est inversible si et seulement si $\det A\ne0$.
@etape
Si $A$ est inversible, $\det A\det A^{-1}=\det I_n=1$, donc $\det A\ne0$.
@etape
Si $A$ n'est pas inversible, ses colonnes $C_1,\dots,C_n$ sont liées : par exemple $C_n=\sum_{j<n}\lambda_jC_j$ (quitte à renuméroter).
@etape
Par multilinéarité, $\det A=\sum_{j<n}\lambda_j\det(C_1,\dots,C_{n-1},C_j)$, et chaque terme a deux colonnes égales, donc est nul (forme alternée).

@q Quelle est la formule du déterminant comme somme sur les permutations ?
$\det A=\sum_{\sigma\in\mathfrak S_n}\varepsilon(\sigma)\prod_ia_{\sigma(i),i}$.
@q Que vaut $\det(\lambda A)$ pour $A\in\mathcal M_n$ ?
$\lambda^n\det A$.
@q Énoncer la formule de la comatrice.
$A\,{}^t\!\operatorname{com}(A)={}^t\!\operatorname{com}(A)\,A=\det(A)\,I_n$.
@q $\det\begin{pmatrix}A&B\\C&D\end{pmatrix}=\det A\det D-\det B\det C$ ?
Faux en général. C'est vrai si $C=0$ (déterminant triangulaire par blocs : $\det A\det D$). Voir Mégy 1.3-1.4.

@video hp-qcoHnXV0
@video zBgRfRMBUKo
@video kpawePGJrBc
@video A5NHR_l94zQ
@video -Dfs-YYMp2I Vandermonde et matrices nilpotentes (Maths*)
@video h-08VF2hRcU
@megy 1@1-2
@best C1:Dimension, bases et applications linéaires
@best C1:Matrice, comatrice et rang
@best C1:Dans Mn (C), tout hyperplan rencontre
@lb lecon:151
@lb lecon:152
@lb lecon:162

@chapitre A2 | Groupes : les bases | phase=1 | heures=8
@intro
Les groupes sont partout à l'agrégation : groupes de matrices, de permutations, d'isométries, $\mathbb Z/n\mathbb Z$. Ce chapitre pose les outils de base ; les actions de groupes et les quotients viendront en phase 2 (A5).

@sous A2.1 | Groupes, sous-groupes, morphismes | heures=3
@cours
> **Définition.** Un groupe $(G,\cdot)$ est un ensemble muni d'une loi interne **associative**, avec un **neutre** $e$ et dans lequel tout élément a un **inverse**. Il est **abélien** si la loi est commutative.

Exemples : $(\mathbb Z,+)$, $(\mathbb R^*,\times)$, $\mathbb U_n$, $GL_n(\mathbb K)$, $\mathfrak S_n$, $\mathbb Z/n\mathbb Z$, $O_n(\mathbb R)$.

> **Proposition (sous-groupe).** $H\subset G$ est un sous-groupe ssi $H\ne\varnothing$ et $\forall x,y\in H,\ xy^{-1}\in H$.

Les sous-groupes de $(\mathbb Z,+)$ sont les $n\mathbb Z$. Une intersection de sous-groupes est un sous-groupe ; le **sous-groupe engendré** par $A$, $\langle A\rangle$, est le plus petit qui contient $A$ (produits finis d'éléments de $A$ et de leurs inverses).

> **Définition.** $f:G\to G'$ est un **morphisme** si $f(xy)=f(x)f(y)$. Alors $f(e)=e'$, $f(x^{-1})=f(x)^{-1}$, $\ker f=f^{-1}(\{e'\})$ est un sous-groupe de $G$, $\operatorname{Im}f$ un sous-groupe de $G'$, et $f$ est injective ssi $\ker f=\{e\}$.

Exemples : $\det:GL_n\to\mathbb K^*$ (noyau $SL_n$), signature $\varepsilon:\mathfrak S_n\to\{\pm1\}$ (noyau $\mathfrak A_n$), $\exp:(\mathbb R,+)\to(\mathbb R_+^*,\times)$, $t\mapsto e^{it}$ (noyau $2\pi\mathbb Z$).

@demo Les sous-groupes de $\mathbb Z$
@enonce
Montrer que tout sous-groupe $H$ de $(\mathbb Z,+)$ est de la forme $n\mathbb Z$ pour un unique $n\in\mathbb N$.
@etape
Si $H=\{0\}$, $n=0$ convient. Sinon $H$ contient un élément non nul, donc un élément strictement positif (avec $x$, il contient $-x$). Soit $n$ le plus petit élément strictement positif de $H$ (bon ordre).
@etape
$n\mathbb Z\subset H$ car $H$ est stable par somme et par opposé. Réciproquement, soit $h\in H$ ; division euclidienne : $h=qn+r$ avec $0\le r<n$.
@etape
$r=h-qn\in H$ et $0\le r<n$ : par minimalité de $n$, $r=0$. Donc $h\in n\mathbb Z$. Unicité : $n$ est le plus petit élément $>0$ de $n\mathbb Z$.

@demo Noyau et injectivité
@enonce
Montrer qu'un morphisme de groupes $f$ est injectif si et seulement si $\ker f=\{e\}$.
@etape
($\Rightarrow$) $f(e)=e'$, donc si $f(x)=e'=f(e)$, l'injectivité donne $x=e$.
@etape
($\Leftarrow$) Si $f(x)=f(y)$, alors $f(xy^{-1})=f(x)f(y)^{-1}=e'$, donc $xy^{-1}\in\ker f=\{e\}$ : $x=y$.

@q Caractériser un sous-groupe.
Partie non vide stable par $(x,y)\mapsto xy^{-1}$.
@q Quels sont les sous-groupes de $\mathbb Z$ ?
Les $n\mathbb Z$, $n\in\mathbb N$.
@q Le noyau d'un morphisme est-il un sous-groupe ? L'image ?
Oui, et oui. Le noyau est même distingué.
@q Donner un morphisme de $GL_n(\mathbb K)$ dans $\mathbb K^*$ et son noyau.
Le déterminant ; noyau $SL_n(\mathbb K)$.

@video 09BuX_XmNtM
@video aF33pF6cnUg
@video U2QN3IEw4X4
@video LWGrvRTv30c introduction animée à la théorie des groupes (Øljen)
@video yvcAilY0oKw

@sous A2.2 | Ordre, théorème de Lagrange, groupes cycliques | heures=2.5
@cours
L'**ordre** d'un groupe fini est son cardinal. L'**ordre d'un élément** $x$ est le plus petit $n\ge1$ tel que $x^n=e$ (s'il existe) ; c'est aussi le cardinal de $\langle x\rangle=\{x^k\mid k\in\mathbb Z\}$. Et $x^k=e\iff\operatorname{ord}(x)\mid k$.

> **Théorème (Lagrange).** Si $H$ est un sous-groupe d'un groupe fini $G$, $|H|$ divise $|G|$. En particulier l'ordre de tout élément divise $|G|$, et $x^{|G|}=e$.

Preuve par les **classes à gauche** $xH$ : elles forment une partition de $G$ (classes de la relation $x\sim y\iff x^{-1}y\in H$) et ont toutes $|H|$ éléments. On note $[G:H]=|G|/|H|$ l'indice.

> **Définition.** $G$ est **monogène** s'il est engendré par un élément, **cyclique** s'il est de plus fini.

> **Théorème.** Tout groupe monogène est isomorphe à $\mathbb Z$ ou à un $\mathbb Z/n\mathbb Z$. Dans $\mathbb Z/n\mathbb Z$, $\bar k$ est un générateur ssi $k\wedge n=1$ : il y en a $\varphi(n)$. Les sous-groupes d'un groupe cyclique d'ordre $n$ sont cycliques, et il y en a exactement un d'ordre $d$ pour chaque diviseur $d$ de $n$.

Conséquences arithmétiques : petit théorème de Fermat ($a^{p-1}\equiv1\ [p]$ si $p\nmid a$) et théorème d'Euler ($a^{\varphi(n)}\equiv1\ [n]$ si $a\wedge n=1$), par Lagrange appliqué à $(\mathbb Z/n\mathbb Z)^\times$.

@demo Le théorème de Lagrange
@enonce
Montrer que si $H$ est un sous-groupe du groupe fini $G$, alors $|H|$ divise $|G|$.
@etape
La relation $x\sim y\iff x^{-1}y\in H$ est une relation d'équivalence (réflexive : $e\in H$ ; symétrique : inverse ; transitive : produit). La classe de $x$ est $xH=\{xh\mid h\in H\}$.
@etape
L'application $H\to xH$, $h\mapsto xh$ est bijective (réciproque $y\mapsto x^{-1}y$). Toutes les classes ont donc $|H|$ éléments.
@etape
Les classes forment une partition de $G$ ; s'il y en a $k$, $|G|=k|H|$.

@demo Ordre d'un élément et divisibilité
@enonce
Soit $x$ d'ordre fini $n$. Montrer que $x^k=e\iff n\mid k$, et que $|\langle x\rangle|=n$.
@etape
Division euclidienne $k=qn+r$, $0\le r<n$ : $x^k=(x^n)^qx^r=x^r$. Donc $x^k=e\iff x^r=e\iff r=0$ (par minimalité de $n$).
@etape
De même, $x^k=x^r$ montre que $\langle x\rangle=\{e,x,\dots,x^{n-1}\}$. Ces éléments sont distincts : $x^i=x^j$ avec $0\le i<j<n$ donnerait $x^{j-i}=e$ avec $0<j-i<n$.

@q Énoncer le théorème de Lagrange.
L'ordre d'un sous-groupe d'un groupe fini divise l'ordre du groupe.
@q La réciproque de Lagrange est-elle vraie ?
Non : $\mathfrak A_4$ (d'ordre 12) n'a pas de sous-groupe d'ordre 6.
@q Combien $\mathbb Z/n\mathbb Z$ a-t-il de générateurs ?
$\varphi(n)$ : les $\bar k$ avec $k\wedge n=1$.
@q Un groupe d'ordre premier est-il cyclique ?
Oui : tout élément $\ne e$ a un ordre qui divise $p$, donc égal à $p$, et l'engendre.

@video JVcOHqOcxSk
@video Y2m3rQncEJM
@video H8deyhiDgz0 groupes quotients : pourquoi « normal » ? (pour plus tard)

@sous A2.3 | Le groupe symétrique | heures=2.5
@cours
$\mathfrak S_n$ est le groupe des bijections de $[\![1,n]\!]$ ; $|\mathfrak S_n|=n!$.

> **Théorème.** Toute permutation se décompose en produit de **cycles à supports disjoints**, de façon unique à l'ordre près. Ces cycles commutent.

L'ordre d'une permutation est le ppcm des longueurs de ses cycles. Deux permutations sont **conjuguées** dans $\mathfrak S_n$ ssi elles ont le même type (mêmes longueurs de cycles).

> **Théorème (générateurs).** $\mathfrak S_n$ est engendré par les transpositions ; et même par les $(1\ i)$, ou par les $(i\ i+1)$, ou par $(1\ 2)$ et $(1\ 2\ \cdots\ n)$.

> **Signature.** Il existe un unique morphisme non trivial $\varepsilon:\mathfrak S_n\to\{\pm1\}$ ($n\ge2$) ; il vaut $-1$ sur les transpositions. $\varepsilon(\sigma)=(-1)^{\text{nombre d'inversions}}=\prod_{i<j}\frac{\sigma(j)-\sigma(i)}{j-i}$. Un $k$-cycle a pour signature $(-1)^{k-1}$. $\mathfrak A_n=\ker\varepsilon$ a pour ordre $n!/2$.

@demo Les transpositions engendrent $\mathfrak S_n$
@enonce
Montrer par récurrence sur $n$ que toute permutation de $\mathfrak S_n$ est un produit de transpositions (l'identité étant le produit vide).
@etape
$n=1$ : seule l'identité. Supposons le résultat pour $n-1$ et soit $\sigma\in\mathfrak S_n$. Si $\sigma(n)=n$, $\sigma$ induit une permutation de $[\![1,n-1]\!]$, et l'hypothèse conclut.
@etape
Sinon, posons $\tau=(n\ \sigma(n))$. Alors $\tau\sigma(n)=n$ : par le cas précédent, $\tau\sigma=\tau_1\cdots\tau_k$.
@etape
Donc $\sigma=\tau\tau_1\cdots\tau_k$ (car $\tau^{-1}=\tau$).

@demo Conjugaison d'un cycle
@enonce
Montrer que pour $\sigma\in\mathfrak S_n$ : $\sigma(a_1\ a_2\ \cdots\ a_k)\sigma^{-1}=(\sigma(a_1)\ \sigma(a_2)\ \cdots\ \sigma(a_k))$.
@etape
Notons $c=(a_1\ \cdots\ a_k)$. Pour $x=\sigma(a_i)$ : $\sigma c\sigma^{-1}(x)=\sigma c(a_i)=\sigma(a_{i+1})$ (indices modulo $k$).
@etape
Pour $x$ qui n'est pas de la forme $\sigma(a_i)$ : $\sigma^{-1}(x)\notin\{a_1,\dots,a_k\}$, donc $c$ le fixe, et $\sigma c\sigma^{-1}(x)=x$. C'est bien le cycle annoncé. Conséquence : deux permutations de même type sont conjuguées.

@q Quel est l'ordre d'une permutation ?
Le ppcm des longueurs des cycles de sa décomposition en cycles disjoints.
@q Quelle est la signature d'un $k$-cycle ?
$(-1)^{k-1}$.
@q Quand deux permutations sont-elles conjuguées dans $\mathfrak S_n$ ?
Quand elles ont le même type (même liste de longueurs de cycles).
@q Donner deux parties génératrices de $\mathfrak S_n$.
Les transpositions ; $\{(1\ 2),(1\ 2\ \cdots\ n)\}$.

@video fAqlGVkGpTU
@video Xi0IvDRD8ms
@video vhkovYrx-MU
@video Z5mnC2enqkw
@video zQpUI3_vT-8
@video jK1TAVsc5fA
@video 15ah4WPH8J0
@megy 6@1
@lb lecon:105
@lb lecon:108

@chapitre A3 | Arithmétique, anneaux, polynômes | phase=1 | heures=10
@intro
Les entiers et les polynômes se ressemblent : division euclidienne, pgcd, Bézout, Gauss, décomposition en irréductibles. Le langage des anneaux et des idéaux explique pourquoi. C'est aussi le socle de $\mathbb Z/n\mathbb Z$ et des corps finis.

@sous A3.1 | Arithmétique dans $\mathbb Z$ | heures=3
@cours
> **Division euclidienne.** Pour $a\in\mathbb Z$, $b\in\mathbb N^*$, il existe un unique $(q,r)$ tel que $a=bq+r$ et $0\le r<b$.

> **Théorème (Bézout).** $a\mathbb Z+b\mathbb Z=d\mathbb Z$ où $d=a\wedge b$. Donc il existe $u,v\in\mathbb Z$ avec $au+bv=a\wedge b$. En particulier $a\wedge b=1\iff\exists u,v,\ au+bv=1$.

L'**algorithme d'Euclide** (étendu) calcule $d$, $u$ et $v$ : $a\wedge b=b\wedge r$.

> **Lemme de Gauss.** Si $a\mid bc$ et $a\wedge b=1$, alors $a\mid c$. **Lemme d'Euclide** : si $p$ premier divise $bc$, il divise $b$ ou $c$.

> **Théorème fondamental de l'arithmétique.** Tout entier $n\ge2$ s'écrit de manière unique (à l'ordre près) comme produit de nombres premiers : $n=\prod p^{v_p(n)}$.

Conséquences : $a\wedge b=\prod p^{\min(v_p(a),v_p(b))}$, $a\vee b=\prod p^{\max}$, $(a\wedge b)(a\vee b)=|ab|$ ; nombre de diviseurs $\prod(v_p+1)$.

@demo Le théorème de Bézout
@enonce
Montrer qu'il existe $d\ge0$ tel que $a\mathbb Z+b\mathbb Z=d\mathbb Z$, et que $d$ est le pgcd de $a$ et $b$.
@etape
$a\mathbb Z+b\mathbb Z$ est un sous-groupe de $\mathbb Z$, donc de la forme $d\mathbb Z$ (A2.1). En particulier $d=au+bv$ pour certains $u,v$.
@etape
$a=a\cdot1+b\cdot0\in d\mathbb Z$ : $d\mid a$, et de même $d\mid b$. $d$ est un diviseur commun.
@etape
Si $c$ divise $a$ et $b$, il divise $au+bv=d$. Donc $d$ est le plus grand diviseur commun (pour la divisibilité, donc aussi pour l'ordre usuel).

@demo Le lemme de Gauss
@enonce
Montrer : si $a\mid bc$ et $a\wedge b=1$, alors $a\mid c$.
@etape
Par Bézout, il existe $u,v$ avec $au+bv=1$. On multiplie par $c$ : $acu+bcv=c$.
@etape
$a$ divise $acu$ et divise $bc$, donc $bcv$ : il divise la somme, $c$.

@demo Unicité de la décomposition en facteurs premiers
@enonce
Montrer que si $p_1\cdots p_r=q_1\cdots q_s$ avec des nombres premiers, alors $r=s$ et les $q_j$ sont les $p_i$ à l'ordre près.
@etape
Récurrence sur $r$. $p_1$ divise $q_1\cdots q_s$ ; par le lemme d'Euclide (Gauss répété), $p_1$ divise un $q_j$.
@etape
$q_j$ étant premier et $p_1\ge2$, $p_1=q_j$. On simplifie par $p_1$ et on applique l'hypothèse de récurrence aux produits restants.

@q Énoncer le théorème de Bézout.
$a\wedge b=1$ si et seulement s'il existe $u,v\in\mathbb Z$ tels que $au+bv=1$ ; plus généralement $a\mathbb Z+b\mathbb Z=(a\wedge b)\mathbb Z$.
@q Énoncer le lemme de Gauss.
Si $a\mid bc$ et $a\wedge b=1$, alors $a\mid c$.
@q Combien 360 a-t-il de diviseurs positifs ?
$360=2^3\cdot3^2\cdot5$ : $(3+1)(2+1)(1+1)=24$.
@q Relation entre pgcd et ppcm ?
$(a\wedge b)(a\vee b)=|ab|$.

@video Ist_yFnhDBg
@video gZFhAMvFxdA Bachet-Bézout (Øljen)
@video PP9klsAeklU théorème de Gauss (Øljen)
@video lQbtamVHDD4 infinité des nombres premiers (Øljen)
@video yimrl2X-rcI

@sous A3.2 | Congruences et $\mathbb Z/n\mathbb Z$ | heures=2.5
@cours
$\mathbb Z/n\mathbb Z$ est un anneau commutatif (F5.1). Ses éléments inversibles :

> **Proposition.** $\bar a$ est inversible dans $\mathbb Z/n\mathbb Z$ ssi $a\wedge n=1$. L'inverse se calcule par Bézout. Donc $\mathbb Z/n\mathbb Z$ est un corps ssi $n$ est premier ; on le note alors $\mathbb F_p$.

$|(\mathbb Z/n\mathbb Z)^\times|=\varphi(n)$ (indicatrice d'Euler), avec $\varphi(p^k)=p^k-p^{k-1}$ et $\varphi(mn)=\varphi(m)\varphi(n)$ si $m\wedge n=1$.

> **Théorème chinois.** Si $m\wedge n=1$, l'application $\mathbb Z/mn\mathbb Z\to\mathbb Z/m\mathbb Z\times\mathbb Z/n\mathbb Z$, $\bar x\mapsto(\tilde x,\hat x)$ est un isomorphisme d'anneaux.

> **Euler et Fermat.** Si $a\wedge n=1$, $a^{\varphi(n)}\equiv1\ [n]$. Si $p$ est premier, $a^p\equiv a\ [p]$ pour tout $a$.

Applications : résoudre $ax\equiv b\ [n]$, systèmes de congruences, chiffrement RSA, tests de primalité.

@demo Inversibles de $\mathbb Z/n\mathbb Z$
@enonce
Montrer que $\bar a$ est inversible dans $\mathbb Z/n\mathbb Z$ si et seulement si $a\wedge n=1$.
@etape
$\bar a$ inversible $\iff\exists u,\ \overline{au}=\bar1\iff\exists u,v\in\mathbb Z,\ au=1+nv\iff\exists u,v,\ au-nv=1$.
@etape
Par Bézout, la dernière condition équivaut à $a\wedge n=1$.

@demo Le théorème chinois
@enonce
Soient $m\wedge n=1$. Montrer que $f:\mathbb Z/mn\mathbb Z\to\mathbb Z/m\mathbb Z\times\mathbb Z/n\mathbb Z$, $x\bmod mn\mapsto(x\bmod m,x\bmod n)$ est un isomorphisme d'anneaux.
@etape
$f$ est bien défini : si $mn\mid x-y$, alors $m\mid x-y$ et $n\mid x-y$. C'est un morphisme d'anneaux (les opérations passent au quotient).
@etape
Injectivité : si $f(\bar x)=0$, $m\mid x$ et $n\mid x$ ; comme $m\wedge n=1$, $mn\mid x$ (Gauss). Donc $\bar x=0$.
@etape
Les deux ensembles ont $mn$ éléments : $f$ injective est bijective. Pour construire un antécédent explicitement : avec $mu+nv=1$, $x=b\,mu+a\,nv$ vérifie $x\equiv a\ [m]$, $x\equiv b\ [n]$.

@demo Le petit théorème de Fermat
@enonce
Montrer que si $p$ est premier et $p\nmid a$, alors $a^{p-1}\equiv1\ [p]$.
@etape
$(\mathbb Z/p\mathbb Z)^\times$ est un groupe d'ordre $p-1$ ($p$ premier : tous les éléments non nuls sont inversibles).
@etape
Par Lagrange, l'ordre de $\bar a$ divise $p-1$, donc $\bar a^{p-1}=\bar1$.

@q Quand $\bar a$ est-il inversible dans $\mathbb Z/n\mathbb Z$ ?
Quand $a\wedge n=1$.
@q Énoncer le théorème chinois.
Si $m\wedge n=1$, $\mathbb Z/mn\mathbb Z\simeq\mathbb Z/m\mathbb Z\times\mathbb Z/n\mathbb Z$ (comme anneaux).
@q Que vaut $\varphi(p^k)$ ? $\varphi(12)$ ?
$p^k-p^{k-1}$ ; $\varphi(12)=\varphi(4)\varphi(3)=2\cdot2=4$.
@q Énoncer le théorème d'Euler.
Si $a\wedge n=1$, $a^{\varphi(n)}\equiv1\ [n]$.

@video uxZAZ4T05wQ
@video PTrRp-w4XHs
@video 7o79t2KAKxE
@video Hw9hxNPD1cw
@video xIzoYxOqmXs
@video JxmfUhLc3hE
@megy 13@1-2
@lb lecon:120
@lb lecon:121

@sous A3.3 | Anneaux et idéaux | heures=2
@cours
> **Définition.** Un anneau $(A,+,\times)$ : groupe abélien pour $+$, $\times$ associative, distributive, avec un neutre $1$. **Intègre** : commutatif, $1\ne0$ et $ab=0\Rightarrow a=0$ ou $b=0$. **Corps** : commutatif, tout élément non nul inversible.

> **Définition.** Un **idéal** $I$ d'un anneau commutatif $A$ est un sous-groupe additif tel que $\forall a\in A,\ \forall x\in I,\ ax\in I$. L'idéal engendré par $x$ est $xA$ (idéal **principal**). Un anneau intègre dont tous les idéaux sont principaux est **principal** : $\mathbb Z$, $\mathbb K[X]$.

Les noyaux de morphismes d'anneaux sont des idéaux. Réciproquement, pour un idéal $I$, l'anneau quotient $A/I$ existe et $A\to A/I$ est un morphisme de noyau $I$.

**Idéaux premiers et maximaux.** $I$ est maximal ssi $A/I$ est un corps ; premier ssi $A/I$ est intègre. Dans $\mathbb Z$ : $p\mathbb Z$ avec $p$ premier. Dans $\mathbb K[X]$ : $(P)$ avec $P$ irréductible, et $\mathbb K[X]/(P)$ est un corps (le corps de rupture de $P$).

**Corps des fractions.** Tout anneau intègre se plonge dans un corps de fractions : $\mathbb Z\subset\mathbb Q$, $\mathbb K[X]\subset\mathbb K(X)$.

@demo Un corps est intègre ; un anneau intègre fini est un corps
@enonce
Montrer qu'un corps est intègre, et qu'un anneau intègre **fini** est un corps.
@etape
Corps : si $ab=0$ et $a\ne0$, on multiplie par $a^{-1}$ : $b=0$.
@etape
Anneau intègre fini : soit $a\ne0$ et $m_a:x\mapsto ax$. Elle est injective : $ax=ay\Rightarrow a(x-y)=0\Rightarrow x=y$ par intégrité.
@etape
$A$ étant fini, $m_a$ est bijective : il existe $x$ tel que $ax=1$. Donc $a$ est inversible. Exemple : $\mathbb Z/p\mathbb Z$, et plus tard les corps finis.

@demo Les idéaux de $\mathbb K[X]$ sont principaux
@enonce
Soit $I$ un idéal de $\mathbb K[X]$ non nul. Montrer que $I=P\,\mathbb K[X]$ où $P$ est un élément non nul de $I$ de degré minimal.
@etape
Comme pour $\mathbb Z$ : $P\mathbb K[X]\subset I$ car $I$ est un idéal. Soit $A\in I$ ; division euclidienne $A=PQ+R$ avec $\deg R<\deg P$.
@etape
$R=A-PQ\in I$ et $\deg R<\deg P$ : par minimalité, $R=0$. Donc $A\in P\mathbb K[X]$. (Avec $P$ unitaire, il est unique.)

@q Définir un idéal.
Un sous-groupe additif $I$ de $A$ tel que $ax\in I$ pour $a\in A$, $x\in I$.
@q Quand $A/I$ est-il un corps ?
Quand $I$ est maximal.
@q Donner deux anneaux principaux.
$\mathbb Z$ et $\mathbb K[X]$ ($\mathbb K$ corps). $\mathbb Z[X]$ ne l'est pas : l'idéal $(2,X)$ n'est pas principal.
@q Un anneau intègre fini est-il un corps ?
Oui (multiplication par $a\ne0$ injective, donc bijective).

@video -ZnzKX0I6B8
@video IaSVaxl4Sbg
@video VmjOWHg8FL0
@video 1Kwbm1-Cfcc
@video HJiEVpz1OPQ
@video FVSHM18rLN0 inversibilité dans un anneau (Maths*)
@megy 5@1

@sous A3.4 | Polynômes à une indéterminée | heures=2.5
@cours
$\mathbb K[X]$ : degré, $\deg(PQ)=\deg P+\deg Q$ (donc $\mathbb K[X]$ est intègre, ses inversibles sont les constantes non nulles).

> **Division euclidienne.** Pour $B\ne0$, il existe un unique $(Q,R)$ avec $A=BQ+R$, $\deg R<\deg B$.

> **Racines.** $a$ est racine de $P$ ssi $(X-a)\mid P$. Un polynôme non nul de degré $n$ a au plus $n$ racines (comptées avec multiplicité). $a$ est racine de multiplicité $\ge m$ ssi $P(a)=P'(a)=\dots=P^{(m-1)}(a)=0$ (en caractéristique $0$).

Conséquence très utilisée : un polynôme qui a une infinité de racines est nul ; deux polynômes de degré $\le n$ qui coïncident en $n+1$ points sont égaux (**interpolation de Lagrange** : existence et unicité du polynôme de degré $\le n$ prenant des valeurs données en $n+1$ points).

> **Théorème (d'Alembert-Gauss).** Tout polynôme non constant de $\mathbb C[X]$ a une racine. Les irréductibles de $\mathbb C[X]$ sont les polynômes de degré $1$ ; ceux de $\mathbb R[X]$ sont ceux de degré $1$ et ceux de degré $2$ de discriminant $<0$.

Arithmétique de $\mathbb K[X]$ : pgcd, Bézout, Gauss, décomposition en irréductibles, comme dans $\mathbb Z$. **Relations coefficients-racines** : si $P=a_n\prod(X-x_i)$, $\sum x_i=-\frac{a_{n-1}}{a_n}$ et $\prod x_i=(-1)^n\frac{a_0}{a_n}$.

@demo Nombre de racines d'un polynôme
@enonce
Montrer qu'un polynôme non nul de degré $n$ a au plus $n$ racines distinctes.
@etape
Si $a$ est racine, la division euclidienne par $X-a$ donne $P=(X-a)Q+R$ avec $R$ constant ; en évaluant en $a$, $R=P(a)=0$.
@etape
Si $a_1,\dots,a_k$ sont des racines distinctes, par récurrence $P=(X-a_1)\cdots(X-a_k)Q$ : en effet $a_{j}$ est racine de $(X-a_1)\cdots(X-a_{j-1})Q_{j-1}$ et pas des $X-a_i$, $i<j$ ; par intégrité de $\mathbb K$, c'est une racine de $Q_{j-1}$.
@etape
En comparant les degrés, $k\le n$.

@demo Interpolation de Lagrange
@enonce
Soient $x_0,\dots,x_n$ distincts et $y_0,\dots,y_n\in\mathbb K$. Montrer qu'il existe un unique $P\in\mathbb K_n[X]$ tel que $P(x_i)=y_i$ pour tout $i$.
@etape
Unicité : si $P$ et $Q$ conviennent, $P-Q\in\mathbb K_n[X]$ a $n+1$ racines, donc est nul.
@etape
Existence : posons $L_i=\prod_{j\ne i}\frac{X-x_j}{x_i-x_j}$, de degré $n$, avec $L_i(x_k)=\delta_{ik}$. Alors $P=\sum_iy_iL_i$ convient.
@etape
Autre point de vue : l'application $P\mapsto(P(x_0),\dots,P(x_n))$ de $\mathbb K_n[X]$ dans $\mathbb K^{n+1}$ est linéaire, injective (unicité), entre espaces de même dimension $n+1$ : elle est bijective.

@q Caractériser une racine d'ordre au moins $m$ (caractéristique nulle).
$P(a)=P'(a)=\cdots=P^{(m-1)}(a)=0$.
@q Quels sont les polynômes irréductibles de $\mathbb R[X]$ ?
Ceux de degré 1 et ceux de degré 2 sans racine réelle (discriminant $<0$).
@q Énoncer le théorème de d'Alembert-Gauss.
Tout polynôme non constant à coefficients complexes admet une racine complexe.
@q Somme et produit des racines de $X^3+aX^2+bX+c$ ?
Somme $-a$, produit $-c$.

@video X30lkvdDCEM
@video YqDvomYyygk
@video dYj1bhW86Y8
@video -1okAlCmCt0
@video ufg3W4kH4Nk
@video B6JuHmGvhNw
@video IfblL7rUgtA d'Alembert-Gauss (Maths*)
@video kY_xA4qw5l8 polynômes de Lagrange (Øljen)
@video hwAF0INbH3E fractions rationnelles
@megy 7@1
@best P2:Trois exercices sur les polynômes
@best P2:Polynômes dans Z[X]
@best P2:Le théorème de Gauss-Lucas
