@chapitre P2 | Probabilités : niveau agrégation | phase=2 | heures=16
@intro
Le chapitre décisif pour l'option A. On reprend P1 dans le cadre de la théorie de la mesure (B7) : lois à densité, fonctions caractéristiques, modes de convergence, lois des grands nombres, théorème central limite, vecteurs gaussiens, espérance conditionnelle. Le cours en 15 vidéos d'Alpha Math Agreg sert de colonne vertébrale ; les vidéos de Statoscope donnent les calculs détaillés.

@sous P2.1 | Variables aléatoires réelles, lois, densités | heures=3
@cours
Une **variable aléatoire** est une fonction mesurable $X:(\Omega,\mathcal A)\to(\mathbb R,\mathcal B(\mathbb R))$. Sa **loi** $P_X(B)=P(X\in B)$ est une mesure de probabilité sur $\mathbb R$.

> **Fonction de répartition.** $F_X(x)=P(X\le x)$ est croissante, continue à droite, de limites $0$ et $1$, et **caractérise la loi** (unicité des mesures). $P(X=x)=F_X(x)-F_X(x^-)$.

Une loi est **à densité** $f$ si $P(X\in B)=\int_Bf\,d\lambda$ ; alors $F_X$ est continue et $F_X'=f$ aux points de continuité de $f$.

> **Théorème de transfert.** $E(\varphi(X))=\int_{\mathbb R}\varphi\,dP_X$, soit $\int\varphi(x)f(x)\,dx$ dans le cas à densité (si l'intégrale converge absolument).

**Méthode de la fonction test.** Pour trouver la loi de $Y=g(X)$ : on cherche $f_Y$ telle que $E(h(Y))=\int h(y)f_Y(y)dy$ pour toute $h$ continue bornée, par changement de variable dans $E(h(g(X)))$.

**Lois usuelles à densité** : uniforme $\mathcal U([a,b])$, exponentielle $\mathcal E(\lambda)$ (sans mémoire), normale $\mathcal N(m,\sigma^2)$, Gamma, Cauchy (sans espérance), loi du $\chi^2$.

**Simulation** : si $U\sim\mathcal U([0,1])$ et $F$ est continue strictement croissante, $F^{-1}(U)$ a pour fonction de répartition $F$ (inversion) ; Box-Müller pour les gaussiennes.

@demo Méthode d'inversion
@enonce
Soit $F$ une fonction de répartition continue strictement croissante sur $\mathbb R$, et $U\sim\mathcal U([0,1])$. Montrer que $X=F^{-1}(U)$ a pour fonction de répartition $F$. Application : simuler $\mathcal E(\lambda)$.
@etape
$F$ est une bijection croissante de $\mathbb R$ sur $]0,1[$. Pour $x\in\mathbb R$ : $\{F^{-1}(U)\le x\}=\{U\le F(x)\}$ (croissance stricte).
@etape
Donc $P(X\le x)=P(U\le F(x))=F(x)$, car $F(x)\in[0,1]$ et $P(U\le t)=t$ sur $[0,1]$.
@etape
Pour $\mathcal E(\lambda)$, $F(x)=1-e^{-\lambda x}$ sur $\mathbb R_+$, $F^{-1}(u)=-\frac1\lambda\ln(1-u)$. Comme $1-U$ a la même loi que $U$, $-\frac1\lambda\ln U\sim\mathcal E(\lambda)$.

@demo Le carré d'une gaussienne
@enonce
Soit $X\sim\mathcal N(0,1)$. Déterminer la loi de $Y=X^2$ par la méthode de la fonction test.
@etape
Pour $h$ continue bornée : $E(h(X^2))=\int_{\mathbb R}h(x^2)\frac{e^{-x^2/2}}{\sqrt{2\pi}}dx=2\int_0^{+\infty}h(x^2)\frac{e^{-x^2/2}}{\sqrt{2\pi}}dx$ (parité).
@etape
Changement de variable $y=x^2$, $dx=\frac{dy}{2\sqrt y}$ : $E(h(Y))=\int_0^{+\infty}h(y)\frac{e^{-y/2}}{\sqrt{2\pi y}}dy$.
@etape
$Y$ a donc la densité $\frac{e^{-y/2}}{\sqrt{2\pi y}}\mathbb 1_{y>0}$ : c'est la loi $\chi^2(1)$, ou $\Gamma(\frac12,\frac12)$.

@q Quelles propriétés caractérisent une fonction de répartition ?
Croissante, continue à droite, limite $0$ en $-\infty$ et $1$ en $+\infty$.
@q La loi de Cauchy a-t-elle une espérance ?
Non : $\int\frac{|x|}{\pi(1+x^2)}dx$ diverge.
@q Comment simuler une loi exponentielle à partir d'une loi uniforme ?
$-\frac1\lambda\ln U$.
@q Énoncer la propriété d'absence de mémoire de la loi exponentielle.
$P(X>s+t\mid X>s)=P(X>t)$.

@video q4P6EkJ9HNY cours d'agreg de proba (2/15) : fonction de répartition
@video 1EDsEKi8FT8 cours d'agreg de proba (1/15) : variables aléatoires
@video j5v3od8byuQ
@video c0sgpZInPCE
@video ww79UwS5U8o
@video vjPh1EBkxCI
@video WhylrOzOiTE

@sous P2.2 | Indépendance, fonction caractéristique | heures=3
@cours
> **Indépendance.** $X_1,\dots,X_n$ sont indépendantes si $P(X_1\in B_1,\dots,X_n\in B_n)=\prod P(X_i\in B_i)$ pour tous boréliens ; de façon équivalente, la loi du vecteur est le **produit** des lois. À densité : la densité jointe est le produit des densités. Alors $E(\prod g_i(X_i))=\prod E(g_i(X_i))$.

La loi de $X+Y$ ($X$, $Y$ indépendantes à densité) a pour densité la **convolée** $f_X*f_Y$.

> **Fonction caractéristique.** $\varphi_X(t)=E(e^{itX})$. Elle est continue, $|\varphi_X|\le1$, $\varphi_X(0)=1$, et elle **caractérise la loi**. Si $X$ et $Y$ sont indépendantes, $\varphi_{X+Y}=\varphi_X\varphi_Y$.

> **Moments.** Si $E|X|^n<\infty$, $\varphi_X$ est $C^n$ et $\varphi_X^{(k)}(0)=i^kE(X^k)$. En particulier $\varphi_X(t)=1+itE(X)-\frac{t^2}2E(X^2)+o(t^2)$ si $X\in L^2$.

Exemples : $\varphi_{\mathcal N(0,1)}(t)=e^{-t^2/2}$ (voir B7.5), $\varphi_{\mathcal P(\lambda)}(t)=e^{\lambda(e^{it}-1)}$, $\varphi_{\text{Cauchy}}(t)=e^{-|t|}$.

**Formule d'inversion** : si $\varphi_X$ est intégrable, $X$ a la densité $f(x)=\frac1{2\pi}\int e^{-itx}\varphi_X(t)dt$ (développement de Le Barbenchon).

@demo Somme de gaussiennes indépendantes
@enonce
Soient $X\sim\mathcal N(m_1,\sigma_1^2)$ et $Y\sim\mathcal N(m_2,\sigma_2^2)$ indépendantes. Montrer que $X+Y\sim\mathcal N(m_1+m_2,\sigma_1^2+\sigma_2^2)$.
@etape
Si $Z\sim\mathcal N(0,1)$, $X=m_1+\sigma_1Z$ en loi, donc $\varphi_X(t)=e^{itm_1}\varphi_Z(\sigma_1t)=e^{itm_1-\sigma_1^2t^2/2}$.
@etape
Par indépendance, $\varphi_{X+Y}(t)=\varphi_X(t)\varphi_Y(t)=e^{it(m_1+m_2)-(\sigma_1^2+\sigma_2^2)t^2/2}$.
@etape
C'est la fonction caractéristique de $\mathcal N(m_1+m_2,\sigma_1^2+\sigma_2^2)$, et elle caractérise la loi.

@demo Moments et dérivées de la fonction caractéristique
@enonce
Montrer que si $E|X|<\infty$, $\varphi_X$ est $C^1$ et $\varphi_X'(0)=iE(X)$.
@etape
$\varphi_X(t)=E(e^{itX})$. La dérivée en $t$ de $e^{itX}$ est $iXe^{itX}$, dominée par $|X|$, intégrable et indépendante de $t$.
@etape
Le théorème de dérivation sous l'intégrale (B7.3) donne $\varphi_X'(t)=E(iXe^{itX})$, continue par convergence dominée. En $t=0$ : $iE(X)$.

@q Quelles propriétés a une fonction caractéristique ?
Continue (uniformément), $|\varphi|\le1$, $\varphi(0)=1$, $\varphi(-t)=\overline{\varphi(t)}$ ; elle caractérise la loi.
@q Fonction caractéristique de $\mathcal N(0,1)$ ?
$e^{-t^2/2}$.
@q Si $\varphi_{X+Y}=\varphi_X\varphi_Y$, $X$ et $Y$ sont-elles indépendantes ?
Non en général ($X=Y$ de Cauchy : $\varphi_{2X}(t)=e^{-2|t|}=\varphi_X(t)^2$).
@q Quelle est la densité de la somme de deux variables indépendantes à densité ?
La convolée $f_X*f_Y$.

@video qCt72wWzrhI cours d'agreg de proba (5/15) : fonction caractéristique
@video w1V6gA1p7gU cours d'agreg de proba (13/15) : indépendance de variables aléatoires
@video yJVui1tJ3XI cours d'agreg de proba (15/15) : exercices sur l'indépendance
@video wp6IT1tVX40
@video 7QS6-ZLch70
@video pddCPNPxvj0
@video qqkJIz66eoY
@video FSgJTrUVQds
@video F959ok2dKTY
@lb dev:Formule d’inversion de la fonction caractéristique

@sous P2.3 | Modes de convergence, lois des grands nombres | heures=4
@cours
Pour une suite $(X_n)$ et $X$ :
- **presque sûre** : $P(X_n\to X)=1$ ;
- **dans $L^p$** : $E|X_n-X|^p\to0$ ;
- **en probabilité** : $\forall\varepsilon>0$, $P(|X_n-X|>\varepsilon)\to0$ ;
- **en loi** : $E(h(X_n))\to E(h(X))$ pour toute $h$ continue bornée.

> **Liens.** p.s. $\Rightarrow$ en probabilité $\Rightarrow$ en loi ; $L^p\Rightarrow$ en probabilité. Une suite qui converge en probabilité a une sous-suite qui converge p.s. En loi vers une **constante** $\Rightarrow$ en probabilité. Les autres implications sont fausses.

Outils : Borel-Cantelli (pour montrer une convergence p.s. : $\sum P(|X_n-X|>\varepsilon)<\infty$), Markov, convergence dominée (de p.s. à $L^1$ sous domination ; uniforme intégrabilité).

> **Loi forte des grands nombres.** Si $(X_n)$ est i.i.d. et $E|X_1|<\infty$, $\bar X_n\to E(X_1)$ presque sûrement (et dans $L^1$).

Preuve facile sous hypothèse $L^4$ (Borel-Cantelli avec $E(\bar X_n-m)^4=O(1/n^2)$) ; le cas $L^1$ est plus difficile (Etemadi, ou martingales). Applications : méthode de Monte-Carlo, estimateurs consistants, théorème de Glivenko-Cantelli, polynômes de Bernstein.

@demo Convergence en probabilité implique convergence en loi
@enonce
Montrer que si $X_n\to X$ en probabilité, alors $E(h(X_n))\to E(h(X))$ pour $h$ continue bornée (on l'admet pour $h$ uniformément continue bornée, ce qui suffit par le lemme de Portmanteau).
@etape
Soit $\varepsilon>0$ et $\eta$ donné par l'uniforme continuité : $|x-y|\le\eta\Rightarrow|h(x)-h(y)|\le\varepsilon$.
@etape
$|E(h(X_n))-E(h(X))|\le E\big(|h(X_n)-h(X)|\mathbb 1_{|X_n-X|\le\eta}\big)+E\big(|h(X_n)-h(X)|\mathbb 1_{|X_n-X|>\eta}\big)\le\varepsilon+2\|h\|_\infty P(|X_n-X|>\eta)$.
@etape
Le dernier terme tend vers $0$ : la $\limsup$ est $\le\varepsilon$ pour tout $\varepsilon$.

@demo Loi forte des grands nombres sous hypothèse $L^4$
@enonce
Soit $(X_n)$ i.i.d. avec $E(X_1^4)<\infty$. Montrer que $\bar X_n\to E(X_1)$ presque sûrement.
@etape
Quitte à centrer, $E(X_1)=0$. On développe $E(S_n^4)=\sum_{i,j,k,l}E(X_iX_jX_kX_l)$ : par indépendance et centrage, seuls survivent les termes $E(X_i^4)$ ($n$ termes) et $E(X_i^2X_j^2)$, $i\ne j$ ($3n(n-1)$ termes). Donc $E(S_n^4)\le Cn^2$.
@etape
Markov : $P(|\bar X_n|>\varepsilon)=P(S_n^4>n^4\varepsilon^4)\le\frac{Cn^2}{n^4\varepsilon^4}=\frac C{n^2\varepsilon^4}$, terme d'une série convergente.
@etape
Borel-Cantelli : presque sûrement, $|\bar X_n|\le\varepsilon$ à partir d'un certain rang. En prenant $\varepsilon=\frac1k$, $k\in\mathbb N^*$ (intersection dénombrable d'événements presque sûrs), $\bar X_n\to0$ p.s.

@q Ordonner les modes de convergence.
p.s. $\Rightarrow$ proba $\Rightarrow$ loi ; $L^p\Rightarrow L^q$ ($q\le p$) $\Rightarrow$ proba.
@q La convergence en loi implique-t-elle la convergence en probabilité ?
Non (prendre $X_n=-X$ avec $X\sim\mathcal N(0,1)$) ; sauf si la limite est constante.
@q Énoncer la loi forte des grands nombres.
Si les $X_n$ sont i.i.d. intégrables, $\bar X_n\to E(X_1)$ presque sûrement.
@q La moyenne empirique de variables de Cauchy converge-t-elle ?
Non : $\bar X_n$ suit encore la loi de Cauchy (fonction caractéristique $e^{-|t|}$).

@video ahYbuq1dUXw cours d'agreg de proba (6/15) : convergences p.s., Lp, en probabilité
@video M9Ip5fTxtsE cours d'agreg de proba (7/15) : liens entre les convergences
@video 0f0A1leQ618 cours d'agreg de proba (8/15) : loi forte des grands nombres
@video jJlHx8n7yjU cours d'agreg de proba (11/15) : exercices 1
@video 1Kv2TM4iTAU
@video HO1YTul-5wQ
@video 0Y-iy-XIYmo
@video yo_FK7C9KaE

@sous P2.4 | Convergence en loi, théorème central limite | heures=3
@cours
> **Théorème de Lévy.** $X_n\to X$ en loi $\iff\varphi_{X_n}(t)\to\varphi_X(t)$ pour tout $t$. (Et si $\varphi_{X_n}$ converge simplement vers une fonction $\varphi$ **continue en 0**, $\varphi$ est une fonction caractéristique et il y a convergence en loi.)

Autres caractérisations : $F_{X_n}(x)\to F_X(x)$ en tout point de **continuité** de $F_X$ ; pour des variables entières, $P(X_n=k)\to P(X=k)$ pour tout $k$.

> **Théorème central limite.** Si $(X_n)$ est i.i.d. de carré intégrable, $m=E(X_1)$, $\sigma^2=V(X_1)>0$ : $\sqrt n\,\frac{\bar X_n-m}\sigma\to\mathcal N(0,1)$ en loi.

Exemples d'approximations : binomiale $\to$ Poisson ($np\to\lambda$), binomiale $\to$ normale (Moivre-Laplace), Poisson $\to$ normale, hypergéométrique $\to$ binomiale, géométrique$/n\to$ exponentielle.

**Lemme de Slutsky** : si $X_n\to X$ en loi et $Y_n\to c$ (constante) en probabilité, $X_n+Y_n\to X+c$ et $X_nY_n\to cX$ en loi. **Méthode delta.**

Applications : intervalles de confiance asymptotiques ($\bar X_n\pm1{,}96\frac{\hat\sigma_n}{\sqrt n}$), formule de Stirling par le TCL (développement Alpha Math Agreg).

@demo Le théorème central limite par les fonctions caractéristiques
@enonce
Démontrer le TCL à partir du théorème de Lévy.
@etape
Quitte à remplacer $X_k$ par $\frac{X_k-m}\sigma$, on suppose $m=0$, $\sigma=1$. Posons $Z_n=\frac{S_n}{\sqrt n}$. Par indépendance, $\varphi_{Z_n}(t)=\varphi\left(\frac t{\sqrt n}\right)^n$ avec $\varphi=\varphi_{X_1}$.
@etape
$X_1\in L^2$ : $\varphi(u)=1-\frac{u^2}2+o(u^2)$. Donc $\varphi\left(\frac t{\sqrt n}\right)=1-\frac{t^2}{2n}+o\left(\frac1n\right)$ à $t$ fixé.
@etape
Pour des complexes de module $\le1$, $|a^n-b^n|\le n|a-b|$. Avec $b=1-\frac{t^2}{2n}$ : $\left|\varphi_{Z_n}(t)-\left(1-\frac{t^2}{2n}\right)^n\right|\le n\cdot o\left(\frac1n\right)\to0$.
@etape
Et $\left(1-\frac{t^2}{2n}\right)^n\to e^{-t^2/2}$. Lévy : $Z_n\to\mathcal N(0,1)$ en loi.

@demo Binomiale vers Poisson
@enonce
Soit $X_n\sim\mathcal B(n,p_n)$ avec $np_n\to\lambda>0$. Montrer que $X_n\to\mathcal P(\lambda)$ en loi.
@etape
Pour $k$ fixé : $P(X_n=k)=\frac{n(n-1)\cdots(n-k+1)}{k!}p_n^k(1-p_n)^{n-k}$.
@etape
$n(n-1)\cdots(n-k+1)p_n^k\sim(np_n)^k\to\lambda^k$ ; $(1-p_n)^{n-k}=\exp\big((n-k)\ln(1-p_n)\big)\to e^{-\lambda}$ car $(n-k)p_n\to\lambda$ et $\ln(1-p_n)\sim-p_n$.
@etape
Donc $P(X_n=k)\to e^{-\lambda}\frac{\lambda^k}{k!}$ pour tout $k$, ce qui suffit pour des variables entières.

@q Énoncer le théorème central limite.
Pour des variables i.i.d. de variance $\sigma^2\in\,]0,\infty[$, $\sqrt n(\bar X_n-m)/\sigma$ converge en loi vers $\mathcal N(0,1)$.
@q Énoncer le théorème de Lévy.
La convergence en loi équivaut à la convergence simple des fonctions caractéristiques.
@q Caractériser la convergence en loi par les fonctions de répartition.
$F_{X_n}(x)\to F_X(x)$ en tout point de continuité de $F_X$.
@q Donner un intervalle de confiance asymptotique à 95 % pour une proportion.
$\hat p_n\pm1{,}96\sqrt{\hat p_n(1-\hat p_n)/n}$.

@video c2mSca-tsZY cours d'agreg de proba (9/15) : convergence en loi
@video rFGSsyNO7gA cours d'agreg de proba (10/15) : théorème central limite
@video 2Y7zTNp1SMw cours d'agreg de proba (12/15) : exercices 2
@video FGIxzMGE01A
@video fGmthGMqQSI
@video XlITapuNgGM
@video xxznT-xtg9c
@video TSjkXa0KI2g
@video q4E71Vk5Plo développement : Stirling avec le TCL (Alpha Math Agreg)
@lb dev:Théorème Central Limite

@sous P2.5 | Vecteurs gaussiens, espérance conditionnelle | heures=3
@cours
> **Vecteur gaussien.** $X=(X_1,\dots,X_d)$ est gaussien si **toute combinaison linéaire** $\langle a,X\rangle$ suit une loi normale (éventuellement dégénérée). Sa loi est déterminée par sa moyenne $m$ et sa matrice de covariance $\Gamma$ : $\varphi_X(t)=e^{i\langle t,m\rangle-\frac12{}^tt\Gamma t}$.

> **Indépendance.** Les composantes d'un vecteur gaussien sont indépendantes ssi $\Gamma$ est diagonale. Attention : deux variables gaussiennes ne forment pas forcément un vecteur gaussien ($X$ et $\varepsilon X$ avec $\varepsilon=\pm1$ indépendant).

$\Gamma$ est symétrique positive ; si elle est inversible, $X$ a la densité $\frac{1}{(2\pi)^{d/2}\sqrt{\det\Gamma}}e^{-\frac12{}^t(x-m)\Gamma^{-1}(x-m)}$. Image par $x\mapsto Ax+b$ : gaussien de paramètres $(Am+b,A\Gamma{}^tA)$. **Théorème de Cochran**, lois $\chi^2$ et de Student : base des tests sur les échantillons gaussiens.

> **Espérance conditionnelle.** Pour $X\in L^2$ et une sous-tribu $\mathcal B$, $E(X\mid\mathcal B)$ est la **projection orthogonale** de $X$ sur $L^2(\mathcal B)$ : l'unique variable $\mathcal B$-mesurable $Y$ telle que $E(XZ)=E(YZ)$ pour toute $Z$ $\mathcal B$-mesurable bornée. Elle s'étend à $L^1$.

Propriétés : linéarité, $E(E(X\mid\mathcal B))=E(X)$, $E(X\mid\mathcal B)=E(X)$ si $X$ est indépendante de $\mathcal B$, $E(ZX\mid\mathcal B)=ZE(X\mid\mathcal B)$ si $Z$ est $\mathcal B$-mesurable bornée. Cas discret : $E(X\mid Y)=\sum_y E(X\mid Y=y)\mathbb 1_{Y=y}$.

@demo Espérance conditionnelle et meilleure approximation
@enonce
Montrer que pour $X\in L^2$, $E(X\mid Y)$ minimise $E\big((X-g(Y))^2\big)$ parmi les variables $g(Y)$ de carré intégrable.
@etape
$\hat X=E(X\mid Y)$ vérifie $E((X-\hat X)Z)=0$ pour toute $Z=g(Y)\in L^2$ : $X-\hat X$ est orthogonale à $L^2(\sigma(Y))$.
@etape
Pour $Z=g(Y)$ : $E((X-Z)^2)=E((X-\hat X)^2)+E((\hat X-Z)^2)+2E((X-\hat X)(\hat X-Z))$, et le dernier terme est nul ($\hat X-Z$ est $\sigma(Y)$-mesurable).
@etape
Donc $E((X-Z)^2)\ge E((X-\hat X)^2)$, avec égalité ssi $Z=\hat X$ p.s. C'est le théorème de Pythagore dans $L^2$.

@q Définir un vecteur gaussien.
Toute combinaison linéaire de ses composantes suit une loi normale.
@q Deux variables gaussiennes non corrélées sont-elles indépendantes ?
Seulement si elles forment un vecteur gaussien.
@q Interprétation géométrique de l'espérance conditionnelle ?
Projection orthogonale sur $L^2(\mathcal B)$.
@q Que vaut $E(E(X\mid Y))$ ?
$E(X)$.

@video NqiP4XXpSQU
@video LR6O0grjWiI
@video xL_MlRqk5lw
@video aiQJ25TRszg
@video dzpoHwcyTmA
@video dfurEhn0WhY
@video t-sTe-BWS5Q
@video jtyDQymGpwQ
@video 6bgCG23Wd9o
@video -D7ZRVvjF_4
@video THUAN5pQHg4
@video xGuveKgUHx8
@megy 17@2-3
@lb lecon:260
@lb lecon:264
@lb lecon:265

@chapitre P3 | Statistique et chaînes de Markov (option A) | phase=2 | heures=12
@intro
Le programme spécifique de l'option A, utile surtout pour l'épreuve de modélisation : estimation, tests, chaînes de Markov à espace d'états fini ou dénombrable, méthodes de simulation. Votre master vous donne de l'avance sur la pratique ; ici on vise les justifications.

@sous P3.1 | Estimation | heures=4
@cours
**Modèle statistique** $(P_\theta)_{\theta\in\Theta}$ ; échantillon $X_1,\dots,X_n$ i.i.d. de loi $P_\theta$. Un **estimateur** est une fonction mesurable de l'échantillon.

Qualités : **biais** $E_\theta(\hat\theta_n)-\theta$ ; **consistance** ($\hat\theta_n\to\theta$ en probabilité, ou p.s. : consistance forte) ; **risque quadratique** $E_\theta((\hat\theta_n-\theta)^2)=V(\hat\theta_n)+\text{biais}^2$ ; **normalité asymptotique** $\sqrt n(\hat\theta_n-\theta)\to\mathcal N(0,\sigma^2(\theta))$.

> **Méthodes.** Méthode des **moments** (on égale moments théoriques et empiriques, consistance par la LFGN) ; **maximum de vraisemblance** (on maximise $L(\theta)=\prod f_\theta(X_i)$, souvent via $\ln L$).

Exemples : $\bar X_n$ pour $E(X)$ ; $S_n^2=\frac1{n-1}\sum(X_i-\bar X_n)^2$ est sans biais pour $\sigma^2$ ; pour $\mathcal U([0,\theta])$, l'EMV est $\max X_i$, biaisé, de risque $O(1/n^2)$.

> **Intervalles de confiance.** Exacts dans le modèle gaussien (lois de Student et du $\chi^2$, Cochran), asymptotiques par le TCL et Slutsky, non asymptotiques par Bienaymé-Tchebychev ou Hoeffding.

**Estimation de la fonction de répartition** : $F_n(x)=\frac1n\sum\mathbb 1_{X_i\le x}$ ; Glivenko-Cantelli : $\sup_x|F_n(x)-F(x)|\to0$ p.s.

@demo $S_n^2$ est sans biais
@enonce
Montrer que $E\left(\sum_{i=1}^n(X_i-\bar X_n)^2\right)=(n-1)\sigma^2$.
@etape
$\sum(X_i-\bar X_n)^2=\sum(X_i-m)^2-n(\bar X_n-m)^2$ (on développe autour de $m$, le terme croisé vaut $-2n(\bar X_n-m)^2$).
@etape
En espérance : $n\sigma^2-nV(\bar X_n)=n\sigma^2-n\frac{\sigma^2}n=(n-1)\sigma^2$.

@demo EMV pour la loi uniforme
@enonce
Pour $X_i\sim\mathcal U([0,\theta])$ i.i.d., déterminer l'EMV $\hat\theta_n$ et son biais.
@etape
$L(\theta)=\prod\frac1\theta\mathbb 1_{0\le X_i\le\theta}=\theta^{-n}\mathbb 1_{\theta\ge\max X_i}$ : décroissante sur $[\max X_i,+\infty[$, nulle avant. Donc $\hat\theta_n=M_n=\max X_i$.
@etape
$P(M_n\le x)=(x/\theta)^n$ sur $[0,\theta]$, densité $\frac{nx^{n-1}}{\theta^n}$. $E(M_n)=\frac n{n+1}\theta$ : biais $-\frac\theta{n+1}$.
@etape
$\frac{n+1}nM_n$ est sans biais. $P(|M_n-\theta|>\varepsilon)=(1-\varepsilon/\theta)^n\to0$ : consistance.

@q Décomposer le risque quadratique.
Variance plus carré du biais.
@q Qu'est-ce qu'un estimateur consistant ?
Un estimateur qui converge en probabilité vers le paramètre.
@q Pourquoi divise-t-on par $n-1$ dans la variance empirique ?
Pour avoir un estimateur sans biais.
@q Énoncer le théorème de Glivenko-Cantelli.
La fonction de répartition empirique converge uniformément vers $F$ presque sûrement.

@video jTrP6kQAi2M
@video Gyhw11GdARI
@video lXrd1_oAIBg
@video cfFcNV6EqwA

@sous P3.2 | Tests statistiques | heures=3
@cours
On teste $H_0$ contre $H_1$ à partir d'une **statistique de test** $T$ et d'une **région de rejet** $R$. **Erreur de première espèce** : rejeter $H_0$ alors qu'elle est vraie (on la contrôle par le **niveau** $\alpha$) ; **de seconde espèce** : ne pas rejeter $H_0$ fausse. **Puissance** : $P_{H_1}(T\in R)$. La **p-valeur** est le plus petit niveau auquel on rejette.

> **Démarche.** 1) Hypothèses. 2) Statistique de test dont on connaît la loi (exacte ou asymptotique) sous $H_0$. 3) Région de rejet de niveau $\alpha$. 4) Conclusion, en rappelant qu'on ne « prouve » jamais $H_0$.

Tests classiques : sur une moyenne (Student), comparaison de deux moyennes, de deux proportions ; **$\chi^2$** d'adéquation et d'indépendance (convergence vers $\chi^2(k-1)$, via le TCL multidimensionnel) ; Kolmogorov-Smirnov ; tests non paramétriques (signe, Wilcoxon).

**Lemme de Neyman-Pearson** : pour deux hypothèses simples, le test du rapport de vraisemblance est le plus puissant à niveau donné.

@demo Test sur une moyenne gaussienne de variance connue
@enonce
$X_i\sim\mathcal N(m,\sigma^2)$, $\sigma$ connu. Construire un test de niveau $\alpha$ de $H_0:m=m_0$ contre $H_1:m\ne m_0$.
@etape
Sous $H_0$, $T=\sqrt n\frac{\bar X_n-m_0}\sigma\sim\mathcal N(0,1)$ exactement (somme de gaussiennes indépendantes).
@etape
Soit $q$ le quantile d'ordre $1-\frac\alpha2$ de $\mathcal N(0,1)$ ($q\approx1{,}96$ pour $\alpha=5\%$). Région de rejet $\{|T|>q\}$ : $P_{H_0}(|T|>q)=\alpha$.
@etape
Sous $H_1$ ($m\ne m_0$), $T$ est décentré de $\sqrt n\frac{m-m_0}\sigma\to\pm\infty$ : la puissance tend vers 1 (test consistant).

@q Qu'est-ce que le niveau d'un test ?
La probabilité maximale de rejeter $H_0$ alors qu'elle est vraie.
@q Qu'est-ce que la p-valeur ?
Le plus petit niveau pour lequel on rejette $H_0$ avec les données observées.
@q Loi asymptotique de la statistique du $\chi^2$ d'adéquation à $k$ classes ?
$\chi^2(k-1)$ (moins le nombre de paramètres estimés).
@q Ne pas rejeter $H_0$ signifie-t-il que $H_0$ est vraie ?
Non : les données ne permettent pas de la rejeter au niveau choisi.

@video qrvdnD35pw4
@video Z2WG4CHtISY
@video AibIzbMvq8U
@video ISLqUEu7jpk
@video EnR3Ng6vqCE
@video P-U0EhPVmF0
@video Zju98CyKi9c
@video BzQj3Tbk9a8
@video FSqjQ7BFBxM
@video R39D1rJB4aU
@video O-U78LQIRNw

@sous P3.3 | Chaînes de Markov | heures=5
@cours
> **Définition.** $(X_n)$ à valeurs dans $E$ dénombrable est une chaîne de Markov de matrice de transition $P$ si $P(X_{n+1}=y\mid X_0=x_0,\dots,X_n=x)=P(x,y)$. $P$ est **stochastique** (coefficients $\ge0$, lignes de somme $1$), et la loi de $X_n$ est $\mu_0P^n$.

**Classification.** $x$ **communique** avec $y$ si chacun mène à l'autre ; chaîne **irréductible** s'il n'y a qu'une classe. $x$ est **récurrent** si la chaîne partie de $x$ y revient p.s., **transient** sinon ; critère : $x$ récurrent ssi $\sum_nP^n(x,x)=+\infty$. **Période** : pgcd des $n$ tels que $P^n(x,x)>0$.

> **Mesure invariante.** $\pi$ est invariante si $\pi P=\pi$. **Espace fini** : une chaîne irréductible a une unique probabilité invariante, $\pi(x)=\frac1{E_x(T_x)}$ ($T_x$ temps de retour) et $\pi(x)>0$.

> **Théorèmes limites.** Irréductible, à espace fini : **théorème ergodique** $\frac1n\sum_{k<n}f(X_k)\to\sum_x\pi(x)f(x)$ p.s. Si de plus elle est **apériodique**, $P^n(x,y)\to\pi(y)$ (convergence à l'équilibre, Perron-Frobenius).

**Réversibilité** : $\pi(x)P(x,y)=\pi(y)P(y,x)$ implique l'invariance. Exemples : marche aléatoire simple sur $\mathbb Z$ (récurrente ssi symétrique), ruine du joueur, urne d'Ehrenfest, marches sur des graphes, algorithme de Metropolis.

@demo La loi de $X_n$ est $\mu_0P^n$
@enonce
Montrer par récurrence que $P(X_n=y)=(\mu_0P^n)(y)$.
@etape
$n=0$ : définition de $\mu_0$. Supposons-le au rang $n$.
@etape
Formule des probabilités totales selon $X_n$ : $P(X_{n+1}=y)=\sum_xP(X_n=x)P(X_{n+1}=y\mid X_n=x)=\sum_x(\mu_0P^n)(x)P(x,y)=(\mu_0P^{n+1})(y)$.

@demo Réversibilité implique invariance
@enonce
Montrer que si $\pi(x)P(x,y)=\pi(y)P(y,x)$ pour tous $x,y$, alors $\pi P=\pi$.
@etape
$(\pi P)(y)=\sum_x\pi(x)P(x,y)=\sum_x\pi(y)P(y,x)=\pi(y)\sum_xP(y,x)=\pi(y)$, la matrice étant stochastique.

@demo Ruine du joueur
@enonce
Une marche sur $\{0,\dots,N\}$ monte de 1 avec probabilité $p$, descend avec $q=1-p$, absorbée en $0$ et $N$. Calculer $u_k=P_k(\text{atteindre }N\text{ avant }0)$ quand $p=\frac12$.
@etape
Analyse au premier pas : $u_k=pu_{k+1}+qu_{k-1}$ pour $0<k<N$, $u_0=0$, $u_N=1$.
@etape
Pour $p=\frac12$ : $u_{k+1}-u_k=u_k-u_{k-1}$ : la suite est arithmétique, donc $u_k=\frac kN$.
@etape
Pour $p\ne\frac12$, l'équation caractéristique $pr^2-r+q=0$ a pour racines $1$ et $\frac qp$, d'où $u_k=\frac{1-(q/p)^k}{1-(q/p)^N}$.

@q Définir une matrice stochastique.
Coefficients positifs, chaque ligne de somme 1.
@q Une chaîne de Markov irréductible à espace fini a-t-elle une probabilité invariante ?
Oui, unique, et elle charge tous les états.
@q La marche aléatoire simple symétrique sur $\mathbb Z$ est-elle récurrente ? Et sur $\mathbb Z^3$ ?
Récurrente sur $\mathbb Z$ et $\mathbb Z^2$, transiente sur $\mathbb Z^3$ (Pólya).
@q Pourquoi faut-il l'apériodicité pour $P^n(x,y)\to\pi(y)$ ?
Contre-exemple : la chaîne qui alterne entre deux états, $P^n$ ne converge pas.

@video FNtTjho9Q5Y matrice de transition d'une chaîne de Markov (Øljen)
@video -N4EpSenVrM développement : Perron-Frobenius (Alpha Math Agreg)
