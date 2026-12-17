@chapitre P2 | Probabilités : niveau agrégation | phase=2 | heures=16
@intro
Le chapitre décisif pour l'option A. On reprend P1 dans le cadre de la théorie de la mesure (B7) : lois à densité, fonctions caractéristiques, modes de convergence, lois des grands nombres, théorème central limite, vecteurs gaussiens, espérance conditionnelle. Le cours en 15 vidéos d'Alpha Math Agreg sert de colonne vertébrale ; les vidéos de Statoscope donnent les calculs détaillés.

@sous P2.1 | Variables aléatoires réelles, lois, densités | heures=3
@cours
Soit $(\Omega,\mathcal A,P)$ un espace probabilisé.

> **Définition.** Une **variable aléatoire réelle** est une application $X:\Omega\to\mathbb R$ telle que $\forall B\in\mathcal B(\mathbb R),\ X^{-1}(B)=\{X\in B\}\in\mathcal A$. Sa **loi** est la probabilité $P_X$ sur $(\mathbb R,\mathcal B(\mathbb R))$ définie par $P_X(B)=P(X\in B)$.

> **En clair.** On oublie l'univers $\Omega$ et on ne garde que la façon dont la masse de probabilité se répartit sur la droite réelle.

> **Théorème (fonction de répartition).** $F_X(x)=P(X\le x)$ est croissante, continue à droite, de limite $0$ en $-\infty$ et $1$ en $+\infty$, et $\forall x,\ P(X=x)=F_X(x)-F_X(x^-)$. Deux variables ont la même loi $\iff$ elles ont la même fonction de répartition.

> **Définition.** $X$ est **à densité** s'il existe $f:\mathbb R\to\mathbb R_+$ intégrable, d'intégrale $1$, telle que $\forall B\in\mathcal B(\mathbb R),\ P(X\in B)=\int_Bf(x)\,dx$. Alors $F_X$ est continue, et $F_X'(x)=f(x)$ en tout point où $f$ est continue.

> **En clair.** La densité est une « masse par unité de longueur » : $P(X\in[x,x+h])\approx f(x)h$. Une variable à densité ne charge aucun point : $P(X=x)=0$ pour tout $x$.

> **Théorème (transfert).** Pour $\varphi:\mathbb R\to\mathbb R$ borélienne, $\varphi(X)$ est intégrable $\iff\int_{\mathbb R}|\varphi|\,dP_X<+\infty$, et alors $E(\varphi(X))=\int_{\mathbb R}\varphi\,dP_X$, soit $E(\varphi(X))=\int_{\mathbb R}\varphi(x)f(x)\,dx$ si $X$ a pour densité $f$.

> **Méthode (fonction test).** Pour trouver la loi de $Y=g(X)$, on cherche $f_Y$ telle que, pour toute $h$ continue bornée, $E(h(Y))=\int h(y)f_Y(y)\,dy$, en faisant un changement de variable dans $E(h(g(X)))=\int h(g(x))f_X(x)\,dx$.

> **Proposition (lois usuelles à densité).**
>
> | Loi | Densité | $E(X)$ | $V(X)$ |
> |---|---|---|---|
> | $\mathcal U([a,b])$ | $\frac1{b-a}\mathbf 1_{[a,b]}(x)$ | $\frac{a+b}2$ | $\frac{(b-a)^2}{12}$ |
> | $\mathcal E(\lambda)$ | $\lambda e^{-\lambda x}\mathbf 1_{x\ge0}$ | $\frac1\lambda$ | $\frac1{\lambda^2}$ |
> | $\mathcal N(m,\sigma^2)$ | $\frac1{\sigma\sqrt{2\pi}}e^{-\frac{(x-m)^2}{2\sigma^2}}$ | $m$ | $\sigma^2$ |
> | Cauchy | $\frac1{\pi(1+x^2)}$ | n'existe pas | n'existe pas |

> **En clair.** Exponentielle : durée de vie sans vieillissement ($P(X>s+t\mid X>s)=P(X>t)$). Normale : somme de nombreux petits effets indépendants (TCL). Cauchy : contre-exemple universel, sans espérance.

> **Proposition (simulation par inversion).** Si $U\sim\mathcal U([0,1])$ et $F$ est une fonction de répartition continue strictement croissante, alors $F^{-1}(U)$ a pour fonction de répartition $F$.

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

@bib proba/va4-vacontinue
@bib proba/va5-vacontinueusuelles
@bib proba/va1-generale | répartition
@bib proba/vectalea | continus

@sous P2.2 | Indépendance, fonction caractéristique | heures=3
@cours
> **Définition.** Des variables aléatoires réelles $X_1,\dots,X_n$ sont **indépendantes** si
> $$\forall(B_1,\dots,B_n)\in\mathcal B(\mathbb R)^n,\quad P(X_1\in B_1,\dots,X_n\in B_n)=\prod_{i=1}^nP(X_i\in B_i),$$
> c'est-à-dire si la loi du vecteur $(X_1,\dots,X_n)$ est le produit $P_{X_1}\otimes\dots\otimes P_{X_n}$.

> **Théorème.** Si $X_1,\dots,X_n$ sont indépendantes et $g_1,\dots,g_n$ boréliennes avec $g_i(X_i)$ intégrables, alors $E\left(\prod_ig_i(X_i)\right)=\prod_iE(g_i(X_i))$. Si $X_i$ a pour densité $f_i$, les $X_i$ sont indépendantes $\iff(X_1,\dots,X_n)$ a pour densité $(x_1,\dots,x_n)\mapsto\prod_if_i(x_i)$. Si $X,Y$ sont indépendantes à densités $f_X,f_Y$, $X+Y$ a pour densité $f_X*f_Y$.

> **En clair.** Indépendantes : connaître la valeur de l'une ne change rien à la loi des autres. Les probabilités et les espérances de produits se factorisent ; la loi d'une somme est une convolution.

> **Définition et théorème (fonction caractéristique).** $\varphi_X(t)=E(e^{itX})$, $t\in\mathbb R$. Elle est continue, $|\varphi_X|\le1$, $\varphi_X(0)=1$, et elle **caractérise la loi** : $\varphi_X=\varphi_Y\iff P_X=P_Y$. Si $X$ et $Y$ sont indépendantes, $\varphi_{X+Y}=\varphi_X\varphi_Y$.

> **En clair.** C'est la transformée de Fourier de la loi. Comme pour la fonction génératrice, elle transforme la somme de variables indépendantes en produit, mais elle existe pour toute variable.

> **Théorème (moments).** Si $E(|X|^n)<+\infty$, alors $\varphi_X$ est de classe $C^n$ et $\forall k\le n,\ \varphi_X^{(k)}(0)=i^kE(X^k)$. En particulier, si $E(X^2)<+\infty$, $\varphi_X(t)=1+itE(X)-\frac{t^2}2E(X^2)+o(t^2)$ quand $t\to0$.

> **Proposition (exemples).** $\varphi_{\mathcal N(0,1)}(t)=e^{-t^2/2}$ ; $\varphi_{\mathcal N(m,\sigma^2)}(t)=e^{imt-\sigma^2t^2/2}$ ; $\varphi_{\mathcal P(\lambda)}(t)=e^{\lambda(e^{it}-1)}$ ; Cauchy : $e^{-|t|}$.

> **Théorème (inversion).** Si $\varphi_X$ est intégrable sur $\mathbb R$, $X$ admet la densité continue $f(x)=\frac1{2\pi}\int_{\mathbb R}e^{-itx}\varphi_X(t)\,dt$.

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

@bib proba/va1-generale | génératrice
@bib proba/va1-generale | caractéristique

@sous P2.3 | Modes de convergence, lois des grands nombres | heures=4
@cours
Soient $(X_n)$ et $X$ des variables aléatoires réelles sur $(\Omega,\mathcal A,P)$.

> **Définition (modes de convergence).**
> - Presque sûre : $P\big(\{\omega:X_n(\omega)\to X(\omega)\}\big)=1$.
> - Dans $L^p$ ($p\ge1$) : $E(|X_n-X|^p)\to0$.
> - En probabilité : $\forall\varepsilon>0,\ P(|X_n-X|>\varepsilon)\to0$.
> - En loi : $E(h(X_n))\to E(h(X))$ pour toute $h:\mathbb R\to\mathbb R$ continue bornée.

> **En clair.** P.s. : presque chaque trajectoire converge. $L^p$ : l'écart moyen tend vers $0$. En probabilité : les grands écarts deviennent rares. En loi : seules les lois se rapprochent ; les variables elles-mêmes peuvent n'avoir rien à voir (on peut même changer d'espace).

> **Théorème (liens).** p.s. $\Rightarrow$ en probabilité ; $L^p\Rightarrow$ en probabilité ; en probabilité $\Rightarrow$ en loi. Si $X_n\to X$ en probabilité, une sous-suite converge presque sûrement. Si $X_n\to c$ en loi avec $c$ constante, alors $X_n\to c$ en probabilité. Les autres implications sont fausses en général.

> **Méthode.** Pour une convergence p.s. : montrer $\forall\varepsilon>0,\ \sum_nP(|X_n-X|>\varepsilon)<+\infty$ et appliquer Borel-Cantelli. Pour passer de p.s. à $L^1$ : convergence dominée (ou uniforme intégrabilité).

> **Théorème (loi forte des grands nombres).** Si $(X_n)_{n\ge1}$ est une suite de variables **indépendantes et de même loi**, avec $E(|X_1|)<+\infty$, alors
> $$\bar X_n=\frac1n\sum_{k=1}^nX_k\xrightarrow[n\to+\infty]{}E(X_1)\quad\text{presque sûrement et dans }L^1.$$

> **En clair.** La moyenne empirique converge vers l'espérance sur presque toute réalisation, pas seulement « avec grande probabilité ». Sous l'hypothèse plus forte $E(X_1^4)<\infty$, la preuve est courte : $E\big((\bar X_n-m)^4\big)=O(n^{-2})$, Markov, puis Borel-Cantelli. Applications : méthode de Monte-Carlo, consistance des estimateurs, Glivenko-Cantelli.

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

@bib proba/probalimites | notions
@bib proba/probalimites | grands nombres
@bib proba/probalimites | Borel

@sous P2.4 | Convergence en loi, théorème central limite | heures=3
@cours
> **Théorème (caractérisations de la convergence en loi).** Les assertions suivantes sont équivalentes : (i) $X_n\to X$ en loi ; (ii) $F_{X_n}(x)\to F_X(x)$ en tout point $x$ où $F_X$ est continue ; (iii) (Lévy) $\forall t\in\mathbb R,\ \varphi_{X_n}(t)\to\varphi_X(t)$. Pour des variables à valeurs dans $\mathbb Z$ : $X_n\to X$ en loi $\iff\forall k\in\mathbb Z,\ P(X_n=k)\to P(X=k)$.

> **Théorème (Lévy, forme forte).** Si $\varphi_{X_n}$ converge simplement vers une fonction $\varphi$ **continue en $0$**, alors $\varphi$ est la fonction caractéristique d'une variable $X$ et $X_n\to X$ en loi.

> **Théorème (central limite).** Soit $(X_n)_{n\ge1}$ une suite i.i.d. avec $E(X_1^2)<+\infty$, $m=E(X_1)$ et $\sigma^2=V(X_1)>0$. Alors
> $$\sqrt n\,\frac{\bar X_n-m}{\sigma}=\frac{X_1+\dots+X_n-nm}{\sigma\sqrt n}\xrightarrow[n\to+\infty]{\text{loi}}\mathcal N(0,1),$$
> c'est-à-dire $\forall a<b,\ P\left(a\le\sqrt n\frac{\bar X_n-m}\sigma\le b\right)\to\int_a^b\frac{e^{-x^2/2}}{\sqrt{2\pi}}\,dx$.

> **En clair.** La loi des grands nombres dit que $\bar X_n-m\to0$ ; le TCL dit à quelle vitesse et avec quelle forme : les fluctuations sont d'ordre $\frac\sigma{\sqrt n}$ et suivent une gaussienne, **quelle que soit** la loi de départ. Preuve : $\varphi_{\sqrt n(\bar X_n-m)/\sigma}(t)=\left(1-\frac{t^2}{2n}+o\!\left(\frac1n\right)\right)^n\to e^{-t^2/2}$, puis Lévy.

> **Proposition (approximations classiques).** $\mathcal B(n,p_n)\to\mathcal P(\lambda)$ en loi si $np_n\to\lambda$ ; Moivre-Laplace : si $S_n\sim\mathcal B(n,p)$, $\frac{S_n-np}{\sqrt{np(1-p)}}\to\mathcal N(0,1)$ ; si $X_n\sim\mathcal G(\frac\lambda n)$, $\frac{X_n}n\to\mathcal E(\lambda)$.

> **Lemme (Slutsky).** Si $X_n\to X$ en loi et $Y_n\to c$ en probabilité ($c$ constante), alors $X_n+Y_n\to X+c$ et $X_nY_n\to cX$ en loi.

> **En clair.** On peut remplacer un paramètre inconnu par un estimateur consistant sans changer la loi limite. Intervalle de confiance asymptotique de niveau $95\,\%$ pour $m$ : $\left[\bar X_n-1{,}96\frac{\hat\sigma_n}{\sqrt n},\ \bar X_n+1{,}96\frac{\hat\sigma_n}{\sqrt n}\right]$.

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

@bib proba/probalimites | central
@bib proba/probalimites | Poisson

@sous P2.5 | Vecteurs gaussiens, espérance conditionnelle | heures=3
@cours
> **Définition.** Un vecteur aléatoire $X=(X_1,\dots,X_d)$ est **gaussien** si pour tout $a\in\mathbb R^d$, $\langle a,X\rangle=\sum_ia_iX_i$ suit une loi normale (éventuellement dégénérée, c'est-à-dire constante).

> **Théorème.** Si $X$ est gaussien, de moyenne $m=E(X)$ et de matrice de covariance $\Gamma=\big(\operatorname{Cov}(X_i,X_j)\big)_{i,j}$, alors $\forall t\in\mathbb R^d,\ \varphi_X(t)=E\big(e^{i\langle t,X\rangle}\big)=\exp\left(i\langle t,m\rangle-\frac12{}^t\!t\,\Gamma\,t\right)$ ; la loi de $X$ est donc déterminée par $(m,\Gamma)$, notée $\mathcal N_d(m,\Gamma)$. $\Gamma$ est symétrique positive. Si $\Gamma$ est inversible, $X$ a pour densité
> $$f(x)=\frac{1}{(2\pi)^{d/2}\sqrt{\det\Gamma}}\exp\left(-\frac12{}^t(x-m)\,\Gamma^{-1}(x-m)\right).$$
> Pour $A\in\mathcal M_{k,d}(\mathbb R)$ et $b\in\mathbb R^k$, $AX+b\sim\mathcal N_k(Am+b,A\Gamma\,{}^t\!A)$.

> **Théorème (indépendance).** Si $X$ est un vecteur gaussien, ses composantes $X_1,\dots,X_d$ sont indépendantes $\iff\Gamma$ est diagonale.

> **Attention.** Il faut que le **vecteur** soit gaussien, pas seulement chaque composante. Si $X\sim\mathcal N(0,1)$ et $\varepsilon=\pm1$ (équiprobable) est indépendante de $X$, alors $Y=\varepsilon X\sim\mathcal N(0,1)$ et $\operatorname{Cov}(X,Y)=0$, mais $X$ et $Y$ ne sont pas indépendantes ($|X|=|Y|$), et $X+Y$ n'est pas gaussienne ($P(X+Y=0)=\frac12$).

> **En clair.** Dans le monde gaussien, « non corrélé » équivaut à « indépendant » : tout est déterminé par les moyennes et les covariances, c'est-à-dire par de la géométrie euclidienne. C'est la base du théorème de Cochran et des tests sur échantillons gaussiens (lois du $\chi^2$ et de Student).

> **Définition et théorème (espérance conditionnelle).** Soit $\mathcal B\subset\mathcal A$ une sous-tribu et $X\in L^2(\Omega,\mathcal A,P)$. $E(X\mid\mathcal B)$ est la projection orthogonale de $X$ sur le sous-espace fermé $L^2(\Omega,\mathcal B,P)$ : c'est l'unique (p.s.) variable $Y$, $\mathcal B$-mesurable et de carré intégrable, telle que $E(XZ)=E(YZ)$ pour toute $Z$ $\mathcal B$-mesurable bornée. La définition s'étend à $X\in L^1$.

> **En clair.** $E(X\mid\mathcal B)$ est la meilleure prédiction de $X$ (au sens des moindres carrés) quand on ne connaît que l'information contenue dans $\mathcal B$.

> **Proposition.** Linéarité ; $E\big(E(X\mid\mathcal B)\big)=E(X)$ ; si $X$ est indépendante de $\mathcal B$, $E(X\mid\mathcal B)=E(X)$ ; si $Z$ est $\mathcal B$-mesurable bornée, $E(ZX\mid\mathcal B)=Z\,E(X\mid\mathcal B)$. Cas discret : si $Y$ prend les valeurs $y$ avec $P(Y=y)>0$, $E(X\mid Y)=\sum_yE(X\mid Y=y)\mathbf 1_{\{Y=y\}}$.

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
> **Définition.** Un **modèle statistique** est une famille de lois $(P_\theta)_{\theta\in\Theta}$ ; on observe un échantillon $X_1,\dots,X_n$ i.i.d. de loi $P_\theta$, $\theta$ inconnu. Un **estimateur** de $g(\theta)$ est une variable $\hat\theta_n=T_n(X_1,\dots,X_n)$ avec $T_n$ mesurable (ne dépendant pas de $\theta$).

> **Définition (qualités).** Pour tout $\theta\in\Theta$ :
> - biais : $b_\theta(\hat\theta_n)=E_\theta(\hat\theta_n)-g(\theta)$ ; sans biais si $b_\theta=0$ ;
> - consistance : $\hat\theta_n\to g(\theta)$ en probabilité sous $P_\theta$ (forte si p.s.) ;
> - risque quadratique : $R_\theta(\hat\theta_n)=E_\theta\big((\hat\theta_n-g(\theta))^2\big)=V_\theta(\hat\theta_n)+b_\theta(\hat\theta_n)^2$ ;
> - normalité asymptotique : $\sqrt n\,(\hat\theta_n-g(\theta))\to\mathcal N(0,\sigma^2(\theta))$ en loi.

> **En clair.** On cherche une fonction des données qui tombe près de la vraie valeur, quelle qu'elle soit. Le risque quadratique sépare deux sources d'erreur : la dispersion (variance) et le décalage systématique (biais).

> **Méthodes.** Moments : on résout $E_\theta(X_1^k)=\frac1n\sum_iX_i^k$ en $\theta$ ; la consistance vient de la loi des grands nombres. Maximum de vraisemblance : $\hat\theta_n$ maximise $L_n(\theta)=\prod_{i=1}^nf_\theta(X_i)$ (densité ou probabilité), en pratique $\ln L_n$.

> **Exemples.** $\bar X_n$ est sans biais et fortement consistant pour $E_\theta(X_1)$. $S_n^2=\frac1{n-1}\sum_{i=1}^n(X_i-\bar X_n)^2$ est sans biais pour $V_\theta(X_1)$. Pour $\mathcal U([0,\theta])$, l'EMV est $M_n=\max_iX_i$, avec $E_\theta(M_n)=\frac n{n+1}\theta$ et un risque en $O(n^{-2})$.

> **Définition (intervalle de confiance).** $[A_n,B_n]$ (bornes calculables à partir des données) est un intervalle de confiance de niveau $1-\alpha$ pour $g(\theta)$ si $\forall\theta,\ P_\theta\big(g(\theta)\in[A_n,B_n]\big)\ge1-\alpha$ ; asymptotique si cela vaut à la limite $n\to\infty$. On les construit exactement dans le modèle gaussien (Student, $\chi^2$), asymptotiquement par le TCL et Slutsky, ou sans asymptotique par Bienaymé-Tchebychev ou Hoeffding.

> **Théorème (Glivenko-Cantelli).** Avec $F_n(x)=\frac1n\sum_{i=1}^n\mathbf 1_{\{X_i\le x\}}$, $\sup_{x\in\mathbb R}|F_n(x)-F(x)|\to0$ presque sûrement.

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

@bib proba/statinferentielle

@sous P3.2 | Tests statistiques | heures=3
@cours
> **Définition.** On teste une hypothèse $H_0:\theta\in\Theta_0$ contre $H_1:\theta\in\Theta_1$ ($\Theta_0\cap\Theta_1=\varnothing$). Un **test** est une région de rejet $R$ (événement calculable à partir des données) : on rejette $H_0$ si l'on observe $R$. Le **niveau** est $\alpha=\sup_{\theta\in\Theta_0}P_\theta(R)$ ; la **puissance** est $\theta\in\Theta_1\mapsto P_\theta(R)$. Erreur de première espèce : rejeter $H_0$ vraie (probabilité $\le\alpha$) ; de seconde espèce : conserver $H_0$ fausse.

> **En clair.** Un test est dissymétrique : on contrôle d'abord le risque d'accuser à tort $H_0$, et on espère ensuite détecter $H_1$ quand elle est vraie. Ne pas rejeter $H_0$ ne prouve pas qu'elle est vraie : les données ne permettent simplement pas de la contredire.

> **Définition (p-valeur).** Pour une statistique de test $T$ avec rejet quand $T$ est grande, et une observation $t$, la p-valeur est $\sup_{\theta\in\Theta_0}P_\theta(T\ge t)$ : c'est le plus petit niveau auquel on rejetterait $H_0$ au vu des données.

> **Méthode.** 1) Formuler $H_0$ et $H_1$. 2) Choisir une statistique $T$ dont la loi sous $H_0$ est connue (exactement ou asymptotiquement). 3) Déterminer la région de rejet de niveau $\alpha$. 4) Conclure, avec les précautions ci-dessus.

> **Exemples.** Test de Student sur une moyenne (échantillon gaussien, $\sqrt n\frac{\bar X_n-m_0}{S_n}$ suit la loi de Student à $n-1$ degrés de liberté sous $H_0$) ; comparaison de deux proportions (TCL) ; test du $\chi^2$ d'adéquation : sous $H_0$, $\sum_{j=1}^k\frac{(N_j-np_j)^2}{np_j}\to\chi^2(k-1)$ en loi.

> **Théorème (Neyman-Pearson).** Pour deux hypothèses simples $H_0:\theta=\theta_0$ et $H_1:\theta=\theta_1$, le test qui rejette $H_0$ quand $\frac{L_n(\theta_1)}{L_n(\theta_0)}>k$, avec $k$ choisi pour que le niveau soit exactement $\alpha$, est le plus puissant parmi les tests de niveau $\le\alpha$.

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
Soit $E$ un ensemble fini ou dénombrable.

> **Définition.** Une matrice $P=(P(x,y))_{x,y\in E}$ est **stochastique** si $\forall x,y,\ P(x,y)\ge0$ et $\forall x,\ \sum_yP(x,y)=1$. Une suite $(X_n)$ à valeurs dans $E$ est une **chaîne de Markov** de matrice de transition $P$ si pour tout $n$ et tous $x_0,\dots,x_n,y$ avec $P(X_0=x_0,\dots,X_n=x_n)>0$ :
> $$P(X_{n+1}=y\mid X_0=x_0,\dots,X_n=x_n)=P(x_n,y).$$
> Si $\mu_0$ est la loi de $X_0$ (vecteur ligne), la loi de $X_n$ est $\mu_0P^n$.

> **En clair.** Le futur ne dépend du passé qu'à travers le présent : la chaîne « oublie » comment elle est arrivée là où elle est. $P^n(x,y)$ est la probabilité d'aller de $x$ à $y$ en $n$ pas.

> **Définition (classification).** $x$ **mène** à $y$ si $\exists n\ge0,\ P^n(x,y)>0$ ; $x$ et $y$ **communiquent** si chacun mène à l'autre. La chaîne est **irréductible** s'il n'y a qu'une classe de communication. Avec $T_x=\inf\{n\ge1:X_n=x\}$, l'état $x$ est **récurrent** si $P_x(T_x<+\infty)=1$, **transient** sinon. La **période** de $x$ est $\operatorname{pgcd}\{n\ge1:P^n(x,x)>0\}$ ; $x$ est apériodique si elle vaut $1$.

> **Théorème.** $x$ est récurrent $\iff\sum_{n\ge0}P^n(x,x)=+\infty$. Dans une classe de communication, tous les états sont de même nature et ont la même période. Une chaîne irréductible sur $E$ fini est récurrente.

> **En clair.** Récurrent : on revient presque sûrement, et donc une infinité de fois. Transient : on finit par partir pour de bon. La marche aléatoire simple sur $\mathbb Z$ est récurrente si elle est symétrique, transiente sinon ; sur $\mathbb Z^d$ symétrique, elle est récurrente pour $d\le2$ et transiente pour $d\ge3$.

> **Définition et théorème (probabilité invariante).** Une probabilité $\pi$ sur $E$ est **invariante** si $\pi P=\pi$. Si $E$ est fini et la chaîne irréductible, il existe une unique probabilité invariante $\pi$, et $\forall x\in E,\ \pi(x)=\frac1{E_x(T_x)}>0$. Si $\pi(x)P(x,y)=\pi(y)P(y,x)$ pour tous $x,y$ (réversibilité), alors $\pi$ est invariante.

> **Théorème (théorèmes limites, $E$ fini, chaîne irréductible).**
> - Ergodique : pour toute $f:E\to\mathbb R$ et toute loi initiale, $\frac1n\sum_{k=0}^{n-1}f(X_k)\to\sum_{x\in E}\pi(x)f(x)$ presque sûrement.
> - Si de plus la chaîne est apériodique : $\forall x,y\in E,\ P^n(x,y)\xrightarrow[n\to+\infty]{}\pi(y)$.

> **En clair.** À long terme, la proportion de temps passé en $x$ est $\pi(x)$ : une loi des grands nombres pour des variables qui ne sont pas indépendantes. L'apériodicité évite les oscillations déterministes (la chaîne qui alterne entre deux états). Exemples : ruine du joueur, urne d'Ehrenfest, marches sur des graphes, algorithme de Metropolis.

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

@bib proba/marchesaleatoires

