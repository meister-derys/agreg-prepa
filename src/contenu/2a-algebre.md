@chapitre A4 | Réduction des endomorphismes | phase=2 | heures=14
@intro
Le cœur de l'algèbre à l'agrégation (leçons 153, 155, 156, 157). Idée directrice : trouver une base où la matrice est la plus simple possible, grâce aux **polynômes d'endomorphismes**. Ici $E$ est un $\mathbb K$-espace de dimension finie $n$ et $u\in\mathcal L(E)$.

@sous A4.1 | Valeurs propres, polynôme caractéristique, diagonalisation | heures=4
@cours
> **Définition.** $\lambda$ est **valeur propre** de $u$ si $\ker(u-\lambda\,\mathrm{id})\ne\{0\}$ ; ce noyau est le **sous-espace propre** $E_\lambda$. Le **spectre** $\operatorname{Sp}(u)$ est l'ensemble des valeurs propres.

$\chi_u(X)=\det(X\,\mathrm{id}-u)$ est unitaire de degré $n$, ses racines sont les valeurs propres ; $\chi_u=X^n-\operatorname{tr}(u)X^{n-1}+\dots+(-1)^n\det u$.

> **Proposition.** Des sous-espaces propres associés à des valeurs propres distinctes sont en **somme directe**. Si $\lambda$ a pour multiplicité $m_\lambda$ dans $\chi_u$, alors $1\le\dim E_\lambda\le m_\lambda$.

> **Théorème.** $u$ est diagonalisable $\iff E=\bigoplus_\lambda E_\lambda\iff\chi_u$ est scindé et $\dim E_\lambda=m_\lambda$ pour tout $\lambda$ $\iff$ $u$ annule un polynôme **scindé à racines simples**.

Cas particulier : $\chi_u$ scindé à racines simples $\Rightarrow$ diagonalisable (condition suffisante, pas nécessaire : $\mathrm{id}$).

Applications : puissances de matrices, suites récurrentes linéaires, systèmes différentiels $X'=AX$.

@demo Les sous-espaces propres sont en somme directe
@enonce
Soient $\lambda_1,\dots,\lambda_k$ des valeurs propres distinctes. Montrer que la somme $E_{\lambda_1}+\dots+E_{\lambda_k}$ est directe.
@etape
Récurrence sur $k$. Supposons $x_1+\dots+x_k=0$ avec $x_i\in E_{\lambda_i}$. On applique $u$ : $\lambda_1x_1+\dots+\lambda_kx_k=0$.
@etape
On soustrait $\lambda_k$ fois la première relation : $(\lambda_1-\lambda_k)x_1+\dots+(\lambda_{k-1}-\lambda_k)x_{k-1}=0$.
@etape
Par hypothèse de récurrence, $(\lambda_i-\lambda_k)x_i=0$ pour $i<k$, donc $x_i=0$ (valeurs propres distinctes), puis $x_k=0$.

@demo Dimension d'un sous-espace propre
@enonce
Montrer que $\dim E_\lambda\le m_\lambda$ (multiplicité de $\lambda$ dans $\chi_u$).
@etape
Soit $d=\dim E_\lambda$ et une base de $E_\lambda$ complétée en une base de $E$. La matrice de $u$ est $\begin{pmatrix}\lambda I_d&B\\0&C\end{pmatrix}$.
@etape
Par déterminant triangulaire par blocs, $\chi_u=(X-\lambda)^d\chi_C$. Donc $(X-\lambda)^d$ divise $\chi_u$ : $d\le m_\lambda$.

@q Donner une condition nécessaire et suffisante de diagonalisabilité avec le polynôme caractéristique.
$\chi_u$ scindé et, pour chaque valeur propre, dimension du sous-espace propre égale à la multiplicité.
@q Une matrice de $\mathcal M_n(\mathbb C)$ ayant $n$ valeurs propres distinctes est-elle diagonalisable ?
Oui. La réciproque est fausse.
@q $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ est-elle diagonalisable ?
Non : seule valeur propre $0$, et ce n'est pas la matrice nulle.
@q Que valent trace et déterminant en fonction des valeurs propres (sur $\mathbb C$) ?
Somme et produit des valeurs propres comptées avec multiplicité.

@video jJmXnpjmk_Y
@video Anct7QvAyZQ
@video oS0CyuU6u6Q
@video vdGWwov_bUo
@video dl_4cVkQQdo introduction à la diagonalisation (Øljen)
@video g3AqYy1HxH8 les sous-espaces propres sont en somme directe (Øljen)
@video 5Knwpb78d58 diagonalisation et trigonalisation : cours complet (Hans Amble)

@sous A4.2 | Polynômes d'endomorphismes, Cayley-Hamilton | heures=4
@cours
Pour $P=\sum a_kX^k$, $P(u)=\sum a_ku^k$. L'application $P\mapsto P(u)$ est un morphisme d'algèbres ; son noyau est un idéal non nul (dimension finie), engendré par le **polynôme minimal** $\pi_u$ (unitaire).

> **Lemme des noyaux.** Si $P=P_1\cdots P_k$ avec les $P_i$ premiers entre eux deux à deux, alors $\ker P(u)=\ker P_1(u)\oplus\dots\oplus\ker P_k(u)$. Les projecteurs associés sont des polynômes en $u$.

> **Théorème de Cayley-Hamilton.** $\chi_u(u)=0$. Donc $\pi_u$ divise $\chi_u$ ; ils ont les mêmes racines.

> **Diagonalisabilité.** $u$ est diagonalisable $\iff\pi_u$ est scindé à racines simples. Si $u$ est diagonalisable et $F$ est stable par $u$, l'endomorphisme induit $u_F$ est diagonalisable.

Commutation : si $u$ et $v$ commutent, les sous-espaces propres de l'un sont stables par l'autre ; deux endomorphismes diagonalisables qui commutent sont **codiagonalisables**.

@demo Lemme des noyaux (deux facteurs)
@enonce
Soient $P,Q$ premiers entre eux. Montrer que $\ker(PQ)(u)=\ker P(u)\oplus\ker Q(u)$.
@etape
Bézout : $AP+BQ=1$, donc $A(u)P(u)+B(u)Q(u)=\mathrm{id}$. Les polynômes en $u$ commutent entre eux.
@etape
Intersection : si $x\in\ker P(u)\cap\ker Q(u)$, alors $x=A(u)P(u)x+B(u)Q(u)x=0$.
@etape
Somme : soit $x\in\ker(PQ)(u)$. Posons $y=B(u)Q(u)x$ et $z=A(u)P(u)x$ ; $x=y+z$. Et $P(u)y=B(u)(PQ)(u)x=0$, $Q(u)z=A(u)(PQ)(u)x=0$.
@etape
Les inclusions $\ker P(u),\ker Q(u)\subset\ker(PQ)(u)$ sont claires. D'où l'égalité.

@demo Cayley-Hamilton par les matrices compagnons
@enonce
Démontrer $\chi_u(u)=0$.
@etape
Soit $x\ne0$ et $k$ le plus grand entier tel que $(x,u(x),\dots,u^{k-1}(x))$ soit libre. Alors $u^k(x)=-\sum_{i<k}a_iu^i(x)$, et $F=\operatorname{Vect}(x,\dots,u^{k-1}(x))$ est stable par $u$.
@etape
Dans cette base, $u_F$ a pour matrice la **matrice compagnon** de $Q=X^k+a_{k-1}X^{k-1}+\dots+a_0$, dont le polynôme caractéristique est $Q$ (développement selon la dernière colonne). Et $Q(u)(x)=0$ par construction.
@etape
En complétant la base, $\chi_u=\chi_{u_F}\cdot R=QR$. Donc $\chi_u(u)(x)=R(u)Q(u)(x)=0$. Ceci pour tout $x$ : $\chi_u(u)=0$.

@demo Diagonalisable si et seulement si polynôme annulateur scindé simple
@enonce
Montrer que $u$ est diagonalisable si et seulement s'il annule un polynôme scindé à racines simples.
@etape
($\Rightarrow$) Si $\operatorname{Sp}(u)=\{\lambda_1,\dots,\lambda_k\}$, $P=\prod(X-\lambda_i)$ annule $u$ sur chaque $E_{\lambda_i}$, donc sur leur somme $E$.
@etape
($\Leftarrow$) Si $P=\prod(X-\lambda_i)$ (racines distinctes) annule $u$, le lemme des noyaux donne $E=\ker P(u)=\bigoplus\ker(u-\lambda_i\mathrm{id})$ : $E$ est somme de sous-espaces propres (certains éventuellement nuls).

@q Énoncer le théorème de Cayley-Hamilton.
$\chi_u(u)=0$ : le polynôme minimal divise le polynôme caractéristique.
@q CNS de diagonalisabilité avec le polynôme minimal.
$\pi_u$ scindé à racines simples.
@q La preuve « $\chi_A(A)=\det(AI-A)=0$ » est-elle correcte ?
Non : $\chi_A(X)$ est un déterminant de matrice à coefficients polynomiaux, on ne peut pas remplacer $X$ par une matrice à l'intérieur.
@q Deux matrices diagonalisables qui commutent ?
Elles sont diagonalisables dans une même base.

@video XQyI8qiV-qQ
@video x3rEOZL_mCk
@video H4gegIUIPG4
@video koBhLZKUPrA polynôme minimal (Øljen)
@video ks8OZiMTa6w Cayley-Hamilton (Maths*)
@video EPwEz2scwgA une preuve de Cayley-Hamilton (oral X-ENS)
@video Skp5p_zLfg0 projecteurs spectraux

@sous A4.3 | Trigonalisation, nilpotents, Dunford, Jordan | heures=4
@cours
> **Théorème.** $u$ est trigonalisable $\iff\chi_u$ est scindé. En particulier, sur $\mathbb C$, tout endomorphisme est trigonalisable.

> **Nilpotents.** $u$ est nilpotent ssi $\chi_u=X^n$ ($\mathbb K$ quelconque) ; son indice est $\le n$. Sur $\mathbb C$ : ssi $\operatorname{Sp}(u)=\{0\}$, ssi $\operatorname{tr}(u^k)=0$ pour tout $k\ge1$ (caractéristique 0).

> **Décomposition de Dunford.** Si $\chi_u$ est scindé, il existe un unique couple $(d,n)$ avec $d$ diagonalisable, $n$ nilpotent, $u=d+n$ et $dn=nd$. De plus $d$ et $n$ sont des polynômes en $u$.

Construction : avec $\chi_u=\prod(X-\lambda_i)^{m_i}$, le lemme des noyaux donne $E=\bigoplus\ker(u-\lambda_i)^{m_i}$ (**sous-espaces caractéristiques**) ; $d$ vaut $\lambda_i$ sur chacun.

> **Réduction de Jordan.** Si $\chi_u$ est scindé, il existe une base où la matrice est diagonale par blocs de **blocs de Jordan** $J_k(\lambda)=\lambda I_k+N_k$. Les tailles des blocs sont déterminées par les $\dim\ker(u-\lambda)^j$.

Plus généralement, les **invariants de similitude** classifient les matrices à similitude près sur un corps quelconque.

@demo Trigonalisation quand le polynôme caractéristique est scindé
@enonce
Montrer par récurrence sur $n$ que si $\chi_A$ est scindé, $A$ est semblable à une matrice triangulaire supérieure.
@etape
$\chi_A$ scindé a une racine $\lambda$ : il existe un vecteur propre $e_1$. On le complète en une base : $A\sim\begin{pmatrix}\lambda&*\\0&B\end{pmatrix}$ avec $B\in\mathcal M_{n-1}$.
@etape
$\chi_A=(X-\lambda)\chi_B$, donc $\chi_B$ est scindé. Par récurrence, $B=QTQ^{-1}$ avec $T$ triangulaire.
@etape
Avec $P=\begin{pmatrix}1&0\\0&Q\end{pmatrix}$, $P^{-1}\begin{pmatrix}\lambda&*\\0&B\end{pmatrix}P=\begin{pmatrix}\lambda&*\\0&T\end{pmatrix}$, triangulaire.

@demo Existence de la décomposition de Dunford
@enonce
En utilisant les sous-espaces caractéristiques, construire $d$ et $n$.
@etape
$\chi_u=\prod_{i=1}^k(X-\lambda_i)^{m_i}$. Lemme des noyaux et Cayley-Hamilton : $E=\bigoplus_iN_i$ avec $N_i=\ker(u-\lambda_i)^{m_i}$, stables par $u$. Les projecteurs $p_i$ sur $N_i$ sont des polynômes en $u$.
@etape
Posons $d=\sum_i\lambda_ip_i$ : diagonalisable (vaut $\lambda_i$ sur $N_i$), et polynôme en $u$. Posons $n=u-d$, polynôme en $u$ ; donc $d$ et $n$ commutent avec $u$ et entre eux.
@etape
Sur $N_i$, $n=u-\lambda_i\mathrm{id}$, et $(u-\lambda_i)^{m_i}=0$ sur $N_i$. Donc $n^{\max m_i}=0$ : $n$ est nilpotent.
@etape
Unicité (idée) : si $u=d'+n'$ est une autre décomposition, $d'$ et $n'$ commutent avec $u$, donc avec $d$ et $n$ (polynômes en $u$) ; $d-d'=n'-n$ est à la fois diagonalisable (codiagonalisation) et nilpotent, donc nul.

@q Quand un endomorphisme est-il trigonalisable ?
Quand son polynôme caractéristique est scindé.
@q Énoncer la décomposition de Dunford.
Si $\chi_u$ est scindé, $u=d+n$ de façon unique avec $d$ diagonalisable, $n$ nilpotent, $dn=nd$ ; $d$ et $n$ sont des polynômes en $u$.
@q Caractériser une matrice nilpotente de $\mathcal M_n(\mathbb C)$ par la trace.
$\operatorname{tr}(A^k)=0$ pour $1\le k\le n$.
@q Quels invariants déterminent les blocs de Jordan pour une valeur propre $\lambda$ ?
Les dimensions $\dim\ker(u-\lambda\mathrm{id})^j$, $j\ge1$.

@video mBCwhDXfGDA
@video GGZNUreafa8
@video T10wc9h7Da8
@video 5BW8idHZE3g
@video WGQ-V2v_P9w Jordan sur un exemple (Hans Amble)
@lb dev:Décomposition de Dunford
@lb dev:Invariants de similitude
@lb lecon:157

@sous A4.4 | Exponentielle de matrices, topologie de $\mathcal M_n$ | heures=2
@cours
$\exp(A)=\sum_{k\ge0}\frac{A^k}{k!}$ converge (absolument, pour toute norme d'algèbre). Si $AB=BA$, $\exp(A+B)=\exp A\exp B$ ; donc $\exp A$ est inversible d'inverse $\exp(-A)$. $\det\exp A=e^{\operatorname{tr}A}$. $\exp(A)$ est un polynôme en $A$.

> **Systèmes différentiels.** La solution de $X'=AX$, $X(0)=X_0$ est $X(t)=e^{tA}X_0$. On calcule $e^{tA}$ avec Dunford : $e^{t(D+N)}=e^{tD}e^{tN}$, et $e^{tN}$ est une somme finie.

**Topologie de $\mathcal M_n(\mathbb C)$.** $GL_n$ est un ouvert dense ; les matrices diagonalisables sont denses dans $\mathcal M_n(\mathbb C)$ (pas dans $\mathcal M_n(\mathbb R)$). Densité + continuité donnent des preuves rapides ($\chi_{AB}=\chi_{BA}$, Cayley-Hamilton sur $\mathbb C$).

> **Image de l'exponentielle.** $\exp:\mathcal M_n(\mathbb C)\to GL_n(\mathbb C)$ est surjective ; $\exp(\mathcal M_n(\mathbb R))$ est l'ensemble des carrés de $GL_n(\mathbb R)$ (développement de Le Barbenchon).

@demo $GL_n(\mathbb C)$ est dense, et $\chi_{AB}=\chi_{BA}$
@enonce
Montrer que $GL_n(\mathbb C)$ est dense dans $\mathcal M_n(\mathbb C)$, puis que $\chi_{AB}=\chi_{BA}$.
@etape
Pour $A$ quelconque, $\det(A-\frac1pI_n)$ est un polynôme en $\frac1p$ qui n'a qu'un nombre fini de racines : pour $p$ grand, $A-\frac1pI_n\in GL_n$, et $A-\frac1pI_n\to A$.
@etape
Si $A$ est inversible, $BA=A^{-1}(AB)A$ : $AB$ et $BA$ sont semblables, donc $\chi_{AB}=\chi_{BA}$.
@etape
En général, $A_p=A-\frac1pI_n$ est inversible pour $p$ grand, donc $\chi_{A_pB}=\chi_{BA_p}$. Les coefficients de $\chi_M$ sont des polynômes en les coefficients de $M$, donc continus : on passe à la limite.

@q Que vaut $\det(\exp A)$ ?
$e^{\operatorname{tr}A}$.
@q $\exp(A+B)=\exp A\exp B$ est-il toujours vrai ?
Non, seulement si $A$ et $B$ commutent (contre-exemple avec deux matrices nilpotentes $2\times2$).
@q Les matrices diagonalisables sont-elles denses dans $\mathcal M_n(\mathbb R)$ ?
Non : une rotation d'angle $\pi/2$ n'est pas limite de matrices réelles diagonalisables (les valeurs propres non réelles persistent).
@q Résoudre $X'=AX$.
$X(t)=e^{tA}X(0)$.

@video ZF7SAHXoyWs
@video m2o-SEhe-8U
@megy 1@3-5
@megy 2@*
@megy 4@*
@best C1:*
@lb lecon:153
@lb lecon:156
@lb lecon:233
@lb dev:Image de l’exponentielle
@lb dev:Méthode QR
@lb dev:Convergence de polygones
@lb dev:Dénombrement des matrices diagonalisables

@chapitre A5 | Groupes : quotients, actions, groupes classiques | phase=2 | heures=12
@intro
Le langage des **actions de groupe** unifie dénombrement, géométrie et algèbre (leçons 101, 103, 104, 105, 106, 108). On suppose acquis A2.

@sous A5.1 | Sous-groupes distingués et quotients | heures=3
@cours
> **Définition.** $H$ est **distingué** dans $G$ ($H\lhd G$) si $gHg^{-1}=H$ pour tout $g\in G$. Alors $G/H$ (ensemble des classes $gH$) est un groupe pour $gH\cdot g'H=gg'H$.

Exemples : tout sous-groupe d'un groupe abélien ; tout noyau de morphisme ; tout sous-groupe d'indice 2 ; $SL_n\lhd GL_n$ ; $\mathfrak A_n\lhd\mathfrak S_n$.

> **Premier théorème d'isomorphisme.** Si $f:G\to G'$ est un morphisme, $G/\ker f\simeq\operatorname{Im}f$.

Conséquences : $GL_n/SL_n\simeq\mathbb K^*$, $\mathbb R/\mathbb Z\simeq\mathbb U$, $\mathbb Z/n\mathbb Z\simeq\mathbb U_n$. **Propriété universelle** : un morphisme $f:G\to G'$ passe au quotient par $H\lhd G$ ssi $H\subset\ker f$.

**Groupes simples.** $\mathfrak A_n$ est simple pour $n\ge5$ (sous-groupes distingués triviaux) ; conséquence : les sous-groupes distingués de $\mathfrak S_n$ ($n\ge5$) sont $\{1\}$, $\mathfrak A_n$, $\mathfrak S_n$.

@demo Le premier théorème d'isomorphisme
@enonce
Montrer que $\bar f:G/\ker f\to\operatorname{Im}f$, $g\ker f\mapsto f(g)$ est un isomorphisme bien défini.
@etape
Bien défini : si $g\ker f=g'\ker f$, alors $g^{-1}g'\in\ker f$, donc $f(g)^{-1}f(g')=e'$ : $f(g)=f(g')$.
@etape
Morphisme : $\bar f(g\ker f\cdot g'\ker f)=\bar f(gg'\ker f)=f(gg')=f(g)f(g')$.
@etape
Surjectif par construction. Injectif : $\bar f(g\ker f)=e'$ ssi $g\in\ker f$ ssi $g\ker f$ est le neutre de $G/\ker f$.

@demo Un sous-groupe d'indice 2 est distingué
@enonce
Montrer que si $[G:H]=2$, alors $H\lhd G$.
@etape
Les classes à gauche sont $H$ et $G\setminus H$ ; les classes à droite aussi ($Hg$ a $|H|$ éléments et vaut $H$ ssi $g\in H$).
@etape
Pour $g\notin H$, $gH=G\setminus H=Hg$ ; pour $g\in H$, $gH=H=Hg$. Donc $gH=Hg$ pour tout $g$, soit $gHg^{-1}=H$.

@q Définir un sous-groupe distingué.
$gHg^{-1}=H$ pour tout $g\in G$ (stable par conjugaison).
@q Énoncer le premier théorème d'isomorphisme.
$G/\ker f\simeq\operatorname{Im}f$.
@q Pourquoi faut-il que $H$ soit distingué pour définir $G/H$ ?
Pour que $gH\cdot g'H=gg'H$ ne dépende pas des représentants (voir la vidéo d'Øljen).
@q $\mathfrak A_n$ est-il simple ?
Pour $n\ge5$ oui ; $\mathfrak A_4$ non (sous-groupe de Klein distingué).

@video pbJEmyJR2_0 groupes quotients, approche élémentaire (Øljen)
@video H8deyhiDgz0 pourquoi « normal » est si important (Øljen)
@video EE8pTKSIfCY

@sous A5.2 | Actions de groupes, formule des classes | heures=4
@cours
> **Définition.** Une action de $G$ sur $X$ est un morphisme $G\to\mathfrak S(X)$, noté $(g,x)\mapsto g\cdot x$. **Orbite** $\mathcal O_x=\{g\cdot x\}$, **stabilisateur** $G_x=\{g\mid g\cdot x=x\}$ (sous-groupe).

> **Relation orbite-stabilisateur.** $g G_x\mapsto g\cdot x$ est une bijection de $G/G_x$ sur $\mathcal O_x$ ; donc pour $G$ fini, $|\mathcal O_x|=[G:G_x]=\frac{|G|}{|G_x|}$.

> **Formule des classes.** Les orbites partitionnent $X$ : $|X|=\sum_{\text{orbites}}\frac{|G|}{|G_x|}$.

> **Formule de Burnside.** Le nombre d'orbites vaut $\frac1{|G|}\sum_{g\in G}|\operatorname{Fix}(g)|$.

Actions fondamentales : par translation ($G$ sur lui-même : **Cayley**, tout groupe fini est un sous-groupe d'un $\mathfrak S_n$) ; par **conjugaison** (orbites = classes de conjugaison, stabilisateurs = centralisateurs) ; sur les sous-groupes ; actions géométriques (isométries d'un polyèdre) ; $GL_n$ sur les bases, les droites, etc.

Applications : le centre d'un $p$-groupe est non trivial ; un groupe d'ordre $p^2$ est abélien ; dénombrement de colliers (Burnside) ; ordre de $GL_n(\mathbb F_q)$.

@demo Relation orbite-stabilisateur
@enonce
Montrer que $\varphi:G/G_x\to\mathcal O_x$, $gG_x\mapsto g\cdot x$ est une bijection bien définie.
@etape
$gG_x=hG_x\iff h^{-1}g\in G_x\iff h^{-1}g\cdot x=x\iff g\cdot x=h\cdot x$.
@etape
Le sens $\Rightarrow$ montre que $\varphi$ est bien définie, le sens $\Leftarrow$ qu'elle est injective. Elle est surjective par définition de l'orbite.

@demo Le centre d'un $p$-groupe n'est pas trivial
@enonce
Soit $G$ d'ordre $p^k$, $k\ge1$, $p$ premier. Montrer que $Z(G)\ne\{e\}$.
@etape
On fait agir $G$ sur lui-même par conjugaison. Les orbites de cardinal 1 sont les $\{z\}$ avec $z\in Z(G)$.
@etape
Formule des classes : $|G|=|Z(G)|+\sum\frac{|G|}{|G_x|}$, la somme portant sur les orbites non triviales. Chaque terme est une puissance de $p$ différente de $1$, donc divisible par $p$.
@etape
$p$ divise $|G|$ et la somme, donc divise $|Z(G)|$. Comme $e\in Z(G)$, $|Z(G)|\ge1$, donc $|Z(G)|\ge p$.

@demo Formule de Burnside
@enonce
Démontrer que le nombre d'orbites vaut $\frac1{|G|}\sum_g|\operatorname{Fix}(g)|$.
@etape
On compte $S=\{(g,x)\mid g\cdot x=x\}$ de deux façons : $|S|=\sum_g|\operatorname{Fix}(g)|=\sum_x|G_x|$.
@etape
$\sum_x|G_x|=\sum_x\frac{|G|}{|\mathcal O_x|}$. Sur une orbite $\mathcal O$, la somme de $\frac{|G|}{|\mathcal O|}$ sur ses $|\mathcal O|$ éléments vaut $|G|$.
@etape
Donc $|S|=|G|\times(\text{nombre d'orbites})$.

@q Énoncer la relation orbite-stabilisateur.
$|\mathcal O_x|=[G:G_x]$.
@q Énoncer la formule de Burnside.
Nombre d'orbites $=\frac1{|G|}\sum_{g}|\operatorname{Fix}(g)|$.
@q Quelles sont les orbites de l'action de conjugaison ?
Les classes de conjugaison ; le stabilisateur de $x$ est son centralisateur.
@q Tout groupe d'ordre $p^2$ est-il abélien ?
Oui (centre non trivial, puis $G/Z(G)$ cyclique implique $G$ abélien).

@video KMjeKHb7b2Q
@video 5lWaM2IOjkg
@video VIG3WX15VUA
@video LkIxGiVzADc
@video z4k9vvBxL6M
@video mRsg2lqEjPM
@video pdk-oirHpNw Burnside (oral X-ENS, Maths*)
@lb lecon:101
@lb lecon:104
@lb dev:Isométries du cube

@sous A5.3 | Sylow, groupes abéliens finis | heures=2.5
@cours
> **Théorèmes de Sylow.** Soit $|G|=p^\alpha m$ avec $p\nmid m$.
> 1. $G$ possède des sous-groupes d'ordre $p^\alpha$ (**$p$-Sylow**).
> 2. Ils sont tous conjugués, et tout $p$-sous-groupe est inclus dans l'un d'eux.
> 3. Leur nombre $n_p$ divise $m$ et $n_p\equiv1\ [p]$.

Conséquence : si $n_p=1$, le $p$-Sylow est distingué. Exemple : tout groupe d'ordre $15$ est cyclique. **Cauchy** : si $p\mid|G|$, $G$ a un élément d'ordre $p$.

> **Théorème de structure.** Tout groupe abélien fini est isomorphe à un produit $\mathbb Z/d_1\mathbb Z\times\dots\times\mathbb Z/d_r\mathbb Z$ avec $d_1\mid d_2\mid\dots\mid d_r$ ($d_1\ge2$), de façon unique.

Exemple : $\mathbb Z/2\times\mathbb Z/4$ et $\mathbb Z/8$ ne sont pas isomorphes (exposant différent). Le groupe multiplicatif d'un corps fini est **cyclique**.

@demo Théorème de Cauchy (preuve de McKay)
@enonce
Soit $p$ premier divisant $|G|$. Montrer que $G$ a un élément d'ordre $p$.
@etape
$X=\{(g_1,\dots,g_p)\in G^p\mid g_1\cdots g_p=e\}$ a $|G|^{p-1}$ éléments (on choisit $g_1,\dots,g_{p-1}$, et $g_p$ est imposé). $p$ divise $|X|$.
@etape
$\mathbb Z/p\mathbb Z$ agit sur $X$ par permutation circulaire (si $g_1\cdots g_p=e$, alors $g_2\cdots g_pg_1=e$). Les orbites ont 1 ou $p$ éléments.
@etape
Les points fixes sont les $(g,\dots,g)$ avec $g^p=e$. Leur nombre est congru à $|X|\equiv0$ modulo $p$, et $(e,\dots,e)$ en est un : il y en a au moins $p$, donc un $g\ne e$ avec $g^p=e$, d'ordre $p$.

@q Énoncer les théorèmes de Sylow.
Existence de $p$-Sylow, conjugaison, et $n_p\mid m$, $n_p\equiv1\ [p]$.
@q Un groupe d'ordre 15 est-il cyclique ?
Oui : $n_3=n_5=1$, d'où $G\simeq\mathbb Z/3\times\mathbb Z/5\simeq\mathbb Z/15$.
@q Le groupe multiplicatif d'un corps fini est-il cyclique ?
Oui.
@q Combien y a-t-il de groupes abéliens d'ordre 8 à isomorphisme près ?
Trois : $\mathbb Z/8$, $\mathbb Z/2\times\mathbb Z/4$, $(\mathbb Z/2)^3$.

@lb dev:Théorème de Structure des groupes abéliens finis

@sous A5.4 | Groupes de matrices et groupes symétriques | heures=2.5
@cours
**$GL_n(\mathbb K)$ et $SL_n(\mathbb K)$.** Les **transvections** engendrent $SL_n$ ; les transvections et les dilatations engendrent $GL_n$ (c'est le pivot de Gauss vu comme énoncé de groupes). Centre de $GL_n$ : les homothéties.

> **Ordre de $GL_n(\mathbb F_q)$.** $|GL_n(\mathbb F_q)|=(q^n-1)(q^n-q)\cdots(q^n-q^{n-1})$ : on choisit les colonnes une à une, chacune hors de l'espace engendré par les précédentes.

**Groupe orthogonal.** $O_n(\mathbb R)=\{A\mid{}^tAA=I_n\}$, compact ; $SO_n$ est connexe par arcs ; $O_n$ est engendré par les réflexions (Cartan-Dieudonné). $SO_2\simeq\mathbb U$ ; $SO_3$ : les rotations.

**Groupes d'isométries** : groupe diédral $D_n$ (isométries du polygone régulier, ordre $2n$), isométries du tétraèdre ($\simeq\mathfrak S_4$), rotations du cube ($\simeq\mathfrak S_4$).

@demo Ordre de $GL_n(\mathbb F_q)$
@enonce
Montrer que $|GL_n(\mathbb F_q)|=\prod_{k=0}^{n-1}(q^n-q^k)$.
@etape
Une matrice est inversible ssi ses colonnes forment une base de $\mathbb F_q^n$. On choisit les colonnes $C_1,\dots,C_n$ successivement.
@etape
$C_{k+1}$ doit être hors de $\operatorname{Vect}(C_1,\dots,C_k)$, qui a $q^k$ éléments (les $C_i$ étant libres) : $q^n-q^k$ choix.
@etape
Le produit des nombres de choix donne le résultat. Et $|SL_n(\mathbb F_q)|=|GL_n|/(q-1)$ (le déterminant est surjectif sur $\mathbb F_q^*$).

@q Quels éléments engendrent $SL_n(\mathbb K)$ ?
Les transvections.
@q Quel est le centre de $GL_n(\mathbb K)$ ?
Les homothéties $\lambda I_n$, $\lambda\ne0$.
@q Ordre du groupe diédral $D_n$ ?
$2n$ ($n$ rotations, $n$ réflexions).
@q À quel groupe est isomorphe le groupe des rotations du cube ?
$\mathfrak S_4$ (action sur les 4 grandes diagonales).

@video r2roQIRk0QY sous-groupes de GLn(C) (Maths*)
@video RSxWiXpFT5Y sous-groupes de GLn(Z) (Maths*)
@megy 6@2-3
@lb lecon:106
@lb lecon:108
@lb lecon:183
@lb dev:Générateurs de SL2
@lb dev:Automorphismes de Sn
@lb dev:Générateurs de GLn

@chapitre A6 | Anneaux, corps, polynômes : niveau agrégation | phase=2 | heures=12
@intro
Arithmétique dans les anneaux, extensions de corps, corps finis, polynômes irréductibles. Les vidéos d'Alpha Math Agreg suivent exactement ce programme.

@sous A6.1 | Anneaux euclidiens, principaux, factoriels | heures=3
@cours
**Hiérarchie** : euclidien $\Rightarrow$ principal $\Rightarrow$ factoriel $\Rightarrow$ intègre. $\mathbb Z$, $\mathbb K[X]$, $\mathbb Z[i]$ sont euclidiens ; $\mathbb Z[X]$ et $\mathbb K[X,Y]$ sont factoriels non principaux ; $\mathbb Z[i\sqrt5]$ n'est pas factoriel ($6=2\cdot3=(1+i\sqrt5)(1-i\sqrt5)$).

> **Anneau factoriel.** Tout élément non nul non inversible s'écrit de façon unique (à l'ordre et aux inversibles près) comme produit d'irréductibles. Dans un factoriel, irréductible $\iff$ premier ; pgcd et lemme de Gauss existent.

> **Théorème de Gauss (polynômes).** Si $A$ est factoriel, $A[X]$ l'est. Le **contenu** (pgcd des coefficients) est multiplicatif. Conséquence : un polynôme de $\mathbb Z[X]$ irréductible dans $\mathbb Z[X]$ et de degré $\ge1$ l'est dans $\mathbb Q[X]$.

**Entiers de Gauss.** $\mathbb Z[i]$ est euclidien pour la norme $N(a+ib)=a^2+b^2$. **Théorème des deux carrés** : un nombre premier impair $p$ est somme de deux carrés ssi $p\equiv1\ [4]$.

@demo $\mathbb Z[i]$ est euclidien
@enonce
Montrer que pour $a,b\in\mathbb Z[i]$, $b\ne0$, il existe $q,r\in\mathbb Z[i]$ avec $a=bq+r$ et $N(r)<N(b)$.
@etape
Dans $\mathbb C$, $\frac ab=x+iy$. On choisit $q=m+in$ avec $m,n$ entiers les plus proches de $x$ et $y$ : $|x-m|\le\frac12$, $|y-n|\le\frac12$.
@etape
Alors $\left|\frac ab-q\right|^2\le\frac14+\frac14=\frac12<1$. Posons $r=a-bq\in\mathbb Z[i]$ : $N(r)=|b|^2\left|\frac ab-q\right|^2<N(b)$.

@q Donner un anneau factoriel non principal.
$\mathbb Z[X]$ (l'idéal $(2,X)$ n'est pas principal).
@q Donner un anneau intègre non factoriel.
$\mathbb Z[i\sqrt5]$.
@q Quels nombres premiers sont somme de deux carrés ?
$2$ et ceux congrus à $1$ modulo $4$.
@q Qu'est-ce que le contenu d'un polynôme de $\mathbb Z[X]$ ?
Le pgcd de ses coefficients ; $c(PQ)=c(P)c(Q)$.

@video FVpOklwcKUA
@video 6uz96AgAAyg
@video DoD3IujSJ8E
@video XEJCuqG7UkE
@video hkJYwiaMPUs
@video ZTVrUWmxuNM nombres premiers congrus à 3 mod 4 (Maths*)

@sous A6.2 | Extensions de corps, corps de rupture et de décomposition | heures=3
@cours
Si $\mathbb K\subset\mathbb L$, $\mathbb L$ est un $\mathbb K$-espace vectoriel ; $[\mathbb L:\mathbb K]$ est son **degré**. **Base télescopique** : $[\mathbb M:\mathbb K]=[\mathbb M:\mathbb L][\mathbb L:\mathbb K]$.

> **Éléments algébriques.** $\alpha$ est algébrique sur $\mathbb K$ s'il annule un polynôme non nul de $\mathbb K[X]$. Son **polynôme minimal** $\pi_\alpha$ est irréductible, et $\mathbb K[\alpha]=\mathbb K(\alpha)\simeq\mathbb K[X]/(\pi_\alpha)$, de degré $\deg\pi_\alpha$.

Les éléments algébriques forment un corps ($\overline{\mathbb Q}$ pour $\mathbb Q\subset\mathbb C$) ; $\mathbb R$ est transcendant sur $\mathbb Q$ (dénombrabilité : $\overline{\mathbb Q}$ est dénombrable).

> **Corps de rupture, de décomposition.** Pour $P$ irréductible, $\mathbb K[X]/(P)$ est un corps où $P$ a une racine (rupture). Tout polynôme a un **corps de décomposition** (où il est scindé, engendré par ses racines), unique à isomorphisme près.

Constructions à la règle et au compas : un nombre constructible a un degré sur $\mathbb Q$ qui est une puissance de 2 (Wantzel) ; d'où l'impossibilité de la duplication du cube et de la trisection de l'angle.

@demo Le polynôme minimal est irréductible
@enonce
Soit $\alpha$ algébrique sur $\mathbb K$ et $\pi_\alpha$ son polynôme minimal (unitaire, générateur de l'idéal annulateur). Montrer qu'il est irréductible et que $[\mathbb K(\alpha):\mathbb K]=\deg\pi_\alpha$.
@etape
Si $\pi_\alpha=PQ$ avec $\deg P,\deg Q\ge1$, alors $P(\alpha)Q(\alpha)=0$ dans le corps $\mathbb L$, donc $P(\alpha)=0$ ou $Q(\alpha)=0$, avec un degré $<\deg\pi_\alpha$ : contradiction avec la minimalité.
@etape
$\mathbb K[X]\to\mathbb K[\alpha]$, $P\mapsto P(\alpha)$ est surjectif de noyau $(\pi_\alpha)$ : $\mathbb K[\alpha]\simeq\mathbb K[X]/(\pi_\alpha)$, qui est un corps (idéal engendré par un irréductible, donc maximal). Donc $\mathbb K[\alpha]=\mathbb K(\alpha)$.
@etape
Par division euclidienne, $1,\alpha,\dots,\alpha^{d-1}$ ($d=\deg\pi_\alpha$) engendrent $\mathbb K[\alpha]$ ; ils sont libres par minimalité. Le degré vaut $d$.

@q Énoncer le théorème de la base télescopique.
$[\mathbb M:\mathbb K]=[\mathbb M:\mathbb L]\,[\mathbb L:\mathbb K]$.
@q Quel est le degré de $\sqrt[3]2$ sur $\mathbb Q$ ?
3 ($X^3-2$ est irréductible par Eisenstein).
@q Pourquoi ne peut-on pas dupliquer le cube à la règle et au compas ?
$\sqrt[3]2$ est de degré 3, qui n'est pas une puissance de 2.
@q $\mathbb K[\alpha]$ est-il un corps ?
Oui si $\alpha$ est algébrique ; sinon $\mathbb K[\alpha]\simeq\mathbb K[X]$ n'en est pas un.

@video H5Y4iIMExg4
@video 1P4w0zwbZQ8
@video eCK05867suI
@video cc8DXD3kqxk
@video Pb77TcgCG_g
@lb annexe:Le polynôme minimal est irréductible
@lb lecon:141

@sous A6.3 | Corps finis | heures=3
@cours
> **Théorème.** Un corps fini a $q=p^n$ éléments, $p$ premier (sa caractéristique). Pour tout $q=p^n$, il existe un corps à $q$ éléments, unique à isomorphisme près : le corps de décomposition de $X^q-X$ sur $\mathbb F_p$. On le note $\mathbb F_q$.

Propriétés : $\mathbb F_q^*$ est cyclique d'ordre $q-1$ ; le **Frobenius** $x\mapsto x^p$ est un automorphisme ; $\mathbb F_{p^d}\subset\mathbb F_{p^n}$ ssi $d\mid n$ ; $X^{q}-X=\prod_{a\in\mathbb F_q}(X-a)$.

**Carrés.** Pour $q$ impair, il y a $\frac{q-1}2$ carrés dans $\mathbb F_q^*$ ; $-1$ est un carré ssi $q\equiv1\ [4]$. **Symbole de Legendre**, **loi de réciprocité quadratique** (développement classique).

**Irréductibles.** $X^{p^n}-X$ est le produit des irréductibles unitaires de $\mathbb F_p[X]$ de degré divisant $n$. On en déduit le nombre d'irréductibles de degré $n$ (formule de Möbius).

@demo Le groupe multiplicatif d'un corps fini est cyclique
@enonce
Montrer que $\mathbb F_q^*$ est cyclique.
@etape
Pour $d\mid q-1$, soit $N(d)$ le nombre d'éléments d'ordre $d$. Si $N(d)\ge1$, prenons $x$ d'ordre $d$ : les $d$ éléments de $\langle x\rangle$ sont racines de $X^d-1$, qui en a au plus $d$. Donc les éléments d'ordre $d$ sont dans $\langle x\rangle$ : il y en a $\varphi(d)$.
@etape
Ainsi $N(d)\le\varphi(d)$ pour tout $d$. Or $\sum_{d\mid q-1}N(d)=q-1=\sum_{d\mid q-1}\varphi(d)$ (identité classique, en comptant les éléments de $\mathbb Z/(q-1)$ selon leur ordre).
@etape
Donc $N(d)=\varphi(d)$ pour tout $d$ ; en particulier $N(q-1)=\varphi(q-1)\ge1$ : il existe un générateur.

@q Quels sont les cardinaux possibles d'un corps fini ?
Les puissances de nombres premiers $p^n$, $n\ge1$.
@q $\mathbb Z/4\mathbb Z$ est-il le corps à 4 éléments ?
Non : ce n'est même pas un corps ($\bar2^2=0$). $\mathbb F_4=\mathbb F_2[X]/(X^2+X+1)$.
@q Quand $-1$ est-il un carré dans $\mathbb F_p$ ($p$ impair) ?
Quand $p\equiv1\ [4]$.
@q Quand $\mathbb F_{p^d}$ est-il un sous-corps de $\mathbb F_{p^n}$ ?
Quand $d$ divise $n$.

@video Yg_MwFV7WDY
@lb lecon:123
@lb dev:Loi de réciprocité quadratique
@lb dev:Théorème de Fermat modulaire
@video IYV6E_u2AAU développement : réciprocité quadratique (Alpha Math Agreg)

@sous A6.4 | Irréductibilité, polynômes cyclotomiques | heures=3
@cours
**Critères d'irréductibilité sur $\mathbb Q$.**
- Degré 2 ou 3 : irréductible ssi pas de racine rationnelle (racines rationnelles $\frac pq$ : $p\mid a_0$, $q\mid a_n$).
- **Eisenstein** : si $p\mid a_i$ pour $i<n$, $p\nmid a_n$, $p^2\nmid a_0$, alors $P$ est irréductible sur $\mathbb Q$.
- **Réduction modulo $p$** : si $\bar P$ est irréductible dans $\mathbb F_p[X]$ avec $\deg\bar P=\deg P$, alors $P$ est irréductible sur $\mathbb Q$.

> **Polynômes cyclotomiques.** $\Phi_n=\prod_{\zeta\text{ racine primitive }n\text{-ième}}(X-\zeta)$, de degré $\varphi(n)$. $X^n-1=\prod_{d\mid n}\Phi_d$ ; $\Phi_n\in\mathbb Z[X]$ ; $\Phi_n$ est **irréductible** sur $\mathbb Q$.

$\Phi_p=1+X+\dots+X^{p-1}$ est irréductible (Eisenstein après $X\mapsto X+1$). Application : théorème de Dirichlet faible (infinité de premiers $\equiv1\ [n]$).

@demo Critère d'Eisenstein
@enonce
Soit $P=\sum a_iX^i\in\mathbb Z[X]$ de degré $n$, et $p$ premier avec $p\mid a_i$ ($i<n$), $p\nmid a_n$, $p^2\nmid a_0$. Montrer que $P$ n'est pas produit de deux polynômes de $\mathbb Z[X]$ de degrés $\ge1$.
@etape
Supposons $P=QR$ avec $Q=\sum b_iX^i$, $R=\sum c_jX^j$ de degrés $k,l\ge1$. Réduisons modulo $p$ : $\bar a_nX^n=\bar Q\bar R$ dans $\mathbb F_p[X]$, intègre et factoriel.
@etape
Donc $\bar Q=\bar b_kX^k$ et $\bar R=\bar c_lX^l$ (les facteurs de $X^n$ sont des monômes). En particulier $p\mid b_0$ et $p\mid c_0$ (car $k,l\ge1$).
@etape
Alors $p^2\mid b_0c_0=a_0$ : contradiction. Par le lemme de Gauss (contenu), l'irréductibilité dans $\mathbb Q[X]$ suit.

@q Énoncer le critère d'Eisenstein.
$p\mid a_i$ pour $i<n$, $p\nmid a_n$, $p^2\nmid a_0$ : $P$ est irréductible sur $\mathbb Q$.
@q Que vaut $\deg\Phi_n$ ? $\Phi_6$ ?
$\varphi(n)$ ; $\Phi_6=X^2-X+1$.
@q Comment montrer que $X^4+1$ est irréductible sur $\mathbb Q$ ?
Eisenstein appliqué à $(X+1)^4+1$ (c'est $\Phi_8$) ; pourtant il est réductible modulo tout $p$.
@q Quelles sont les racines rationnelles possibles de $2X^3-X+3$ ?
$\pm1,\pm3,\pm\frac12,\pm\frac32$.

@video M6oqD69EjuE
@video kjzSgVv6KgE racines de l'unité (Øljen)
@megy 13@3-5
@megy 5@2-3
@megy 7@2-4
@best P2:*
@lb lecon:126
@lb lecon:141
@lb dev:Irréductibilité des polynômes cyclotomiques
@lb dev:Primalité des nombres de Mersenne
@lb annexe:Lien entre irréductibles

@chapitre A7 | Formes quadratiques, espaces euclidiens, géométrie | phase=2 | heures=12
@intro
Formes bilinéaires et quadratiques, puis le cas euclidien (produit scalaire) : orthogonalité, théorème spectral, isométries. Leçons 158, 159, 160, 161, 170, 171, 181, 182, 191.

@sous A7.1 | Formes bilinéaires et quadratiques | heures=3
@cours
Une forme bilinéaire symétrique $b$ définit la forme quadratique $q(x)=b(x,x)$, et inversement ($b(x,y)=\frac12(q(x+y)-q(x)-q(y))$ en caractéristique $\ne2$). Matrice dans une base : $S$ symétrique, $q(X)={}^tXSX$ ; changement de base $S'={}^tPSP$ (**congruence**).

**Noyau, rang, isotropie.** $\ker b=\{x\mid\forall y,\ b(x,y)=0\}$ ; $q$ est non dégénérée si $\ker b=\{0\}$. Un vecteur isotrope vérifie $q(x)=0$ ; le cône isotrope contient le noyau, souvent strictement.

> **Réduction de Gauss.** Toute forme quadratique s'écrit comme combinaison linéaire de carrés de formes linéaires indépendantes ; il existe une base **$q$-orthogonale**.

> **Loi d'inertie de Sylvester.** Sur $\mathbb R$, dans toute base orthogonale, le nombre $s$ de coefficients $>0$ et le nombre $t$ de coefficients $<0$ sont les mêmes : $(s,t)$ est la **signature**. Sur $\mathbb C$, seul le rang compte.

Exemple : $q(x,y,z,t)=xy+yz+zt+tx=(x+z)(y+t)$, signature $(1,1)$ (compilation, énoncé 4.1).

@demo Loi d'inertie de Sylvester
@enonce
Soit $q$ réelle, et $(e_i)$, $(e'_i)$ deux bases orthogonales. On note $s$ (resp. $s'$) le nombre de $q(e_i)>0$ (resp. $q(e'_i)>0$). Montrer que $s=s'$.
@etape
Soit $F=\operatorname{Vect}(e_i\mid q(e_i)>0)$, de dimension $s$ : $q$ est définie positive sur $F$. Soit $G=\operatorname{Vect}(e'_i\mid q(e'_i)\le0)$, de dimension $n-s'$ : $q\le0$ sur $G$ (base orthogonale).
@etape
$F\cap G=\{0\}$ : un $x$ dans les deux vérifie $q(x)>0$ si $x\ne0$, et $q(x)\le0$.
@etape
Donc $s+(n-s')\le n$, soit $s\le s'$. Par symétrie $s'\le s$.

@q Comment change la matrice d'une forme bilinéaire par changement de base ?
$S'={}^tPSP$ (congruence, pas similitude).
@q Énoncer la loi d'inertie de Sylvester.
Pour une forme quadratique réelle, le nombre de carrés positifs et négatifs dans une décomposition de Gauss ne dépend pas de la décomposition.
@q Le cône isotrope est-il un sous-espace vectoriel ?
Non en général : pour $x^2-y^2$, c'est la réunion de deux droites.
@q Signature de $xy$ ?
$(1,1)$ : $xy=\frac14(x+y)^2-\frac14(x-y)^2$.

@video xtSkmMpt2Wc
@video Jw1gS07SZoc
@video xkI48AFzkQY
@video b-IvOwRKrHw
@video ulGXBddfUPA
@comp 4.1

@sous A7.2 | Espaces euclidiens, orthogonalité | heures=3
@cours
Un espace **euclidien** : un $\mathbb R$-espace de dimension finie muni d'un produit scalaire (forme bilinéaire symétrique **définie positive**). Cauchy-Schwarz : $|\langle x,y\rangle|\le\|x\|\|y\|$, égalité ssi colinéaires.

> **Gram-Schmidt.** De toute base $(e_i)$, on construit une base orthonormée $(f_i)$ telle que $\operatorname{Vect}(f_1,\dots,f_k)=\operatorname{Vect}(e_1,\dots,e_k)$ pour tout $k$. Version matricielle : **décomposition QR**, $A=QR$.

> **Projection orthogonale.** Si $F$ est de dimension finie, $E=F\oplus F^\perp$, et $p_F(x)=\sum\langle x,f_i\rangle f_i$ (base orthonormée de $F$). $p_F(x)$ est l'unique point de $F$ le plus proche de $x$ : $d(x,F)=\|x-p_F(x)\|$.

Applications : moindres carrés, distance à un sous-espace, matrices de Gram ($d(x,F)^2=\frac{G(f_1,\dots,f_k,x)}{G(f_1,\dots,f_k)}$), polynômes orthogonaux.

**Dualité.** En dimension finie, $x\mapsto\langle x,\cdot\rangle$ est un isomorphisme de $E$ sur $E^*$ (représentation des formes linéaires). Adjoint : $\langle u(x),y\rangle=\langle x,u^*(y)\rangle$, de matrice ${}^tA$ en base orthonormée.

@demo Caractérisation de la projection orthogonale
@enonce
Soit $F$ de dimension finie, $x\in E$ et $p=p_F(x)$. Montrer que $\|x-p\|<\|x-y\|$ pour tout $y\in F$, $y\ne p$.
@etape
$x-p\in F^\perp$ et $p-y\in F$. Pythagore : $\|x-y\|^2=\|(x-p)+(p-y)\|^2=\|x-p\|^2+\|p-y\|^2$.
@etape
Comme $y\ne p$, $\|p-y\|>0$, d'où l'inégalité stricte.

@q Que donne le procédé de Gram-Schmidt ?
Une base orthonormée qui engendre les mêmes drapeaux $\operatorname{Vect}(e_1,\dots,e_k)$.
@q Que vaut la projection orthogonale sur $F$ dans une base orthonormée $(f_i)$ de $F$ ?
$p_F(x)=\sum_i\langle x,f_i\rangle f_i$.
@q Cas d'égalité dans Cauchy-Schwarz ?
Vecteurs colinéaires.
@q Que vaut $(F^\perp)^\perp$ en dimension finie ?
$F$.

@video GCDtF8vMsz8
@video TeIZSCzyDjA Gram-Schmidt (Øljen)
@video sb8NopB7LAg projeté orthogonal (Øljen)
@video OL2e2pYInCE caractérisation des projections orthogonales (Øljen)
@video Bvexb3DjbTk
@video q0Ffof2iRFY droite des moindres carrés (Øljen)

@sous A7.3 | Théorème spectral, isométries, décomposition polaire | heures=3.5
@cours
> **Théorème spectral.** Tout endomorphisme **symétrique** ($u^*=u$) d'un espace euclidien est diagonalisable **en base orthonormée**. Matriciellement : $S\in\mathcal S_n(\mathbb R)\Rightarrow S=P\,D\,{}^tP$ avec $P\in O_n(\mathbb R)$.

Conséquences : $S$ est positive ($\langle Sx,x\rangle\ge0$) ssi ses valeurs propres sont $\ge0$ ; une forme quadratique peut être réduite dans une base orthonormée pour le produit scalaire ; quotient de Rayleigh $\lambda_{\min}\le\frac{\langle Sx,x\rangle}{\|x\|^2}\le\lambda_{\max}$.

> **Isométries.** $u\in O(E)$ ($\|u(x)\|=\|x\|$) $\iff u^*u=\mathrm{id}\iff$ l'image d'une base orthonormée est orthonormée. **Réduction** : base orthonormée où la matrice est diagonale par blocs, avec des $\pm1$ et des rotations $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$.

> **Décomposition polaire.** Toute $A\in GL_n(\mathbb R)$ s'écrit de façon unique $A=OS$ avec $O\in O_n$ et $S\in\mathcal S_n^{++}$. L'application est un homéomorphisme $GL_n\simeq O_n\times\mathcal S_n^{++}$.

@demo Le théorème spectral
@enonce
Montrer par récurrence que toute matrice symétrique réelle est diagonalisable en base orthonormée.
@etape
Les valeurs propres de $S$ (dans $\mathbb C$) sont réelles : si $SX=\lambda X$, $X\ne0$, alors ${}^t\bar XSX=\lambda\|X\|^2$, et ce nombre est réel (égal à son conjugué, $S$ étant réelle symétrique). Donc $\chi_S$ a une racine réelle $\lambda$ et un vecteur propre réel unitaire $e_1$.
@etape
$F=e_1^\perp$ est stable par $S$ : si $\langle x,e_1\rangle=0$, $\langle Sx,e_1\rangle=\langle x,Se_1\rangle=\lambda\langle x,e_1\rangle=0$.
@etape
L'endomorphisme induit sur $F$ est symétrique ; par récurrence, $F$ a une base orthonormée de vecteurs propres. On lui ajoute $e_1$.

@demo Existence de la décomposition polaire
@enonce
Soit $A\in GL_n(\mathbb R)$. Construire $O\in O_n$ et $S$ symétrique définie positive avec $A=OS$.
@etape
${}^tAA$ est symétrique définie positive (${}^tX{}^tAAX=\|AX\|^2>0$ si $X\ne0$). Par le théorème spectral, ${}^tAA=P\operatorname{diag}(\mu_i){}^tP$ avec $\mu_i>0$.
@etape
Posons $S=P\operatorname{diag}(\sqrt{\mu_i}){}^tP$, symétrique définie positive, avec $S^2={}^tAA$. Posons $O=AS^{-1}$.
@etape
${}^tOO=S^{-1}{}^tAAS^{-1}=S^{-1}S^2S^{-1}=I_n$ ($S$ symétrique). Donc $O\in O_n$ et $A=OS$.

@q Énoncer le théorème spectral.
Un endomorphisme symétrique d'un espace euclidien se diagonalise dans une base orthonormée.
@q Une matrice symétrique complexe est-elle diagonalisable ?
Non en général : $\begin{pmatrix}1&i\\i&-1\end{pmatrix}$ est nilpotente non nulle. Le bon analogue complexe concerne les matrices hermitiennes.
@q Énoncer la décomposition polaire.
$GL_n(\mathbb R)\ni A=OS$, de façon unique, $O$ orthogonale, $S$ symétrique définie positive.
@q Que dire des valeurs propres réelles d'une isométrie ?
Elles valent $\pm1$.

@video ubkTd64LRFA
@video Dm7Fq76g9ZA
@video RUXx7kwRAa4
@video EW6VrIIG3ro développement : décomposition polaire (Alpha Math Agreg)
@video yVqlsZwg4WE

@sous A7.4 | Géométrie affine et euclidienne, nombres complexes | heures=2.5
@cours
**Affine.** Barycentres, sous-espaces affines, applications affines (partie linéaire), convexité (enveloppe convexe, **théorème de Carathéodory** : en dimension $n$, un point de l'enveloppe convexe est barycentre de $n+1$ points).

**Isométries du plan.** Translations, rotations, réflexions, symétries glissées. Toute isométrie du plan est composée d'au plus trois réflexions. Avec les complexes : $z\mapsto az+b$ ($|a|=1$) déplacements, $z\mapsto a\bar z+b$ antidéplacements ; similitudes $z\mapsto az+b$, $a\ne0$.

**Complexes et géométrie.** Alignement et cocyclicité par birapport ; triangle équilatéral $a+jb+j^2c=0$ ; polygones réguliers et racines de l'unité ; constructibilité du pentagone régulier.

**Coniques.** Définitions par foyer-directrice, équations réduites, classification par la forme quadratique associée (signature).

> **Méthode.** Un problème de géométrie à l'oral se traite souvent par un choix de repère adapté, ou par les complexes, ou par un groupe d'isométries (leçon 183, « Utilisation des groupes en géométrie »).

@demo Un triangle est équilatéral direct ssi $a+jb+j^2c=0$
@enonce
Soient $a,b,c$ les affixes des sommets d'un triangle, $j=e^{2i\pi/3}$. Montrer que $abc$ est équilatéral direct si et seulement si $a+jb+j^2c=0$.
@etape
$abc$ est équilatéral direct ssi $c$ est l'image de $b$ par la rotation de centre $a$ et d'angle $\frac\pi3$ : $c-a=e^{i\pi/3}(b-a)$. Or $e^{i\pi/3}=-j^2$.
@etape
L'égalité s'écrit $c-a=-j^2(b-a)$, soit $c+j^2b-(1+j^2)a=0$. Comme $1+j+j^2=0$, $-(1+j^2)=j$ : $ja+j^2b+c=0$.
@etape
En multipliant par $j^2$ (et $j^3=1$) : $a+jb+j^2c=0$. Toutes les étapes sont des équivalences.

@q Énoncer le théorème de Carathéodory.
En dimension $n$, tout point de l'enveloppe convexe de $A$ est barycentre à coefficients positifs de $n+1$ points de $A$.
@q Quelle est la forme complexe d'un déplacement du plan ?
$z\mapsto az+b$ avec $|a|=1$.
@q Combien de réflexions faut-il au plus pour écrire une isométrie du plan ?
Trois.
@q Comment classer une conique d'équation $ax^2+2bxy+cy^2+\dots=0$ ?
Par le signe de $ac-b^2$ (signature de la partie quadratique) : ellipse, hyperbole, parabole (cas non dégénérés).

@video 3gwtYy5cDjQ
@video HdYhieu28EI
@video JdDVizQfL-U
@video BiurHuYSZOI
@megy 3@*
@megy 16@*
@best C2:*
@best P3:*
@lb lecon:170
@lb lecon:182
@lb lecon:159
@lb dev:Théorème de Carathéodory
@lb dev:Etude du groupe O(p, s)
@lb dev:Méthode de Gradient à pas optimal
