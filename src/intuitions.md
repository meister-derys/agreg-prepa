@intuition F1.1
**L'image.** Une implication $P\Rightarrow Q$ est une **promesse** : « si $P$ arrive, je garantis $Q$ ». La promesse n'est rompue que dans un seul cas : $P$ vrai et $Q$ faux. Si $P$ est faux, on n'a rien promis, donc on n'a pas menti : $P\Rightarrow Q$ est vraie.

**Le réflexe.** Devant « $P\Rightarrow Q$ », on écrit toujours la première ligne : « Supposons $P$. » Puis on marche vers $Q$. Tout le reste de la logique de ce chapitre sert à ne pas se tromper de sens.

**Le piège.** $P\Rightarrow Q$ n'est pas $Q\Rightarrow P$ (la réciproque). « S'il pleut, la route est mouillée » ne dit pas « si la route est mouillée, il pleut ».

@intuition F1.2
**L'image.** Un énoncé à quantificateurs est un **jeu à deux joueurs**. « $\forall$ » : c'est l'adversaire qui choisit. « $\exists$ » : c'est vous qui choisissez, et vous avez le droit d'utiliser tout ce que l'adversaire a déjà choisi avant vous.

Dans « $\forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ |u_n-\ell|\le\varepsilon$ » : l'adversaire choisit un $\varepsilon$ minuscule, vous répondez par un $N$ (qui dépend de $\varepsilon$), puis l'adversaire choisit n'importe quel $n\ge N$, et vous devez gagner.

**Le réflexe pour nier.** On échange les rôles : chaque $\forall$ devient $\exists$, chaque $\exists$ devient $\forall$, et on nie seulement la phrase finale. Mécanique, sans réfléchir au sens.

**Le piège.** L'ordre compte. « $\forall x\ \exists y$ » : $y$ peut dépendre de $x$. « $\exists y\ \forall x$ » : un seul $y$ pour tous. C'est toute la différence entre continuité et continuité uniforme.

@intuition F1.3
**L'image.** Une démonstration est une **suite d'étapes qu'un lecteur pressé peut vérifier une par une**, sans deviner ce que vous avez en tête. Chaque ligne doit dire d'où elle vient (hypothèse, définition, théorème déjà démontré).

**Le réflexe.** Avant d'écrire, se demander : quelle est la forme logique de ce que je dois montrer ? Un « pour tout » se démontre par « Soit $x$… ». Un « il existe » se démontre en **exhibant** l'objet. Une équivalence, par deux implications. Une égalité d'ensembles, par deux inclusions.

**Le piège.** Utiliser un objet qu'on n'a pas introduit (« soit » manquant), ou utiliser ce qu'on veut démontrer.

@intuition F2.1
**Quel type de preuve choisir ?** Un aiguillage simple.
- La conclusion est **positive et constructive** (« $f$ est continue », « $x\in A$ ») : preuve directe.
- La conclusion est **négative** (« n'est pas rationnel », « n'est pas borné », « il n'existe pas ») : absurde. Une négation ne donne rien à manipuler ; la supposer fausse donne un objet concret.
- L'hypothèse est **négative** (« si $n^2$ est pair… » est plus facile à exploiter sous la forme « si $n$ est impair… ») : contraposée.
- Un objet se comporte différemment selon un critère (signe, parité, $x$ dans $A$ ou non) : disjonction de cas.

**Le piège.** Un raisonnement par l'absurde qui ne se sert jamais de l'hypothèse absurde est en fait une preuve directe mal présentée.

@intuition F2.2
**L'image.** Des dominos. Il faut deux choses, et deux seulement : le premier tombe (initialisation), et chaque domino qui tombe fait tomber le suivant (hérédité).

**Le pattern.** La récurrence s'impose dès qu'un objet est **défini à partir du précédent** : suites récurrentes, sommes $\sum_{k=1}^n$, puissances $A^n$, dérivées $n$-ièmes, polynômes de degré $n$, matrices de taille $n$ (on enlève une ligne et une colonne).

**Le réflexe.** Écrire noir sur blanc la propriété $P(n)$ **avant** de commencer. La moitié des récurrences ratées viennent d'un $P(n)$ flou ou trop faible. Si l'hérédité bloque, renforcer $P(n)$ (récurrence forte, ou propriété plus précise).

@intuition F2.3
**L'image.** Un enquêteur. **Analyse** : « Supposons qu'un coupable existe. Que doit-il forcément vérifier ? » On obtient un suspect unique (c'est déjà l'unicité). **Synthèse** : on vérifie que ce suspect convient vraiment (c'est l'existence).

**Le pattern.** Toute écriture « $f=g+h$ avec $g$ comme ceci et $h$ comme cela » se traite ainsi. Exemple type : fonction paire plus fonction impaire. En analyse, on trouve $g(x)=\frac{f(x)+f(-x)}2$ ; en synthèse on vérifie.

**Le piège.** Oublier la synthèse : l'analyse montre seulement que *si* une solution existe, c'est celle-là.

@intuition F3.1
**L'image.** Un ensemble est un **sac** : la seule question qu'on peut lui poser est « tel objet est-il dedans ? ». Pas d'ordre, pas de doublon. $\mathcal P(E)$, c'est le sac qui contient tous les sous-sacs possibles de $E$.

**Le réflexe (le plus important de toute la théorie des ensembles).** Pour montrer $A\subset B$ : « Soit $x\in A$. … Donc $x\in B$. » Pour montrer $A=B$ : deux inclusions. **Toujours**, sans exception, revenir aux éléments. Les dessins (diagrammes de Venn) servent à deviner, jamais à démontrer.

**Traduction.** $\cap$ = « et », $\cup$ = « ou », complémentaire = « non ». Les lois de Morgan ne sont que la négation de « et » et de « ou ».

@intuition F3.2
**L'image.** $\bigcup_{i\in I}A_i$ = « **il existe** un $i$ tel que $x\in A_i$ ». $\bigcap_{i\in I}A_i$ = « **pour tout** $i$, $x\in A_i$ ». Une réunion est un $\exists$, une intersection est un $\forall$. C'est tout.

**Le réflexe.** Devant une réunion ou intersection compliquée, traduire en quantificateurs, raisonner en logique (F1.2), retraduire.

**L'exemple qui débloque.** $\bigcap_{n\ge1}\,]0,\frac1n[=\varnothing$ : pour un $x>0$ donné, il existe un $n$ avec $\frac1n<x$ (Archimède), donc $x$ n'est pas dans tous. Intuition « à la limite il reste $0$ » : fausse, $0$ n'a jamais été dedans.

@intuition F4.1
**L'image.** $f$ envoie des points d'un ensemble de départ vers un ensemble d'arrivée. **Image directe** $f(A)$ : on pousse $A$ vers l'avant, « là où atterrissent les points de $A$ ». **Image réciproque** $f^{-1}(B)$ : on tire $B$ vers l'arrière, « tous les points qui atterrissent dans $B$ ».

**Le réflexe.** $x\in f^{-1}(B)\iff f(x)\in B$ (aucune bijection n'est nécessaire, $f^{-1}(B)$ existe toujours). $y\in f(A)\iff\exists x\in A,\ y=f(x)$.

**Le pattern.** L'image réciproque est « gentille » : elle respecte tout ($\cap$, $\cup$, complémentaire). L'image directe respecte $\cup$ mais pas $\cap$, parce que deux points différents peuvent atterrir au même endroit. C'est pour ça qu'en topologie on définit la continuité par images réciproques.

@intuition F4.2
**L'image.** Des flèches de gauche à droite.
- **Injective** : jamais deux flèches n'arrivent au même point (pas de collision).
- **Surjective** : tout point d'arrivée reçoit au moins une flèche (pas d'oubli).
- **Bijective** : chaque point d'arrivée reçoit exactement une flèche ; on peut remonter les flèches.

**Le réflexe.** Injectivité : « Soient $x,x'$ avec $f(x)=f(x')$. Montrons $x=x'$. » Surjectivité : « Soit $y$. Cherchons $x$ avec $f(x)=y$ » (on résout l'équation). Pour une application linéaire, l'injectivité se teste sur le noyau.

**Le pattern.** Entre deux ensembles finis de même cardinal, injectif $\iff$ surjectif. Même chose en dimension finie (rang). Cette idée reviendra partout.

@intuition F5.1
**L'image.** Une relation d'équivalence, c'est **mettre des lunettes qui rendent certains objets indiscernables**. Avec les lunettes « reste modulo 3 », $2$, $5$ et $8$ se ressemblent. Une classe, c'est un paquet d'objets indiscernables. Le quotient, c'est **l'ensemble des paquets**, où chaque paquet devient un seul point.

**Le pattern.** Construire un objet nouveau par quotient : $\mathbb Z/n\mathbb Z$ (les restes), $\mathbb Q$ (fractions égales, $\frac12=\frac24$), angles ($\mathbb R/2\pi\mathbb Z$), $L^p$ (fonctions égales presque partout), groupes quotients.

**Le réflexe.** Quand on définit une opération sur des classes, vérifier qu'elle **ne dépend pas du représentant** choisi dans le paquet (« bien défini »). C'est la seule vérification délicate, et le jury la demande toujours.

@intuition F5.2
**L'image.** La borne supérieure d'un ensemble majoré, c'est **le plafond le plus bas**. Pas forcément un élément de l'ensemble : $\sup\,]0,1[=1$.

**Le réflexe.** Pour montrer $M=\sup A$, deux choses : (1) $M$ majore $A$ ; (2) on ne peut pas descendre en dessous : pour tout $\varepsilon>0$, il existe $a\in A$ avec $a>M-\varepsilon$. Le (2) se traduit en suites : il existe $a_n\in A$ avec $a_n\to M$.

**Le piège.** Un ordre n'est pas forcément total : pour l'inclusion, deux parties ne sont pas toujours comparables. Maximal (rien au-dessus) n'est pas maximum (au-dessus de tout).

@intuition F6.1
**L'image.** Compter, c'est **mettre en bijection avec $\{1,\dots,n\}$**. Presque tout dénombrement se ramène à : « je construis l'objet en une suite de choix, et je multiplie les nombres de choix ».

**Le pattern.** Ordre important et répétition permise : $n^p$. Ordre important sans répétition : $\frac{n!}{(n-p)!}$. Ordre sans importance : $\binom np$. Pour un « au moins un », passer au complémentaire.

**Le réflexe.** Pour démontrer une formule avec des $\binom nk$, chercher un **double comptage** : compter le même ensemble de deux façons. C'est souvent plus court qu'une récurrence.

@intuition F6.2
**L'image.** Un ensemble est **dénombrable** si on peut **numéroter** ses éléments $x_0,x_1,x_2,\dots$ sans en oublier : faire une liste infinie. $\mathbb N\times\mathbb N$ se liste en parcourant les diagonales. $\mathbb Q$ aussi.

**L'argument diagonal (Cantor), en une phrase.** Si quelqu'un prétend avoir listé tous les réels de $[0,1[$, on fabrique un réel qui diffère du 1er à la 1re décimale, du 2e à la 2e, etc. Il n'est dans la liste nulle part. Donc aucune liste n'est complète.

**Le pattern.** Pour montrer qu'un ensemble est dénombrable : l'injecter dans $\mathbb N$ ou dans un ensemble déjà connu dénombrable (réunion dénombrable de dénombrables, produit fini). Pour montrer qu'il ne l'est pas : il contient une copie de $\mathbb R$ ou de $\{0,1\}^{\mathbb N}$.

**Rassurez-vous.** À l'agrégation, la théorie des ensembles se limite à ce chapitre et aux deux précédents. Pas d'axiomes de ZF, pas d'ordinaux.

@intuition F7.1
**L'image.** $\mathbb Q$ est une droite **trouée** ($\sqrt2$ manque). $\mathbb R$ est la même droite **sans trous**. L'axiome de la borne supérieure est la formulation précise de « sans trous ».

**Le pattern.** Archimède (« on finit toujours par dépasser ») sert à fabriquer des entiers : partie entière, $\frac1n<\varepsilon$, existence d'un rationnel entre deux réels.

**Le réflexe.** Pour montrer qu'un réel existe sans le connaître (racine de $x^2=2$, point fixe, limite), on le définit comme un $\sup$ bien choisi.

@intuition F7.2
**L'image.** Entre deux réels aussi proches que vous voulez, il y a toujours un rationnel : on prend une graduation de pas $\frac1n$ plus fine que l'écart, et l'une des graduations tombe forcément dedans.

**Le pattern.** **Densité + continuité = on connaît tout.** Si deux fonctions continues coïncident sur $\mathbb Q$, elles coïncident sur $\mathbb R$. C'est le schéma pour résoudre $f(x+y)=f(x)+f(y)$ : on trouve $f$ sur $\mathbb N$, puis $\mathbb Z$, puis $\mathbb Q$, puis on étend par continuité.

@intuition F7.3
**L'image.** Une suite croissante majorée est un **escalier qui monte sous un plafond** : elle ne peut que s'entasser contre une valeur. C'est le $\sup$ de ses termes.

**Le réflexe.** Devant une suite récurrente $u_{n+1}=f(u_n)$ : 1) étudier la monotonie (signe de $u_{n+1}-u_n$, ou monotonie de $f$) ; 2) trouver un majorant ou minorant ; 3) conclure à la convergence, puis la limite est un point fixe de $f$ si $f$ est continue.

**Le piège.** Écrire « $\lim u_n$ » avant d'avoir prouvé qu'elle existe.

@intuition F7.4
**L'image.** **Bolzano-Weierstrass** : si vous placez une infinité de points dans un segment, ils s'accumulent forcément quelque part (coupez en deux, une moitié contient une infinité de points, recommencez). **Cauchy** : les termes finissent par être proches **les uns des autres**, sans qu'on sache vers quoi ils vont.

**Le pattern.** Bolzano-Weierstrass est l'outil n°1 pour **prouver une existence par l'absurde** : on suppose le contraire, on obtient une suite de « mauvais » points, on en extrait une sous-suite convergente, et la limite contredit l'hypothèse. Vous reverrez ce schéma pour les bornes atteintes, Heine, les compacts.

@intuition A1.1
**L'image.** Un espace vectoriel, c'est **un endroit où l'on peut faire des combinaisons linéaires** $\lambda x+\mu y$ sans en sortir. Vecteurs de $\mathbb R^n$, fonctions, polynômes, suites, matrices : même règles.

**Le réflexe.** Pour montrer que $F$ est un sous-espace vectoriel : $0\in F$ et $F$ stable par combinaisons linéaires. Plus rapide encore : écrire $F$ comme un **noyau** d'application linéaire, ou comme un $\operatorname{Vect}$.

**Le pattern.** Somme directe $F\oplus G=E$ : tout vecteur se décompose **de façon unique**. On le montre comme F2.3 (analyse-synthèse), ou par les dimensions.

@intuition A1.2
**L'image.** Une famille **libre** : aucun vecteur n'est redondant. **Génératrice** : on peut tout fabriquer avec. Une **base** : juste ce qu'il faut. La dimension, c'est le nombre de « degrés de liberté ».

**Le pattern.** En dimension finie $n$ : une famille de $n$ vecteurs est une base dès qu'elle est libre **ou** génératrice. On ne vérifie que la moitié.

**Le réflexe.** Liberté : « Supposons $\sum\lambda_ix_i=0$ » puis on applique quelque chose (évaluer en un point, dériver, appliquer $u$, faire tendre vers l'infini) pour isoler les $\lambda_i$.

@intuition A1.3
**L'image.** Une application linéaire **écrase** une partie de l'espace (le noyau) et **remplit** une partie de l'arrivée (l'image). Le théorème du rang dit que **rien ne se perd** : dimension écrasée + dimension remplie = dimension de départ.

**Le pattern.** Le noyau mesure le défaut d'injectivité, l'image le défaut de surjectivité. Et en dimension finie, avec la même dimension au départ et à l'arrivée, injectif $\iff$ surjectif $\iff$ bijectif (souvenir de F4.2).

**Le réflexe.** Pour résoudre $u(x)=b$ : solutions = une solution particulière + le noyau. C'est vrai pour les systèmes, les équations différentielles linéaires, les suites récurrentes.

@intuition A1.4
**L'image.** Une matrice n'est que **l'application linéaire écrite dans une base**. Changer de base, c'est changer de point de vue sur le même objet : $A'=P^{-1}AP$. Deux matrices semblables sont **le même endomorphisme vu par deux observateurs**.

**Le réflexe.** Une question sur une matrice est souvent plus simple sur l'endomorphisme (et inversement pour les calculs). Tout ce qui ne dépend pas de la base (rang, trace, déterminant, valeurs propres) est un **invariant de similitude**.

@intuition A1.5
**L'image.** Le déterminant est un **volume orienté** : $|\det A|$ est le facteur par lequel $A$ multiplie les volumes. Si $\det A=0$, $A$ aplatit l'espace dans une dimension plus petite : elle n'est pas inversible.

**Le pattern.** Le déterminant est la seule fonction des colonnes multilinéaire, alternée, et qui vaut $1$ sur l'identité. Toutes les propriétés en découlent. Pour calculer : opérations sur les lignes et colonnes pour faire apparaître des zéros, puis développer.

@intuition A2.1
**L'image.** Un groupe, c'est l'ensemble des **transformations réversibles** d'un objet, qu'on peut enchaîner. Les rotations d'un carré, les permutations d'un jeu de cartes, les matrices inversibles. Les axiomes ne disent que ça : on peut composer, ne rien faire, et défaire.

**Le réflexe.** Sous-groupe : non vide et stable par $(x,y)\mapsto xy^{-1}$. Encore plus rapide : un noyau ou une image de morphisme.

**Le pattern.** Un **morphisme** transporte la structure : il suffit de connaître $f$ sur des générateurs.

@intuition A2.2
**L'image.** **Lagrange** : un sous-groupe découpe le groupe en paquets (les classes $gH$) tous de même taille. Donc la taille du sous-groupe divise celle du groupe. Rien de plus qu'un découpage en tranches égales.

**Le pattern.** L'ordre d'un élément divise l'ordre du groupe, donc $g^{|G|}=e$. Appliqué à $(\mathbb Z/p\mathbb Z)^*$, c'est **le petit théorème de Fermat**. Appliqué à $(\mathbb Z/n\mathbb Z)^*$, c'est Euler. L'arithmétique devient de la théorie des groupes.

**Les groupes cycliques** sont les plus simples qui soient : ce sont les « horloges » $\mathbb Z/n\mathbb Z$. Il y en a un seul par taille.

@intuition A2.3
**L'image.** $\mathfrak S_n$ = toutes les façons de **mélanger** $n$ objets. Une permutation se lit comme un ensemble de **cycles disjoints** (qui va où, jusqu'à revenir au départ).

**Le pattern.** Toute question sur une permutation se règle par sa décomposition en cycles : son ordre est le ppcm des longueurs, sa signature est $(-1)^{n-\text{nombre de cycles}}$, deux permutations sont conjuguées ssi elles ont le même « type ».

**Le réflexe.** La signature compte la parité du nombre d'échanges nécessaires pour tout remettre en ordre.

@intuition A3.1
**Pas de panique : l'arithmétique d'agrégation repose sur trois idées.**

**1. La division euclidienne est le moteur de tout.** $a=bq+r$ avec $0\le r<b$. De là sort l'algorithme d'Euclide, donc le pgcd, donc Bézout. Quand vous êtes bloqué, faites une division euclidienne.

**2. Bézout est l'outil n°1.** « $a$ et $b$ premiers entre eux » se traduit **toujours** par « il existe $u,v$ avec $au+bv=1$ ». C'est une égalité, on peut la multiplier, la manipuler. Gauss se démontre en une ligne avec ça : si $a\mid bc$ et $au+bv=1$, alors $c=acu+bcv$ est divisible par $a$.

**3. Les nombres premiers sont les briques.** Tout entier est un produit de premiers, de façon unique. Une question sur la divisibilité se lit sur les exposants dans la décomposition ($a\mid b$ ssi chaque exposant de $a$ est plus petit que celui de $b$).

**Le pattern.** Pour montrer qu'il y a une infinité de premiers d'une certaine forme : mimer Euclide (on suppose qu'il y en a un nombre fini, on fabrique $N=$ produit $+1$ ou une variante, et on regarde ses facteurs premiers).

@intuition A3.2
**L'image.** Calculer modulo $n$, c'est **lire l'heure sur une horloge à $n$ cases** : on ne garde que le reste. $\mathbb Z/n\mathbb Z$ est cette horloge, avec addition et multiplication.

**Le pattern.** On peut **simplifier par $a$** modulo $n$ ssi $a$ est premier avec $n$ (Bézout donne l'inverse). Donc quand $n=p$ est premier, tout élément non nul est inversible : $\mathbb Z/p\mathbb Z$ est un **corps**. C'est la raison pour laquelle les nombres premiers jouent un rôle spécial.

**Le réflexe.** Pour calculer $a^k$ modulo $n$ : réduire l'exposant avec Fermat ($a^{p-1}\equiv1$) ou Euler. Pour résoudre un système de congruences : lemme chinois, qui dit que **compter modulo $mn$, c'est compter modulo $m$ et modulo $n$ en même temps** (si $m\wedge n=1$).

**Pour deviner.** Les petits cas ! Faire un tableau des restes pour $n=5,6,7$ révèle presque toujours le motif.

@intuition A3.3
**L'image.** Un anneau, c'est un endroit où l'on peut **additionner et multiplier** comme dans $\mathbb Z$, mais pas forcément diviser. Un **idéal**, c'est « l'ensemble des multiples de quelque chose » : il absorbe la multiplication ($a\in I\Rightarrow ra\in I$).

**Le pattern.** Les idéaux généralisent la divisibilité : $a\mid b\iff(b)\subset(a)$. Dans $\mathbb Z$ et $\mathbb K[X]$, tout idéal est engendré par un seul élément (anneau principal), et c'est pourquoi pgcd et Bézout y fonctionnent.

**Le réflexe.** Le noyau d'un morphisme d'anneaux est un idéal, et quotienter par un idéal, c'est « décider que ses éléments valent zéro » (souvenir de F5.1). $\mathbb Z/n\mathbb Z$ = « décider que $n=0$ ».

@intuition A3.4
**L'image.** $\mathbb K[X]$ se comporte **exactement comme $\mathbb Z$** : division euclidienne (sur le degré), pgcd, Bézout, Gauss, irréductibles qui jouent le rôle des premiers. Tout ce que vous savez sur les entiers se transpose.

**Le pattern.** $a$ racine de $P$ $\iff(X-a)\mid P$. Un polynôme de degré $n$ a au plus $n$ racines : c'est l'argument pour montrer qu'un polynôme est nul (« il a trop de racines »).

**Le réflexe.** Pour un reste de division par $(X-a)(X-b)$ : évaluer en $a$ et $b$. Pour une racine multiple : dériver.

@intuition B1.1
**L'image.** $u_n\sim v_n$ : les deux suites ont **le même comportement dominant**, comme deux voitures qui roulent à la même vitesse sur le long terme. $o$ : « négligeable devant », la petite voiture reste à l'arrêt devant la grosse.

**Le réflexe.** Pour trouver un équivalent : factoriser par le terme dominant ($n^2+3n=n^2(1+\frac3n)$), puis utiliser les équivalents usuels.

**Le piège.** On ne **somme** pas des équivalents (les termes dominants peuvent s'annuler) et on ne les compose pas par $\exp$. Dès qu'il y a une somme ou une différence, passer aux développements limités.

@intuition B1.2
**L'image.** Une série à termes positifs est **un tas qui ne fait que grandir** : soit il reste borné (convergence), soit il grimpe à l'infini. Pas de troisième possibilité.

**Le pattern.** Tout se ramène à **comparer avec une série de référence** : géométrique ($q^n$) ou de Riemann ($\frac1{n^\alpha}$). La démarche : trouver un équivalent simple du terme général, puis lire la réponse.

**Le réflexe.** $n^\alpha u_n\to0$ avec $\alpha>1$ ? Convergence. Terme général en $\frac1n$ ou plus gros ? Divergence. Terme qui ressemble à une fonction décroissante ? Comparaison avec une intégrale.

@intuition B1.3
**L'image.** Quand les signes alternent, les termes **se compensent**. Une série peut converger « par compensation » sans converger « en valeur absolue » : c'est la semi-convergence, plus fragile (réordonner les termes change la somme).

**L'aiguillage (à appliquer dans l'ordre).** 1) Le terme général tend-il vers $0$ ? Sinon : divergence. 2) Convergence absolue ? Alors c'est gagné, et on retombe sur B1.2. 3) Sinon, série alternée avec $|u_n|$ décroissant ? 4) Sinon, développement asymptotique du terme général : $u_n=$ (terme alterné) + (terme positif d'ordre suivant), et on traite chaque morceau.

@intuition B2.1
**L'image.** Continuité : **pas de saut**, on trace le graphe sans lever le crayon. Le TVI le dit : pour passer de négatif à positif, il faut traverser zéro.

**Le pattern.** Trois théorèmes, trois rôles : **TVI** (existence d'une solution de $f(x)=c$), **bornes atteintes** (existence d'un maximum, sur un segment), **Heine** (contrôle uniforme). Retenez que l'hypothèse « segment » est cruciale pour les deux derniers : c'est la compacité qui travaille (vous le verrez en B4.2).

**Le réflexe.** Pour montrer qu'une fonction n'est **pas** continue : deux suites qui tendent vers le même point, dont les images n'ont pas la même limite.

@intuition B2.2
**L'image.** **Rolle** : si vous partez d'une altitude et revenez à la même, vous êtes passé par un sommet ou un creux, où la pente est nulle. **Accroissements finis** : sur un trajet, votre vitesse instantanée a été égale, à un moment, à votre vitesse moyenne.

**Le pattern.** Les accroissements finis sont **le pont entre information locale (la dérivée) et information globale (la fonction)**. Dérivée positive ⇒ croissante, dérivée bornée ⇒ lipschitzienne.

**Le réflexe.** Pour appliquer Rolle à un problème qui ne s'y prête pas directement, **fabriquer une fonction auxiliaire** qui prend la même valeur aux deux bouts (c'est ce qu'on fait pour démontrer les accroissements finis et Taylor-Lagrange).

@intuition B2.3
**L'image.** Taylor = **approcher une fonction par le polynôme qui lui ressemble le plus près d'un point** : même valeur, même pente, même courbure, etc. Plus on prend de termes, plus ça colle, près du point.

**Le pattern.** Taylor-Young : pour du **local** (limites, équivalents, position par rapport à la tangente). Taylor-Lagrange ou reste intégral : pour du **global** (majorer une erreur, montrer une inégalité sur tout un intervalle).

**Le réflexe pour un DL.** Toujours se demander à quel ordre il faut aller : on développe chaque morceau jusqu'à ce que le premier terme non nul apparaisse dans le résultat.

@intuition B2.4
**L'image.** Convexe : **la corde est au-dessus de l'arc**, la courbe est un bol. Concave : un dôme.

**Le pattern.** **Presque toute inégalité classique est une inégalité de convexité.** Moyenne arithmético-géométrique (concavité de $\ln$), $e^x\ge1+x$ (tangente sous la courbe), $\sin x\ge\frac2\pi x$ (corde sous l'arc concave), Hölder, Jensen. Quand on doit prouver une inégalité, on cherche la fonction convexe cachée.

**Le réflexe.** Convexité d'une fonction $C^2$ : signe de $f''$.

@intuition B3.1
**L'image.** L'intégrale est une **aire**, et une **moyenne continue** : $\frac1{b-a}\int_a^bf$ est la valeur moyenne de $f$. Les sommes de Riemann ne sont que des rectangles qui approchent cette aire.

**Le pattern.** Le théorème fondamental relie les deux mondes : **intégrer et dériver sont inverses**. Une somme $\frac1n\sum f(\frac kn)$ ? C'est une somme de Riemann, la limite est une intégrale.

**Le réflexe.** Pour majorer une intégrale : $|\int f|\le\int|f|\le(b-a)\sup|f|$, ou Cauchy-Schwarz.

@intuition B3.2
**L'image.** Une intégrale généralisée, c'est une aire qui s'étend **jusqu'à l'infini** ou **sous une asymptote**. Converger, c'est avoir une aire finie : la fonction doit décroître assez vite (à l'infini) ou ne pas exploser trop vite (en un point).

**Le pattern.** Exactement comme les séries (B1.2) : on compare à une référence, $\frac1{t^\alpha}$. À l'infini il faut $\alpha>1$, en $0$ il faut $\alpha<1$. Une seule chose à retenir : $\frac1t$ est toujours à la frontière, et diverge des deux côtés.

**Le réflexe.** Identifier **chaque point problématique** (bornes infinies, points où $f$ explose), et étudier chacun séparément.

@intuition P1.1
**L'image.** $P(A\mid B)$ : **on zoome sur le monde où $B$ est arrivé** et on renormalise. Indépendance : savoir que $B$ est arrivé ne change rien à la probabilité de $A$.

**Le pattern.** Quand une expérience se fait **en étapes**, on fait un arbre : probabilités composées le long d'une branche, probabilités totales en sommant les branches. Bayes sert à **remonter** l'arbre (connaître la cause sachant l'effet).

**Le réflexe pour un événement compliqué.** Le décomposer en réunion disjointe, ou passer au complémentaire (« au moins un » devient « aucun »).

@intuition P1.2
**L'image.** L'espérance est **le centre de gravité** de la loi (la moyenne sur un très grand nombre de répétitions). La variance mesure **l'étalement** autour de ce centre.

**Le pattern (le plus rentable de tout le chapitre).** Pour calculer une espérance compliquée, **écrire la variable comme une somme d'indicatrices** : $X=\sum\mathbb 1_{A_i}$, puis $E(X)=\sum P(A_i)$. La linéarité marche même sans indépendance. Binomiale, nombre de points fixes d'une permutation, nombre de records : tout se calcule ainsi.

**Le réflexe.** Somme de variables indépendantes : penser **fonction génératrice** (le produit transforme une somme en produit).

@intuition P1.3
**L'image.** **Markov** : une variable positive de moyenne $1$ ne peut pas valoir $100$ souvent (au plus 1 fois sur 100). **Bienaymé-Tchebychev** : une variable de petite variance reste près de sa moyenne. **Loi des grands nombres** : la moyenne de beaucoup d'essais indépendants se stabilise.

**Le pattern.** Pour montrer qu'une probabilité est petite, on la majore par Markov appliqué à une fonction bien choisie ($X^2$, $e^{tX}$…). C'est la base de toutes les inégalités de concentration.

@intuition A4.1
**L'image.** Un vecteur propre est une **direction que l'application ne fait pas tourner** : elle se contente de l'étirer (par la valeur propre). Diagonaliser, c'est trouver assez de ces directions pour faire une base : dans cette base, l'application n'est plus qu'une collection d'étirements indépendants.

**Le pattern.** Diagonaliser sert à **calculer des puissances** ($A^n=PD^nP^{-1}$), donc à résoudre des suites récurrentes linéaires et des systèmes différentiels.

**Le réflexe.** Pour étudier la diagonalisabilité : polynôme caractéristique, puis comparer dimension des sous-espaces propres et multiplicités. Ou mieux (A4.2) : chercher un polynôme annulateur.

@intuition A4.2
**L'image.** Un polynôme annulateur, c'est **une équation que l'endomorphisme vérifie**. $u^2=u$ dit « projecteur », $u^2=\mathrm{id}$ dit « symétrie ». Les racines du polynôme contiennent les valeurs propres possibles.

**Le pattern (le cœur de la réduction).** **Lemme des noyaux** : factoriser le polynôme annulateur en morceaux premiers entre eux **découpe l'espace** en morceaux stables. C'est Bézout (A3.1) appliqué aux endomorphismes.

**Le réflexe.** « $u$ annule un polynôme scindé à racines simples » $\iff$ « $u$ diagonalisable ». C'est le critère le plus rapide : exemple $u^2=u$, polynôme $X(X-1)$, donc tout projecteur est diagonalisable.

@intuition A4.3
**L'image.** Quand on ne peut pas diagonaliser, on fait **presque** : diagonale + un petit reste **nilpotent** (qui finit par s'annuler quand on l'itère). Dunford : $u=d+n$. Jordan : la forme la plus simple possible, avec des $1$ juste au-dessus de la diagonale.

**Le pattern.** Le nilpotent est **ce qui empêche de diagonaliser**. Dans les calculs ($A^n$, $e^{tA}$), comme $d$ et $n$ commutent, on développe par le binôme, et la somme est **finie** grâce au nilpotent.

@intuition A4.4
**L'image.** $e^{tA}$ fait évoluer un système linéaire au cours du temps : c'est la solution de $X'=AX$. Les valeurs propres de $A$ deviennent des $e^{\lambda t}$ : croissance, décroissance ou rotation.

**Le pattern (topologique).** **Densité + continuité** : pour démontrer une égalité sur toutes les matrices, la démontrer sur une partie dense (inversibles, diagonalisables sur $\mathbb C$) où c'est facile, puis passer à la limite. Même idée qu'en F7.2.

@intuition A5.1
**L'image.** Un quotient $G/H$, c'est **regarder $G$ en décidant que tout ce qui est dans $H$ ne compte pas** (vaut le neutre). On ne peut le faire proprement que si $H$ est stable par conjugaison (distingué) : sinon l'opération sur les paquets n'est pas bien définie.

**Le pattern.** Pour identifier un quotient, ne jamais travailler avec les classes : **trouver un morphisme surjectif dont le noyau est $H$**, et appliquer le premier théorème d'isomorphisme. Exemple : $\det$ donne $GL_n/SL_n\simeq\mathbb K^*$.

@intuition A5.2
**L'image.** Une action de groupe, c'est **un groupe qui fait bouger les éléments d'un ensemble**. Orbite : tous les endroits où un point peut aller. Stabilisateur : les mouvements qui le laissent en place.

**Le pattern (central à l'agrégation).** **Orbite × stabilisateur = taille du groupe.** C'est un outil de **comptage** : pour compter les rotations d'un cube, on regarde où peut aller une face (6 choix) et combien de rotations la fixent (4) : $24$.

**Le réflexe.** Devant un groupe fini abstrait, le **faire agir** sur quelque chose (lui-même par conjugaison, ses sous-groupes, un ensemble géométrique) puis appliquer l'équation aux classes et compter modulo $p$.

@intuition A5.3
**L'image.** Sylow dit qu'un groupe fini contient toujours des sous-groupes de taille la plus grande puissance de $p$ possible, et qu'ils sont tous « pareils » (conjugués). Le comptage $n_p\equiv1\ [p]$ et $n_p\mid m$ **réduit souvent les possibilités à une seule**.

**Le pattern.** Pour classifier les groupes d'un ordre donné : calculer les $n_p$ possibles, montrer que l'un vaut $1$ (donc un sous-groupe distingué), puis assembler.

@intuition A5.4
**L'image.** Les groupes de matrices sont **des groupes de symétries de structures** : $GL_n$ préserve la linéarité, $O_n$ préserve les distances, $SL_n$ préserve les volumes.

**Le pattern.** Générateurs : les transvections, c'est le **pivot de Gauss** déguisé. Les réflexions engendrent $O_n$ : toute isométrie est une composée de « miroirs ».

**Le réflexe.** Compter un groupe de matrices sur $\mathbb F_q$ : choisir les colonnes une par une.

@intuition A6.1
**L'image.** On cherche les anneaux **où l'arithmétique de $\mathbb Z$ marche encore**. Euclidien : on a une division euclidienne. Principal : Bézout marche. Factoriel : la décomposition en « premiers » est unique.

**Le pattern.** Les entiers de Gauss $\mathbb Z[i]$ : **une question sur les sommes de deux carrés devient une question de factorisation**, car $a^2+b^2=(a+ib)(a-ib)$. C'est l'exemple qui justifie toute la théorie.

**Le contre-exemple à retenir.** Dans $\mathbb Z[i\sqrt5]$, $6=2\times3=(1+i\sqrt5)(1-i\sqrt5)$ : deux factorisations différentes.

@intuition A6.2
**L'image.** On **ajoute à un corps une racine qui lui manque**, comme on ajoute $i$ à $\mathbb R$ pour obtenir $\mathbb C$. Le degré de l'extension compte combien de « coordonnées » il faut ($\mathbb C$ est de degré $2$ sur $\mathbb R$ : $a+ib$).

**Le pattern.** **Le degré est multiplicatif** (base télescopique). C'est une arme d'impossibilité : un nombre constructible à la règle et au compas a un degré puissance de $2$, donc $\sqrt[3]2$ (degré $3$) n'est pas constructible.

@intuition A6.3
**L'image.** Les corps finis sont des **horloges où l'on peut aussi diviser**. $\mathbb F_p=\mathbb Z/p\mathbb Z$ ; pour $p^n$ éléments, on ajoute à $\mathbb F_p$ une racine d'un polynôme irréductible de degré $n$ (comme pour $\mathbb C$).

**Le pattern.** Deux faits font presque tout : $x^q=x$ pour tout $x\in\mathbb F_q$ (Lagrange dans $\mathbb F_q^*$) et $\mathbb F_q^*$ est cyclique. Le Frobenius $x\mapsto x^p$ est un morphisme : $(a+b)^p=a^p+b^p$ en caractéristique $p$, car $p$ divise les binomiaux intermédiaires.

@intuition A6.4
**L'image.** Un polynôme irréductible est un **« nombre premier » parmi les polynômes**. Le difficile est de reconnaître qu'il l'est.

**L'aiguillage.** Degré 2 ou 3 : chercher une racine (sur $\mathbb Q$ : candidats $\frac pq$ avec $p\mid a_0$, $q\mid a_n$). Coefficients presque tous divisibles par un même premier $p$ : Eisenstein. Rien ne marche : réduire modulo un petit premier, ou faire un changement $X\mapsto X+1$ pour faire apparaître Eisenstein.

@intuition A7.1
**L'image.** Une forme quadratique, c'est **une « fonction carré » en plusieurs variables** : $q(x,y)=x^2+3xy-y^2$. La réduire (Gauss), c'est la réécrire comme somme et différence de carrés, en complétant les carrés comme pour le trinôme du second degré.

**Le pattern.** La **signature** (nombre de $+$ et de $-$) est la seule chose qui compte sur $\mathbb R$ (Sylvester) : elle dit si la forme est un bol, un dôme, ou une selle de cheval.

@intuition A7.2
**L'image.** Un produit scalaire donne **une géométrie** : longueurs, angles, perpendicularité. La projection orthogonale, c'est **l'ombre à midi** : le point de $F$ le plus proche de $x$.

**Le pattern.** **Minimiser une distance = projeter.** Moindres carrés, meilleure approximation polynomiale, espérance conditionnelle (P2.5), séries de Fourier (B5.4) : c'est toujours le même théorème de projection.

**Le réflexe.** Pythagore : $\|x\|^2=\|p(x)\|^2+\|x-p(x)\|^2$.

@intuition A7.3
**L'image.** Théorème spectral : une matrice symétrique est **un étirement pur, sans rotation**, dans des directions perpendiculaires. Une ellipse a des axes perpendiculaires : ce sont les vecteurs propres.

**Le pattern.** Décomposition polaire : **toute matrice inversible = une rotation (ou réflexion) × un étirement pur**, comme $z=e^{i\theta}r$ pour les complexes. Beaucoup de résultats sur les matrices imitent les nombres complexes : symétrique ↔ réel, orthogonale ↔ module $1$, symétrique positive ↔ réel positif.

@intuition A7.4
**L'image.** Les nombres complexes **sont** la géométrie plane : multiplier par $e^{i\theta}$, c'est tourner ; multiplier par $r>0$, c'est agrandir. Une similitude, c'est $z\mapsto az+b$.

**Le réflexe.** Problème de géométrie plane : traduire en complexes, en mettant l'origine au point le plus symétrique. Alignement, angle droit, triangle équilatéral deviennent des équations simples.

@intuition B4.1
**L'image.** Un **ouvert** : autour de chaque point, il reste **un peu de place** (une petite boule entière). Un **fermé** : il contient **toutes ses limites**, on ne peut pas s'en échapper par une suite.

**Le pattern (le plus utilisé de la topologie).** Pour montrer qu'un ensemble est ouvert ou fermé, **ne pas revenir aux boules** : l'écrire comme $f^{-1}(\text{ouvert})$ ou $f^{-1}(\text{fermé})$ avec $f$ continue. $\{x\mid f(x)<0\}$ est ouvert, $\{x\mid f(x)=0\}$ est fermé.

**Le réflexe.** Dans un espace métrique, **tout se teste avec des suites** : fermé (caractérisation séquentielle), adhérence, continuité.

@intuition B4.2
**L'image.** Un compact est un ensemble **où les suites ne peuvent pas s'échapper** : elles ont toujours une sous-suite qui converge **dedans**. Dans $\mathbb R^n$ : fermé (on ne s'échappe pas par le bord) et borné (on ne s'échappe pas à l'infini).

**Le pattern (à reconnaître partout).** **Compact + continu = maximum atteint.** Dès qu'un énoncé dit « il existe un point où … est maximal / minimal », chercher la compacité. Et le schéma de preuve par l'absurde de F7.4 (suite de mauvais points, extraction, contradiction) est la façon standard d'utiliser la compacité.

**Le réflexe.** En dimension infinie, la boule unité n'est plus compacte : c'est la différence majeure entre dimension finie et infinie.

@intuition B4.3
**L'image.** Connexe : **d'un seul morceau**. Connexe par arcs : on peut aller de n'importe quel point à n'importe quel autre **sans quitter l'ensemble**.

**Le pattern.** Une fonction continue à valeurs dans un ensemble « discret » (entiers, $\{0,1\}$, $\pm1$) sur un connexe est **constante**. C'est le TVI généralisé, et l'argument pour : $\det$ ne change pas de signe sur un chemin dans $GL_n(\mathbb R)$, donc deux composantes.

@intuition B4.4
**L'image.** Complet : **pas de trou**, comme $\mathbb R$ par rapport à $\mathbb Q$ (F7.1). Une suite dont les termes se rapprochent les uns des autres finit par converger vers quelque chose **qui existe**.

**Le pattern.** Le point fixe de Picard est la **méthode générale pour prouver qu'une équation a une unique solution** : on l'écrit $x=f(x)$, on montre que $f$ est contractante sur un espace complet. Cauchy-Lipschitz, inversion locale, méthode de Newton, équations intégrales : même schéma.

**Baire**, en une phrase : un espace complet n'est pas une réunion dénombrable de « petits » morceaux (fermés d'intérieur vide).

@intuition B4.5
**L'image.** En dimension finie, **toutes les façons de mesurer la taille d'un vecteur se valent** (normes équivalentes), et toute application linéaire est continue. En dimension infinie, rien de tout ça : il faut toujours préciser la norme.

**Le réflexe.** Linéaire et continue $\iff$ $\|u(x)\|\le C\|x\|$. Pour montrer qu'elle n'est **pas** continue : une suite de vecteurs de norme $1$ dont les images explosent.

@intuition B5.1
**L'image.** **Convergence simple** : chaque point converge à son rythme, certains très lentement. **Uniforme** : tout le graphe de $f_n$ rentre dans un **tube** de largeur $\varepsilon$ autour de $f$, d'un seul coup.

**Le pattern.** Tous les théorèmes d'interversion (limite et continuité, limite et intégrale, limite et dérivée) demandent de la convergence uniforme (ou de la domination, en B7). Sans elle, les contre-exemples sont des **bosses** qui glissent, se concentrent, ou s'aplatissent.

**Le réflexe.** Pour prouver la convergence uniforme : calculer ou majorer $\sup|f_n-f|$ indépendamment de $x$. Pour une série : convergence normale.

@intuition B5.2
**L'image.** Weierstrass : **n'importe quelle courbe continue sur un segment peut être imitée aussi bien qu'on veut par un polynôme**.

**Le pattern.** **Vérifier sur les polynômes, puis étendre par densité.** Pour montrer qu'une propriété linéaire et continue vaut pour toute fonction continue, il suffit de la vérifier sur les $x^n$. Exemple type : les moments nuls.

@intuition B5.3
**L'image.** Une série entière est **un polynôme de degré infini**. À l'intérieur du disque de convergence, on la manipule comme un polynôme : dériver, intégrer terme à terme.

**Le pattern.** Pour trouver le développement d'une fonction : partir des développements connus et **dériver, intégrer, multiplier, ou trouver une équation différentielle** vérifiée par la fonction, puis y injecter $\sum a_nx^n$ pour obtenir une récurrence sur les $a_n$.

**Le réflexe pour le rayon.** D'Alembert si le terme général a une forme produit ; sinon, comparer avec une série dont on connaît le rayon.

@intuition B5.4
**L'image.** Un signal périodique est **une superposition de sons purs** (sinus et cosinus). Les coefficients de Fourier sont **les volumes de chaque fréquence**. Parseval : **l'énergie totale = la somme des énergies de chaque fréquence**, c'est Pythagore en dimension infinie.

**Le pattern.** Plus $f$ est régulière, plus ses coefficients décroissent vite. Et pour calculer une somme du type $\sum\frac1{n^2}$ : trouver une fonction simple dont les coefficients de Fourier font apparaître ces termes, puis Parseval ou Dirichlet en un point bien choisi.

@intuition B6.1
**L'image.** La différentielle est **la meilleure approximation linéaire** de $f$ près d'un point : en zoomant beaucoup, toute surface lisse ressemble à un plan. Le gradient pointe dans la **direction de plus forte pente**.

**Le pattern.** Extremum : **points critiques**, puis hessienne (comme la dérivée seconde en une variable). Extremum sous contrainte (Lagrange) : au point optimal, le gradient de $f$ est **perpendiculaire à la contrainte** (sinon on pourrait glisser le long de la contrainte pour améliorer).

@intuition B6.2
**L'image.** Inversion locale : si l'approximation linéaire est **inversible**, la fonction l'est aussi **près du point**. Fonctions implicites : si une équation $F(x,y)=0$ définit une courbe sans « point de rebroussement vertical », on peut exprimer $y$ en fonction de $x$ localement.

**Le pattern.** Ce sont des théorèmes d'**existence**. On ne calcule pas l'inverse ; on obtient sa différentielle gratuitement : $d(f^{-1})=(df)^{-1}$.

@intuition B6.3
**L'image.** Équation linéaire : **la solution générale = une solution particulière + toutes les solutions de l'équation homogène** (souvenir de A1.3). Et les solutions homogènes forment un espace de dimension égale à l'ordre.

**Le pattern.** Coefficients constants : polynôme caractéristique (ou $e^{tA}$). Second membre : chercher une solution de la même forme, sinon variation de la constante. Coefficients variables : séries entières, ou changement de variable.

@intuition B6.4
**L'image.** Cauchy-Lipschitz : **le présent détermine l'avenir**, si la loi d'évolution est assez régulière. Deux trajectoires ne se croisent jamais. Une solution ne s'arrête que si elle **part à l'infini**.

**Le pattern.** Pour montrer qu'une solution est définie sur tout $\mathbb R$ : montrer qu'elle reste bornée sur tout intervalle fini (souvent avec Grönwall ou une quantité conservée), et invoquer le théorème de sortie des compacts.

**Le réflexe.** Équation autonome $y'=f(y)$ : les points où $f$ s'annule sont des solutions constantes, et les autres solutions ne peuvent pas les traverser.

@intuition B7.1
**L'image.** Une mesure, c'est **une façon de donner une taille aux ensembles**, qui s'additionne sur des morceaux disjoints. La tribu, c'est **la liste des ensembles auxquels on a le droit de donner une taille** (on ne peut pas le faire pour tous, de façon cohérente).

**Le pattern.** On ne vérifie presque jamais quelque chose sur une tribu entière : on le vérifie sur **une famille simple qui l'engendre** (les intervalles), et un argument général étend. C'est ce qui fait que la fonction de répartition suffit à connaître une loi.

**Rassurez-vous.** La construction de la mesure de Lebesgue est admise à l'agrégation. Ce qui compte, ce sont les théorèmes de B7.2.

@intuition B7.2
**L'image.** L'intégrale de Lebesgue découpe **selon les valeurs** de la fonction, pas selon l'axe des abscisses (Lebesgue : « je range mes pièces par valeur avant de compter »). Ça la rend beaucoup plus souple pour passer à la limite.

**Le pattern (c'est le chapitre le plus utile de l'agrégation).** Pour échanger limite et intégrale : **convergence dominée**. Trouver un $g$ intégrable **indépendant de $n$** avec $|f_n|\le g$. Fonctions positives qui croissent : convergence monotone, sans rien vérifier.

**Le réflexe.** Les contre-exemples sont toujours les mêmes bosses qu'en B5.1 : $n\mathbb 1_{[0,1/n]}$ (masse qui se concentre), $\mathbb 1_{[n,n+1]}$ (masse qui part à l'infini).

@intuition B7.3
**L'image.** Une intégrale à paramètre $F(x)=\int f(x,t)dt$ hérite de la régularité de $f$ en $x$, **pourvu qu'on puisse dominer** indépendamment de $x$.

**Le pattern.** Fubini : on peut **intégrer dans l'ordre qu'on veut** pour une fonction positive (Tonelli), ou intégrable. L'astuce classique : écrire une intégrale simple comme intégrale double ($I^2$ pour Gauss), changer l'ordre ou les coordonnées.

**Le réflexe.** Domination locale : pour la continuité sur $]0,+\infty[$, il suffit de dominer sur chaque $[a,+\infty[$, $a>0$.

@intuition B7.4
**L'image.** $L^2$ est **un espace euclidien de dimension infinie** : on y a des angles, des projections, Pythagore. Toute la géométrie de A7.2 marche encore. $L^p$ mesure la taille d'une fonction de différentes façons : $L^1$ = aire, $L^2$ = énergie, $L^\infty$ = hauteur maximale.

**Le pattern.** La convolution par une petite bosse **lisse** une fonction (moyenne locale). C'est la façon standard d'approcher une fonction quelconque par des fonctions régulières.

@intuition B7.5
**L'image.** La transformée de Fourier est la version **non périodique** des séries de Fourier : elle décompose une fonction sur $\mathbb R$ en **toutes les fréquences** à la fois.

**Le pattern.** **Dérivation ↔ multiplication par $i\xi$**, et **convolution ↔ produit**. Fourier transforme les équations différentielles en équations algébriques. La gaussienne est (à constante près) sa propre transformée : c'est pour ça qu'elle apparaît dans le TCL.

@intuition B8.1
**L'image.** Être dérivable au sens complexe est **beaucoup plus exigeant** qu'au sens réel : la limite doit être la même quelle que soit la direction d'approche dans le plan. Localement, une fonction holomorphe est **une rotation suivie d'un agrandissement** (elle conserve les angles).

**Le pattern.** Cette exigence a des conséquences énormes (B8.2) : holomorphe = développable en série entière. Il n'y a rien de tel en réel.

@intuition B8.2
**L'image.** Formule de Cauchy : **les valeurs sur un cercle déterminent toutes les valeurs à l'intérieur.** Une fonction holomorphe est « rigide » : on ne peut pas la modifier localement sans tout changer.

**Le pattern.** Rigidité ⇒ Liouville (bornée sur $\mathbb C$ ⇒ constante), zéros isolés, prolongement analytique (deux fonctions égales sur un petit segment sont égales partout), principe du maximum. Pour prouver une identité sur $\mathbb C$, **la prouver sur $\mathbb R$** puis prolonger.

@intuition B8.3
**L'image.** Le résidu est **la seule partie de la fonction qui « survit » à un tour complet** autour d'une singularité ($\oint\frac{dz}{z}=2i\pi$, alors que $\oint z^n dz=0$ pour $n\ne-1$).

**Le pattern (calcul d'intégrales réelles).** 1) Choisir une fonction complexe dont la partie réelle (ou la restriction à $\mathbb R$) est l'intégrande. 2) Choisir un contour : demi-cercle pour $\int_{\mathbb R}$, cercle unité pour $\int_0^{2\pi}R(\cos,\sin)$. 3) Calculer les résidus à l'intérieur. 4) Montrer que les morceaux parasites tendent vers $0$.

@intuition P2.1
**L'image.** La loi d'une variable, c'est **la façon dont la masse $1$ est répartie sur $\mathbb R$** : en points (discret) ou étalée selon une densité.

**Le pattern.** **Méthode de la fonction test** pour trouver la loi de $g(X)$ : on écrit $E(h(g(X)))$ comme une intégrale, on fait le changement de variable $y=g(x)$, et on lit la densité devant $h(y)$. C'est la méthode qui marche à tous les coups (voir les vidéos Statoscope).

@intuition P2.2
**L'image.** La fonction caractéristique est **la transformée de Fourier de la loi** (B7.5). Elle encode toute la loi, et transforme les **sommes indépendantes en produits**.

**Le pattern.** Somme de variables indépendantes ⇒ fonction caractéristique (ou génératrice). Moments ⇒ dériver en $0$. Convergence en loi ⇒ Lévy (P2.4).

@intuition P2.3
**L'image.** Les modes de convergence, du plus fort au plus faible : **presque sûre** (chaque trajectoire converge), **en probabilité** (la proportion de mauvaises trajectoires tend vers $0$ à chaque instant), **en loi** (seuls les histogrammes se ressemblent, les variables peuvent être sans rapport).

**Le pattern.** Pour la convergence presque sûre : **Borel-Cantelli** ($\sum P(\text{écart}>\varepsilon)<\infty$). Pour la convergence en probabilité : **Markov/Bienaymé-Tchebychev**. Souvenez-vous de la bosse glissante de B7.2 : elle converge en probabilité mais pas presque sûrement.

@intuition P2.4
**L'image.** Le TCL : **en additionnant beaucoup de petits hasards indépendants, on obtient toujours une gaussienne**, quelle que soit la loi de départ. Les fluctuations de $\bar X_n$ autour de $m$ sont d'ordre $\frac\sigma{\sqrt n}$.

**Le pattern.** Toute convergence en loi se montre par **les fonctions caractéristiques** (Lévy) : on calcule $\varphi_{X_n}$, on fait un développement limité, on passe à la limite. Pour des variables entières, il suffit de $P(X_n=k)\to P(X=k)$.

@intuition P2.5
**L'image.** Un vecteur gaussien est un **nuage en forme d'ellipsoïde** ; la matrice de covariance donne ses axes (théorème spectral, A7.3). Pour des gaussiennes en vecteur, **non corrélées = indépendantes**.

**L'espérance conditionnelle** $E(X\mid Y)$ est **la meilleure prédiction de $X$ quand on connaît $Y$** : la projection orthogonale de $X$ sur les fonctions de $Y$ (A7.2 encore). Quand on a compris que c'est une projection, toutes ses propriétés deviennent évidentes.

@intuition P3.1
**L'image.** Estimer, c'est **deviner un paramètre inconnu à partir des données**. Un bon estimateur est centré sur la bonne valeur (sans biais) et peu dispersé (petite variance) : un tireur précis et régulier.

**Le pattern.** Consistance : LFGN. Normalité asymptotique et intervalle de confiance : TCL + Slutsky. Maximum de vraisemblance : « quelle valeur du paramètre rend les données observées les plus probables ? » ; on dérive $\ln L$ et on annule, sauf quand le support dépend du paramètre (loi uniforme) où il faut raisonner directement.

@intuition P3.2
**L'image.** Un test est **un procès** : $H_0$ est présumée innocente, on ne la rejette que si les données sont vraiment improbables sous $H_0$. Le niveau $\alpha$, c'est le risque accepté de condamner un innocent.

**Le pattern.** Toujours la même construction : statistique de test dont on connaît la loi sous $H_0$, région de rejet là où cette loi a peu de masse (dans la direction de $H_1$).

@intuition P3.3
**L'image.** Une chaîne de Markov est **un marcheur sans mémoire** sur un graphe : à chaque pas, il choisit sa prochaine case selon une règle qui ne dépend que de la case actuelle. La loi invariante est **la proportion du temps passé dans chaque case à long terme**.

**Le pattern.** **Analyse au premier pas** : pour calculer une probabilité d'atteinte ou un temps moyen, conditionner par le premier pas, ce qui donne un système linéaire (ou une récurrence). Pour la loi invariante : résoudre $\pi P=\pi$, ou deviner une solution réversible.

@intuition X1.1
**L'idée.** Un sujet d'écrit est **une promenade guidée** : les questions s'enchaînent pour vous mener à un théorème. Si une question bloque, l'énoncé de la suivante donne souvent la réponse attendue, ou au moins la direction.

@intuition X1.2
**L'idée.** Ces questions ne sont pas prioritaires. Elles servent à relier les chapitres entre eux une fois le programme couvert.

@intuition X2.1
**L'idée.** Une leçon est **une histoire** : on part des définitions, on monte vers les théorèmes importants, et chaque résultat est éclairé par un exemple. Le jury juge la cohérence de l'histoire et votre maîtrise de chaque ligne, plus que la quantité.

@intuition X2.2
**L'idée.** En algèbre, les leçons tournent autour de quelques fils : **actions de groupes** (A5.2), **lemme des noyaux et polynômes d'endomorphismes** (A4.2), **Bézout et quotients** (A3). Les maîtriser fait tenir la moitié des plans.

@intuition X2.3
**L'idée.** En analyse et probabilités, les fils sont : **convergence dominée** (B7.2), **compacité** (B4.2), **point fixe** (B4.4), **projection orthogonale** (A7.2, B5.4, P2.5), **fonctions caractéristiques** (P2.2). Ce sont aussi les meilleurs sujets de développements.

@intuition X3.1
**L'idée.** Un développement réussi a **un fil conducteur annoncé dès le début** (« on va montrer A, en trois étapes : … »). Le jury doit savoir à chaque instant où vous en êtes.

@intuition X3.2
**L'idée.** Choisissez les développements qui **couvrent le plus de leçons** (tableau des couplages, page 8 du document de Le Barbenchon) et que vous comprenez vraiment, plutôt que les plus impressionnants.

@intuition X4.1
**L'idée.** Le jury veut voir **un mathématicien qui comprend un modèle**, pas un programmeur. Chaque simulation doit illustrer un énoncé que vous avez démontré ou au moins énoncé précisément.
