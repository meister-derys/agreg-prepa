@chapitre F1 | Logique et langage mathématique | phase=0 | heures=5
@intro
Tout le reste repose sur ce chapitre. Une démonstration n'est rien d'autre qu'un enchaînement d'énoncés logiques bien écrits. Si vous savez **nier** un énoncé avec quantificateurs et **lire** une implication sans hésiter, la moitié des difficultés de rédaction disparaît.

@sous F1.1 | Assertions, connecteurs et implication | heures=1.5
@cours
Une **assertion** (ou proposition) est un énoncé qui est soit vrai, soit faux. « $2 > 1$ » est une assertion vraie ; « $x > 1$ » n'en est pas une tant qu'on ne sait pas qui est $x$ : c'est un **prédicat** $P(x)$, qui devient une assertion une fois $x$ fixé.

> **Définition (connecteurs).** Pour deux assertions $P$ et $Q$ :
> - $\lnot P$ (non $P$) est vraie exactement quand $P$ est fausse ;
> - $P \land Q$ (et) est vraie quand les deux sont vraies ;
> - $P \lor Q$ (ou) est vraie quand au moins l'une l'est : le « ou » mathématique est **inclusif** ;
> - $P \Rightarrow Q$ (implique) est fausse dans un seul cas : $P$ vraie et $Q$ fausse ;
> - $P \Leftrightarrow Q$ est vraie quand $P$ et $Q$ ont la même valeur de vérité.

La table de l'implication surprend au début :

| $P$ | $Q$ | $P\Rightarrow Q$ |
|---|---|---|
| V | V | V |
| V | F | **F** |
| F | V | V |
| F | F | V |

Si $P$ est fausse, $P \Rightarrow Q$ est vraie quoi que dise $Q$. Ce n'est pas une bizarrerie : « si $n$ est pair, alors $n^2$ est pair » doit être vrai pour **tout** $n$, y compris les $n$ impairs, pour lesquels on ne promet rien.

> **Proposition (équivalences à connaître par cœur).**
> - $P \Rightarrow Q$ équivaut à $(\lnot P) \lor Q$.
> - $\lnot(P \Rightarrow Q)$ équivaut à $P \land \lnot Q$.
> - **Contraposée :** $P \Rightarrow Q$ équivaut à $\lnot Q \Rightarrow \lnot P$.
> - **Lois de De Morgan :** $\lnot(P\land Q) \Leftrightarrow \lnot P \lor \lnot Q$ et $\lnot(P\lor Q) \Leftrightarrow \lnot P \land \lnot Q$.

> **Attention.** La **réciproque** de $P\Rightarrow Q$ est $Q \Rightarrow P$. Elle n'a aucun lien logique avec l'énoncé de départ : « si $x=2$ alors $x^2=4$ » est vrai, sa réciproque est fausse ($x=-2$).

**Vocabulaire.** Dans $P\Rightarrow Q$ : $P$ est une condition **suffisante** pour $Q$, et $Q$ est une condition **nécessaire** pour $P$. « $P$ seulement si $Q$ » signifie $P \Rightarrow Q$. « $P$ si et seulement si $Q$ » signifie $P\Leftrightarrow Q$.

**Comment montrer une équivalence.** Le plus souvent par **double implication** : on montre $P\Rightarrow Q$, puis $Q \Rightarrow P$, dans deux paragraphes séparés et annoncés (« Sens direct », « Réciproque »).

@demo La négation d'une implication
@enonce
Montrer, à l'aide d'une table de vérité, que $\lnot(P \Rightarrow Q)$ a la même valeur de vérité que $P \land \lnot Q$. En déduire la négation de : « si $n$ est premier, alors $n$ est impair ».
@etape
On écrit les quatre cas possibles pour $(P,Q)$ : (V,V), (V,F), (F,V), (F,F). Par définition, $P\Rightarrow Q$ vaut V, F, V, V dans ces quatre cas ; donc $\lnot(P\Rightarrow Q)$ vaut F, V, F, F.
@etape
De son côté, $P \land \lnot Q$ est vraie seulement si $P$ est vraie et $Q$ fausse, c'est-à-dire dans le cas (V,F) : elle vaut F, V, F, F. Les deux colonnes coïncident, les deux assertions sont équivalentes.
@etape
Application : la négation de « $n$ premier $\Rightarrow$ $n$ impair » est « $n$ est premier **et** $n$ est pair ». Elle est vraie pour $n=2$ : l'énoncé de départ est donc faux (pour ce $n$). Retenir : **la négation d'une implication n'est pas une implication**.

@demo La contraposée est équivalente à l'implication
@enonce
Montrer que $P \Rightarrow Q$ et $\lnot Q \Rightarrow \lnot P$ ont toujours la même valeur de vérité.
@etape
On utilise $A \Rightarrow B \equiv \lnot A \lor B$. Pour la contraposée : $\lnot Q \Rightarrow \lnot P \equiv \lnot(\lnot Q) \lor \lnot P \equiv Q \lor \lnot P$.
@etape
Le « ou » est commutatif : $Q \lor \lnot P \equiv \lnot P \lor Q \equiv P \Rightarrow Q$. Les deux assertions sont équivalentes.

@q Quand l'implication $P \Rightarrow Q$ est-elle fausse ?
Dans un seul cas : $P$ vraie et $Q$ fausse.
@q Quelle est la négation de $P \Rightarrow Q$ ?
$P \land \lnot Q$ : « $P$ est vraie et pourtant $Q$ est fausse ». Ce n'est pas une implication.
@q Quelle est la différence entre la réciproque et la contraposée de $P\Rightarrow Q$ ?
La réciproque est $Q\Rightarrow P$ : aucun lien logique avec l'énoncé. La contraposée est $\lnot Q \Rightarrow \lnot P$ : elle lui est **équivalente**.
@q Énoncer les lois de De Morgan pour les connecteurs.
$\lnot(P\land Q) \Leftrightarrow (\lnot P \lor \lnot Q)$ et $\lnot(P\lor Q) \Leftrightarrow (\lnot P \land \lnot Q)$.
@q Dans « $P \Rightarrow Q$ », lequel est la condition nécessaire ?
$Q$ est nécessaire pour $P$ (sans $Q$, pas de $P$) ; $P$ est suffisante pour $Q$.
@q Que signifie « $P$ seulement si $Q$ » ?
$P \Rightarrow Q$.

@video nC17mUSyFLU
@video laGa8gV2Fcc
@video 3JtXu8OwBu8 un podcast sur ce qu'est une définition

@lire bib mathsup/cours/logique.html | Bases de la logique
@lire hindry 4 | Chapitre 1 : le langage mathématique
@bib logique/quantificateurs | Opérateurs logiques
@bib logique/quantificateurs | Conditions nécessaires

@sous F1.2 | Quantificateurs et négation | heures=2
@cours
> **Définition.** Pour un prédicat $P(x)$ portant sur les éléments d'un ensemble $E$ :
> - $\forall x\in E,\ P(x)$ : « pour tout $x$ de $E$, $P(x)$ est vraie » ;
> - $\exists x\in E,\ P(x)$ : « il existe **au moins un** $x$ de $E$ tel que $P(x)$ » ;
> - $\exists!\, x\in E,\ P(x)$ : « il existe un **unique** $x$… ».

**La variable est muette.** $\forall x\in\mathbb R,\ x^2\ge 0$ et $\forall t\in \mathbb R,\ t^2\ge0$ disent la même chose. En revanche, une variable libre (non quantifiée) doit avoir été introduite avant (« Soit $x\in\mathbb R$ »).

> **Proposition (négation).** $\lnot(\forall x \in E,\ P(x)) \Leftrightarrow \exists x\in E,\ \lnot P(x)$ et $\lnot(\exists x \in E,\ P(x)) \Leftrightarrow \forall x\in E,\ \lnot P(x)$.

**Méthode pour nier un énoncé** : on parcourt l'énoncé de gauche à droite, on échange chaque $\forall$ et $\exists$ (les ensembles ne changent pas), puis on nie la propriété finale. Exemple : « $f$ est majorée » s'écrit $\exists M\in\mathbb R,\ \forall x\in\mathbb R,\ f(x)\le M$. Sa négation, « $f$ n'est pas majorée », s'écrit $\forall M\in\mathbb R,\ \exists x\in\mathbb R,\ f(x)> M$.

> **Attention (l'ordre des quantificateurs compte).**
> - $\forall x\in\mathbb R,\ \exists y\in\mathbb R,\ y > x$ : vrai (prendre $y=x+1$, qui **dépend** de $x$).
> - $\exists y\in\mathbb R,\ \forall x\in\mathbb R,\ y > x$ : faux (un réel plus grand que tous les réels).
>
> Dans « $\forall x, \exists y$ », $y$ peut dépendre de $x$. Dans « $\exists y, \forall x$ », le même $y$ doit marcher pour tous les $x$. Deux quantificateurs **de même nature** consécutifs, en revanche, s'échangent librement.

**Un énoncé type à savoir écrire et nier** : la convergence d'une suite.
$$u_n \to \ell \iff \forall \varepsilon>0,\ \exists N\in\mathbb N,\ \forall n\ge N,\ |u_n-\ell|\le\varepsilon.$$
Négation : $\exists \varepsilon>0,\ \forall N\in\mathbb N,\ \exists n\ge N,\ |u_n-\ell|>\varepsilon$. Le $N$ dépend de $\varepsilon$ ; le $n$ de la négation dépend de $N$.

**Quantificateur et implication.** « $\forall x\in E,\ (P(x)\Rightarrow Q(x))$ » se nie en « $\exists x\in E,\ P(x)\land\lnot Q(x)$ » : on cherche **un contre-exemple**.

@demo Nier la continuité en un point
@enonce
$f:\mathbb R\to\mathbb R$ est continue en $a$ si $\forall\varepsilon>0,\ \exists\eta>0,\ \forall x\in\mathbb R,\ |x-a|\le\eta \Rightarrow |f(x)-f(a)|\le\varepsilon$. Écrire la négation, puis montrer que la fonction $f$ valant $0$ sur $]-\infty,0]$ et $1$ sur $]0,+\infty[$ n'est pas continue en $0$.
@etape
On échange les quantificateurs et on nie l'implication finale (négation de $A\Rightarrow B$ : $A\land\lnot B$) :
$$\exists\varepsilon>0,\ \forall\eta>0,\ \exists x\in\mathbb R,\ |x-a|\le\eta \ \text{ et }\ |f(x)-f(a)|>\varepsilon.$$
@etape
Pour $a=0$, $f(a)=0$. Il faut **choisir** un $\varepsilon$ qui convient pour tous les $\eta$ : on prend $\varepsilon=\frac12$.
@etape
Soit $\eta>0$ quelconque. On prend $x=\eta$ (qui dépend de $\eta$, c'est permis). Alors $|x-0|=\eta\le\eta$ et $|f(x)-f(0)|=|1-0|=1>\frac12$. La négation est vraie : $f$ n'est pas continue en $0$.

@demo Quantificateurs de même nature
@enonce
Montrer que $\exists x\in E,\ \exists y \in F,\ P(x,y)$ équivaut à $\exists y\in F,\ \exists x\in E,\ P(x,y)$ et qu'en revanche $\exists y\in F,\ \forall x\in E,\ P(x,y)$ implique $\forall x\in E,\ \exists y\in F,\ P(x,y)$, sans que la réciproque soit vraie en général.
@etape
Les deux premiers énoncés disent tous deux : « il existe un couple $(x,y)\in E\times F$ tel que $P(x,y)$ ». Ils sont donc équivalents.
@etape
Supposons $\exists y\in F,\ \forall x\in E,\ P(x,y)$ : on fixe un tel $y_0$. Soit $x\in E$. Alors $P(x,y_0)$ est vraie, donc $y=y_0$ convient : $\exists y,\ P(x,y)$. Ceci pour tout $x$.
@etape
Contre-exemple pour la réciproque : $E=F=\mathbb R$ et $P(x,y)$ : « $y>x$ ». On a $\forall x,\exists y,\ y>x$ (prendre $y=x+1$), mais pas $\exists y,\forall x,\ y>x$ (avec $x=y$, on aurait $y>y$).

@q Écrire avec des quantificateurs : « la fonction $f:\mathbb R\to\mathbb R$ est bornée ».
$\exists M\in\mathbb R,\ \forall x\in\mathbb R,\ |f(x)|\le M$.
@q Nier : $\forall \varepsilon>0,\ \exists N\in\mathbb N,\ \forall n\ge N,\ |u_n-\ell|\le\varepsilon$.
$\exists \varepsilon>0,\ \forall N\in\mathbb N,\ \exists n\ge N,\ |u_n-\ell|>\varepsilon$.
@q Peut-on échanger $\forall x$ et $\exists y$ ?
Non en général : $\exists y\,\forall x$ implique $\forall x\,\exists y$, pas l'inverse. Deux quantificateurs de même nature, eux, s'échangent.
@q Comment montrer qu'un énoncé « $\forall x\in E,\ P(x)$ » est faux ?
En exhibant un contre-exemple : un $x\in E$ précis tel que $P(x)$ soit fausse.
@q Écrire « $f$ est croissante sur $I$ » et sa négation.
$\forall (x,y)\in I^2,\ x\le y\Rightarrow f(x)\le f(y)$. Négation : $\exists (x,y)\in I^2,\ x\le y \text{ et } f(x)>f(y)$. Attention : « non croissante » ne veut pas dire « décroissante ».
@q Que signifie $\exists!\,x\in E,\ P(x)$, écrit avec $\exists$ et $\forall$ seulement ?
$\exists x\in E,\ \big(P(x) \land \forall y\in E,\ P(y)\Rightarrow y=x\big)$ : existence, plus unicité.

@video z_rQk4L0-18
@video XSToAHZITPk
@video zdW1Nqsg040
@video HglbG0vzJM4

@lire bib mathsup/cours/logique.html | Bases de la logique
@lire hindry 4 | Chapitre 1 : quantificateurs et négation
@bib logique/quantificateurs | Quantificateurs

@sous F1.3 | Lire et écrire des mathématiques | heures=1.5
@cours
Les correcteurs de l'agrégation lisent d'abord la **rédaction**. Quelques règles simples règlent la plupart des problèmes.

**1. Tout objet est introduit avant d'être utilisé.**
- « **Soit** $x\in\mathbb R$. » : $x$ est quelconque, on va prouver quelque chose pour lui ; à la fin, on aura prouvé un « $\forall x$ ».
- « **Posons** $y=x+1$. » : on définit un objet précis.
- « Il existe $N$ tel que… ; **fixons** un tel $N$. » : on utilise une hypothèse existentielle.

**2. Le squelette de la preuve se lit dans l'énoncé.**

| On veut montrer | On écrit |
|---|---|
| $\forall x\in E,\ P(x)$ | Soit $x\in E$. … Donc $P(x)$. |
| $\exists x \in E,\ P(x)$ | Posons $x=\dots$ (on le construit), puis on vérifie $P(x)$. |
| $P\Rightarrow Q$ | Supposons $P$. … Donc $Q$. |
| $P\Leftrightarrow Q$ | ($\Rightarrow$) … puis ($\Leftarrow$) … |
| $A=B$ (ensembles) | $A\subset B$ puis $B\subset A$. |
| $P \land Q$ | Deux preuves séparées. |
| $P\lor Q$ | Supposons $\lnot P$ et montrons $Q$. |

**3. Utiliser une hypothèse, c'est l'appliquer.** Une hypothèse « $\forall x$ » s'applique à un $x$ **qu'on choisit** ; une hypothèse « $\exists x$ » **fournit** un $x$, qu'on fixe et qu'on nomme.

**4. Les mots de liaison ont un sens.** « Donc » : on déduit. « Or » : on rappelle un fait. « Car » : on justifie. « Ainsi » : on conclut. Le symbole $\Rightarrow$ n'est **pas** une abréviation de « donc » : on l'évite dans le texte.

**5. On annonce, on conclut.** « Montrons que $f$ est injective. » … « Donc $f$ est injective. » Le correcteur doit savoir à tout moment ce qui est en train d'être prouvé.

> **Méthode (quand on bloque).** Réécrire l'énoncé avec des quantificateurs ; écrire « Soit… » pour chaque $\forall$ ; lister les hypothèses et ce qu'elles donnent ; tester sur un exemple simple ; chercher ce qui manque entre « ce que j'ai » et « ce que je veux ».

@demo Rédiger une preuve complète
@enonce
Montrer que pour tous réels $a,b$ : si $a\le b+\varepsilon$ pour tout $\varepsilon>0$, alors $a\le b$.
@etape
Squelette : énoncé de la forme $\forall a,b,\ (H \Rightarrow a\le b)$. On écrit « Soient $a,b\in\mathbb R$. Supposons que pour tout $\varepsilon>0$, $a\le b+\varepsilon$. Montrons que $a\le b$. »
@etape
Le plus simple est de raisonner **par l'absurde** : supposons $a>b$. Alors $\varepsilon_0=\frac{a-b}{2}$ est un réel strictement positif.
@etape
On **applique** l'hypothèse (un « pour tout ») avec $\varepsilon=\varepsilon_0$ : $a\le b+\frac{a-b}2$, soit $2a\le 2b+a-b$, soit $a\le b$. C'est contraire à $a>b$. Donc $a\le b$.
@etape
Retenir le schéma : pour **utiliser** un « $\forall \varepsilon$ », on choisit un $\varepsilon$ bien adapté (ici, la moitié de l'écart).

@q Que signifie « Soit $x\in E$ » au début d'une preuve ?
On fixe un $x$ quelconque de $E$ ; si l'on prouve $P(x)$ sans rien supposer d'autre sur $x$, on a prouvé $\forall x\in E,\ P(x)$.
@q Comment utilise-t-on une hypothèse de la forme « $\exists N,\ \dots$ » ?
On fixe un tel $N$ (on lui donne un nom) et on s'en sert ; on ne choisit pas sa valeur.
@q Comment prouve-t-on $P\lor Q$ ?
En supposant $\lnot P$ et en montrant $Q$ (ou l'inverse), ou bien par disjonction de cas.
@q Pourquoi éviter le symbole $\Rightarrow$ comme abréviation de « donc » ?
$A\Rightarrow B$ est une assertion (« si $A$ alors $B$ ») qui ne dit pas que $A$ est vraie ; « donc » affirme $B$ en ayant établi $A$.

@video 6dG6VcKLh7U
@video iTiTiGTJqVo la méthode d'Øljen pour un exercice
@video 6fktN9Xr5dU

@exo hindry 7 | Exercice : logique et statistiques (rédiger un raisonnement)

@lire bib mathsup/cours/logique.html | Bases de la logique

@chapitre F2 | Méthodes de démonstration | phase=0 | heures=5
@intro
Une petite dizaine de schémas de raisonnement suffisent pour presque toutes les preuves de l'agrégation. Le travail consiste à **reconnaître** lequel utiliser, puis à le rédiger proprement.

@sous F2.1 | Direct, contraposée, absurde, cas | heures=2
@cours
**Raisonnement direct.** On suppose les hypothèses et on enchaîne des déductions jusqu'à la conclusion.

**Contraposée.** Pour montrer $P\Rightarrow Q$, on montre $\lnot Q\Rightarrow\lnot P$. Utile quand $\lnot Q$ donne une information exploitable et que $P$ n'en donne pas. Exemple : « $n^2$ pair $\Rightarrow n$ pair » se prouve mieux par « $n$ impair $\Rightarrow n^2$ impair ».

**Par l'absurde.** Pour montrer $P$, on suppose $\lnot P$ et on aboutit à une contradiction (une assertion et sa négation, ou $0=1$). On rédige : « Supposons par l'absurde que… ». Exemples classiques : $\sqrt2\notin\mathbb Q$, infinité des nombres premiers.

> **Remarque.** Contraposée et absurde se ressemblent. Une contraposée a un **but précis** ($\lnot P$) ; une preuve par l'absurde cherche **n'importe quelle** contradiction. Quand une preuve par l'absurde se termine par « donc $\lnot P$, ce qui contredit $P$ », c'est en fait une contraposée : mieux vaut l'écrire comme telle.

**Disjonction de cas.** Si $P_1\lor P_2$ est vraie (par exemple $n$ pair ou impair, $x\ge0$ ou $x<0$), on montre la conclusion dans chaque cas.

**Contre-exemple.** Pour réfuter un « pour tout », un seul exemple suffit, mais il doit être **explicite** et vérifié.

> **Méthode (choisir).** Conclusion négative (« n'est pas rationnel », « n'existe pas », « est infini ») : penser à l'absurde. Implication dont la conclusion est difficile à exploiter : penser à la contraposée. Énoncé sur des entiers : penser aux cas (parité, restes modulo $n$).

@demo $\sqrt2$ est irrationnel
@enonce
Montrer qu'il n'existe pas de rationnel $r$ tel que $r^2=2$.
@etape
Lemme : si $n^2$ est pair, alors $n$ est pair. Par contraposée : si $n=2k+1$ est impair, $n^2=4k^2+4k+1=2(2k^2+2k)+1$ est impair.
@etape
Par l'absurde, supposons $\sqrt2=\frac pq$ avec $p\in\mathbb Z$, $q\in\mathbb N^*$ et la fraction **irréductible** (on peut toujours simplifier).
@etape
Alors $p^2=2q^2$ : $p^2$ est pair, donc $p$ est pair. Écrivons $p=2k$ ; alors $4k^2=2q^2$, soit $q^2=2k^2$ : $q^2$ est pair, donc $q$ aussi.
@etape
$p$ et $q$ sont tous deux pairs : la fraction $\frac pq$ n'est pas irréductible. Contradiction. Donc $\sqrt2\notin\mathbb Q$.

@demo Il y a une infinité de nombres premiers (Euclide)
@enonce
Montrer que l'ensemble des nombres premiers est infini.
@etape
Lemme : tout entier $n\ge2$ admet un diviseur premier. En effet, le plus petit diviseur $d\ge2$ de $n$ est premier : s'il avait un diviseur $d'$ avec $1<d'<d$, $d'$ diviserait $n$, ce qui contredit la minimalité de $d$.
@etape
Par l'absurde, supposons qu'il n'y ait qu'un nombre fini de nombres premiers $p_1,\dots,p_k$. Posons $N=p_1p_2\cdots p_k+1\ge2$.
@etape
$N$ admet un diviseur premier, qui est l'un des $p_i$. Or $p_i$ divise $p_1\cdots p_k$ et $N$, donc il divise leur différence $1$ : impossible pour $p_i\ge2$. Contradiction.

@demo Une disjonction de cas
@enonce
Montrer que pour tout entier $n$, $n(n+1)(2n+1)$ est divisible par $6$.
@etape
Il suffit de montrer la divisibilité par $2$ et par $3$ (car $2$ et $3$ sont premiers entre eux). Divisibilité par $2$ : $n$ et $n+1$ sont consécutifs, l'un d'eux est pair.
@etape
Divisibilité par $3$ : on distingue trois cas selon le reste de $n$ modulo $3$. Si $n=3k$, $3$ divise $n$. Si $n=3k+2$, alors $n+1=3k+3$ est divisible par $3$.
@etape
Si $n=3k+1$, alors $2n+1=6k+3=3(2k+1)$. Dans tous les cas, $3$ divise le produit. Donc $6$ le divise.

@q Quelle est la différence entre une preuve par contraposée et une preuve par l'absurde ?
Contraposée : on montre $\lnot Q\Rightarrow\lnot P$, un but précis. Absurde : on suppose la négation de ce qu'on veut et on cherche une contradiction quelconque.
@q Pourquoi suppose-t-on la fraction irréductible dans la preuve de l'irrationalité de $\sqrt2$ ?
Pour obtenir la contradiction : on montre que $p$ et $q$ sont tous deux pairs, ce qui est impossible pour une fraction irréductible.
@q Combien d'exemples faut-il pour réfuter un énoncé « pour tout » ? Pour en prouver un ?
Un seul contre-exemple suffit pour le réfuter. Aucun nombre fini d'exemples ne suffit pour le prouver.
@q Comment rédiger le début d'une preuve par l'absurde ?
« Supposons par l'absurde que [négation exacte de ce qu'on veut montrer]. » Puis on cherche une contradiction.

@video 1fSrcW7V_Mg
@video bUHikJ8W00A
@video uRyMZBR8hMk un exercice qui mélange cas et récurrence
@megy 13.3

@bib logique/raisonnement | absurde
@bib logique/raisonnement | contraposée
@bib logique/raisonnement | disjonction de cas
@bib arithm/irrationnels
@exo pierron 45 | Montrer que √2 n’est pas rationnel

@lire bib mathsup/cours/logique.html | Bases de la logique

@sous F2.2 | Récurrence | heures=1.5
@cours
> **Théorème (principe de récurrence).** Soit $P(n)$ un prédicat sur $\mathbb N$ et $n_0\in\mathbb N$. Si $P(n_0)$ est vraie (**initialisation**) et si, pour tout $n\ge n_0$, $P(n)\Rightarrow P(n+1)$ (**hérédité**), alors $P(n)$ est vraie pour tout $n\ge n_0$.

Ce principe découle d'une propriété fondamentale de $\mathbb N$ : **toute partie non vide de $\mathbb N$ a un plus petit élément** (voir la démonstration).

**Rédaction type.**
1. « Pour $n\ge n_0$, notons $P(n)$ : … » (énoncé précis, qui dépend de $n$).
2. Initialisation : on vérifie $P(n_0)$.
3. Hérédité : « Soit $n\ge n_0$. Supposons $P(n)$ et montrons $P(n+1)$. »
4. Conclusion : « Par récurrence, $P(n)$ est vraie pour tout $n\ge n_0$. »

> **Attention.** Écrire « supposons $P(n)$ vraie pour tout $n$ » dans l'hérédité est une faute grave : c'est supposer ce qu'on veut prouver. On fixe **un** $n$.

**Variantes.**
- **Récurrence double** : $P(n_0)$ et $P(n_0+1)$, puis $\big(P(n)\land P(n+1)\big)\Rightarrow P(n+2)$. Pour les suites définies par $u_{n+2}=f(u_n,u_{n+1})$.
- **Récurrence forte** : $P(n_0)$, puis « si $P(k)$ pour tout $k\in[\![n_0,n]\!]$, alors $P(n+1)$ ». Pour les énoncés où $n+1$ se ramène à un entier plus petit quelconque (décomposition en facteurs premiers).
- **Récurrence finie** : sur $[\![0,N]\!]$ seulement.

@demo La récurrence découle du bon ordre de $\mathbb N$
@enonce
On admet que toute partie non vide de $\mathbb N$ possède un plus petit élément. En déduire le principe de récurrence (avec $n_0=0$).
@etape
Supposons $P(0)$ vraie et $\forall n,\ P(n)\Rightarrow P(n+1)$. Par l'absurde, supposons qu'il existe un $n$ tel que $P(n)$ soit fausse. Alors $A=\{n\in\mathbb N\mid P(n)\text{ fausse}\}$ est une partie non vide de $\mathbb N$.
@etape
$A$ a un plus petit élément $m$. On a $m\ne0$ car $P(0)$ est vraie. Donc $m\ge1$ et $m-1\in\mathbb N$.
@etape
Comme $m-1<m=\min A$, on a $m-1\notin A$ : $P(m-1)$ est vraie. Par hérédité, $P(m)$ est vraie, donc $m\notin A$. Contradiction.

@demo Existence de la décomposition en facteurs premiers
@enonce
Montrer par récurrence forte que tout entier $n\ge2$ est un produit de nombres premiers.
@etape
Pour $n\ge2$, $P(n)$ : « $n$ est un produit de nombres premiers » (un nombre premier seul compte comme un produit d'un facteur). Initialisation : $2$ est premier.
@etape
Soit $n\ge2$, supposons $P(k)$ pour tout $k\in[\![2,n]\!]$. Si $n+1$ est premier, c'est fini.
@etape
Sinon, $n+1=ab$ avec $2\le a,b\le n$. Par hypothèse, $a$ et $b$ sont des produits de nombres premiers, donc $n+1$ aussi. Une récurrence simple ne suffirait pas : $a$ et $b$ ne sont pas égaux à $n$ en général.

@demo Une récurrence double
@enonce
Soit $(F_n)$ définie par $F_0=0$, $F_1=1$, $F_{n+2}=F_{n+1}+F_n$. Montrer que $F_n\le 2^n$ pour tout $n$.
@etape
$P(n)$ : « $F_n\le2^n$ et $F_{n+1}\le 2^{n+1}$ » (on regroupe deux rangs consécutifs, ce qui transforme la récurrence double en récurrence simple). Initialisation : $F_0=0\le1$ et $F_1=1\le2$.
@etape
Soit $n\in\mathbb N$ tel que $P(n)$. Alors $F_{n+2}=F_{n+1}+F_n\le 2^{n+1}+2^n\le 2^{n+1}+2^{n+1}=2^{n+2}$. Avec $F_{n+1}\le2^{n+1}$ (hypothèse), on a $P(n+1)$.

@q Énoncer le principe de récurrence.
Si $P(n_0)$ est vraie et si pour tout $n\ge n_0$, $P(n)\Rightarrow P(n+1)$, alors $P(n)$ est vraie pour tout $n\ge n_0$.
@q Quelle propriété de $\mathbb N$ fonde la récurrence ?
Toute partie non vide de $\mathbb N$ admet un plus petit élément.
@q Quelle faute classique commet-on dans l'hérédité ?
Supposer « $P(n)$ vraie pour tout $n$ » au lieu de fixer un $n$ et supposer $P(n)$ pour ce $n$.
@q Quand utiliser une récurrence forte ?
Quand le cas $n+1$ se ramène à des cas plus petits mais pas forcément à $n$ (décomposition en facteurs premiers, algorithmes « diviser pour régner »).

@video muOBEu3NAu8
@video tIb7OY1To_U
@video FB3kMk6l3_4
@video ETbAJAASgPQ deux récurrences pour une divisibilité

@lire bib mathsup/cours/calculalgebrique.html | Calculs algébriques, sommes classiques
@lire pierron 31 | Chapitre 3 : le principe de récurrence
@lire hindry 17 | 2.4 Cardinaux et entiers naturels
@exo pierron 33 | Récurrence sur une somme de fonctions polynomiales de degrés décroissants
@exo hindry 21 | Exercice : démontrer par récurrence les formules de sommes de carrés et de cubes
@bib logique/raisonnement | récurrence
@bib algebre/calculalgebrique | Manipulation des symboles
@bib algebre/calculalgebrique | Calcul de sommes
@bib algebre/calculalgebrique | Sommes doubles

@sous F2.3 | Analyse-synthèse, existence et unicité | heures=1.5
@cours
**Analyse-synthèse.** Pour déterminer tous les objets vérifiant une propriété :
- **Analyse** : on suppose qu'un objet convient et on en déduit des conditions nécessaires (souvent : sa forme exacte).
- **Synthèse** : on vérifie que les candidats trouvés conviennent vraiment.

L'analyse donne l'**unicité** (ou la liste des candidats), la synthèse donne l'**existence**.

> **Exemple type.** Toute fonction $f:\mathbb R\to\mathbb R$ s'écrit de façon unique comme somme d'une fonction paire et d'une fonction impaire. Analyse : si $f=g+h$, alors $f(-x)=g(x)-h(x)$, d'où $g(x)=\frac{f(x)+f(-x)}2$ et $h(x)=\frac{f(x)-f(-x)}2$. Synthèse : ces $g$ et $h$ conviennent.

**Prouver une unicité.** On suppose que deux objets $a$ et $a'$ conviennent et on montre $a=a'$.

**Prouver une existence.** Soit on **construit** l'objet (formule, algorithme), soit on utilise un théorème d'existence (valeurs intermédiaires, borne supérieure, bon ordre…).

**Équations fonctionnelles.** Ce sont les exercices d'analyse-synthèse par excellence : on teste des valeurs particulières ($x=0$, $y=x$, $y=-x$) pour obtenir des conditions nécessaires.

@demo Partie paire et partie impaire
@enonce
Montrer que toute fonction $f:\mathbb R\to\mathbb R$ s'écrit de manière unique $f=g+h$ avec $g$ paire et $h$ impaire.
@etape
**Analyse.** Supposons $f=g+h$ avec $g$ paire, $h$ impaire. Soit $x\in\mathbb R$ : $f(x)=g(x)+h(x)$ et $f(-x)=g(x)-h(x)$.
@etape
En additionnant et en soustrayant : $g(x)=\frac{f(x)+f(-x)}2$ et $h(x)=\frac{f(x)-f(-x)}2$. Donc $g$ et $h$ sont **déterminées** par $f$ : c'est l'unicité.
@etape
**Synthèse.** Posons $g$ et $h$ par ces formules. Alors $g(x)+h(x)=f(x)$, $g(-x)=\frac{f(-x)+f(x)}2=g(x)$, et $h(-x)=\frac{f(-x)-f(x)}2=-h(x)$. Elles conviennent : c'est l'existence.

@demo Une équation fonctionnelle
@enonce
Trouver toutes les fonctions $f:\mathbb R\to\mathbb R$ telles que $f(x+y)=f(x)+y$ pour tous réels $x,y$.
@etape
**Analyse.** Soit $f$ une solution. Avec $x=0$ : $f(y)=f(0)+y$ pour tout $y$. Notons $c=f(0)$ : $f$ est de la forme $y\mapsto y+c$.
@etape
**Synthèse.** Soit $c\in\mathbb R$ et $f(t)=t+c$. Alors $f(x+y)=x+y+c=f(x)+y$. Toutes ces fonctions conviennent : les solutions sont exactement les $t\mapsto t+c$, $c\in\mathbb R$.

@q Quel est le rôle de l'analyse et celui de la synthèse ?
L'analyse donne des conditions nécessaires (souvent l'unicité ou la liste des candidats) ; la synthèse vérifie que les candidats conviennent (l'existence).
@q Comment prouve-t-on une unicité ?
On suppose que deux objets vérifient la propriété et on montre qu'ils sont égaux.
@q Peut-on oublier la synthèse si l'analyse a donné une formule ?
Non : l'analyse montre seulement que *si* une solution existe, elle a cette forme. Sans la synthèse, l'ensemble des solutions pourrait être vide.

@video WcEQ5PP1oyo
@video QW2DIXNcwG8 une initiation aux équations fonctionnelles
@video DrIMdLPsmsM
@best C4:L’équation fonctionnelle de Cauchy

@bib logique/raisonnement | analyse-synthèse
@bib logique/raisonnement | tiroirs

@lire bib mathsup/cours/logique.html | Bases de la logique

@chapitre F3 | Ensembles | phase=0 | heures=4
@intro
La théorie des ensembles « naïve » : le vocabulaire de base de toutes les mathématiques. On ne fait pas ici de théorie axiomatique (ZFC), qui n'est pas au programme ; on apprend à **manipuler** les ensembles et à **démontrer** des égalités et des inclusions.

@sous F3.1 | Inclusion, parties, opérations | heures=2
@cours
On note $x\in E$ quand $x$ est un élément de $E$. Un ensemble est déterminé par ses éléments : deux ensembles sont égaux quand ils ont exactement les mêmes éléments.

> **Définition (inclusion).** $A\subset B$ signifie : $\forall x,\ x\in A\Rightarrow x\in B$. L'ensemble des parties de $E$ est noté $\mathcal P(E)$ : $A\in\mathcal P(E)\iff A\subset E$.

> **Proposition (double inclusion).** $A=B \iff (A\subset B \text{ et } B\subset A)$.

**Montrer $A\subset B$** : « Soit $x\in A$. … Donc $x\in B$. » C'est **la** technique de base de ce chapitre.

> **Définition (opérations dans un ensemble $E$).** Pour $A,B\subset E$ :
> - $A\cap B=\{x\in E\mid x\in A \text{ et } x\in B\}$ ;
> - $A\cup B=\{x\in E\mid x\in A \text{ ou } x\in B\}$ ;
> - $A\setminus B=\{x\in A\mid x\notin B\}$ ;
> - $\complement_E A=\overline A=E\setminus A$ ;
> - $A\,\Delta\, B=(A\setminus B)\cup(B\setminus A)$ (différence symétrique).

Les opérations sur les ensembles traduisent les connecteurs logiques : $\cap$ pour « et », $\cup$ pour « ou », complémentaire pour « non ». Les propriétés suivent :
- $\cap$ et $\cup$ sont associatives, commutatives, et distributives l'une sur l'autre : $A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$ ;
- **De Morgan** : $\overline{A\cup B}=\overline A\cap\overline B$ et $\overline{A\cap B}=\overline A\cup\overline B$ ;
- $A\subset B\iff \overline B\subset\overline A \iff A\cap B=A \iff A\cup B=B$.

**Produit cartésien.** $E\times F=\{(x,y)\mid x\in E,\ y\in F\}$. Deux couples sont égaux quand leurs composantes le sont une à une.

> **Attention.** Ne pas confondre $\in$ et $\subset$ : $1\in\{1,2\}$, $\{1\}\subset\{1,2\}$, $\{1\}\in\mathcal P(\{1,2\})$. Et $\varnothing\subset E$ pour tout $E$ (rien à vérifier).

**Fonction indicatrice.** Pour $A\subset E$, $\mathbb 1_A(x)=1$ si $x\in A$, $0$ sinon. On a $\mathbb 1_{A\cap B}=\mathbb 1_A\mathbb 1_B$, $\mathbb 1_{\overline A}=1-\mathbb 1_A$, $\mathbb 1_{A\cup B}=\mathbb 1_A+\mathbb 1_B-\mathbb 1_A\mathbb 1_B$. Elles transforment des questions d'ensembles en calculs (et serviront en probabilités et en intégration).

@demo Une loi de De Morgan, par double inclusion
@enonce
Soient $A,B$ deux parties de $E$. Montrer que $\overline{A\cup B}=\overline A\cap\overline B$.
@etape
**Inclusion $\subset$.** Soit $x\in\overline{A\cup B}$ : $x\in E$ et $x\notin A\cup B$. Si l'on avait $x\in A$, on aurait $x\in A\cup B$ : donc $x\notin A$. De même $x\notin B$. Donc $x\in\overline A\cap\overline B$.
@etape
**Inclusion $\supset$.** Soit $x\in\overline A\cap\overline B$ : $x\notin A$ et $x\notin B$. Alors $x$ n'est ni dans $A$ ni dans $B$, donc pas dans $A\cup B$ : $x\in\overline{A\cup B}$.
@etape
Par double inclusion, les deux ensembles sont égaux. (On peut aussi écrire directement : $x\notin A\cup B \iff \lnot(x\in A\lor x\in B)\iff x\notin A\land x\notin B$, par De Morgan logique.)

@demo Simplifier une condition sur les ensembles
@enonce
Soient $A,B,C\subset E$. Montrer que si $A\cup B=A\cup C$ et $A\cap B=A\cap C$, alors $B=C$.
@etape
Par symétrie des rôles de $B$ et $C$, il suffit de montrer $B\subset C$. Soit $x\in B$. On distingue deux cas.
@etape
Si $x\in A$ : alors $x\in A\cap B=A\cap C$, donc $x\in C$.
@etape
Si $x\notin A$ : $x\in B\subset A\cup B=A\cup C$, donc $x\in A$ ou $x\in C$ ; comme $x\notin A$, $x\in C$. Dans les deux cas $x\in C$ : $B\subset C$.

@demo Les indicatrices
@enonce
Montrer que $\mathbb 1_{A\cup B}=\mathbb 1_A+\mathbb 1_B-\mathbb 1_{A\cap B}$, puis retrouver $\operatorname{Card}(A\cup B)=\operatorname{Card}A+\operatorname{Card}B-\operatorname{Card}(A\cap B)$ pour $E$ fini.
@etape
On a $\overline{A\cup B}=\overline A\cap\overline B$, donc $1-\mathbb 1_{A\cup B}=(1-\mathbb 1_A)(1-\mathbb 1_B)=1-\mathbb 1_A-\mathbb 1_B+\mathbb 1_A\mathbb 1_B$.
@etape
Comme $\mathbb 1_A\mathbb 1_B=\mathbb 1_{A\cap B}$, on obtient la formule. Pour $E$ fini, $\operatorname{Card} A=\sum_{x\in E}\mathbb 1_A(x)$ : on somme l'égalité sur tous les $x\in E$.

@q Comment montre-t-on que $A\subset B$ ?
On fixe un élément quelconque de $A$ (« Soit $x\in A$ ») et on montre qu'il est dans $B$.
@q Comment montre-t-on que deux ensembles sont égaux ?
Le plus souvent par double inclusion : $A\subset B$ et $B\subset A$.
@q Énoncer les lois de De Morgan pour les ensembles.
$\overline{A\cup B}=\overline A\cap\overline B$ et $\overline{A\cap B}=\overline A\cup\overline B$.
@q Si $E$ a $n$ éléments, combien $\mathcal P(E)$ en a-t-il ?
$2^n$.
@q Vrai ou faux : $\varnothing\in\{1,2\}$ ? $\varnothing\subset\{1,2\}$ ?
Faux (les éléments sont $1$ et $2$) ; vrai (l'ensemble vide est inclus dans tout ensemble).
@q Que vaut $\mathbb 1_{A\cap B}$ ? $\mathbb 1_{\overline A}$ ?
$\mathbb 1_A\mathbb 1_B$ et $1-\mathbb 1_A$.

@video dFTP_ZZhUys
@video EJ3TxWaVyFw
@video lllLUBZJUIQ
@video fVNSi-f5qIU
@video r2vcq1jwcno

@lire bib mathsup/cours/ensembleapplicationrelation.html | Ensembles, applications, relations
@lire hindry 8 | 2.1 Ensembles
@lire pierron 21 | 1.1-1.2 Vocabulaire, opérations sur les parties
@bib logique/ensemble | Différentes écritures
@bib logique/ensemble | Opérations
@bib logique/ensemble | Ensemble des parties

@sous F3.2 | Familles, réunions et intersections quelconques | heures=2
@cours
Une **famille** $(A_i)_{i\in I}$ de parties de $E$ est la donnée, pour chaque indice $i$ de l'ensemble $I$, d'une partie $A_i\subset E$. $I$ peut être infini ($\mathbb N$, $\mathbb R$…).

> **Définition.**
> $$\bigcup_{i\in I}A_i=\{x\in E\mid \exists i\in I,\ x\in A_i\},\qquad \bigcap_{i\in I}A_i=\{x\in E\mid \forall i\in I,\ x\in A_i\}.$$

La réunion traduit $\exists$, l'intersection traduit $\forall$. De Morgan se généralise : $\overline{\bigcup_i A_i}=\bigcap_i \overline{A_i}$ et $\overline{\bigcap_i A_i}=\bigcup_i\overline{A_i}$.

> **Exemple.** $\bigcap_{n\ge1}\left]-\frac1n,\frac1n\right[=\{0\}$ et $\bigcup_{n\ge1}\left[\frac1n,1\right]=\left]0,1\right]$. Une intersection d'ouverts n'est donc pas forcément ouverte, et une réunion de fermés pas forcément fermée.

**Partition.** Une famille $(A_i)_{i\in I}$ de parties **non vides**, **deux à deux disjointes**, dont la réunion vaut $E$, est une partition de $E$. Exemple : les classes de congruence modulo $n$ forment une partition de $\mathbb Z$.

Ces écritures sont omniprésentes en topologie (ouverts, fermés), en théorie de la mesure (tribus) et en probabilités (événements « une infinité des $A_n$ se réalisent » $=\bigcap_{N}\bigcup_{n\ge N}A_n$).

> **Méthode.** Pour montrer $x\in\bigcup_i A_i$, on exhibe **un** indice $i$ tel que $x\in A_i$. Pour montrer $x\in\bigcap_i A_i$, on fixe $i$ quelconque et on montre $x\in A_i$.

@demo Une intersection infinie
@enonce
Montrer que $\displaystyle\bigcap_{n\ge1}\left]-\tfrac1n,\tfrac1n\right[=\{0\}$.
@etape
$\supset$ : pour tout $n\ge1$, $-\frac1n<0<\frac1n$, donc $0$ est dans chaque intervalle, donc dans l'intersection.
@etape
$\subset$ : soit $x$ dans l'intersection. Par l'absurde, si $x\ne0$, alors $|x|>0$. Il existe un entier $n\ge1$ tel que $n>\frac1{|x|}$ (propriété d'Archimède), soit $\frac1n<|x|$.
@etape
Alors $x\notin\left]-\frac1n,\frac1n\right[$, ce qui contredit le fait que $x$ est dans tous les intervalles. Donc $x=0$.

@demo L'événement « une infinité de fois »
@enonce
Soit $(A_n)_{n\in\mathbb N}$ une suite de parties de $E$. Montrer que $x\in\bigcap_{N\in\mathbb N}\bigcup_{n\ge N}A_n$ si et seulement si $x$ appartient à une infinité de $A_n$.
@etape
On traduit avec des quantificateurs : $x$ est dans l'ensemble $\iff \forall N\in\mathbb N,\ \exists n\ge N,\ x\in A_n$.
@etape
Si $x$ est dans une infinité de $A_n$, l'ensemble $J=\{n\mid x\in A_n\}$ est infini, donc non majoré : pour tout $N$, il existe $n\in J$ avec $n\ge N$.
@etape
Réciproquement, si pour tout $N$ il existe $n\ge N$ dans $J$, alors $J$ n'est pas majoré, donc il est infini (une partie finie de $\mathbb N$ est majorée par son maximum).

@q Traduire $x\in\bigcup_{i\in I}A_i$ et $x\in\bigcap_{i\in I}A_i$ avec des quantificateurs.
$\exists i\in I,\ x\in A_i$ ; $\forall i\in I,\ x\in A_i$.
@q Qu'est-ce qu'une partition de $E$ ?
Une famille de parties non vides, deux à deux disjointes, dont la réunion vaut $E$.
@q Donner une intersection d'intervalles ouverts qui n'est pas un ouvert.
$\bigcap_{n\ge1}\left]-\frac1n,\frac1n\right[=\{0\}$.
@q Écrire « $x$ appartient à tous les $A_n$ à partir d'un certain rang ».
$x\in\bigcup_{N}\bigcap_{n\ge N}A_n$.

@video g_yhOxl6dNY au cœur de la théorie des ensembles

@lire bib mathsup/cours/ensembleapplicationrelation.html | Ensembles, applications, relations
@lire pierron 22 | 1.2 Opérations sur les parties d’un ensemble
@bib logique/ensemble | Produit cartésien

@chapitre F4 | Applications | phase=0 | heures=4
@intro
Injectivité, surjectivité, images directes et réciproques : ces notions reviennent dans tous les chapitres (morphismes de groupes, applications linéaires, continuité, probabilités). Elles se démontrent toujours de la même façon, ce qui en fait un excellent terrain d'entraînement.

@sous F4.1 | Image directe et image réciproque | heures=1.5
@cours
Une **application** $f:E\to F$ associe à chaque $x\in E$ un unique $f(x)\in F$. $E$ est l'ensemble de départ, $F$ celui d'arrivée ; ils font partie de la donnée de $f$.

> **Définition.** Pour $A\subset E$ et $B\subset F$ :
> - **image directe** : $f(A)=\{f(x)\mid x\in A\}$, donc $y\in f(A)\iff \exists x\in A,\ y=f(x)$ ;
> - **image réciproque** : $f^{-1}(B)=\{x\in E\mid f(x)\in B\}$, donc $x\in f^{-1}(B)\iff f(x)\in B$.

> **Attention.** La notation $f^{-1}(B)$ a un sens même si $f$ n'est pas bijective : c'est un **ensemble**. Avec la loi de probabilité d'une variable aléatoire, $P(X\in B)=P(X^{-1}(B))$, c'est l'outil de base.

**Propriétés.** L'image réciproque se comporte parfaitement :
$$f^{-1}(B\cup B')=f^{-1}(B)\cup f^{-1}(B'),\quad f^{-1}(B\cap B')=f^{-1}(B)\cap f^{-1}(B'),\quad f^{-1}(\overline B)=\overline{f^{-1}(B)}.$$
L'image directe, moins bien : $f(A\cup A')=f(A)\cup f(A')$, mais seulement $f(A\cap A')\subset f(A)\cap f(A')$ (égalité si $f$ est injective).

Toujours : $A\subset f^{-1}(f(A))$ et $f(f^{-1}(B))\subset B$.

@demo Image réciproque d'une intersection
@enonce
Montrer que $f^{-1}(B\cap B')=f^{-1}(B)\cap f^{-1}(B')$.
@etape
On raisonne par équivalences : pour $x\in E$, $x\in f^{-1}(B\cap B')\iff f(x)\in B\cap B'\iff \big(f(x)\in B \text{ et } f(x)\in B'\big)$.
@etape
$\iff \big(x\in f^{-1}(B)\text{ et }x\in f^{-1}(B')\big)\iff x\in f^{-1}(B)\cap f^{-1}(B')$. Les deux ensembles ont les mêmes éléments.

@demo L'image directe d'une intersection
@enonce
Montrer que $f(A\cap A')\subset f(A)\cap f(A')$, puis donner un exemple d'inclusion stricte.
@etape
Soit $y\in f(A\cap A')$ : il existe $x\in A\cap A'$ tel que $y=f(x)$. Comme $x\in A$, $y\in f(A)$ ; comme $x\in A'$, $y\in f(A')$. Donc $y\in f(A)\cap f(A')$.
@etape
Contre-exemple : $f:\mathbb R\to\mathbb R$, $x\mapsto x^2$, $A=\{-1\}$, $A'=\{1\}$. Alors $A\cap A'=\varnothing$ et $f(A\cap A')=\varnothing$, mais $f(A)\cap f(A')=\{1\}$.
@etape
Le problème : un même $y$ peut venir de deux antécédents différents, l'un dans $A$, l'autre dans $A'$. C'est exactement ce que l'injectivité interdit.

@q Définir $f(A)$ et $f^{-1}(B)$.
$f(A)=\{f(x)\mid x\in A\}$ ; $f^{-1}(B)=\{x\in E\mid f(x)\in B\}$.
@q $f^{-1}(B)$ a-t-il un sens si $f$ n'est pas bijective ?
Oui : c'est l'ensemble des antécédents des éléments de $B$, défini pour toute application.
@q Compléter : $A$ ? $f^{-1}(f(A))$ et $f(f^{-1}(B))$ ? $B$.
$A\subset f^{-1}(f(A))$ et $f(f^{-1}(B))\subset B$.
@q $f(A\cap A')=f(A)\cap f(A')$ est-il toujours vrai ?
Non, seulement l'inclusion $\subset$ ; égalité si $f$ est injective.

@video ziJtJo-OYNw
@video bqOpdx7kwis
@video 2i60P10Trts

@lire bib mathsup/cours/ensembleapplicationrelation.html | Ensembles, applications, relations
@lire hindry 10 | 2.2 Applications
@lire pierron 25 | 2.1 Applications : vocabulaire, images directe et réciproque
@bib logique/applications | Composition
@bib logique/applications | Image directe

@sous F4.2 | Injections, surjections, bijections | heures=2.5
@cours
> **Définition.** $f:E\to F$ est :
> - **injective** si $\forall x,x'\in E,\ f(x)=f(x')\Rightarrow x=x'$ (tout élément de $F$ a **au plus** un antécédent) ;
> - **surjective** si $\forall y\in F,\ \exists x\in E,\ y=f(x)$ (au moins un antécédent ; autrement dit $f(E)=F$) ;
> - **bijective** si elle est injective et surjective (exactement un antécédent).

**Démontrer.**
- Injectivité : « Soient $x,x'\in E$ tels que $f(x)=f(x')$. … Donc $x=x'$. »
- Surjectivité : « Soit $y\in F$. Cherchons $x$… Posons $x=\dots$ ; alors $f(x)=y$. » (souvent après une analyse au brouillon).
- Non-injectivité : exhiber $x\ne x'$ avec $f(x)=f(x')$. Non-surjectivité : exhiber un $y$ sans antécédent.

> **Théorème (bijection réciproque).** $f:E\to F$ est bijective si et seulement s'il existe $g:F\to E$ telle que $g\circ f=\mathrm{id}_E$ et $f\circ g=\mathrm{id}_F$. Cette $g$ est unique ; c'est $f^{-1}$.

> **Proposition (composition).** Si $f:E\to F$ et $g:F\to G$ :
> - $f$ et $g$ injectives $\Rightarrow g\circ f$ injective ; $f$, $g$ surjectives $\Rightarrow g\circ f$ surjective ;
> - $g\circ f$ injective $\Rightarrow f$ injective ; $g\circ f$ surjective $\Rightarrow g$ surjective ;
> - si $f$, $g$ sont bijectives, $(g\circ f)^{-1}=f^{-1}\circ g^{-1}$.

> **Attention.** L'injectivité et la surjectivité dépendent des ensembles de départ et d'arrivée : $x\mapsto x^2$ n'est ni injective ni surjective de $\mathbb R$ dans $\mathbb R$, mais c'est une bijection de $\mathbb R_+$ dans $\mathbb R_+$.

**Ensembles finis.** Si $E$ et $F$ sont finis de **même cardinal**, $f:E\to F$ injective $\iff$ surjective $\iff$ bijective. (L'analogue en algèbre linéaire : en dimension finie égale, injectif $\iff$ surjectif.)

@demo Caractérisation des bijections
@enonce
Montrer que $f:E\to F$ est bijective si et seulement s'il existe $g:F\to E$ telle que $g\circ f=\mathrm{id}_E$ et $f\circ g=\mathrm{id}_F$.
@etape
($\Leftarrow$) Injectivité : si $f(x)=f(x')$, on applique $g$ : $x=g(f(x))=g(f(x'))=x'$. Surjectivité : pour $y\in F$, $x=g(y)$ vérifie $f(x)=f(g(y))=y$.
@etape
($\Rightarrow$) Si $f$ est bijective, chaque $y\in F$ a un unique antécédent ; on note $g(y)$ cet antécédent. Par définition, $f(g(y))=y$.
@etape
Pour $x\in E$, $g(f(x))$ est l'unique antécédent de $f(x)$ ; or $x$ en est un. Donc $g(f(x))=x$.

@demo Ce que dit une composée
@enonce
Soient $f:E\to F$, $g:F\to G$. Montrer : si $g\circ f$ est injective, alors $f$ est injective ; si $g\circ f$ est surjective, alors $g$ est surjective.
@etape
Soient $x,x'\in E$ avec $f(x)=f(x')$. En appliquant $g$ : $(g\circ f)(x)=(g\circ f)(x')$. Comme $g\circ f$ est injective, $x=x'$.
@etape
Soit $z\in G$. Comme $g\circ f$ est surjective, il existe $x\in E$ tel que $g(f(x))=z$. Alors $y=f(x)\in F$ est un antécédent de $z$ par $g$.
@etape
Remarque : on n'obtient rien sur $g$ dans le premier cas, ni sur $f$ dans le second. Exemple : $E=G=\{0\}$, $F=\{0,1\}$, $f(0)=0$, $g$ constante : $g\circ f=\mathrm{id}$ mais $g$ n'est pas injective.

@demo Une bijection explicite
@enonce
Montrer que $f:\mathbb R\to\,]-1,1[$, $f(x)=\dfrac{x}{1+|x|}$ est bijective et calculer $f^{-1}$.
@etape
Analyse : soit $y\in\,]-1,1[$. Si $f(x)=y$, alors $x$ et $y$ ont le même signe (le dénominateur est positif), donc $|x|=\frac{|y|}{1-|y|}$ (on résout $|y|(1+|x|)=|x|$).
@etape
Donc nécessairement $x=\frac{y}{1-|y|}$ : au plus un antécédent (injectivité).
@etape
Synthèse : posons $x=\frac{y}{1-|y|}$, défini car $|y|<1$. Alors $|x|=\frac{|y|}{1-|y|}$, $1+|x|=\frac1{1-|y|}$, et $f(x)=\frac{y}{1-|y|}(1-|y|)=y$. Donc $f$ est bijective et $f^{-1}(y)=\frac{y}{1-|y|}$.

@q Définir l'injectivité, avec des quantificateurs.
$\forall x,x'\in E,\ f(x)=f(x')\Rightarrow x=x'$.
@q Comment montrer qu'une application n'est pas injective ?
En exhibant deux éléments distincts qui ont la même image.
@q Si $g\circ f$ est injective, que peut-on dire ?
$f$ est injective (rien sur $g$).
@q Si $g\circ f$ est surjective, que peut-on dire ?
$g$ est surjective (rien sur $f$).
@q Que vaut $(g\circ f)^{-1}$ pour deux bijections ?
$f^{-1}\circ g^{-1}$.
@q Entre deux ensembles finis de même cardinal, que dire d'une injection ?
C'est une bijection (de même pour une surjection).

@video wO3KzOjQqH0
@video ItZCRnMJBOs
@video Ohm4eXXf9H8
@video aAOz41JvwUM à l'aventure, guidés par l'injectivité
@video tNM0gLE6tyI

@lire bib mathsup/cours/ensembleapplicationrelation.html | Ensembles, applications, relations
@lire hindry 10 | 2.2 Injections, surjections, bijections
@lire pierron 28 | 2.2 Injections, surjections, bijections
@bib logique/applications | injectives
@bib logique/applications | théoriques

@chapitre F5 | Relations d'équivalence et d'ordre | phase=0 | heures=4
@intro
Les relations d'équivalence permettent de **quotienter** : regrouper des objets « égaux à un détail près ». C'est le mécanisme qui construit $\mathbb Z/n\mathbb Z$, les groupes quotients, les espaces $L^p$. Les relations d'ordre donnent la borne supérieure, au cœur de l'analyse.

@sous F5.1 | Relations d'équivalence et quotients | heures=2.5
@cours
Une **relation binaire** $\mathcal R$ sur $E$ est une propriété $x\,\mathcal R\,y$ portant sur les couples d'éléments de $E$.

> **Définition.** $\mathcal R$ est une relation d'**équivalence** si elle est :
> - **réflexive** : $\forall x,\ x\mathcal Rx$ ;
> - **symétrique** : $\forall x,y,\ x\mathcal Ry\Rightarrow y\mathcal Rx$ ;
> - **transitive** : $\forall x,y,z,\ (x\mathcal Ry \land y\mathcal Rz)\Rightarrow x\mathcal Rz$.
>
> La **classe** de $x$ est $\bar x=\{y\in E\mid x\mathcal Ry\}$. L'ensemble des classes est l'**ensemble quotient** $E/\mathcal R$.

> **Théorème.** Soit $\mathcal R$ une relation d'équivalence sur $E$, et $\bar x=\{y\in E:x\,\mathcal R\,y\}$. Alors : (i) $\forall x\in E,\ x\in\bar x$ ; (ii) $\forall(x,y)\in E^2,\ \bar x=\bar y$ ou $\bar x\cap\bar y=\varnothing$ ; (iii) $E=\bigcup_{x\in E}\bar x$. Les classes forment donc une **partition** de $E$. Réciproquement, toute partition de $E$ définit une relation d'équivalence (« être dans la même partie »).

> **En clair.** Une relation d'équivalence, c'est une façon de décider quels objets on considère comme « les mêmes ». Les classes sont les paquets d'objets indiscernables ; le quotient $E/\mathcal R$ est l'ensemble de ces paquets, chacun devenu un seul objet.

Exemples fondamentaux :
- congruence modulo $n$ sur $\mathbb Z$ : $a\equiv b\ [n]\iff n\mid a-b$ ; le quotient est $\mathbb Z/n\mathbb Z=\{\bar0,\dots,\overline{n-1}\}$ ;
- « avoir la même image par $f$ » : $x\sim x'\iff f(x)=f(x')$ ; les classes sont les $f^{-1}(\{y\})$ ;
- similitude des matrices, équivalence des suites ($u_n\sim v_n$), égalité presque partout.

**Passage au quotient.** Pour définir une application $\bar f:E/\mathcal R\to F$ par $\bar f(\bar x)=f(x)$, il faut vérifier qu'elle est **bien définie** : le résultat ne doit pas dépendre du représentant choisi, c'est-à-dire $x\mathcal Rx'\Rightarrow f(x)=f(x')$. C'est la vérification qu'on oublie le plus souvent.

> **Exemple.** L'addition de $\mathbb Z/n\mathbb Z$ est définie par $\bar a+\bar b=\overline{a+b}$. Elle est bien définie : si $a\equiv a'$ et $b\equiv b'$, alors $n$ divise $(a+b)-(a'+b')=(a-a')+(b-b')$.

@demo Les classes forment une partition
@enonce
Soit $\mathcal R$ une relation d'équivalence sur $E$. Montrer que deux classes sont égales ou disjointes, et que leur réunion est $E$.
@etape
Réunion : tout $x\in E$ est dans sa propre classe ($x\mathcal Rx$ par réflexivité). Chaque classe est non vide pour la même raison.
@etape
Supposons $\bar x\cap\bar y\ne\varnothing$ et prenons $z$ dedans : $x\mathcal Rz$ et $y\mathcal Rz$, donc $z\mathcal Ry$ (symétrie) et $x\mathcal Ry$ (transitivité).
@etape
Montrons alors $\bar y\subset\bar x$ : si $t\in\bar y$, $y\mathcal Rt$ ; avec $x\mathcal Ry$, transitivité : $x\mathcal Rt$, donc $t\in\bar x$. Par symétrie des rôles, $\bar x\subset\bar y$. Donc deux classes qui se rencontrent sont égales.

@demo La multiplication de $\mathbb Z/n\mathbb Z$ est bien définie
@enonce
Montrer que si $a\equiv a'\ [n]$ et $b\equiv b'\ [n]$, alors $ab\equiv a'b'\ [n]$. En déduire que $\bar a\cdot\bar b=\overline{ab}$ définit une loi sur $\mathbb Z/n\mathbb Z$.
@etape
Astuce classique : on fait apparaître les différences. $ab-a'b'=ab-a'b+a'b-a'b'=(a-a')b+a'(b-b')$.
@etape
$n$ divise $a-a'$ et $b-b'$, donc divise $(a-a')b$ et $a'(b-b')$, donc leur somme $ab-a'b'$.
@etape
Ainsi $\overline{ab}$ ne dépend que des classes $\bar a$ et $\bar b$, pas des représentants $a,b$ choisis : la loi est bien définie.

@q Quelles sont les trois propriétés d'une relation d'équivalence ?
Réflexive, symétrique, transitive.
@q Que peut-on dire de deux classes d'équivalence ?
Elles sont égales ou disjointes ; les classes forment une partition de $E$.
@q Que faut-il vérifier pour définir une application sur un ensemble quotient ?
Qu'elle est bien définie : la valeur ne dépend pas du représentant choisi ($x\mathcal Rx'\Rightarrow f(x)=f(x')$).
@q L'équivalence des suites ($u_n\sim v_n$) est-elle une relation d'équivalence ?
Sur les suites qui ne s'annulent pas à partir d'un certain rang, oui (voir la question de Mégy 11.3).

@video W7cH06qOImM
@video 0qoX6sNm2Jc
@video zmJQy0sF4vQ
@video 7ppdGv33g3o les ensembles quotients par Øljen
@video xONb4yPq1f0
@megy 11.3

@lire bib mathsup/cours/ensembleapplicationrelation.html | Ensembles, applications, relations
@lire hindry 13 | 2.3 Relations d’ordre et d’équivalence
@bib logique/relations:1-2
@bib logique/relations | équivalence

@sous F5.2 | Relations d'ordre, majorants, borne supérieure | heures=1.5
@cours
> **Définition.** Une relation $\preceq$ sur $E$ est une relation d'**ordre** si elle est réflexive, **antisymétrique** ($x\preceq y\land y\preceq x\Rightarrow x=y$) et transitive. L'ordre est **total** si deux éléments sont toujours comparables, **partiel** sinon.

Exemples : $\le$ sur $\mathbb R$ (total) ; l'inclusion sur $\mathcal P(E)$ (partiel) ; la divisibilité sur $\mathbb N^*$ (partiel).

> **Définition.** Soit $A\subset E$.
> - $M$ est un **majorant** de $A$ si $\forall a\in A,\ a\preceq M$.
> - $A$ a un **plus grand élément** $M$ si $M$ est un majorant **et** $M\in A$ (il est alors unique).
> - La **borne supérieure** de $A$, notée $\sup A$, est, si elle existe, le **plus petit des majorants**.

> **Attention.** Un plus grand élément est une borne supérieure, mais pas l'inverse : $\sup\,[0,1[=1\notin[0,1[$, et $[0,1[$ n'a pas de plus grand élément.

Dans $(\mathcal P(E),\subset)$, toute famille de parties a une borne supérieure (sa réunion) et une borne inférieure (son intersection). Pour la divisibilité, $\sup\{a,b\}=\operatorname{ppcm}(a,b)$ et $\inf\{a,b\}=\operatorname{pgcd}(a,b)$.

**Application croissante.** $f:(E,\preceq)\to(F,\le)$ est croissante si $x\preceq y\Rightarrow f(x)\le f(y)$.

@demo Unicité de la borne supérieure
@enonce
Montrer que si $A$ admet une borne supérieure, elle est unique.
@etape
Soient $s$ et $s'$ deux bornes supérieures de $A$. $s$ est un majorant et $s'$ est le plus petit des majorants : $s'\preceq s$.
@etape
En échangeant les rôles, $s\preceq s'$. Par antisymétrie, $s=s'$. (C'est la preuve d'unicité de tout « plus petit élément ».)

@demo La divisibilité est une relation d'ordre
@enonce
Montrer que la divisibilité est une relation d'ordre partiel sur $\mathbb N^*$, mais pas sur $\mathbb Z^*$.
@etape
Réflexivité : $a=1\cdot a$. Transitivité : si $b=ka$ et $c=lb$, alors $c=(lk)a$.
@etape
Antisymétrie sur $\mathbb N^*$ : si $b=ka$ et $a=lb$, alors $a=lka$, donc $lk=1$ et, $k,l$ étant des entiers naturels, $k=l=1$ : $a=b$. L'ordre est partiel : $2$ et $3$ ne sont pas comparables.
@etape
Sur $\mathbb Z^*$, l'antisymétrie tombe : $2\mid -2$ et $-2\mid 2$, mais $2\ne-2$.

@q Quelles sont les trois propriétés d'une relation d'ordre ?
Réflexive, antisymétrique, transitive.
@q Différence entre borne supérieure et plus grand élément ?
Le plus grand élément est un majorant qui appartient à $A$ ; la borne supérieure est le plus petit majorant, qui peut ne pas appartenir à $A$.
@q Quelle est la borne supérieure de $\{A,B\}$ dans $(\mathcal P(E),\subset)$ ?
$A\cup B$.
@q Donner un ordre qui n'est pas total.
L'inclusion sur $\mathcal P(E)$ (dès que $E$ a deux éléments) ; la divisibilité sur $\mathbb N^*$.

@video g8Tczd1QhJU
@megy 10.4

@lire bib mathsup/cours/ensembleapplicationrelation.html | Ensembles, applications, relations
@lire hindry 13 | 2.3 Relations d’ordre
@lire pierron 23 | 1.3 Relations d’ordre
@bib logique/relations | Relations d'ordre
@bib analyse/topologie/reels | Borne

@chapitre F6 | Ensembles finis, dénombrables, cardinaux | phase=0 | heures=5
@intro
Compter (dénombrement) et comparer la taille d'ensembles infinis (dénombrabilité). La partie « infinie » est très courte au programme, mais elle tombe souvent à l'oral : procédé diagonal de Cantor, $\mathbb Q$ dénombrable, $\mathbb R$ non dénombrable.

@sous F6.1 | Ensembles finis et dénombrement | heures=2
@cours
> **Définition.** $E$ est **fini** de cardinal $n$ s'il existe une bijection entre $[\![1,n]\!]$ et $E$. On note $\operatorname{Card}E=n$ (ou $|E|$, $\#E$).

> **Proposition (règles de base).** Pour $A,B$ finis :
> - **somme** : si $A\cap B=\varnothing$, $|A\cup B|=|A|+|B|$ ; en général $|A\cup B|=|A|+|B|-|A\cap B|$ ;
> - **produit** : $|A\times B|=|A|\,|B|$ ;
> - **applications** : il y a $|B|^{|A|}$ applications de $A$ dans $B$ ; en particulier $|\mathcal P(E)|=2^{|E|}$ ;
> - **injections** de $A$ ($p$ éléments) dans $B$ ($n$ éléments) : $\frac{n!}{(n-p)!}$ si $p\le n$ ; **bijections** de $E$ dans lui-même : $n!$ ;
> - **parties à $p$ éléments** d'un ensemble à $n$ éléments : $\binom np=\frac{n!}{p!(n-p)!}$.

**Lemme des bergers.** Si chaque élément de $B$ a exactement $k$ antécédents par $f:A\to B$ surjective, alors $|A|=k|B|$. C'est l'idée derrière $\binom np\,p!=\frac{n!}{(n-p)!}$.

**Principe des tiroirs.** Si $|A|>|B|$, aucune application $A\to B$ n'est injective : deux éléments de $A$ ont la même image.

**Formules sur les coefficients binomiaux.** Symétrie $\binom np=\binom n{n-p}$ ; Pascal $\binom np=\binom{n-1}{p-1}+\binom{n-1}p$ ; binôme de Newton $(a+b)^n=\sum_{k=0}^n\binom nk a^kb^{n-k}$ (dans un anneau commutatif, ou si $ab=ba$).

> **Méthode (preuve combinatoire).** Pour prouver une identité, compter un même ensemble de deux façons. Exemple : $\sum_k\binom nk=2^n$ compte les parties de $[\![1,n]\!]$, triées par cardinal.

@demo Nombre de parties d'un ensemble fini
@enonce
Montrer que si $|E|=n$, alors $|\mathcal P(E)|=2^n$.
@etape
On construit une bijection entre $\mathcal P(E)$ et l'ensemble $\{0,1\}^E$ des applications de $E$ dans $\{0,1\}$ : à $A$, on associe son indicatrice $\mathbb 1_A$.
@etape
C'est une bijection : sa réciproque associe à $\varphi:E\to\{0,1\}$ la partie $\varphi^{-1}(\{1\})$. On vérifie que $\mathbb 1_{\varphi^{-1}(\{1\})}=\varphi$ et $(\mathbb 1_A)^{-1}(\{1\})=A$.
@etape
Il y a $2^n$ applications de $E$ dans $\{0,1\}$ (deux choix pour chacun des $n$ éléments). Donc $|\mathcal P(E)|=2^n$.

@demo La formule de Pascal, par un argument combinatoire
@enonce
Montrer que pour $1\le p\le n-1$, $\binom np=\binom{n-1}{p-1}+\binom{n-1}{p}$.
@etape
Soit $E=[\![1,n]\!]$. Les parties à $p$ éléments de $E$ sont de deux sortes : celles qui contiennent $n$ et celles qui ne le contiennent pas. Ces deux ensembles sont disjoints.
@etape
Une partie à $p$ éléments contenant $n$ s'écrit $B\cup\{n\}$ avec $B\subset[\![1,n-1]\!]$ à $p-1$ éléments : il y en a $\binom{n-1}{p-1}$.
@etape
Une partie à $p$ éléments ne contenant pas $n$ est une partie de $[\![1,n-1]\!]$ à $p$ éléments : il y en a $\binom{n-1}p$. On additionne.

@demo Le binôme de Newton
@enonce
Montrer par récurrence que $(a+b)^n=\sum_{k=0}^n\binom nka^kb^{n-k}$ pour $a,b$ complexes.
@etape
$n=0$ : les deux membres valent $1$. Supposons la formule vraie au rang $n$. Alors $(a+b)^{n+1}=(a+b)\sum_k\binom nk a^kb^{n-k}=\sum_k\binom nk a^{k+1}b^{n-k}+\sum_k\binom nka^kb^{n+1-k}$.
@etape
Dans la première somme, on pose $j=k+1$ : $\sum_{j=1}^{n+1}\binom n{j-1}a^jb^{n+1-j}$. On regroupe avec la seconde, terme à terme.
@etape
Pour $1\le j\le n$, le coefficient de $a^jb^{n+1-j}$ est $\binom n{j-1}+\binom nj=\binom{n+1}j$ (Pascal). Les termes extrêmes donnent $a^{n+1}$ et $b^{n+1}$. D'où la formule au rang $n+1$.

@q Combien y a-t-il d'applications d'un ensemble à $p$ éléments dans un ensemble à $n$ éléments ? D'injections ?
$n^p$ applications ; $\frac{n!}{(n-p)!}$ injections si $p\le n$, aucune sinon.
@q Énoncer la formule de Pascal.
$\binom np=\binom{n-1}{p-1}+\binom{n-1}p$.
@q Que dit le principe des tiroirs ?
Si $|A|>|B|$, aucune application de $A$ dans $B$ n'est injective.
@q Que vaut $\sum_{k=0}^n\binom nk$ ? Pourquoi ?
$2^n$ : on compte les parties d'un ensemble à $n$ éléments selon leur cardinal (ou binôme avec $a=b=1$).
@q Que vaut $|A\cup B\cup C|$ ?
$|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$ (formule du crible).

@video Zis0x6aWEUg
@video mGdGE8XbnSU
@video m7s_tNcu3zw
@video D1HlRKgncHQ nombre de parties (démonstration)
@video WAfXv5PyJKY binôme de Newton (démonstration)
@video dL6gf_L36UY la formule du crible
@megy 1.2
@megy 13.2

@lire bib mathsup/cours/denombrement.html | Dénombrement
@lire hindry 17 | 2.4 Cardinaux, dénombrement
@lire pierron 35 | Chapitre 4 : ensembles finis, analyse combinatoire
@bib proba/denombrement | listes
@bib proba/denombrement | tiroirs
@bib proba/denombrement-theo
@bib proba/denombrement-binomiaux
@bib algebre/calculalgebrique | binômiaux

@sous F6.2 | Dénombrabilité et théorème de Cantor | heures=3
@cours
> **Définition.** Un ensemble $E$ est **dénombrable** s'il est en bijection avec $\mathbb N$. Il est **au plus dénombrable** s'il est fini ou dénombrable, ce qui revient à dire qu'il existe une injection de $E$ dans $\mathbb N$ (ou une surjection de $\mathbb N$ sur $E$, si $E\ne\varnothing$).

> **Théorème.**
> 1. Toute partie de $\mathbb N$ est au plus dénombrable.
> 2. $\mathbb N\times\mathbb N$ est dénombrable. Donc un produit fini d'ensembles dénombrables est dénombrable.
> 3. Une réunion dénombrable d'ensembles au plus dénombrables est au plus dénombrable.
> 4. $\mathbb Z$ et $\mathbb Q$ sont dénombrables. L'ensemble des parties **finies** de $\mathbb N$ est dénombrable.

> **Théorème (Cantor).** Pour tout ensemble $E$ et toute application $f:E\to\mathcal P(E)$, $f$ n'est pas surjective : la partie $A=\{x\in E\ :\ x\notin f(x)\}$ vérifie $\forall x\in E,\ f(x)\neq A$. En particulier $\mathcal P(\mathbb N)$ n'est pas dénombrable, et $\mathbb R$ non plus.

> **En clair.** Il y a strictement « plus » de parties de $E$ que d'éléments de $E$, même pour $E$ infini. La partie $A$ est construite pour différer de chaque $f(x)$ au moins en un point : $x$ lui-même. C'est l'argument diagonal.

**Le procédé diagonal.** Si $(x_n)$ est une suite de suites de $0$ et de $1$, la suite $y$ définie par $y_n=1-x_n(n)$ diffère de chaque $x_n$ (au moins à la place $n$). Donc aucune suite de suites ne les énumère toutes : $\{0,1\}^{\mathbb N}$ n'est pas dénombrable. Le théorème de Cantor est la même idée sous forme abstraite.

**Cantor-Bernstein** (énoncé à connaître) : s'il existe une injection $E\to F$ et une injection $F\to E$, alors il existe une bijection $E\to F$. Par exemple, $[0,1]$ et $]0,1]$ sont en bijection (on peut aussi en construire une à la main : Mégy 18.2).

> **Remarque (pour la culture).** On ne démontre pas au concours les questions de fondement (axiome du choix, hypothèse du continu). Le lemme de Zorn peut apparaître (bases en dimension infinie) : savoir l'énoncer suffit en général.

@demo $\mathbb N\times\mathbb N$ est dénombrable
@enonce
Montrer que $\varphi:\mathbb N\times\mathbb N\to\mathbb N^*$, $(p,q)\mapsto 2^p(2q+1)$ est une bijection.
@etape
Surjectivité : soit $n\in\mathbb N^*$. Notons $p$ l'exposant de $2$ dans $n$ (le plus grand $p$ tel que $2^p\mid n$). Alors $n/2^p$ est impair, donc de la forme $2q+1$ avec $q\in\mathbb N$, et $n=\varphi(p,q)$.
@etape
Injectivité : si $2^p(2q+1)=2^{p'}(2q'+1)$ avec par exemple $p\le p'$, on divise par $2^p$ : $2q+1=2^{p'-p}(2q'+1)$. Le membre de gauche est impair, donc $p'=p$, puis $q=q'$.
@etape
Ainsi $\mathbb N\times\mathbb N$ est en bijection avec $\mathbb N^*$, lui-même en bijection avec $\mathbb N$ ($n\mapsto n-1$).

@demo $\mathbb Q$ est dénombrable
@enonce
En utilisant le résultat précédent, montrer que $\mathbb Q$ est dénombrable.
@etape
L'application $\mathbb Z\times\mathbb N^*\to\mathbb Q$, $(p,q)\mapsto\frac pq$ est surjective. Or $\mathbb Z\times\mathbb N^*$ est dénombrable (en bijection avec $\mathbb N\times\mathbb N$, car $\mathbb Z$ et $\mathbb N^*$ sont dénombrables).
@etape
Donc il existe une surjection de $\mathbb N$ sur $\mathbb Q$ : $\mathbb Q$ est au plus dénombrable. Il est infini (il contient $\mathbb N$), donc dénombrable.
@etape
Détail du fait utilisé : si $s:\mathbb N\to E$ est surjective, $E$ s'injecte dans $\mathbb N$ en associant à $x$ le plus petit $n$ tel que $s(n)=x$ (bon ordre de $\mathbb N$).

@demo Le théorème de Cantor
@enonce
Montrer qu'il n'existe pas de surjection $f:E\to\mathcal P(E)$.
@etape
Soit $f:E\to\mathcal P(E)$ une application quelconque. Considérons $A=\{x\in E\mid x\notin f(x)\}$, une partie de $E$. Montrons que $A$ n'a pas d'antécédent.
@etape
Par l'absurde, soit $a\in E$ tel que $f(a)=A$. Si $a\in A$, par définition de $A$, $a\notin f(a)=A$ : contradiction. Si $a\notin A=f(a)$, alors $a$ vérifie la condition qui définit $A$, donc $a\in A$ : contradiction.
@etape
Dans les deux cas, contradiction : $A$ n'a pas d'antécédent, $f$ n'est pas surjective. (C'est le procédé diagonal : $A$ « diffère » de chaque $f(x)$ en l'élément $x$.)

@demo $\mathbb R$ n'est pas dénombrable
@enonce
Montrer, par le procédé diagonal, que $[0,1[$ n'est pas dénombrable.
@etape
Par l'absurde, soit $(x_n)_{n\ge1}$ une suite qui énumère tous les réels de $[0,1[$. On écrit leur développement décimal propre (sans suite infinie de $9$) : $x_n=0{,}a_{n,1}a_{n,2}a_{n,3}\dots$
@etape
On construit $y=0{,}b_1b_2b_3\dots$ avec $b_n=5$ si $a_{n,n}\ne5$, et $b_n=4$ si $a_{n,n}=5$. Ce développement est propre (pas de $9$), donc c'est le développement de $y\in[0,1[$.
@etape
Pour tout $n$, $y$ et $x_n$ ont des $n$-ièmes décimales différentes, donc $y\ne x_n$ (unicité du développement propre). $y$ n'est pas dans la liste : contradiction.

@q Définir « dénombrable » et « au plus dénombrable ».
Dénombrable : en bijection avec $\mathbb N$. Au plus dénombrable : fini ou dénombrable, c'est-à-dire qui s'injecte dans $\mathbb N$.
@q Donner une bijection explicite de $\mathbb N\times\mathbb N$ sur $\mathbb N^*$.
$(p,q)\mapsto 2^p(2q+1)$.
@q Énoncer le théorème de Cantor.
Il n'existe pas de surjection d'un ensemble $E$ sur l'ensemble de ses parties $\mathcal P(E)$.
@q Une réunion dénombrable d'ensembles dénombrables est-elle dénombrable ?
Oui (au plus dénombrable, et dénombrable si l'un d'eux est infini).
@q L'ensemble des suites à valeurs dans $\{0,1\}$ est-il dénombrable ?
Non (procédé diagonal) : il est en bijection avec $\mathcal P(\mathbb N)$.
@q Énoncer le théorème de Cantor-Bernstein.
S'il existe une injection de $E$ dans $F$ et une injection de $F$ dans $E$, alors $E$ et $F$ sont en bijection.

@video 6JS6huQZ3gk
@video 6lMTdmESDqA le théorème de Cantor par Maths*
@video aDqVB8iT1Xc pour plus tard : le lemme de Zorn
@megy 18.1-18.5
@best C3:Surjectivité universelle de l’ensemble de Cantor

@lire hindry 17 | 2.4 Cardinaux (ensembles infinis)
@bib analyse/integration/denombrables

@chapitre F7 | Les nombres réels | phase=0 | heures=7
@intro
L'analyse entière repose sur une seule propriété de $\mathbb R$ : l'**existence de la borne supérieure**. Ce chapitre en tire toutes les conséquences classiques (Archimède, partie entière, densité, suites monotones, Bolzano-Weierstrass). Ce sont des démonstrations très fréquentes à l'oral.

@sous F7.1 | Borne supérieure, Archimède, partie entière | heures=2
@cours
> **Axiome (de la borne supérieure).** Toute partie de $\mathbb R$ **non vide et majorée** admet une borne supérieure.

C'est ce qui distingue $\mathbb R$ de $\mathbb Q$ : $\{q\in\mathbb Q\mid q^2<2\}$ n'a pas de borne supérieure dans $\mathbb Q$.

> **Proposition (caractérisation).** Soit $A\subset\mathbb R$ non vide et $s\in\mathbb R$. Alors $s=\sup A$ si et seulement si :
> 1. $\forall a\in A,\ a\le s$ ($s$ majore $A$) ;
> 2. $\forall\varepsilon>0,\ \exists a\in A,\ a>s-\varepsilon$ ($s-\varepsilon$ ne majore plus $A$).
>
> **Version séquentielle** : 2 équivaut à l'existence d'une suite $(a_n)$ d'éléments de $A$ qui converge vers $s$.

> **Théorème (propriété d'Archimède).** $\forall x\in\mathbb R,\ \forall y>0,\ \exists n\in\mathbb N,\ ny>x$.

> **Définition (partie entière).** Pour $x\in\mathbb R$, il existe un unique $n\in\mathbb Z$ tel que $n\le x<n+1$ ; on le note $\lfloor x\rfloor$.

**Valeur absolue et inégalités.** $|x+y|\le|x|+|y|$ et $\big||x|-|y|\big|\le|x-y|$. $|x|\le a\iff -a\le x\le a$.

@demo Caractérisation de la borne supérieure par $\varepsilon$
@enonce
Soit $A$ non vide majorée et $s=\sup A$. Montrer que pour tout $\varepsilon>0$, il existe $a\in A$ tel que $s-\varepsilon<a\le s$. En déduire une suite d'éléments de $A$ qui converge vers $s$.
@etape
Soit $\varepsilon>0$. Comme $s-\varepsilon<s$ et que $s$ est le **plus petit** majorant, $s-\varepsilon$ n'est pas un majorant de $A$.
@etape
Nier « $s-\varepsilon$ majore $A$ » ($\forall a\in A,\ a\le s-\varepsilon$) donne : $\exists a\in A,\ a>s-\varepsilon$. Et $a\le s$ car $s$ majore $A$.
@etape
Avec $\varepsilon=\frac1{n+1}$, on obtient $a_n\in A$ tel que $s-\frac1{n+1}<a_n\le s$. Par encadrement, $a_n\to s$.

@demo La propriété d'Archimède
@enonce
Déduire de l'axiome de la borne supérieure que $\mathbb N$ n'est pas majoré dans $\mathbb R$, puis la propriété d'Archimède.
@etape
Par l'absurde, supposons $\mathbb N$ majoré. Il est non vide, donc il a une borne supérieure $s$. Par la caractérisation (avec $\varepsilon=1$), il existe $n\in\mathbb N$ tel que $n>s-1$.
@etape
Alors $n+1>s$, alors que $n+1\in\mathbb N$ et que $s$ majore $\mathbb N$ : contradiction. Donc $\mathbb N$ n'est pas majoré.
@etape
Soit $x\in\mathbb R$ et $y>0$. Comme $\frac xy$ ne majore pas $\mathbb N$, il existe $n\in\mathbb N$ avec $n>\frac xy$, soit $ny>x$.

@demo Existence et unicité de la partie entière
@enonce
Montrer que pour tout réel $x$, il existe un unique $n\in\mathbb Z$ tel que $n\le x<n+1$.
@etape
Unicité : si $n$ et $m$ conviennent, $n\le x<m+1$ donne $n<m+1$, soit $n\le m$ (entiers). Par symétrie $m\le n$. Donc $n=m$.
@etape
Existence pour $x\ge0$ : l'ensemble $B=\{k\in\mathbb N\mid k>x\}$ est non vide (Archimède). Il a un plus petit élément $m$ (bon ordre), et $m\ge1$ car $0\le x$ entraîne $0\notin B$.
@etape
Comme $m-1\notin B$, $m-1\le x<m$ : $n=m-1$ convient. Pour $x<0$, on applique ce qui précède à $-x$ et on ajuste (si $-x$ n'est pas entier, $\lfloor x\rfloor=-\lfloor -x\rfloor-1$).

@q Énoncer l'axiome de la borne supérieure.
Toute partie non vide et majorée de $\mathbb R$ admet une borne supérieure.
@q Caractériser $s=\sup A$ avec $\varepsilon$.
$s$ majore $A$, et pour tout $\varepsilon>0$ il existe $a\in A$ tel que $a>s-\varepsilon$.
@q Caractériser $s=\sup A$ avec des suites.
$s$ majore $A$, et il existe une suite d'éléments de $A$ qui converge vers $s$.
@q Énoncer la propriété d'Archimède.
Pour tout $x\in\mathbb R$ et tout $y>0$, il existe $n\in\mathbb N$ tel que $ny>x$.
@q Énoncer les deux inégalités triangulaires.
$|x+y|\le|x|+|y|$ et $\big||x|-|y|\big|\le|x-y|$.

@video UPF4-wL0dvA caractérisation séquentielle de la borne supérieure
@video bCbTib7nhWY inégalité triangulaire
@megy 10.9

@lire bib mathsup/cours/reels.html | Nombres réels
@lire hindry 33 | 4.1 Nombres réels
@lire pierron 47 | Chapitre 6 : le corps des réels, borne supérieure
@exo pierron 49 | Distance à une partie : |d(x,A) − d(y,A)| ≤ |x − y|
@bib analyse/topologie/reels | majoration
@bib analyse/topologie/reels | Valeur absolue
@bib analyse/topologie/reels | Partie entière
@bib analyse/topologie/reels | Borne

@sous F7.2 | Densité de $\mathbb Q$ | heures=1
@cours
> **Définition.** Une partie $D$ de $\mathbb R$ est **dense** dans $\mathbb R$ si tout intervalle ouvert non vide $]a,b[$ contient au moins un élément de $D$. De façon équivalente : tout réel est limite d'une suite d'éléments de $D$.

> **Théorème.** $\mathbb Q$ et $\mathbb R\setminus\mathbb Q$ sont denses dans $\mathbb R$.

Conséquence typique : deux fonctions **continues** sur $\mathbb R$ qui coïncident sur $\mathbb Q$ sont égales. C'est ainsi qu'on résout l'équation de Cauchy $f(x+y)=f(x)+f(y)$ pour $f$ continue : on trouve $f(x)=ax$ sur $\mathbb Q$, puis par densité sur $\mathbb R$.

**Sous-groupes de $(\mathbb R,+)$.** Un sous-groupe de $\mathbb R$ est soit de la forme $a\mathbb Z$, soit dense. Exemple : $\mathbb Z+\sqrt2\mathbb Z$ est dense. Ce résultat classique donne la densité de $\{\cos n\mid n\in\mathbb N\}$ dans $[-1,1]$.

@demo Densité de $\mathbb Q$ dans $\mathbb R$
@enonce
Montrer que tout intervalle $]a,b[$ avec $a<b$ contient un rationnel.
@etape
L'idée : prendre une grille de pas $\frac1n$ plus fin que la longueur $b-a$. Par Archimède, il existe $n\in\mathbb N^*$ tel que $n(b-a)>1$, soit $\frac1n<b-a$.
@etape
Posons $p=\lfloor na\rfloor+1$. Alors $p-1\le na<p$, donc $\frac pn>a$.
@etape
Et $\frac pn\le\frac{na+1}n=a+\frac1n<a+(b-a)=b$. Donc $\frac pn\in\,]a,b[$.
@etape
Pour les irrationnels : $]a-\sqrt2,b-\sqrt2[$ contient un rationnel $r$, et $r+\sqrt2$ est un irrationnel de $]a,b[$.

@demo Les sous-groupes de $\mathbb R$
@enonce
Soit $G$ un sous-groupe de $(\mathbb R,+)$ non réduit à $\{0\}$, et $a=\inf(G\cap\,]0,+\infty[)$. Montrer que si $a>0$, alors $G=a\mathbb Z$, et que si $a=0$, $G$ est dense.
@etape
$G\cap\,]0,+\infty[$ est non vide (si $x\in G$ est non nul, $x$ ou $-x$ est positif) et minoré par $0$ : $a$ existe. Supposons $a>0$. Montrons d'abord $a\in G$ : sinon, il existe $x,y\in G$ avec $a<y<x<2a$ (caractérisation de la borne inférieure, appliquée deux fois), et $0<x-y<a$ avec $x-y\in G$ : contradiction.
@etape
Soit $g\in G$ et $n=\lfloor g/a\rfloor$. Alors $0\le g-na<a$ et $g-na\in G$. Par définition de $a$, $g-na$ ne peut être strictement positif : $g=na$. Donc $G\subset a\mathbb Z$, et l'inclusion inverse est claire.
@etape
Si $a=0$ : soit $x<y$. Il existe $g\in G$ avec $0<g<y-x$. Les multiples $ng$ forment une grille de pas $g<y-x$ : avec $n=\lfloor x/g\rfloor+1$, on a $x<ng\le x+g<y$, et $ng\in G$. Donc $G$ est dense.

@q Qu'est-ce qu'une partie dense de $\mathbb R$ ?
Une partie qui rencontre tout intervalle ouvert non vide ; de façon équivalente, tout réel est limite d'une suite de ses éléments.
@q Deux fonctions continues égales sur $\mathbb Q$ sont-elles égales sur $\mathbb R$ ?
Oui : tout réel est limite d'une suite de rationnels, et on passe à la limite par continuité.
@q Décrire les sous-groupes de $(\mathbb R,+)$.
Ce sont les $a\mathbb Z$ ($a\ge0$) et les sous-groupes denses.

@video cmHJUAzAA8Q
@video y582ypTD8Uw
@video L-zgn58uDI8 sous-groupes additifs de R
@video lpYE2UZZ3JQ sous-groupes de R par Maths*
@best C3:Autour des sous-groupes de R
@comp 6.1

@lire bib mathsup/cours/reels.html | Nombres réels
@lire hindry 33 | 4.1 Nombres réels (densité)
@bib analyse/topologie/reels | rationnels

@sous F7.3 | Suites réelles : limites et suites monotones | heures=2
@cours
> **Définition.** $(u_n)$ **converge** vers $\ell\in\mathbb R$ si $\forall\varepsilon>0,\ \exists N\in\mathbb N,\ \forall n\ge N,\ |u_n-\ell|\le\varepsilon$. Elle **tend vers $+\infty$** si $\forall A\in\mathbb R,\ \exists N,\ \forall n\ge N,\ u_n\ge A$.

Propriétés de base (toutes à savoir démontrer) : unicité de la limite ; une suite convergente est bornée ; opérations sur les limites ; passage à la limite dans les inégalités **larges** ; théorème des gendarmes.

> **Théorème (limite monotone).** Soit $(u_n)\in\mathbb R^{\mathbb N}$ croissante, c'est-à-dire $\forall n\in\mathbb N,\ u_n\le u_{n+1}$.
> - Si $\exists M\in\mathbb R,\ \forall n\in\mathbb N,\ u_n\le M$, alors $(u_n)$ converge et $\lim_{n\to+\infty}u_n=\sup\{u_n:n\in\mathbb N\}$.
> - Sinon, $u_n\xrightarrow[n\to+\infty]{}+\infty$.

> **En clair.** Une suite qui monte sans jamais dépasser un plafond finit par se tasser contre le plus bas des plafonds possibles, qui est la borne supérieure. C'est une conséquence directe de l'axiome de la borne supérieure : sur $\mathbb Q$, c'est faux (les approximations décimales croissantes de $\sqrt2$).

> **Théorème (suites adjacentes).** Soient $(u_n),(v_n)\in\mathbb R^{\mathbb N}$ telles que $\forall n,\ u_n\le u_{n+1}$, $\forall n,\ v_{n+1}\le v_n$ et $v_n-u_n\xrightarrow[n\to+\infty]{}0$. Alors $\exists\ell\in\mathbb R$, $u_n\to\ell$, $v_n\to\ell$, et $\forall n\in\mathbb N,\ u_n\le\ell\le v_n$.

> **En clair.** Deux suites qui se rapprochent l'une de l'autre, l'une par en dessous et l'autre par au-dessus, emprisonnent un unique réel. C'est le principe de la dichotomie et des encadrements décimaux.

**Comparaison.** $u_n=o(v_n)$, $u_n=O(v_n)$, $u_n\sim v_n$ : on y reviendra en B1. Croissances comparées à connaître : $\ln n\ll n^\alpha\ll a^n\ll n!\ll n^n$ ($\alpha>0$, $a>1$).

> **Attention.** Les inégalités strictes ne passent pas à la limite : $\frac1n>0$ mais $\lim\frac1n=0$.

@demo Unicité de la limite et suite bornée
@enonce
Montrer qu'une suite convergente a une seule limite, et qu'elle est bornée.
@etape
Unicité : supposons $u_n\to\ell$ et $u_n\to\ell'$ avec $\ell\ne\ell'$. Posons $\varepsilon=\frac{|\ell-\ell'|}3>0$. Il existe $N_1$ et $N_2$ tels que $|u_n-\ell|\le\varepsilon$ pour $n\ge N_1$ et $|u_n-\ell'|\le\varepsilon$ pour $n\ge N_2$.
@etape
Pour $n=\max(N_1,N_2)$ : $|\ell-\ell'|\le|\ell-u_n|+|u_n-\ell'|\le2\varepsilon=\frac23|\ell-\ell'|$, ce qui est impossible car $|\ell-\ell'|>0$.
@etape
Bornée : avec $\varepsilon=1$, il existe $N$ tel que $|u_n|\le|\ell|+1$ pour $n\ge N$. Donc $|u_n|\le\max(|u_0|,\dots,|u_{N-1}|,|\ell|+1)$ pour tout $n$ : un maximum d'un nombre **fini** de réels.

@demo Théorème de la limite monotone
@enonce
Montrer qu'une suite croissante et majorée converge vers $\ell=\sup\{u_n\mid n\in\mathbb N\}$.
@etape
L'ensemble $\{u_n\}$ est non vide et majoré : $\ell$ existe. Soit $\varepsilon>0$. Par la caractérisation de la borne supérieure, il existe $N$ tel que $u_N>\ell-\varepsilon$.
@etape
Pour $n\ge N$, la croissance donne $u_n\ge u_N>\ell-\varepsilon$, et $u_n\le\ell$ car $\ell$ majore la suite.
@etape
Donc $|u_n-\ell|\le\varepsilon$ pour tout $n\ge N$ : $u_n\to\ell$.

@demo Suites adjacentes
@enonce
Montrer le théorème des suites adjacentes.
@etape
$w_n=v_n-u_n$ est décroissante (différence d'une suite décroissante et d'une croissante) et tend vers $0$, donc $w_n\ge0$ pour tout $n$ (sinon, à partir d'un rang, $w_n\le w_{n_0}<0$, et la limite serait $<0$).
@etape
Ainsi $u_0\le u_n\le v_n\le v_0$ : $(u_n)$ est croissante majorée par $v_0$, $(v_n)$ décroissante minorée par $u_0$. Les deux convergent, vers $\ell$ et $\ell'$.
@etape
$\ell'-\ell=\lim(v_n-u_n)=0$. Enfin $u_n\le\ell$ ($\ell$ est le sup d'une suite croissante) et $\ell\le v_n$ (inf d'une suite décroissante).

@q Écrire la définition de $u_n\to\ell$.
$\forall\varepsilon>0,\ \exists N\in\mathbb N,\ \forall n\ge N,\ |u_n-\ell|\le\varepsilon$.
@q Énoncer le théorème de la limite monotone.
Une suite croissante majorée converge vers sa borne supérieure ; croissante non majorée, elle tend vers $+\infty$.
@q Définir des suites adjacentes et dire ce qu'on en conclut.
L'une croissante, l'autre décroissante, leur différence tend vers $0$ : elles convergent vers une même limite, qui est encadrée par elles.
@q Les inégalités strictes passent-elles à la limite ?
Non, seules les inégalités larges : $u_n<v_n$ pour tout $n$ donne seulement $\lim u_n\le\lim v_n$.
@q Une fonction monotone a-t-elle des limites à gauche et à droite en tout point ?
Oui (même preuve que la limite monotone, avec une borne supérieure ou inférieure) ; voir Mégy 10.2.

@video Knj8SNV5NPc
@video 33CreRZlkkQ
@video kJfGmfPTOfw
@video P-MHutpmkWc
@megy 11.1-11.2
@megy 10.2

@lire bib mathsup/cours/suites.html | Suites de nombres réels ou complexes
@lire hindry 109 | 12.1 Propriétés générales des suites
@lire hindry 111 | 12.2 Suites récurrentes
@lire pierron 305 | Chapitre 32 : suites (limites, théorèmes d’existence)
@exo pierron 317 | Convergence de la suite (zⁿ) selon z ∈ ℂ
@bib analyse/suitesseries/suitenum_prat | Convergentes
@bib analyse/suitesseries/suitenum_prat | somme
@bib analyse/suitesseries/suitenum_prat | adjacentes
@bib analyse/suitesseries/suitenum_theo | Autour de la notion
@bib analyse/suitesseries/suitenum_theo | monotones
@bib analyse/suitesseries/suitenum_rec

@sous F7.4 | Sous-suites, Bolzano-Weierstrass, suites de Cauchy | heures=2
@cours
> **Définition.** Une **sous-suite** (ou suite extraite) de $(u_n)$ est une suite $(u_{\varphi(n)})$ où $\varphi:\mathbb N\to\mathbb N$ est **strictement croissante**. On a alors $\varphi(n)\ge n$ pour tout $n$.

Si $u_n\to\ell$, toute sous-suite tend vers $\ell$. Utile pour montrer une **divergence** : deux sous-suites de limites différentes (exemple : $(-1)^n$).

> **Théorème (Bolzano-Weierstrass).** Soit $(u_n)\in\mathbb R^{\mathbb N}$ telle que $\exists M\ge0,\ \forall n\in\mathbb N,\ |u_n|\le M$. Alors il existe $\varphi:\mathbb N\to\mathbb N$ strictement croissante et $\ell\in[-M,M]$ tels que $u_{\varphi(n)}\xrightarrow[n\to+\infty]{}\ell$.

> **En clair.** Une infinité de termes coincés dans un segment doit s'accumuler quelque part. On le prouve par dichotomie : on coupe le segment en deux, l'une des moitiés contient une infinité de termes, on recommence dedans.

Une **valeur d'adhérence** de $(u_n)$ est la limite d'une sous-suite. Une suite bornée converge si et seulement si elle a une seule valeur d'adhérence.

> **Définition.** $(u_n)$ est **de Cauchy** si $\forall\varepsilon>0,\ \exists N,\ \forall p,q\ge N,\ |u_p-u_q|\le\varepsilon$.

> **Théorème (complétude de $\mathbb R$).** Pour toute $(u_n)\in\mathbb R^{\mathbb N}$ : $\big(\exists\ell\in\mathbb R,\ u_n\to\ell\big)\iff\big(\forall\varepsilon>0,\ \exists N\in\mathbb N,\ \forall(p,q)\in\mathbb N^2,\ p,q\ge N\Rightarrow|u_p-u_q|\le\varepsilon\big)$.

> **En clair.** Une suite de Cauchy est une suite dont les termes finissent par être tous proches **les uns des autres**, sans qu'on ait à nommer la limite. Dans $\mathbb R$, cela suffit à garantir qu'une limite existe : $\mathbb R$ n'a « pas de trous ». Dans $\mathbb Q$, les approximations de $\sqrt2$ sont de Cauchy sans converger.

L'intérêt : prouver la convergence **sans connaître la limite**. En topologie (B4), un espace où toute suite de Cauchy converge s'appellera complet.

**Limites supérieure et inférieure.** Pour $(u_n)$ bornée, $\limsup u_n=\lim_{n}\sup_{k\ge n}u_k$ est la plus grande valeur d'adhérence ; $\liminf$ est la plus petite.

@demo Bolzano-Weierstrass, par dichotomie
@enonce
Soit $(u_n)$ à valeurs dans $[a,b]$. Montrer qu'elle admet une sous-suite convergente.
@etape
On construit des segments emboîtés $[a_k,b_k]$ de longueur $\frac{b-a}{2^k}$, contenant chacun $u_n$ pour une **infinité** d'indices $n$. Au départ, $[a_0,b_0]=[a,b]$.
@etape
Si $[a_k,b_k]$ convient, on le coupe en deux moitiés. L'une d'elles contient $u_n$ pour une infinité de $n$ (sinon $[a_k,b_k]$ n'en contiendrait qu'un nombre fini) : c'est $[a_{k+1},b_{k+1}]$.
@etape
On choisit $\varphi(0)=0$, puis $\varphi(k+1)>\varphi(k)$ tel que $u_{\varphi(k+1)}\in[a_{k+1},b_{k+1}]$ (possible : une infinité d'indices sont disponibles). $\varphi$ est strictement croissante.
@etape
$(a_k)$ croît, $(b_k)$ décroît, $b_k-a_k\to0$ : elles sont adjacentes, de limite commune $\ell$. Comme $a_k\le u_{\varphi(k)}\le b_k$, le théorème des gendarmes donne $u_{\varphi(k)}\to\ell$.

@demo Une suite de Cauchy réelle converge
@enonce
Montrer qu'une suite de Cauchy réelle converge (on pourra utiliser Bolzano-Weierstrass).
@etape
Elle est bornée : avec $\varepsilon=1$, il existe $N$ tel que $|u_p-u_N|\le1$ pour $p\ge N$. Donc $|u_p|\le|u_N|+1$ pour $p\ge N$, et on conclut comme pour une suite convergente.
@etape
Par Bolzano-Weierstrass, une sous-suite $(u_{\varphi(n)})$ converge vers un $\ell$. Soit $\varepsilon>0$ ; fixons $N$ tel que $|u_p-u_q|\le\varepsilon$ pour $p,q\ge N$, et $n_0\ge N$ tel que $|u_{\varphi(n_0)}-\ell|\le\varepsilon$.
@etape
Pour $p\ge N$ : $|u_p-\ell|\le|u_p-u_{\varphi(n_0)}|+|u_{\varphi(n_0)}-\ell|\le2\varepsilon$, car $\varphi(n_0)\ge n_0\ge N$. Donc $u_p\to\ell$.

@q Qu'est-ce qu'une suite extraite ?
Une suite $(u_{\varphi(n)})$ avec $\varphi:\mathbb N\to\mathbb N$ strictement croissante.
@q Énoncer le théorème de Bolzano-Weierstrass.
Toute suite réelle bornée admet une sous-suite convergente.
@q Comment montrer qu'une suite diverge à l'aide de sous-suites ?
En trouvant deux sous-suites qui ont des limites différentes.
@q Qu'est-ce qu'une suite de Cauchy ? Pourquoi est-ce utile ?
$\forall\varepsilon>0,\exists N,\forall p,q\ge N,|u_p-u_q|\le\varepsilon$. Dans $\mathbb R$ cela équivaut à la convergence, sans avoir besoin de connaître la limite.
@q Que vaut $\varphi(n)$ comparé à $n$ pour une extractrice ?
$\varphi(n)\ge n$ (récurrence immédiate).

@video dMB6peBVdgs
@video RMno2ZEDjTs Bolzano-Weierstrass par Maths*
@video xcFjYsGe4dk
@video YjWw05ik4F8 valeurs d'adhérence
@lb lecon:223
@comp 6.2

@lire bib mathsup/cours/suites.html | Suites de nombres réels ou complexes
@lire pierron 315 | 32.7 Notion de sous-suite
@bib analyse/suitesseries/suitenum_theo | extraites
@bib analyse/suitesseries/suitenum_prat | Limites inférieures
@bib analyse/topologie/complet | Suites de Cauchy

