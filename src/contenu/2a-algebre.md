@chapitre A4 | Réduction des endomorphismes | phase=2 | heures=14
@intro
Le cœur de l'algèbre à l'agrégation (leçons 153, 155, 156, 157). Idée directrice : trouver une base où la matrice est la plus simple possible, grâce aux **polynômes d'endomorphismes**. Ici $E$ est un $\mathbb K$-espace de dimension finie $n$ et $u\in\mathcal L(E)$.

@sous A4.1 | Valeurs propres, polynôme caractéristique, diagonalisation | heures=4
@cours
Dans tout le chapitre, $E$ est un $\mathbb K$-espace vectoriel de dimension finie $n\ge1$ et $u\in\mathcal L(E)$.

> **Définition.** $\lambda\in\mathbb K$ est **valeur propre** de $u$ si $\exists x\in E\setminus\{0\},\ u(x)=\lambda x$, c'est-à-dire si $\ker(u-\lambda\,\mathrm{id}_E)\neq\{0\}$. Ce noyau est le **sous-espace propre** $E_\lambda(u)$ ; ses vecteurs non nuls sont les **vecteurs propres**. Le **spectre** $\operatorname{Sp}(u)$ est l'ensemble des valeurs propres.

> **En clair.** Un vecteur propre est une direction que $u$ ne fait pas tourner : il est seulement étiré (ou retourné, ou écrasé) d'un facteur $\lambda$. Réduire $u$, c'est chercher assez de ces directions pour décrire $u$ entièrement.

> **Définition et proposition (polynôme caractéristique).** $\chi_u(X)=\det(X\,\mathrm{id}_E-u)$. C'est un polynôme unitaire de degré $n$,
> $$\chi_u=X^n-\operatorname{tr}(u)\,X^{n-1}+\dots+(-1)^n\det u,$$
> et $\forall\lambda\in\mathbb K,\ \lambda\in\operatorname{Sp}(u)\iff\chi_u(\lambda)=0$. On note $m_\lambda$ la multiplicité de $\lambda$ comme racine de $\chi_u$.

> **Proposition.** (i) Si $\lambda_1,\dots,\lambda_k$ sont des valeurs propres deux à deux distinctes, les sous-espaces $E_{\lambda_1},\dots,E_{\lambda_k}$ sont en somme directe. (ii) $\forall\lambda\in\operatorname{Sp}(u),\ 1\le\dim E_\lambda\le m_\lambda$.

> **Théorème (diagonalisation).** Les assertions suivantes sont équivalentes :
> 1. $u$ est **diagonalisable** : il existe une base de $E$ formée de vecteurs propres de $u$ ;
> 2. $E=\bigoplus_{\lambda\in\operatorname{Sp}(u)}E_\lambda$ ;
> 3. $\sum_{\lambda\in\operatorname{Sp}(u)}\dim E_\lambda=n$ ;
> 4. $\chi_u$ est scindé sur $\mathbb K$ et $\forall\lambda\in\operatorname{Sp}(u),\ \dim E_\lambda=m_\lambda$ ;
> 5. il existe $P\in\mathbb K[X]$ **scindé à racines simples** tel que $P(u)=0$.

> **En clair.** Diagonalisable, c'est « il y a assez de directions propres pour faire une base ». Dans cette base, $u$ agit coordonnée par coordonnée : multiplier par $\lambda_1$ la première, par $\lambda_2$ la deuxième, etc. Les puissances, les exponentielles et les suites récurrentes deviennent alors immédiates.

> **Corollaire.** Si $\chi_u$ est scindé à racines simples, $u$ est diagonalisable. La réciproque est fausse : $\mathrm{id}_E$.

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

@bib algebrelineaire/reduction | Valeurs propres
@bib algebrelineaire/reduction | Diagonalisation
@bib algebrelineaire/reduction | Application
@bib algebrelineaire/reductiontheorie | Valeurs propres
@bib algebrelineaire/reductiontheorie | Diagonalisation

@lire bib mathspe/cours/reduction.html | Réduction des endomorphismes
@lire bib mathspe/cours/alglin.html | Compléments d’algèbre linéaire

@sous A4.2 | Polynômes d'endomorphismes, Cayley-Hamilton | heures=4
@cours
> **Définition.** Pour $P=\sum_{k=0}^da_kX^k\in\mathbb K[X]$, $P(u)=\sum_{k=0}^da_ku^k$ (avec $u^0=\mathrm{id}_E$). L'application $\Phi_u:P\mapsto P(u)$ est un morphisme d'algèbres de $\mathbb K[X]$ dans $\mathcal L(E)$.

> **Définition et proposition (polynôme minimal).** $\ker\Phi_u=\{P\in\mathbb K[X]\ :\ P(u)=0\}$ est un idéal de $\mathbb K[X]$, non nul car $\dim\mathcal L(E)=n^2<+\infty$. Il existe donc un unique polynôme unitaire $\pi_u$ tel que $\forall P\in\mathbb K[X],\ P(u)=0\iff\pi_u\mid P$.

> **En clair.** Les polynômes qui annulent $u$ sont exactement les multiples d'un seul d'entre eux, le plus petit. Ses racines sont exactement les valeurs propres de $u$ (dans $\mathbb K$).

> **Théorème (lemme des noyaux).** Si $P=P_1\cdots P_k$ avec $P_1,\dots,P_k\in\mathbb K[X]$ premiers entre eux deux à deux, alors
> $$\ker P(u)=\ker P_1(u)\oplus\dots\oplus\ker P_k(u),$$
> et les projecteurs associés à cette décomposition sont des polynômes en $u$.

> **En clair.** Factoriser un polynôme annulateur en morceaux sans facteur commun découpe l'espace en morceaux stables par $u$. La preuve tient dans Bézout : $1=\sum U_iQ_i$ donne directement les projecteurs.

> **Théorème (Cayley-Hamilton).** $\chi_u(u)=0$. Par conséquent $\pi_u\mid\chi_u$, et $\pi_u$ et $\chi_u$ ont les mêmes racines dans $\mathbb K$.

> **Théorème.** $u$ est diagonalisable $\iff\pi_u$ est scindé à racines simples sur $\mathbb K$. Si $u$ est diagonalisable et $F$ est un sous-espace stable par $u$, alors l'endomorphisme induit $u_{|F}$ est diagonalisable.

> **Proposition (commutation).** Si $u\circ v=v\circ u$, tout sous-espace propre de $u$ (et plus généralement tout $\ker P(u)$) est stable par $v$. Si de plus $u$ et $v$ sont diagonalisables, il existe une base de vecteurs propres communs.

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

@bib algebrelineaire/polynomeendomorphisme

@lire bib mathspe/cours/polynomeendomorphisme.html | Polynômes d’endomorphismes

@sous A4.3 | Trigonalisation, nilpotents, Dunford, Jordan | heures=4
@cours
> **Définition.** $u$ est **trigonalisable** s'il existe une base de $E$ dans laquelle la matrice de $u$ est triangulaire supérieure.

> **Théorème.** $u$ est trigonalisable $\iff\chi_u$ est scindé sur $\mathbb K$. En particulier, si $\mathbb K=\mathbb C$, tout endomorphisme est trigonalisable.

> **En clair.** Trigonaliser, c'est trouver une suite de sous-espaces stables emboîtés $F_1\subset F_2\subset\dots\subset F_n=E$ avec $\dim F_k=k$ (un « drapeau »). Les valeurs propres apparaissent sur la diagonale, avec leurs multiplicités.

> **Définition et proposition (nilpotents).** $u$ est **nilpotent** si $\exists p\ge1,\ u^p=0$ ; son **indice** est le plus petit tel $p$, et il vérifie $p\le n$. On a : $u$ nilpotent $\iff\chi_u=X^n$. Si $\mathbb K=\mathbb C$ : $u$ nilpotent $\iff\operatorname{Sp}(u)=\{0\}\iff\forall k\in[\![1,n]\!],\ \operatorname{tr}(u^k)=0$.

> **Théorème (décomposition de Dunford).** Si $\chi_u$ est scindé, il existe un unique couple $(d,\nu)\in\mathcal L(E)^2$ tel que
> $$u=d+\nu,\qquad d\text{ diagonalisable},\qquad \nu\text{ nilpotent},\qquad d\circ\nu=\nu\circ d.$$
> De plus, $d$ et $\nu$ sont des polynômes en $u$.

> **En clair.** Tout endomorphisme (à polynôme caractéristique scindé) est une partie « diagonale » plus une petite perturbation nilpotente, et les deux n'interfèrent pas. Construction : si $\chi_u=\prod_{i=1}^r(X-\lambda_i)^{m_i}$, le lemme des noyaux donne $E=\bigoplus_i\ker(u-\lambda_i\mathrm{id})^{m_i}$ (sous-espaces **caractéristiques**), et $d$ vaut $\lambda_i\,\mathrm{id}$ sur le $i$-ème.

> **Théorème (réduction de Jordan).** Si $\chi_u$ est scindé, il existe une base de $E$ dans laquelle la matrice de $u$ est diagonale par blocs, chaque bloc étant de la forme
> $$J_k(\lambda)=\begin{pmatrix}\lambda&1&&\\&\ddots&\ddots&\\&&\ddots&1\\&&&\lambda\end{pmatrix}\in\mathcal M_k(\mathbb K).$$
> Pour chaque $\lambda$, le nombre de blocs de taille $\ge j$ vaut $\dim\ker(u-\lambda)^j-\dim\ker(u-\lambda)^{j-1}$ ; la réduite est donc unique à l'ordre des blocs près.

> **En clair.** C'est la forme la plus simple possible quand on ne peut pas diagonaliser. Deux matrices à polynôme caractéristique scindé sont semblables si et seulement si elles ont la même réduite de Jordan.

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

@bib algebrelineaire/reduction | Trigonalisation
@bib algebrelineaire/reductiontheorie | Autres réductions
@bib algebrelineaire/reductiontheorie | nilpotents

@lire bib mathspe/cours/reduction.html | Réduction des endomorphismes
@lire bib mathspe/cours/alglin.html | Compléments d’algèbre linéaire

@sous A4.4 | Exponentielle de matrices, topologie de $\mathcal M_n$ | heures=2
@cours
Soit $\|\cdot\|$ une norme d'algèbre sur $\mathcal M_n(\mathbb K)$ ($\|AB\|\le\|A\|\|B\|$).

> **Définition et proposition.** Pour $A\in\mathcal M_n(\mathbb K)$, la série $\sum_{k\ge0}\frac{A^k}{k!}$ converge absolument ; sa somme est $\exp(A)=e^A$. De plus :
> - si $AB=BA$, alors $e^{A+B}=e^Ae^B$ ; en particulier $e^A\in GL_n(\mathbb K)$ et $(e^A)^{-1}=e^{-A}$ ;
> - $\forall P\in GL_n(\mathbb K),\ e^{P^{-1}AP}=P^{-1}e^AP$ ;
> - $\det(e^A)=e^{\operatorname{tr}A}$ ;
> - $e^A$ est un polynôme en $A$.

> **En clair.** On définit l'exponentielle d'une matrice par la même série que pour un nombre. La formule $e^{A+B}=e^Ae^B$ exige que $A$ et $B$ commutent : sinon, elle est fausse en général.

> **Théorème (systèmes différentiels).** Pour $A\in\mathcal M_n(\mathbb K)$ et $X_0\in\mathbb K^n$, l'unique solution $X:\mathbb R\to\mathbb K^n$ de $X'=AX$, $X(0)=X_0$ est $X(t)=e^{tA}X_0$. Si $A=D+N$ est la décomposition de Dunford, $e^{tA}=e^{tD}\sum_{k=0}^{n-1}\frac{t^kN^k}{k!}$.

> **Théorème (topologie de $\mathcal M_n$).** $GL_n(\mathbb K)$ est un ouvert dense de $\mathcal M_n(\mathbb K)$. L'ensemble des matrices diagonalisables est dense dans $\mathcal M_n(\mathbb C)$, mais pas dans $\mathcal M_n(\mathbb R)$ (pour $n\ge2$).

> **En clair.** Une propriété **continue** en $A$ et vraie sur une partie dense est vraie partout. Exemples : $\chi_{AB}=\chi_{BA}$ (vrai si $A$ est inversible, puis par densité), Cayley-Hamilton sur $\mathbb C$ (évident pour une matrice diagonalisable).

> **Théorème.** $\exp:\mathcal M_n(\mathbb C)\to GL_n(\mathbb C)$ est surjective. $\exp(\mathcal M_n(\mathbb R))=\{B^2\ :\ B\in GL_n(\mathbb R)\}$.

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

@bib analyse/topologie/serievect | exponentielle
@bib analyse/equadiff/systemediff | Exponentielle
@bib analyse/topologie/evndimensionfinie | matrices

@chapitre A5 | Groupes : quotients, actions, groupes classiques | phase=2 | heures=12
@intro
Le langage des **actions de groupe** unifie dénombrement, géométrie et algèbre (leçons 101, 103, 104, 105, 106, 108). On suppose acquis A2.

@sous A5.1 | Sous-groupes distingués et quotients | heures=3
@cours
> **Définition.** Un sous-groupe $H$ de $G$ est **distingué**, noté $H\lhd G$, si $\forall g\in G,\ gHg^{-1}=H$ (il suffit de $\forall g\in G,\ \forall h\in H,\ ghg^{-1}\in H$).

> **Théorème (groupe quotient).** Si $H\lhd G$, la relation $g\sim g'\iff g^{-1}g'\in H$ a pour classes les $gH$, et la loi $gH\cdot g'H=gg'H$ est bien définie ; elle fait de $G/H$ un groupe, et $\pi:g\mapsto gH$ est un morphisme surjectif de noyau $H$.

> **En clair.** Quotienter par $H$, c'est décider que les éléments de $H$ « valent $e$ » et calculer modulo eux. Il faut que $H$ soit distingué pour que le produit des classes ne dépende pas des représentants : c'est exactement la condition $gHg^{-1}=H$. Exemples : tout sous-groupe d'un groupe abélien, tout noyau de morphisme, tout sous-groupe d'indice $2$, $SL_n(\mathbb K)\lhd GL_n(\mathbb K)$, $\mathfrak A_n\lhd\mathfrak S_n$.

> **Théorème (premier théorème d'isomorphisme).** Si $f:G\to G'$ est un morphisme de groupes, alors $\ker f\lhd G$ et $\bar f:G/\ker f\to\operatorname{Im}f$, $g\ker f\mapsto f(g)$, est un isomorphisme.

> **En clair.** L'image d'un morphisme, c'est le groupe de départ dans lequel on a identifié ce que le morphisme ne distingue pas. Exemples : $GL_n(\mathbb K)/SL_n(\mathbb K)\simeq\mathbb K^*$ (par $\det$), $\mathbb R/\mathbb Z\simeq\mathbb U$ (par $t\mapsto e^{2i\pi t}$), $\mathbb Z/n\mathbb Z\simeq\mathbb U_n$.

> **Proposition (propriété universelle).** Soient $H\lhd G$ et $f:G\to G'$ un morphisme. Il existe un morphisme $\tilde f:G/H\to G'$ tel que $\tilde f\circ\pi=f$ si et seulement si $H\subset\ker f$ ; il est alors unique.

> **Théorème.** Pour $n\ge5$, $\mathfrak A_n$ est **simple** : ses seuls sous-groupes distingués sont $\{\mathrm{id}\}$ et $\mathfrak A_n$. Les sous-groupes distingués de $\mathfrak S_n$ ($n\ge5$) sont $\{\mathrm{id}\}$, $\mathfrak A_n$ et $\mathfrak S_n$.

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

@bib algebre/groupe2 | normaux

@lire bib mathspe/cours/groupe.html | Groupes

@sous A5.2 | Actions de groupes, formule des classes | heures=4
@cours
> **Définition.** Une **action** du groupe $G$ sur l'ensemble $X$ est une application $G\times X\to X$, $(g,x)\mapsto g\cdot x$, telle que $\forall x\in X,\ e\cdot x=x$ et $\forall(g,h,x),\ g\cdot(h\cdot x)=(gh)\cdot x$. De façon équivalente, c'est un morphisme $G\to\mathfrak S(X)$. Pour $x\in X$ :
> - l'**orbite** de $x$ est $\mathcal O_x=\{g\cdot x\ :\ g\in G\}$ ;
> - le **stabilisateur** de $x$ est $G_x=\{g\in G\ :\ g\cdot x=x\}$, sous-groupe de $G$.

> **En clair.** Un groupe agit sur un ensemble quand chaque élément du groupe déplace les points de l'ensemble, de façon compatible avec la loi. L'orbite de $x$ : tous les endroits où l'on peut envoyer $x$. Le stabilisateur : les éléments qui laissent $x$ en place.

> **Théorème (orbite-stabilisateur).** Pour tout $x\in X$, l'application $G/G_x\to\mathcal O_x$, $gG_x\mapsto g\cdot x$ est bien définie et bijective. Si $G$ est fini : $|\mathcal O_x|=[G:G_x]=\dfrac{|G|}{|G_x|}$.

> **Théorème (formule des classes).** Les orbites forment une partition de $X$. Si $X$ et $G$ sont finis et $x_1,\dots,x_r$ sont des représentants des orbites : $|X|=\sum_{i=1}^r\dfrac{|G|}{|G_{x_i}|}$.

> **Théorème (Burnside).** Si $G$ et $X$ sont finis, le nombre d'orbites vaut $\dfrac1{|G|}\sum_{g\in G}|\operatorname{Fix}(g)|$, où $\operatorname{Fix}(g)=\{x\in X:g\cdot x=x\}$.

> **En clair.** Grosse orbite $\iff$ petit stabilisateur : un point très symétrique a peu d'images distinctes. Ces formules transforment des questions de structure en questions de **divisibilité**. Exemples : le centre d'un $p$-groupe non trivial est non trivial (action par conjugaison) ; un groupe d'ordre $p^2$ est abélien ; Burnside compte les colliers à rotation près.

> **Exemples d'actions.** Par translation à gauche (d'où Cayley : tout groupe fini d'ordre $n$ s'injecte dans $\mathfrak S_n$) ; par conjugaison $g\cdot x=gxg^{-1}$ (orbites : classes de conjugaison ; stabilisateurs : centralisateurs) ; sur les sous-groupes par conjugaison ; $GL_n(\mathbb K)$ sur les bases, les droites, les sous-espaces ; isométries d'un polyèdre sur ses sommets, arêtes, faces.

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

@bib algebre/groupe2 | opérant

@sous A5.3 | Sylow, groupes abéliens finis | heures=2.5
@cours
> **Théorème (Sylow).** Soient $G$ un groupe fini, $p$ premier, $|G|=p^\alpha m$ avec $\alpha\ge1$ et $p\nmid m$. Un **$p$-Sylow** est un sous-groupe d'ordre $p^\alpha$. Alors :
> 1. $G$ possède au moins un $p$-Sylow ;
> 2. deux $p$-Sylow sont conjugués, et tout sous-groupe d'ordre une puissance de $p$ est contenu dans un $p$-Sylow ;
> 3. le nombre $n_p$ de $p$-Sylow vérifie $n_p\mid m$ et $n_p\equiv1\pmod p$.

> **En clair.** Lagrange dit seulement que l'ordre d'un sous-groupe divise $|G|$ ; Sylow donne une réciproque partielle pour la plus grande puissance de $p$. Si $n_p=1$, le $p$-Sylow est distingué (il est seul dans sa classe de conjugaison). Exemple : un groupe d'ordre $15$ a $n_3=n_5=1$, donc est cyclique.

> **Corollaire (Cauchy).** Si $p$ est premier et $p\mid|G|$, $G$ contient un élément d'ordre $p$.

> **Théorème (structure des groupes abéliens finis).** Si $G$ est abélien fini, il existe un unique $r\ge0$ et une unique suite d'entiers $d_1,\dots,d_r\ge2$ avec $d_1\mid d_2\mid\dots\mid d_r$ tels que
> $$G\simeq\mathbb Z/d_1\mathbb Z\times\mathbb Z/d_2\mathbb Z\times\dots\times\mathbb Z/d_r\mathbb Z.$$

> **En clair.** Tous les groupes abéliens finis sont fabriqués avec des groupes cycliques. $d_r$ est l'**exposant** (le ppcm des ordres) : $\mathbb Z/2\times\mathbb Z/4$ (exposant $4$) n'est pas isomorphe à $\mathbb Z/8$ (exposant $8$).

> **Théorème.** Si $\mathbb K$ est un corps, tout sous-groupe fini de $(\mathbb K^*,\times)$ est cyclique. En particulier $\mathbb F_q^*$ est cyclique d'ordre $q-1$.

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

@bib algebre/groupe2 | Sylow

@sous A5.4 | Groupes de matrices et groupes symétriques | heures=2.5
@cours
> **Théorème (générateurs de $GL_n$ et $SL_n$).** Pour $i\neq j$ et $\lambda\in\mathbb K$, la **transvection** $T_{ij}(\lambda)=I_n+\lambda E_{ij}$ ; pour $\mu\in\mathbb K^*$, la **dilatation** $D_n(\mu)=\operatorname{diag}(1,\dots,1,\mu)$. Alors les transvections engendrent $SL_n(\mathbb K)$, et les transvections et dilatations engendrent $GL_n(\mathbb K)$. Le centre de $GL_n(\mathbb K)$ est $\{\lambda I_n:\lambda\in\mathbb K^*\}$.

> **En clair.** C'est le pivot de Gauss reformulé : chaque opération élémentaire sur les lignes est une multiplication par une transvection ou une dilatation, et le pivot ramène toute matrice inversible à l'identité.

> **Proposition.** Pour $q$ une puissance d'un nombre premier,
> $$|GL_n(\mathbb F_q)|=\prod_{k=0}^{n-1}(q^n-q^k),\qquad |SL_n(\mathbb F_q)|=\frac{|GL_n(\mathbb F_q)|}{q-1}.$$

> **En clair.** On choisit les colonnes une par une : la $(k+1)$-ième doit éviter l'espace engendré par les $k$ précédentes, qui a $q^k$ éléments.

> **Proposition (groupe orthogonal).** $O_n(\mathbb R)=\{A\in\mathcal M_n(\mathbb R):{}^t\!AA=I_n\}$ est un compact de $\mathcal M_n(\mathbb R)$ ; $SO_n(\mathbb R)=O_n(\mathbb R)\cap SL_n(\mathbb R)$ est connexe par arcs, et $O_n(\mathbb R)$ a deux composantes connexes. Tout élément de $O_n(\mathbb R)$ est produit d'au plus $n$ réflexions (Cartan-Dieudonné). $SO_2(\mathbb R)\simeq\mathbb U$.

> **Proposition (groupes d'isométries).** Le groupe diédral $D_n$ des isométries d'un polygone régulier à $n$ côtés est d'ordre $2n$. Le groupe des isométries du tétraèdre régulier et le groupe des rotations du cube sont isomorphes à $\mathfrak S_4$.

> **En clair.** Pour identifier un groupe de symétries, on le fait agir sur un ensemble fini bien choisi (les sommets du tétraèdre, les quatre grandes diagonales du cube) et on regarde le morphisme vers $\mathfrak S_k$ obtenu.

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
Dans ce sous-chapitre, $A$ est un anneau intègre.

> **Définition.** $a\in A$ non nul et non inversible est **irréductible** si $a=bc\Rightarrow(b\in A^\times\text{ ou }c\in A^\times)$ ; il est **premier** si $a\mid bc\Rightarrow(a\mid b\text{ ou }a\mid c)$. $A$ est **euclidien** s'il existe $N:A\setminus\{0\}\to\mathbb N$ telle que $\forall(a,b)\in A\times(A\setminus\{0\}),\ \exists(q,r)\in A^2,\ a=bq+r$ avec $r=0$ ou $N(r)<N(b)$. $A$ est **factoriel** si tout élément non nul non inversible est produit d'irréductibles, de façon unique à l'ordre et aux inversibles près.

> **Théorème.** Euclidien $\Rightarrow$ principal $\Rightarrow$ factoriel. Dans un anneau factoriel : irréductible $\iff$ premier, deux éléments ont un pgcd, et le lemme de Gauss est vrai.

> **En clair.** Ces trois notions disent, de plus en plus faiblement, que l'arithmétique de $A$ ressemble à celle de $\mathbb Z$. $\mathbb Z$, $\mathbb K[X]$, $\mathbb Z[i]$ sont euclidiens ; $\mathbb Z[X]$ et $\mathbb K[X,Y]$ sont factoriels non principaux ; $\mathbb Z[i\sqrt5]$ n'est pas factoriel : $6=2\cdot3=(1+i\sqrt5)(1-i\sqrt5)$, quatre irréductibles.

> **Théorème (Gauss).** Si $A$ est factoriel, $A[X]$ est factoriel. Le **contenu** $c(P)$ (pgcd des coefficients) vérifie $c(PQ)=c(P)c(Q)$ à un inversible près. Conséquence : un polynôme de $\mathbb Z[X]$ de degré $\ge1$, de contenu $1$, irréductible dans $\mathbb Z[X]$, est irréductible dans $\mathbb Q[X]$.

> **Théorème (deux carrés).** $\mathbb Z[i]$ est euclidien pour $N(a+ib)=a^2+b^2$. Un nombre premier $p$ impair est somme de deux carrés d'entiers $\iff p\equiv1\pmod4$.

> **En clair.** $p=a^2+b^2=(a+ib)(a-ib)$ : $p$ est somme de deux carrés exactement quand il cesse d'être irréductible dans $\mathbb Z[i]$. L'anneau des entiers de Gauss transforme une question d'arithmétique en une question de factorisation.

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

@bib algebre/anneaux | principaux
@bib algebre/anneaux | Arithmétique des anneaux
@bib algebre/polynome2

@lire bib mathspe/cours/anneau.html | Anneaux et arithmétique

@sous A6.2 | Extensions de corps, corps de rupture et de décomposition | heures=3
@cours
Soit $\mathbb K\subset\mathbb L$ une extension de corps.

> **Définition et théorème (degré).** $\mathbb L$ est un $\mathbb K$-espace vectoriel ; son degré est $[\mathbb L:\mathbb K]=\dim_{\mathbb K}\mathbb L\in\mathbb N^*\cup\{\infty\}$. Si $\mathbb K\subset\mathbb L\subset\mathbb M$ : $[\mathbb M:\mathbb K]=[\mathbb M:\mathbb L]\,[\mathbb L:\mathbb K]$ (base télescopique).

> **Définition et théorème (éléments algébriques).** $\alpha\in\mathbb L$ est **algébrique** sur $\mathbb K$ si $\exists P\in\mathbb K[X]\setminus\{0\},\ P(\alpha)=0$. L'idéal $\{P\in\mathbb K[X]:P(\alpha)=0\}$ est alors engendré par un unique polynôme unitaire $\pi_\alpha$, **irréductible**, et
> $$\mathbb K[\alpha]=\mathbb K(\alpha)\simeq\mathbb K[X]/(\pi_\alpha),\qquad[\mathbb K(\alpha):\mathbb K]=\deg\pi_\alpha.$$

> **En clair.** Adjoindre $\sqrt2$ à $\mathbb Q$, c'est calculer avec des nombres $a+b\sqrt2$ en utilisant la seule règle $(\sqrt2)^2=2$ : c'est exactement calculer dans $\mathbb Q[X]$ modulo $X^2-2$. Le degré compte les « coordonnées » nécessaires.

> **Proposition.** Les éléments de $\mathbb L$ algébriques sur $\mathbb K$ forment un sous-corps. Les nombres complexes algébriques sur $\mathbb Q$ forment un corps $\overline{\mathbb Q}$ dénombrable ; donc $\mathbb C\setminus\overline{\mathbb Q}$ est non vide (il existe des nombres transcendants).

> **Théorème (corps de rupture, de décomposition).** Si $P\in\mathbb K[X]$ est irréductible, $\mathbb K[X]/(P)$ est un corps de degré $\deg P$ sur $\mathbb K$ dans lequel $\bar X$ est une racine de $P$ (corps de rupture). Tout $P\in\mathbb K[X]$ non constant admet un **corps de décomposition** (extension où $P$ est scindé, engendrée par ses racines), unique à $\mathbb K$-isomorphisme près.

> **Théorème (Wantzel).** Si $x\in\mathbb R$ est constructible à la règle et au compas à partir de $\{0,1\}$, alors $[\mathbb Q(x):\mathbb Q]$ est une puissance de $2$. Donc $\sqrt[3]2$ n'est pas constructible (duplication du cube), et l'angle $\frac\pi3$ n'est pas trisectable.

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

@bib algebre/corps | Extension
@bib algebre/corps | algébriques
@bib algebre/corps | algébriquement clos

@sous A6.3 | Corps finis | heures=3
@cours
> **Théorème (classification).** Si $\mathbb F$ est un corps fini, sa caractéristique est un nombre premier $p$ et $|\mathbb F|=p^n$ avec $n=[\mathbb F:\mathbb F_p]$. Réciproquement, pour tout $p$ premier et tout $n\ge1$, il existe un corps à $q=p^n$ éléments, unique à isomorphisme près : le corps de décomposition de $X^q-X$ sur $\mathbb F_p$, noté $\mathbb F_q$.

> **En clair.** Un corps fini est un espace vectoriel de dimension $n$ sur son sous-corps premier $\mathbb F_p$ : il a donc $p^n$ éléments. Et ses éléments sont exactement les racines de $X^q-X$.

> **Proposition.** Dans $\mathbb F_q$ ($q=p^n$) :
> - $X^q-X=\prod_{a\in\mathbb F_q}(X-a)$ ;
> - $\mathbb F_q^*$ est cyclique d'ordre $q-1$ ;
> - le **Frobenius** $\operatorname{Fr}:x\mapsto x^p$ est un automorphisme de corps, et $\operatorname{Fr}^n=\mathrm{id}$ ;
> - $\mathbb F_{p^d}$ s'identifie à un sous-corps de $\mathbb F_{p^n}$ $\iff d\mid n$.

> **Proposition (carrés).** Si $q$ est impair, $\mathbb F_q^*$ contient exactement $\frac{q-1}2$ carrés, et $x\in\mathbb F_q^*$ est un carré $\iff x^{\frac{q-1}2}=1$ (critère d'Euler). En particulier $-1$ est un carré dans $\mathbb F_q$ $\iff q\equiv1\pmod4$.

> **En clair.** $x\mapsto x^2$ est un morphisme de $\mathbb F_q^*$ de noyau $\{\pm1\}$ : son image a la moitié des éléments. C'est le point de départ du symbole de Legendre et de la loi de réciprocité quadratique.

> **Théorème.** Dans $\mathbb F_p[X]$, $X^{p^n}-X$ est le produit de tous les polynômes irréductibles unitaires de degré divisant $n$. En notant $I_d$ le nombre d'irréductibles unitaires de degré $d$ : $p^n=\sum_{d\mid n}d\,I_d$, d'où $I_n=\frac1n\sum_{d\mid n}\mu(d)\,p^{n/d}$ (inversion de Möbius) ; en particulier $I_n\ge1$.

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
> **Proposition (racines rationnelles).** Si $P=\sum_{k=0}^na_kX^k\in\mathbb Z[X]$, $a_n\neq0$, et $\frac rs$ ($r\wedge s=1$) est une racine de $P$, alors $r\mid a_0$ et $s\mid a_n$. Un polynôme de degré $2$ ou $3$ de $\mathbb Q[X]$ est irréductible sur $\mathbb Q$ $\iff$ il n'a pas de racine dans $\mathbb Q$.

> **Théorème (critère d'Eisenstein).** Soit $P=\sum_{k=0}^na_kX^k\in\mathbb Z[X]$ et $p$ premier tels que $\forall k<n,\ p\mid a_k$, $p\nmid a_n$ et $p^2\nmid a_0$. Alors $P$ est irréductible dans $\mathbb Q[X]$.

> **Théorème (réduction modulo $p$).** Soit $P\in\mathbb Z[X]$ et $p$ premier avec $p\nmid a_n$. Si la réduction $\bar P\in\mathbb F_p[X]$ est irréductible, alors $P$ est irréductible dans $\mathbb Q[X]$.

> **En clair.** Une factorisation sur $\mathbb Q$ donnerait (Gauss) une factorisation sur $\mathbb Z$, puis, en réduisant, une factorisation modulo $p$ avec les mêmes degrés. On montre donc l'irréductibilité en exhibant un nombre premier où toute factorisation est impossible.

> **Définition et théorème (polynômes cyclotomiques).** Pour $n\ge1$, $\Phi_n=\prod_{\zeta\in\mathbb U_n^*}(X-\zeta)$, où $\mathbb U_n^*$ est l'ensemble des racines primitives $n$-ièmes de l'unité. Alors :
> $$\deg\Phi_n=\varphi(n),\qquad X^n-1=\prod_{d\mid n}\Phi_d,\qquad \Phi_n\in\mathbb Z[X],\qquad \Phi_n\text{ est irréductible dans }\mathbb Q[X].$$

> **En clair.** On range les racines $n$-ièmes de l'unité selon leur ordre exact $d$ : celles d'ordre $d$ sont les racines de $\Phi_d$. La relation $X^n-1=\prod_{d\mid n}\Phi_d$ permet de calculer les $\Phi_n$ par récurrence. Pour $p$ premier, $\Phi_p=1+X+\dots+X^{p-1}$, irréductible par Eisenstein appliqué à $\Phi_p(X+1)$.

> **Corollaire.** Pour tout $n\ge1$, il existe une infinité de nombres premiers $p\equiv1\pmod n$.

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
Soit $E$ un $\mathbb K$-espace vectoriel de dimension finie $n$ ($\mathbb K=\mathbb R$ ou $\mathbb C$).

> **Définition.** Une **forme quadratique** sur $E$ est une application $q:E\to\mathbb K$ telle qu'il existe une forme bilinéaire symétrique $b$ avec $\forall x\in E,\ q(x)=b(x,x)$. Cette $b$ est unique : c'est la **forme polaire**, $b(x,y)=\frac12\big(q(x+y)-q(x)-q(y)\big)$.

> **Proposition (matrice).** Si $\mathcal B$ est une base et $S=\big(b(e_i,e_j)\big)_{i,j}\in\mathcal S_n(\mathbb K)$, alors $q(x)={}^t\!XSX$ où $X$ est la colonne des coordonnées de $x$. Si $P$ est la matrice de passage vers une base $\mathcal B'$, la matrice de $q$ dans $\mathcal B'$ est $S'={}^t\!PSP$ (relation de **congruence**).

> **En clair.** Une forme quadratique est un polynôme homogène de degré $2$ en les coordonnées. Attention : en changeant de base, elle se transforme par ${}^t\!PSP$, et non par $P^{-1}SP$ comme un endomorphisme.

> **Définition.** Le **noyau** de $q$ est $\ker b=\{x\in E:\forall y\in E,\ b(x,y)=0\}$ ; $q$ est **non dégénérée** si $\ker b=\{0\}$, et son **rang** est $n-\dim\ker b=\operatorname{rg}S$. $x$ est **isotrope** si $q(x)=0$. On a $\ker b\subset\{x:q(x)=0\}$, avec inclusion souvent stricte.

> **Théorème (réduction de Gauss).** Il existe des formes linéaires $\ell_1,\dots,\ell_r$ linéairement indépendantes ($r=\operatorname{rg}q$) et des scalaires $\alpha_1,\dots,\alpha_r$ non nuls tels que $q=\sum_{i=1}^r\alpha_i\ell_i^2$. De façon équivalente, $E$ admet une base **$q$-orthogonale**.

> **Théorème (loi d'inertie de Sylvester).** Si $\mathbb K=\mathbb R$, il existe un couple $(s,t)\in\mathbb N^2$ tel que, pour toute base $q$-orthogonale, la matrice de $q$ ait exactement $s$ coefficients diagonaux $>0$ et $t$ coefficients $<0$. $(s,t)$ est la **signature** de $q$, et $s+t=\operatorname{rg}q$. Sur $\mathbb C$, deux formes quadratiques sont équivalentes $\iff$ elles ont le même rang.

> **En clair.** Sur $\mathbb R$, toute forme quadratique ressemble, dans une base bien choisie, à $x_1^2+\dots+x_s^2-x_{s+1}^2-\dots-x_{s+t}^2$, et le nombre de signes $+$ et $-$ ne dépend pas de la base. Exemple : $xy+yz+zt+tx=(x+z)(y+t)=\frac14(x+y+z+t)^2-\frac14(x-y+z-t)^2$, de signature $(1,1)$.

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

@bib algebrebilineairegeo/fq

@sous A7.2 | Espaces euclidiens, orthogonalité | heures=3
@cours
> **Définition.** Un **espace euclidien** est un $\mathbb R$-espace vectoriel $E$ de dimension finie muni d'un **produit scalaire**, c'est-à-dire d'une forme bilinéaire symétrique $\langle\cdot,\cdot\rangle$ telle que $\forall x\in E\setminus\{0\},\ \langle x,x\rangle>0$. On pose $\|x\|=\sqrt{\langle x,x\rangle}$.

> **Théorème (Cauchy-Schwarz).** $\forall(x,y)\in E^2,\ |\langle x,y\rangle|\le\|x\|\,\|y\|$, avec égalité si et seulement si $x$ et $y$ sont colinéaires.

> **En clair.** Le produit scalaire permet de parler de longueurs et d'angles : $\cos\theta=\frac{\langle x,y\rangle}{\|x\|\|y\|}$, et Cauchy-Schwarz dit précisément que ce nombre est dans $[-1,1]$.

> **Théorème (Gram-Schmidt).** Pour toute base $(e_1,\dots,e_n)$ de $E$, il existe une unique base orthonormée $(f_1,\dots,f_n)$ telle que $\forall k,\ \operatorname{Vect}(f_1,\dots,f_k)=\operatorname{Vect}(e_1,\dots,e_k)$ et $\langle e_k,f_k\rangle>0$. Matriciellement : toute $A\in GL_n(\mathbb R)$ s'écrit de façon unique $A=QR$ avec $Q\in O_n(\mathbb R)$ et $R$ triangulaire supérieure à diagonale strictement positive.

> **Théorème (projection orthogonale).** Si $F$ est un sous-espace de $E$ et $(f_1,\dots,f_k)$ une base orthonormée de $F$, alors $E=F\oplus F^\perp$ et le projecteur orthogonal sur $F$ est $p_F(x)=\sum_{i=1}^k\langle x,f_i\rangle f_i$. De plus
> $$\forall x\in E,\ \forall y\in F,\quad\|x-y\|\ge\|x-p_F(x)\|,\ \text{avec égalité ssi }y=p_F(x).$$

> **En clair.** Le point de $F$ le plus proche de $x$ est le pied de la perpendiculaire. C'est le principe des moindres carrés : approcher au mieux une donnée $x$ par un élément d'un sous-espace $F$.

> **Proposition (Gram).** Si $(f_1,\dots,f_k)$ est une base quelconque de $F$ et $G(v_1,\dots,v_m)=\det\big(\langle v_i,v_j\rangle\big)$, alors $d(x,F)^2=\dfrac{G(f_1,\dots,f_k,x)}{G(f_1,\dots,f_k)}$.

> **Théorème (représentation, adjoint).** L'application $E\to E^*$, $a\mapsto\langle a,\cdot\rangle$ est un isomorphisme. Pour $u\in\mathcal L(E)$, il existe un unique $u^*\in\mathcal L(E)$ tel que $\forall(x,y),\ \langle u(x),y\rangle=\langle x,u^*(y)\rangle$ ; si $A$ est la matrice de $u$ dans une base **orthonormée**, celle de $u^*$ est ${}^t\!A$.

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

@lire bib mathsup/cours/prehilbert.html | Espaces préhilbertiens, euclidiens, matrices orthogonales
@lire pierron 203 | Chapitre 20 : espaces euclidiens
@bib algebrebilineairegeo/espaceeuclidien-ps
@bib algebrebilineairegeo/espaceeuclidien-orthogonalite

@sous A7.3 | Théorème spectral, isométries, décomposition polaire | heures=3.5
@cours
Soit $E$ un espace euclidien de dimension $n$.

> **Théorème (spectral).** Si $u\in\mathcal L(E)$ est **autoadjoint** ($u^*=u$), il existe une base orthonormée de $E$ formée de vecteurs propres de $u$ ; ses valeurs propres sont réelles. Matriciellement : $\forall S\in\mathcal S_n(\mathbb R),\ \exists P\in O_n(\mathbb R),\ \exists D$ diagonale réelle, $S=PD\,{}^t\!P$.

> **En clair.** Une matrice symétrique réelle est toujours diagonalisable, et même dans une base orthonormée : ses directions propres sont perpendiculaires. Géométriquement, les axes principaux d'une ellipse.

> **Corollaire.** Soit $S\in\mathcal S_n(\mathbb R)$ de valeurs propres $\lambda_1\le\dots\le\lambda_n$. Alors $\forall X\in\mathbb R^n\setminus\{0\},\ \lambda_1\le\dfrac{{}^t\!XSX}{{}^t\!XX}\le\lambda_n$ (quotient de Rayleigh), et $S$ est **positive** ($\forall X,\ {}^t\!XSX\ge0$) $\iff\lambda_1\ge0$, **définie positive** $\iff\lambda_1>0$.

> **Définition et proposition (isométries).** $u\in\mathcal L(E)$ est une **isométrie** (on note $u\in O(E)$) si $\forall x\in E,\ \|u(x)\|=\|x\|$. On a : $u\in O(E)\iff u^*\circ u=\mathrm{id}_E\iff u$ envoie une (toute) base orthonormée sur une base orthonormée.

> **Théorème (réduction des isométries).** Si $u\in O(E)$, il existe une base orthonormée de $E$ dans laquelle la matrice de $u$ est diagonale par blocs, avec des blocs $(1)$, $(-1)$ et $R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$, $\theta\in\,]0,\pi[\,\cup\,]\pi,2\pi[$.

> **En clair.** Une isométrie se décompose en rotations planes dans des plans deux à deux orthogonaux, plus des symétries selon quelques axes. En dimension $3$, une isométrie directe est une rotation autour d'un axe.

> **Théorème (décomposition polaire).** $\forall A\in GL_n(\mathbb R),\ \exists!(O,S)\in O_n(\mathbb R)\times\mathcal S_n^{++}(\mathbb R),\ A=OS$. L'application $(O,S)\mapsto OS$ est un homéomorphisme de $O_n(\mathbb R)\times\mathcal S_n^{++}(\mathbb R)$ sur $GL_n(\mathbb R)$.

> **En clair.** Toute transformation linéaire inversible est un étirement selon des axes orthogonaux ($S$, avec $S=\sqrt{{}^t\!AA}$), suivi d'une isométrie ($O$). C'est l'analogue de l'écriture $z=e^{i\theta}r$ d'un complexe non nul.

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

@lire bib mathspe/cours/endoeuclidien.html | Endomorphismes des espaces euclidiens
@lire pierron 215 | Chapitre 21 : groupe orthogonal
@bib algebrebilineairegeo/endoeuclidien
@bib algebrebilineairegeo/adjoint
@bib algebrebilineairegeo/matricesorthogonales
@bib algebrebilineairegeo/hermitien

@sous A7.4 | Géométrie affine et euclidienne, nombres complexes | heures=2.5
@cours
> **Définition (barycentre, convexité).** Dans un espace affine $\mathcal E$ de direction $E$, pour des points $A_1,\dots,A_k$ et des réels $\lambda_1,\dots,\lambda_k$ de somme $\Lambda\neq0$, le barycentre est l'unique point $G$ tel que $\sum_i\lambda_i\overrightarrow{GA_i}=\vec0$. Une partie $C$ est **convexe** si $\forall(A,B)\in C^2,\ [A,B]\subset C$.

> **Théorème (Carathéodory).** Si $\dim E=n$, tout point de l'enveloppe convexe d'une partie $X\subset\mathcal E$ est barycentre à coefficients positifs d'au plus $n+1$ points de $X$.

> **En clair.** Dans le plan, tout point de l'enveloppe convexe d'un nuage est dans un triangle formé de trois points du nuage.

> **Théorème (isométries du plan).** Les isométries du plan euclidien sont les translations, les rotations, les réflexions et les symétries glissées ; toute isométrie est composée d'au plus trois réflexions. En identifiant le plan à $\mathbb C$ : les isométries directes (déplacements) sont les $z\mapsto az+b$ avec $|a|=1$, les indirectes sont les $z\mapsto a\bar z+b$ avec $|a|=1$ ; les similitudes directes sont les $z\mapsto az+b$, $a\in\mathbb C^*$.

> **Proposition (complexes et géométrie).** Pour $a,b,c,d\in\mathbb C$ distincts : $a,b,c$ sont alignés $\iff\frac{c-a}{b-a}\in\mathbb R$ ; $a,b,c,d$ sont alignés ou cocycliques $\iff$ le birapport $\frac{c-a}{c-b}\cdot\frac{d-b}{d-a}\in\mathbb R$. Le triangle $(a,b,c)$ est équilatéral direct $\iff a+jb+j^2c=0$, où $j=e^{2i\pi/3}$.

> **En clair.** Les complexes codent à la fois les longueurs (module) et les angles (argument) : une condition d'angle devient « un quotient est réel », une rotation devient une multiplication.

> **Proposition (coniques).** Pour $F$ un point, $D$ une droite ne contenant pas $F$ et $e>0$, $\{M:MF=e\,d(M,D)\}$ est une ellipse ($e<1$), une parabole ($e=1$) ou une hyperbole ($e>1$). Une courbe d'équation $q(x,y)+\ell(x,y)+c=0$ ($q$ quadratique non nulle) est, hors cas dégénérés, une ellipse, une parabole ou une hyperbole selon que la signature de $q$ est $(2,0)$ ou $(0,2)$, de rang $1$, ou $(1,1)$.

> **Méthode.** Un problème de géométrie se traite souvent par un repère adapté, par les complexes, ou par un groupe d'isométries bien choisi (leçon 183, « Utilisation des groupes en géométrie »).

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

@lire bib mathsup/cours/complexes.html | Nombres complexes et trigonométrie
@lire hindry 38 | 4.2-4.3 Nombres complexes et géométrie
@lire hindry 96 | Chapitre 11 : géométrie dans le plan et l’espace
@lire pierron 53 | Chapitres 7-8 : complexes, géométrie plane
@lire pierron 225 | Chapitres 22-23 : géométrie affine et euclidienne
@exo pierron 56 | Résoudre e^z = a(1+i)
@exo pierron 60 | Résoudre (z+1)ⁿ = (z−1)ⁿ
@exo pierron 64 | Repère du plan et changement de coordonnées
@exo pierron 76 | Bissectrices de deux droites
@exo pierron 108 | Intersection de deux sphères
@bib algebre/complexe-geometrie
@bib algebre/complexe-equations | Racines
@bib geo/geoplan
@bib geo/geospace
@bib geo/barycentres
@bib geo/geoaffine
@bib geo/transformations

