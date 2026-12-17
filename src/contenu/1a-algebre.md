@chapitre A1 | Algèbre linéaire en dimension finie | phase=1 | heures=12
@intro
Le chapitre le plus rentable du concours : l'algèbre linéaire intervient dans un tiers des leçons. On fixe un corps $\mathbb K$ ($\mathbb R$ ou $\mathbb C$, parfois un corps fini). Objectif : savoir démontrer le théorème du rang et toutes les conséquences « dimension finie ».

@sous A1.1 | Espaces vectoriels, sous-espaces, sommes | heures=2
@cours
Dans tout le chapitre, $\mathbb K$ désigne $\mathbb R$ ou $\mathbb C$.

> **Définition.** Un $\mathbb K$-espace vectoriel est un triplet $(E,+,\cdot)$ où $(E,+)$ est un groupe commutatif (de neutre $0_E$) et $\cdot:\mathbb K\times E\to E$ vérifie, pour tous $\lambda,\mu\in\mathbb K$ et $x,y\in E$ :
> $$1\cdot x=x,\qquad \lambda\cdot(\mu\cdot x)=(\lambda\mu)\cdot x,\qquad (\lambda+\mu)\cdot x=\lambda\cdot x+\mu\cdot x,\qquad \lambda\cdot(x+y)=\lambda\cdot x+\lambda\cdot y.$$

> **En clair.** Un espace vectoriel est un ensemble où l'on sait faire des **combinaisons linéaires** $\lambda x+\mu y$ avec les règles de calcul habituelles. Les « vecteurs » peuvent être des $n$-uplets, des matrices, des polynômes, des fonctions, des suites : $\mathbb K^n$, $\mathcal M_{n,p}(\mathbb K)$, $\mathbb K[X]$, $\mathbb K_n[X]$, $\mathbb R^{\mathbb R}$, $\mathbb K^{\mathbb N}$.

> **Proposition (caractérisation des sous-espaces).** Soit $F\subset E$. $F$ est un sous-espace vectoriel de $E$ si et seulement si
> $$0_E\in F\quad\text{et}\quad\forall(x,y)\in F^2,\ \forall\lambda\in\mathbb K,\ \lambda x+y\in F.$$

> **En clair.** Un sous-espace est une partie stable par combinaisons linéaires : on ne peut pas en sortir en calculant. Géométriquement dans $\mathbb R^3$ : $\{0\}$, les droites et les plans **passant par l'origine**, et $\mathbb R^3$.

> **Proposition.** Toute intersection de sous-espaces de $E$ est un sous-espace. Pour deux sous-espaces $F,G$ : $F\cup G$ est un sous-espace $\iff(F\subset G\text{ ou }G\subset F)$.

> **Définition (sous-espace engendré).** Pour $A\subset E$, $\operatorname{Vect}(A)$ est l'intersection de tous les sous-espaces contenant $A$. C'est l'ensemble des combinaisons linéaires finies d'éléments de $A$ :
> $$\operatorname{Vect}(A)=\left\{\sum_{i=1}^n\lambda_ia_i\ :\ n\in\mathbb N,\ (\lambda_i)\in\mathbb K^n,\ (a_i)\in A^n\right\}.$$

> **Définition (somme, somme directe).** Pour $F,G$ sous-espaces de $E$, $F+G=\{x+y\ :\ x\in F,\ y\in G\}=\operatorname{Vect}(F\cup G)$. La somme est **directe**, notée $F\oplus G$, si
> $$\forall z\in F+G,\ \exists!(x,y)\in F\times G,\ z=x+y,$$
> ce qui équivaut à $F\cap G=\{0_E\}$. $F$ et $G$ sont **supplémentaires** dans $E$ si $F\oplus G=E$, c'est-à-dire $\forall z\in E,\ \exists!(x,y)\in F\times G,\ z=x+y$.

> **En clair.** Supplémentaires : chaque vecteur se décompose d'une seule façon en un morceau dans $F$ et un morceau dans $G$. Dans $\mathbb R^2$, deux droites distinctes passant par $0$. Un supplémentaire n'est **pas** unique, et ce n'est pas le complémentaire ensembliste.

> **Définition (plusieurs sous-espaces).** $F_1,\dots,F_k$ sont en somme directe si $\forall(x_1,\dots,x_k)\in F_1\times\dots\times F_k,\ x_1+\dots+x_k=0\Rightarrow x_1=\dots=x_k=0$.

> **Attention.** Pour $k\ge3$, cela ne se réduit pas à $F_i\cap F_j=\{0\}$ pour $i\neq j$ : trois droites distinctes d'un plan s'intersectent deux à deux en $\{0\}$, mais ne sont pas en somme directe.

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

@lire bib mathsup/cours/ev.html | Généralités sur les espaces vectoriels
@lire hindry 74 | 8.1-8.2 Espaces vectoriels
@lire pierron 127 | Chapitre 14 : structure d’espace vectoriel, sommes directes
@exo pierron 132 | F ∪ G est un sous-espace si et seulement si F ⊂ G ou G ⊂ F
@exo pierron 142 | Si u∘u = Id, alors Ker(u+Id) ⊕ Ker(u−Id) = E
@bib algebrelineaire/evsevs
@bib algebrelineaire/evfamilleslibres | Combinaisons

@sous A1.2 | Familles libres, bases, dimension | heures=3
@cours
Soit $E$ un $\mathbb K$-espace vectoriel et $(x_1,\dots,x_n)\in E^n$.

> **Définition.**
> - $(x_1,\dots,x_n)$ est **libre** si $\forall(\lambda_1,\dots,\lambda_n)\in\mathbb K^n,\ \sum_{i=1}^n\lambda_ix_i=0\Rightarrow\lambda_1=\dots=\lambda_n=0$.
> - Elle est **génératrice** si $\operatorname{Vect}(x_1,\dots,x_n)=E$, c'est-à-dire $\forall x\in E,\ \exists(\lambda_i)\in\mathbb K^n,\ x=\sum\lambda_ix_i$.
> - C'est une **base** si elle est libre et génératrice, c'est-à-dire $\forall x\in E,\ \exists!(\lambda_i)\in\mathbb K^n,\ x=\sum_{i=1}^n\lambda_ix_i$ (les $\lambda_i$ sont les **coordonnées** de $x$).

> **En clair.** Libre : aucun vecteur n'est superflu (aucun n'est combinaison des autres). Génératrice : il y en a assez pour tout atteindre. Base : exactement ce qu'il faut, et chaque vecteur a une « adresse » unique.

> **Lemme (fondamental).** Si $E$ est engendré par $n$ vecteurs, alors toute famille de $n+1$ vecteurs de $E$ est liée.

> **Théorème.** Supposons que $E$ admette une famille génératrice finie. Alors :
> 1. de toute famille génératrice finie de $E$ on peut **extraire** une base ;
> 2. toute famille libre de $E$ peut être **complétée** en une base (base incomplète) ;
> 3. toutes les bases de $E$ ont le même cardinal $n$, appelé **dimension** de $E$ et noté $\dim E$.

> **En clair.** La dimension compte les « degrés de liberté » : le nombre de paramètres réels (ou complexes) indépendants qu'il faut pour décrire un vecteur. Le lemme fondamental est le cœur de tout : c'est lui qui empêche deux bases d'avoir des tailles différentes.

> **Corollaire.** Si $\dim E=n$ : toute famille libre a au plus $n$ éléments ; toute famille génératrice a au moins $n$ éléments ; pour une famille $\mathcal F$ de **exactement $n$** vecteurs, $\mathcal F$ libre $\iff\mathcal F$ génératrice $\iff\mathcal F$ base.

> **Proposition (sous-espaces).** Si $\dim E<+\infty$ et $F$ est un sous-espace de $E$, alors $\dim F\le\dim E$, avec $\dim F=\dim E\iff F=E$. Tout sous-espace $F$ admet un supplémentaire $G$, et $\dim F+\dim G=\dim E$.

> **Théorème (formule de Grassmann).** Si $F,G$ sont des sous-espaces de dimension finie : $\dim(F+G)=\dim F+\dim G-\dim(F\cap G)$. En particulier $F\oplus G\iff\dim(F+G)=\dim F+\dim G$.

> **En clair.** C'est le principe d'inclusion-exclusion des cardinaux, version dimension : on retire ce qu'on a compté deux fois. Deux plans de $\mathbb R^3$ distincts : $3=2+2-1$, ils se coupent selon une droite.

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

@lire bib mathsup/cours/dimfinie.html | Espaces vectoriels de dimension finie
@lire hindry 79 | 8.3 Bases et dimension
@lire pierron 143 | Chapitre 15 : familles de vecteurs, bases
@lire pierron 169 | Chapitre 17 : sous-espaces en dimension finie
@exo pierron 170 | Équations cartésiennes d’un sous-espace de ℝ₂[X]
@exo pierron 171 | Un plan et une droite de ℝ³ sont-ils supplémentaires ?
@bib algebrelineaire/evfamilleslibres | Familles libres
@bib algebrelineaire/dimfinieprat
@bib algebrelineaire/dimfinietheo | sous-espaces

@sous A1.3 | Applications linéaires et théorème du rang | heures=3
@cours
Soient $E,F$ deux $\mathbb K$-espaces vectoriels.

> **Définition.** $u:E\to F$ est **linéaire** si $\forall(x,y)\in E^2,\ \forall\lambda\in\mathbb K,\ u(\lambda x+y)=\lambda u(x)+u(y)$. On note $\mathcal L(E,F)$ leur ensemble, $\ker u=\{x\in E\ :\ u(x)=0\}$ et $\operatorname{Im}u=\{u(x)\ :\ x\in E\}$.

> **Proposition.** $\ker u$ est un sous-espace de $E$, $\operatorname{Im}u$ un sous-espace de $F$, et $u$ injective $\iff\ker u=\{0_E\}$.

> **En clair.** Une application linéaire respecte les combinaisons linéaires : l'image d'une combinaison est la combinaison des images. Le noyau mesure ce qu'elle « écrase » ; injective veut dire qu'elle n'écrase rien d'autre que $0$, car $u(x)=u(y)\iff x-y\in\ker u$.

> **Proposition (une base suffit).** Si $(e_1,\dots,e_n)$ est une base de $E$, alors pour toute famille $(f_1,\dots,f_n)\in F^n$, $\exists!u\in\mathcal L(E,F),\ \forall i,\ u(e_i)=f_i$.

> **Théorème (du rang).** Si $\dim E<+\infty$ et $u\in\mathcal L(E,F)$, alors $\operatorname{Im}u$ est de dimension finie et
> $$\dim E=\dim\ker u+\operatorname{rg}u,\qquad\text{où }\operatorname{rg}u=\dim\operatorname{Im}u.$$
> Plus précisément, si $S$ est un supplémentaire de $\ker u$ dans $E$, alors $u_{|S}:S\to\operatorname{Im}u$ est un isomorphisme.

> **En clair.** Les dimensions de départ se répartissent en deux : celles qui sont écrasées (le noyau) et celles qui survivent (l'image). Rien ne se perd, rien ne se crée.

> **Corollaire.** Si $\dim E=\dim F=n<+\infty$ et $u\in\mathcal L(E,F)$ : $u$ injective $\iff u$ surjective $\iff u$ bijective. En particulier, pour $u\in\mathcal L(E)$ avec $\dim E<+\infty$ : $\big(\exists v\in\mathcal L(E),\ v\circ u=\mathrm{id}_E\big)\iff u$ inversible. Deux espaces de dimension finie sont isomorphes $\iff$ ils ont la même dimension.

> **Attention.** En dimension infinie, c'est faux : sur $\mathbb K[X]$, la dérivation est surjective et non injective ; $P\mapsto XP$ est injective et non surjective.

> **Définition et proposition (projecteurs, symétries).** $p\in\mathcal L(E)$ est un **projecteur** si $p\circ p=p$ ; alors $E=\ker p\oplus\operatorname{Im}p$ et $\operatorname{Im}p=\ker(p-\mathrm{id})$. $s\in\mathcal L(E)$ est une **symétrie** si $s\circ s=\mathrm{id}_E$ ; alors $E=\ker(s-\mathrm{id})\oplus\ker(s+\mathrm{id})$, et $p=\frac12(s+\mathrm{id})$ est le projecteur sur $\ker(s-\mathrm{id})$ parallèlement à $\ker(s+\mathrm{id})$.

> **En clair.** Projeter, c'est décomposer $x=x_1+x_2$ selon deux supplémentaires et garder $x_1$ ; symétriser, c'est renvoyer $x_1+x_2$ sur $x_1-x_2$. Dans les deux cas, l'équation algébrique ($p^2=p$, $s^2=\mathrm{id}$) **fabrique** la décomposition de $E$.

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

@lire bib mathsup/cours/ev.html | Généralités sur les espaces vectoriels
@lire bib mathsup/cours/dimfinie.html | Espaces vectoriels de dimension finie
@lire hindry 84 | 9.1 Théorème de la dimension
@lire pierron 155 | Chapitre 16 : applications linéaires en dimension finie, rang
@exo pierron 139 | Deux formes linéaires de même noyau sont proportionnelles
@bib algebrelineaire/evals
@bib algebrelineaire/als-prat
@bib algebrelineaire/als-theo
@bib algebrelineaire/dimfinietheo | applications linéaires
@bib algebrelineaire/dualite

@sous A1.4 | Matrices, changements de base, rang | heures=2
@cours
Soient $E,F$ de dimensions $p$ et $n$, $\mathcal B=(e_1,\dots,e_p)$ une base de $E$, $\mathcal C=(f_1,\dots,f_n)$ une base de $F$.

> **Définition.** La matrice de $u\in\mathcal L(E,F)$ dans les bases $\mathcal B,\mathcal C$ est $\operatorname{Mat}_{\mathcal B,\mathcal C}(u)=(a_{ij})\in\mathcal M_{n,p}(\mathbb K)$ définie par $\forall j\in[\![1,p]\!],\ u(e_j)=\sum_{i=1}^na_{ij}f_i$.
> Si $X$ est la colonne des coordonnées de $x$ dans $\mathcal B$, celle de $u(x)$ dans $\mathcal C$ est $AX$. Et $\operatorname{Mat}(v\circ u)=\operatorname{Mat}(v)\operatorname{Mat}(u)$ (bases compatibles).

> **En clair.** La colonne $j$ est l'image du $j$-ième vecteur de base, écrite en coordonnées. Le produit matriciel est **défini** pour que multiplier les matrices revienne à composer les applications.

> **Proposition (changement de base).** Soit $\mathcal B'$ une autre base de $E$ et $P=P_{\mathcal B\to\mathcal B'}$ la matrice dont la colonne $j$ contient les coordonnées du $j$-ième vecteur de $\mathcal B'$ dans $\mathcal B$. Alors $P$ est inversible et :
> - si $X$, $X'$ sont les coordonnées d'un même vecteur dans $\mathcal B$, $\mathcal B'$ : $X=PX'$ ;
> - pour $u\in\mathcal L(E)$, avec $A=\operatorname{Mat}_{\mathcal B}(u)$ et $A'=\operatorname{Mat}_{\mathcal B'}(u)$ : $A'=P^{-1}AP$.

> **En clair.** $P$ convertit les nouvelles coordonnées en anciennes. Pour calculer $u$ dans la nouvelle base : on convertit en anciennes coordonnées ($P$), on applique $u$ ($A$), on reconvertit ($P^{-1}$).

> **Définition.** $A,B\in\mathcal M_n(\mathbb K)$ sont **semblables** si $\exists P\in GL_n(\mathbb K),\ B=P^{-1}AP$. $A,B\in\mathcal M_{n,p}(\mathbb K)$ sont **équivalentes** si $\exists(P,Q)\in GL_p(\mathbb K)\times GL_n(\mathbb K),\ B=QAP$.

> **En clair.** Semblables : le même endomorphisme vu dans deux bases (une seule base, au départ et à l'arrivée). Équivalentes : la même application linéaire, avec des bases changées indépendamment au départ et à l'arrivée.

> **Théorème.** Pour $A\in\mathcal M_{n,p}(\mathbb K)$ de rang $r$, $A$ est équivalente à $J_r=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$. Donc deux matrices de $\mathcal M_{n,p}(\mathbb K)$ sont équivalentes $\iff$ elles ont le même rang.

> **Proposition (rang).** $\operatorname{rg}A=\dim\operatorname{Vect}(\text{colonnes de }A)=\operatorname{rg}{}^t\!A$ (rang des lignes). Les opérations élémentaires sur les lignes ou les colonnes (pivot de Gauss) ne changent pas le rang.

> **Proposition (trace et invariants).** Pour $A\in\mathcal M_{n,p}(\mathbb K)$, $B\in\mathcal M_{p,n}(\mathbb K)$ : $\operatorname{tr}(AB)=\operatorname{tr}(BA)$. Deux matrices semblables ont même trace, même déterminant, même rang et même polynôme caractéristique.

> **En clair.** Ce qui ne dépend pas de la base choisie est une propriété de l'endomorphisme lui-même. Ces invariants permettent de prouver que deux matrices ne sont **pas** semblables ; ils ne suffisent pas à prouver qu'elles le sont.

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

@lire bib mathsup/cours/matrices.html | Matrices
@lire bib mathsup/cours/systemelineaire.html | Systèmes linéaires
@lire hindry 65 | Chapitre 7 : matrices, pivot
@lire hindry 86 | 9.2-9.3 Matrice d’une application linéaire, changements de base
@lire pierron 175 | Chapitre 18 : calcul matriciel
@exo pierron 182 | Si A n’est pas inversible, il existe B ≠ 0 telle que AB = 0
@exo pierron 183 | Inverser une matrice 3×3
@exo pierron 184 | Matrice de passage dans K₂[X]
@exo pierron 186 | Calculer Mⁿ pour une matrice 2×2
@exo pierron 188 | Trouver P et Q telles que M = P Jᵣ Q
@bib algebrelineaire/matrices
@bib algebrelineaire/matricesaa
@bib algebrelineaire/matricesal
@bib algebrelineaire/matricesblocs
@bib algebrelineaire/matricesab
@bib algebrelineaire/systemelineaire

@sous A1.5 | Déterminant | heures=2
@cours
Soit $E$ un $\mathbb K$-espace vectoriel de dimension $n\ge1$ et $\mathcal B=(e_1,\dots,e_n)$ une base.

> **Définition.** $f:E^n\to\mathbb K$ est une forme $n$-linéaire **alternée** si elle est linéaire par rapport à chacune de ses variables et si $f(x_1,\dots,x_n)=0$ dès que $\exists i\neq j,\ x_i=x_j$.

> **Théorème (définition du déterminant).** Il existe une unique forme $n$-linéaire alternée $\det_{\mathcal B}$ telle que $\det_{\mathcal B}(e_1,\dots,e_n)=1$, et toute forme $n$-linéaire alternée $f$ vérifie $f=f(e_1,\dots,e_n)\det_{\mathcal B}$. Pour $A=(a_{ij})\in\mathcal M_n(\mathbb K)$ :
> $$\det A=\sum_{\sigma\in\mathfrak S_n}\varepsilon(\sigma)\prod_{j=1}^na_{\sigma(j),j}.$$

> **En clair.** Dans $\mathbb R^2$ et $\mathbb R^3$, $\det(x_1,\dots,x_n)$ est le **volume orienté** du parallélépipède construit sur les vecteurs : linéaire en chaque arête, nul si deux arêtes sont égales (le solide est aplati), égal à $1$ pour le cube unité.

> **Théorème (propriétés).** Pour $A,B\in\mathcal M_n(\mathbb K)$ :
> - $\det(AB)=\det A\cdot\det B$ et $\det{}^t\!A=\det A$ ;
> - $A\in GL_n(\mathbb K)\iff\det A\neq0$, et alors $\det(A^{-1})=(\det A)^{-1}$ ;
> - si $A$ est triangulaire, $\det A=\prod_{i=1}^na_{ii}$ ;
> - développement selon la colonne $j$ : $\det A=\sum_{i=1}^n(-1)^{i+j}a_{ij}\Delta_{ij}$, où $\Delta_{ij}$ est le déterminant obtenu en supprimant la ligne $i$ et la colonne $j$ ;
> - $A\,{}^t\!\operatorname{com}(A)={}^t\!\operatorname{com}(A)\,A=\det(A)\,I_n$.

> **En clair.** $\det A\neq0$ signifie que l'endomorphisme associé n'aplatit pas l'espace : il multiplie les volumes par $|\det A|$. Et le facteur de dilatation d'une composée est le produit des facteurs.

> **Proposition (calcul).** Ajouter à une ligne (ou colonne) une combinaison des autres ne change pas $\det A$ ; échanger deux lignes le change en son opposé ; multiplier une ligne par $\lambda$ le multiplie par $\lambda$. Déterminant de Vandermonde : pour $(x_1,\dots,x_n)\in\mathbb K^n$,
> $$\det\big(x_i^{\,j-1}\big)_{1\le i,j\le n}=\prod_{1\le i<j\le n}(x_j-x_i).$$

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

@lire bib mathsup/cours/determinants.html | Groupe symétrique et déterminants
@lire hindry 90 | Chapitre 10 : introduction aux déterminants
@lire pierron 191 | Chapitre 19 : déterminant
@exo pierron 198 | Orientation d’une base de ℝ₂[X]
@bib algebrelineaire/determinant

@chapitre A2 | Groupes : les bases | phase=1 | heures=8
@intro
Les groupes sont partout à l'agrégation : groupes de matrices, de permutations, d'isométries, $\mathbb Z/n\mathbb Z$. Ce chapitre pose les outils de base ; les actions de groupes et les quotients viendront en phase 2 (A5).

@sous A2.1 | Groupes, sous-groupes, morphismes | heures=3
@cours
> **Définition.** Un **groupe** est un couple $(G,\cdot)$ où $\cdot:G\times G\to G$ vérifie :
> - associativité : $\forall(x,y,z)\in G^3,\ (xy)z=x(yz)$ ;
> - neutre : $\exists e\in G,\ \forall x\in G,\ ex=xe=x$ ;
> - inverse : $\forall x\in G,\ \exists y\in G,\ xy=yx=e$ (on note $y=x^{-1}$).
>
> $G$ est **abélien** si $\forall(x,y)\in G^2,\ xy=yx$.

> **En clair.** Un groupe modélise les **symétries** d'un objet : on peut les composer, ne rien faire, et annuler chacune. Exemples : $(\mathbb Z,+)$, $(\mathbb R^*,\times)$, $\mathbb U_n=\{z\in\mathbb C:z^n=1\}$, $GL_n(\mathbb K)$, $\mathfrak S_n$, $\mathbb Z/n\mathbb Z$, $O_n(\mathbb R)$.

> **Proposition (sous-groupe).** $H\subset G$ est un sous-groupe de $G$ si et seulement si $H\neq\varnothing$ et $\forall(x,y)\in H^2,\ xy^{-1}\in H$.

> **Théorème.** Les sous-groupes de $(\mathbb Z,+)$ sont exactement les $n\mathbb Z$, $n\in\mathbb N$.

> **Définition (sous-groupe engendré).** Pour $A\subset G$, $\langle A\rangle$ est l'intersection des sous-groupes de $G$ contenant $A$ ; c'est l'ensemble des produits finis $a_1^{\pm1}\cdots a_k^{\pm1}$ avec $a_i\in A$ (et $e$).

> **Définition.** $f:G\to G'$ est un **morphisme de groupes** si $\forall(x,y)\in G^2,\ f(xy)=f(x)f(y)$. On pose $\ker f=\{x\in G\ :\ f(x)=e'\}$ et $\operatorname{Im}f=f(G)$.

> **Proposition.** Si $f$ est un morphisme : $f(e)=e'$, $\forall x,\ f(x^{-1})=f(x)^{-1}$ ; $\ker f$ est un sous-groupe de $G$, $\operatorname{Im}f$ un sous-groupe de $G'$ ; et $f$ injective $\iff\ker f=\{e\}$.

> **En clair.** Un morphisme transporte la structure : il « traduit » les calculs de $G$ en calculs de $G'$. Le noyau mesure l'information perdue. Exemples : $\det:GL_n(\mathbb K)\to\mathbb K^*$ (noyau $SL_n(\mathbb K)$), $\varepsilon:\mathfrak S_n\to\{\pm1\}$ (noyau $\mathfrak A_n$), $t\mapsto e^{it}$ de $(\mathbb R,+)$ dans $(\mathbb U,\times)$ (noyau $2\pi\mathbb Z$).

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

@lire bib mathspe/cours/groupe.html | Groupes
@lire hindry 23 | 3.1-3.2 Symétries, groupes, exemples
@lire pierron 111 | Chapitre 12 : lois de composition, groupes, sous-groupes
@bib algebre/groupe

@sous A2.2 | Ordre, théorème de Lagrange, groupes cycliques | heures=2.5
@cours
Soit $G$ un groupe de neutre $e$.

> **Définition.** Pour $x\in G$, s'il existe $n\ge1$ tel que $x^n=e$, l'**ordre** de $x$ est $\operatorname{ord}(x)=\min\{n\ge1\ :\ x^n=e\}$ ; sinon $x$ est d'ordre infini. Si $G$ est fini, son ordre est $|G|$.

> **Proposition.** Si $\operatorname{ord}(x)=d<+\infty$ : $\langle x\rangle=\{e,x,\dots,x^{d-1}\}$ a exactement $d$ éléments, et $\forall k\in\mathbb Z,\ x^k=e\iff d\mid k$.

> **En clair.** L'ordre de $x$ est la longueur du cycle qu'on parcourt en itérant $x$ avant de revenir au départ. Une rotation d'angle $\frac{2\pi}{6}$ est d'ordre $6$.

> **Théorème (Lagrange).** Si $G$ est fini et $H$ est un sous-groupe de $G$, alors $|H|$ divise $|G|$. En particulier, $\forall x\in G,\ \operatorname{ord}(x)\mid|G|$, donc $x^{|G|}=e$.

> **En clair.** Les translatés $xH$ découpent $G$ en paquets disjoints de même taille $|H|$ : la relation $x\sim y\iff x^{-1}y\in H$ est une relation d'équivalence dont les classes sont les $xH$, et $h\mapsto xh$ est une bijection $H\to xH$. Le nombre de paquets est l'indice $[G:H]=\frac{|G|}{|H|}$.

> **Définition.** $G$ est **monogène** si $\exists x\in G,\ G=\langle x\rangle$ ; **cyclique** s'il est de plus fini.

> **Théorème.** Tout groupe monogène infini est isomorphe à $(\mathbb Z,+)$ ; tout groupe cyclique d'ordre $n$ est isomorphe à $(\mathbb Z/n\mathbb Z,+)$. Dans $\mathbb Z/n\mathbb Z$, $\bar k$ engendre le groupe $\iff k\wedge n=1$ : il y a $\varphi(n)$ générateurs. Si $G$ est cyclique d'ordre $n$, alors pour tout diviseur $d$ de $n$, $G$ a **un unique** sous-groupe d'ordre $d$, et il est cyclique.

> **Corollaire (Fermat, Euler).** Pour $n\ge2$ et $a\in\mathbb Z$ avec $a\wedge n=1$ : $a^{\varphi(n)}\equiv1\pmod n$. Pour $p$ premier et $p\nmid a$ : $a^{p-1}\equiv1\pmod p$.

> **En clair.** C'est Lagrange appliqué au groupe $(\mathbb Z/n\mathbb Z)^\times$, qui a $\varphi(n)$ éléments : un résultat d'arithmétique obtenu par un simple argument de cardinal.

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

@lire bib mathspe/cours/groupe.html | Groupes
@lire hindry 24 | 3.2 Groupes, exemples
@bib algebre/groupe1

@sous A2.3 | Le groupe symétrique | heures=2.5
@cours
> **Définition.** $\mathfrak S_n$ est le groupe des bijections de $[\![1,n]\!]$ dans lui-même, muni de la composition ; $|\mathfrak S_n|=n!$. Pour $k\ge2$ et $a_1,\dots,a_k$ distincts, le **$k$-cycle** $(a_1\ a_2\ \cdots\ a_k)$ envoie $a_i$ sur $a_{i+1}$ ($i<k$), $a_k$ sur $a_1$, et fixe les autres points. Un $2$-cycle est une **transposition**.

> **Théorème (décomposition en cycles).** Toute $\sigma\in\mathfrak S_n$ s'écrit $\sigma=c_1\circ\dots\circ c_r$ où les $c_i$ sont des cycles à supports deux à deux disjoints ; cette écriture est unique à l'ordre près, et les $c_i$ commutent. Alors $\operatorname{ord}(\sigma)=\operatorname{ppcm}(\text{longueurs des }c_i)$.

> **En clair.** On suit chaque point : $1\to\sigma(1)\to\sigma^2(1)\to\dots$ jusqu'à revenir à $1$ ; c'est un cycle. On recommence avec un point non encore vu. Les orbites de $\langle\sigma\rangle$ sont les supports des cycles.

> **Proposition (conjugaison).** Pour $\tau\in\mathfrak S_n$, $\tau\circ(a_1\ \cdots\ a_k)\circ\tau^{-1}=(\tau(a_1)\ \cdots\ \tau(a_k))$. Deux permutations sont conjuguées dans $\mathfrak S_n$ $\iff$ leurs décompositions ont les mêmes longueurs de cycles.

> **Théorème (générateurs).** $\mathfrak S_n$ est engendré par les transpositions ; et aussi par $\{(1\ i):2\le i\le n\}$, par $\{(i\ i+1):1\le i<n\}$, ou par $\{(1\ 2),(1\ 2\ \cdots\ n)\}$.

> **Théorème (signature).** Pour $n\ge2$, il existe un unique morphisme $\varepsilon:\mathfrak S_n\to(\{-1,1\},\times)$ non trivial. Il vérifie $\varepsilon(\tau)=-1$ pour toute transposition $\tau$, et
> $$\forall\sigma\in\mathfrak S_n,\quad\varepsilon(\sigma)=\prod_{1\le i<j\le n}\frac{\sigma(j)-\sigma(i)}{j-i}=(-1)^{\#\{(i,j):i<j,\ \sigma(i)>\sigma(j)\}}.$$
> Un $k$-cycle a pour signature $(-1)^{k-1}$. $\mathfrak A_n=\ker\varepsilon$ est un sous-groupe d'ordre $\frac{n!}{2}$.

> **En clair.** Une permutation s'écrit de bien des façons comme produit de transpositions, mais la **parité** du nombre de transpositions est toujours la même. C'est ce signe qui apparaît dans la formule du déterminant.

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

@lire bib mathsup/cours/determinants.html | Groupe symétrique et déterminants
@lire hindry 27 | 3.3 Le groupe Sₙ
@lire pierron 191 | 19.1 Le groupe des permutations
@bib algebre/groupesym

@chapitre A3 | Arithmétique, anneaux, polynômes | phase=1 | heures=10
@intro
Les entiers et les polynômes se ressemblent : division euclidienne, pgcd, Bézout, Gauss, décomposition en irréductibles. Le langage des anneaux et des idéaux explique pourquoi. C'est aussi le socle de $\mathbb Z/n\mathbb Z$ et des corps finis.

@sous A3.1 | Arithmétique dans $\mathbb Z$ | heures=3
@cours
> **Théorème (division euclidienne).** $\forall a\in\mathbb Z,\ \forall b\in\mathbb N^*,\ \exists!(q,r)\in\mathbb Z^2,\ a=bq+r\text{ et }0\le r<b$.

> **Définition.** Pour $(a,b)\in\mathbb Z^2$ non tous deux nuls, $a\wedge b$ est le plus grand entier naturel divisant $a$ et $b$. $a$ et $b$ sont **premiers entre eux** si $a\wedge b=1$.

> **Théorème (Bézout).** Pour $(a,b)\in\mathbb Z^2\setminus\{(0,0)\}$, $a\mathbb Z+b\mathbb Z=(a\wedge b)\mathbb Z$. En particulier $\exists(u,v)\in\mathbb Z^2,\ au+bv=a\wedge b$, et
> $$a\wedge b=1\iff\exists(u,v)\in\mathbb Z^2,\ au+bv=1.$$

> **En clair.** Les entiers qu'on peut fabriquer en combinant $a$ et $b$ (avec des coefficients entiers) sont exactement les multiples de leur pgcd. L'algorithme d'Euclide étendu, basé sur $a\wedge b=b\wedge r$, fournit $u$ et $v$.

> **Théorème (lemme de Gauss).** $\forall(a,b,c)\in\mathbb Z^3,\ \big(a\mid bc\text{ et }a\wedge b=1\big)\Rightarrow a\mid c$. **Lemme d'Euclide** : si $p$ est premier et $p\mid bc$, alors $p\mid b$ ou $p\mid c$.

> **Théorème (fondamental de l'arithmétique).** Tout entier $n\ge2$ s'écrit $n=\prod_{p\in\mathcal P}p^{v_p(n)}$, où $\mathcal P$ est l'ensemble des nombres premiers et $(v_p(n))_p$ une famille d'entiers naturels presque tous nuls ; cette famille est unique.

> **En clair.** Les nombres premiers sont les « atomes » de la multiplication. Existence : par récurrence forte. Unicité : c'est le lemme d'Euclide.

> **Corollaire.** Pour $a,b\ge1$ : $a\mid b\iff\forall p,\ v_p(a)\le v_p(b)$ ; $a\wedge b=\prod_pp^{\min(v_p(a),v_p(b))}$ ; $a\vee b=\prod_pp^{\max(v_p(a),v_p(b))}$ ; $(a\wedge b)(a\vee b)=ab$ ; le nombre de diviseurs positifs de $n$ est $\prod_p(v_p(n)+1)$.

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

@lire bib mathsup/cours/arithm.html | Arithmétique
@lire hindry 46 | 5.1 Arithmétique
@lire pierron 39 | Chapitre 5 : arithmétique dans ℤ
@bib arithm/pgcd
@bib arithm/premiers
@bib arithm/congruence | Divisibilité

@sous A3.2 | Congruences et $\mathbb Z/n\mathbb Z$ | heures=2.5
@cours
Soit $n\ge2$.

> **Définition.** $a\equiv b\pmod n$ si $n\mid b-a$. C'est une relation d'équivalence compatible avec $+$ et $\times$ ; $\mathbb Z/n\mathbb Z$ est l'ensemble des classes $\bar a$, et c'est un anneau commutatif pour $\bar a+\bar b=\overline{a+b}$, $\bar a\,\bar b=\overline{ab}$.

> **En clair.** On calcule « sur une horloge à $n$ heures » : on ne garde que le reste de la division par $n$. La compatibilité garantit que le résultat ne dépend pas du représentant choisi.

> **Proposition.** $\bar a$ est inversible dans $\mathbb Z/n\mathbb Z$ $\iff a\wedge n=1$ ; l'inverse est $\bar u$ si $au+nv=1$. Donc $\mathbb Z/n\mathbb Z$ est un corps $\iff n$ est premier ; on note alors $\mathbb F_p=\mathbb Z/p\mathbb Z$.

> **Définition et proposition (indicatrice d'Euler).** $\varphi(n)=\#\{k\in[\![1,n]\!]\ :\ k\wedge n=1\}=|(\mathbb Z/n\mathbb Z)^\times|$. Pour $p$ premier et $k\ge1$, $\varphi(p^k)=p^k-p^{k-1}$ ; si $m\wedge n=1$, $\varphi(mn)=\varphi(m)\varphi(n)$.

> **Théorème (chinois).** Si $m\wedge n=1$, l'application
> $$\mathbb Z/mn\mathbb Z\to\mathbb Z/m\mathbb Z\times\mathbb Z/n\mathbb Z,\qquad x\bmod mn\ \mapsto\ (x\bmod m,\ x\bmod n)$$
> est un isomorphisme d'anneaux.

> **En clair.** Connaître un entier modulo $mn$, c'est exactement connaître ses restes modulo $m$ et modulo $n$, quand ceux-ci sont premiers entre eux. On résout un système de congruences en remontant avec Bézout.

> **Théorème (Euler, Fermat).** $\forall a\in\mathbb Z,\ a\wedge n=1\Rightarrow a^{\varphi(n)}\equiv1\pmod n$. Pour $p$ premier : $\forall a\in\mathbb Z,\ a^p\equiv a\pmod p$.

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

@lire bib mathsup/cours/arithm.html | Arithmétique
@lire hindry 50 | 5.2 Congruences
@bib arithm/congruence | Congruences
@bib arithm/znz

@sous A3.3 | Anneaux et idéaux | heures=2
@cours
> **Définition.** Un **anneau** est un triplet $(A,+,\times)$ où $(A,+)$ est un groupe abélien (neutre $0$), $\times$ est associative, admet un neutre $1$, et est distributive sur $+$ des deux côtés. $A$ est **intègre** s'il est commutatif, $1\neq0$, et $\forall(a,b)\in A^2,\ ab=0\Rightarrow(a=0\text{ ou }b=0)$. $A$ est un **corps** s'il est commutatif, $1\neq0$, et $\forall a\in A\setminus\{0\},\ \exists b\in A,\ ab=1$.

> **En clair.** Un anneau est un endroit où l'on additionne et multiplie comme dans $\mathbb Z$. Intègre : on peut simplifier ($ab=ac$ et $a\neq0\Rightarrow b=c$). Corps : on peut diviser. $\mathbb Z/6\mathbb Z$ n'est pas intègre : $\bar2\cdot\bar3=\bar0$.

> **Définition.** Soit $A$ commutatif. Un **idéal** de $A$ est un sous-groupe $(I,+)$ de $(A,+)$ tel que $\forall a\in A,\ \forall x\in I,\ ax\in I$. Pour $x\in A$, $xA=\{xa:a\in A\}$ est l'**idéal principal** engendré par $x$. $A$ est **principal** s'il est intègre et si tous ses idéaux sont principaux.

> **En clair.** Un idéal est l'ensemble des « multiples » de quelque chose, au sens large ; il absorbe la multiplication. Dans un anneau principal, chaque idéal est formé des multiples d'un seul élément. $\mathbb Z$ et $\mathbb K[X]$ sont principaux, grâce à la division euclidienne ; $\mathbb Z[X]$ ne l'est pas (l'idéal $(2,X)$).

> **Proposition.** Le noyau d'un morphisme d'anneaux $f:A\to B$ est un idéal de $A$. Réciproquement, si $I$ est un idéal de $A$, il existe un anneau quotient $A/I$ et un morphisme surjectif $\pi:A\to A/I$ de noyau $I$.

> **Définition et théorème (idéaux premiers, maximaux).** Un idéal $I\neq A$ est **premier** si $\forall(a,b),\ ab\in I\Rightarrow(a\in I\text{ ou }b\in I)$, **maximal** s'il n'est contenu strictement dans aucun idéal autre que $A$. Alors : $I$ premier $\iff A/I$ intègre ; $I$ maximal $\iff A/I$ est un corps.

> **Exemple.** Dans $\mathbb Z$, les idéaux maximaux sont les $p\mathbb Z$, $p$ premier ($\mathbb Z/p\mathbb Z=\mathbb F_p$). Dans $\mathbb K[X]$, ce sont les $(P)$ avec $P$ irréductible, et $\mathbb K[X]/(P)$ est un corps : le corps de rupture de $P$.

> **Proposition (corps des fractions).** Tout anneau intègre $A$ se plonge dans un corps $\operatorname{Frac}(A)$, le plus petit corps le contenant : $\operatorname{Frac}(\mathbb Z)=\mathbb Q$, $\operatorname{Frac}(\mathbb K[X])=\mathbb K(X)$.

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

@lire bib mathspe/cours/anneau.html | Anneaux et arithmétique
@lire hindry 30 | 3.4 Structures d’anneau et de corps
@lire pierron 117 | 12.4 Structure d’anneau et de corps
@bib algebre/anneaux | Exemples
@bib algebre/anneaux | Structure
@bib algebre/anneaux | Idéaux
@bib algebre/corps | Structure de corps

@sous A3.4 | Polynômes à une indéterminée | heures=2.5
@cours
Soit $\mathbb K$ un corps.

> **Proposition (degré).** Pour $P,Q\in\mathbb K[X]$ : $\deg(PQ)=\deg P+\deg Q$ (avec $\deg0=-\infty$) et $\deg(P+Q)\le\max(\deg P,\deg Q)$. Donc $\mathbb K[X]$ est intègre et $\mathbb K[X]^\times=\mathbb K^*$.

> **Théorème (division euclidienne).** $\forall(A,B)\in\mathbb K[X]\times(\mathbb K[X]\setminus\{0\}),\ \exists!(Q,R)\in\mathbb K[X]^2,\ A=BQ+R\text{ et }\deg R<\deg B$.

> **Définition et proposition (racines).** $a\in\mathbb K$ est **racine** de $P$ si $P(a)=0$ ; cela équivaut à $(X-a)\mid P$. $a$ est racine de multiplicité $m\ge1$ si $(X-a)^m\mid P$ et $(X-a)^{m+1}\nmid P$. Si $\mathbb K\subset\mathbb C$ :
> $$a\text{ racine de multiplicité}\ge m\iff P(a)=P'(a)=\dots=P^{(m-1)}(a)=0.$$

> **Théorème.** Un polynôme non nul de degré $n$ a au plus $n$ racines comptées avec multiplicité. En conséquence : un polynôme ayant une infinité de racines est nul ; si $\deg P,\deg Q\le n$ et $P,Q$ coïncident en $n+1$ points distincts, alors $P=Q$.

> **Théorème (interpolation de Lagrange).** Pour $x_0,\dots,x_n\in\mathbb K$ distincts et $y_0,\dots,y_n\in\mathbb K$, $\exists!P\in\mathbb K_n[X],\ \forall i,\ P(x_i)=y_i$, à savoir $P=\sum_{i=0}^ny_iL_i$ avec $L_i=\prod_{j\neq i}\frac{X-x_j}{x_i-x_j}$.

> **En clair.** $n+1$ valeurs déterminent un polynôme de degré $\le n$ : deux points déterminent une droite, trois une parabole. Les $L_i$ valent $1$ en $x_i$ et $0$ aux autres points ; ils forment une base de $\mathbb K_n[X]$.

> **Théorème (d'Alembert-Gauss).** Tout $P\in\mathbb C[X]$ non constant admet une racine dans $\mathbb C$. En conséquence, les irréductibles de $\mathbb C[X]$ sont les polynômes de degré $1$ ; ceux de $\mathbb R[X]$ sont ceux de degré $1$ et ceux de degré $2$ de discriminant strictement négatif.

> **En clair.** Dans $\mathbb C$, tout polynôme se factorise complètement. Dans $\mathbb R$, les racines non réelles vont par paires conjuguées $z,\bar z$, et $(X-z)(X-\bar z)$ est un trinôme réel sans racine réelle.

> **Proposition (relations coefficients-racines).** Si $P=\sum_{k=0}^na_kX^k=a_n\prod_{i=1}^n(X-x_i)$ avec $a_n\neq0$, alors pour $1\le k\le n$, $\sigma_k=\sum_{i_1<\dots<i_k}x_{i_1}\cdots x_{i_k}=(-1)^k\frac{a_{n-k}}{a_n}$. En particulier $\sum_ix_i=-\frac{a_{n-1}}{a_n}$ et $\prod_ix_i=(-1)^n\frac{a_0}{a_n}$.

L'arithmétique de $\mathbb K[X]$ (pgcd, Bézout, Gauss, décomposition unique en irréductibles unitaires) se démontre exactement comme dans $\mathbb Z$, en remplaçant la valeur absolue par le degré.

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

@lire bib mathsup/cours/polynome.html | Polynômes à une indéterminée
@lire bib mathsup/cours/fracrat.html | Fractions rationnelles
@lire hindry 53 | Chapitre 6 : polynômes, racines, fractions rationnelles
@lire pierron 247 | Chapitres 24-26 : polynômes, arithmétique, racines
@exo pierron 263 | Les racines de X⁷ + X + 1 sont simples
@exo pierron 264 | Une application linéaire sur K[X]
@exo pierron 265 | X³² + X¹⁶ + 1 divise X⁶⁴ + X³² + 1
@exo pierron 268 | Sommes de Newton pour X³ − 2X² + X − π
@bib algebre/polynome
@bib algebre/polynome1
@bib algebre/fracrat

