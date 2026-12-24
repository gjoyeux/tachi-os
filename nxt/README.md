# Banc de décision G1 · 0.1

[Essayer le banc web](https://gjoyeux.github.io/tachi-os/docs/nxt.html) · [Source pour la brique](G1.nxc)

## Périmètre vérifié

Le compilateur NBC 1.2.1.r4 produit un fichier RXE de 3 680 octets pour la cible standard 1.28. Aucune exécution physique vérifiée. Le NXT affiche seulement la décision. Les moteurs restent hors commande. Aucun ordinateur ni Raspberry Pi nécessaire à l’exécution une fois le fichier transféré.

Depuis la racine du dépôt avec NBC et Node 18 ou ultérieur disponibles :

    node nxt/test.cjs
    nbc -v=128 -O=G1.rxe nxt/G1.nxc

Le test vérifie que le corps de decide dans le banc web correspond au NXC après retrait des types, puis exécute 24 cas en JavaScript. Il ne teste ni le bytecode ni les pilotes. Le simulateur Discover reste indépendant.

## Câblage proposé, à confirmer avant transfert

| Port | Hypothèse du banc | Limite |
|---|---|---|
| S1 et S2 | Deux contacts NXT normalement pressés par des palpeurs de sol | Tester les deux séparément. Un contact bloqué peut masquer un vide. |
| S3 | Ultrasons NXT orientés devant | 0 et 255 imposent l’arrêt. Tester les échos sur la boule, le sol et les angles. |
| S4 | Capteur couleur LEGO NXT 2.0 en mode couleur complète | Présenter un échantillon à courte portée. Le code 5 indique du rouge, sans information de forme. |
| B et C | Gauche et droite | Seul l’encodeur B est lu. A reste libre. |

Vérifier le firmware et les références avant tout essai. Poser le châssis sur un support stable, roues levées, loin des escaliers. Transférer le RXE par USB avec un outil compatible. Arrêter tout autre programme.

## Parcours de test

1. Vérifier Floor = 1 et une distance valide supérieure à 20 cm. Appuyer puis relâcher le bouton orange. Le mode 1 propose une avance. Une perte d’appui ou d’écho doit ramener au mode 0. Le bouton gauche impose également 0.
2. Présenter un obstacle à 15–20 cm. En mode 2, placer un échantillon près de S4 puis appuyer de nouveau sur le bouton orange. Rouge donne 4. Une autre couleur reconnue donne 3.
3. En mode 3, tourner la roue B à la main. Après 120 degrés de roue, retour à 0. Cet angle ne correspond pas à un angle de châssis calibré. Huit tentatives conduisent à la fin de session. Relancer le programme pour recommencer.
4. Les temporisations de 60, 30 et 20 cycles limitent les états 1, 2 et 3. Chaque cycle comporte une attente de 100 ms et le temps des entrées-sorties. Ces valeurs ne garantissent pas une distance de freinage.

## Passage du simulateur à G1

| Fonction web | État sur NXT |
|---|---|
| Antichute et arrêt frontal | Décisions au banc. Valider fraîcheur des données, palpeurs, freinage et couverture arrière avant tout déplacement. |
| Pilotage, recul et pivot | Sorties B/C disponibles. Commande moteur, sens, voie, diamètre, glissement et arrêt de sécurité à développer et mesurer. |
| Discover et évitement | Remplacer les coordonnées connues et les rayons parfaits par des mesures successives pendant des pivots calibrés. |
| Cartographie | Prévoir une grille bornée, par exemple 32 × 32 cellules d’un octet, soit 1 024 octets hors données auxiliaires. Mesurer la mémoire libre et la dérive. |
| Boule rouge | Le robot doit approcher les candidats pour contrôler la couleur. La géométrie de S4 doit permettre cette lecture tout en respectant l’arrêt frontal. Le banc utilise une présentation manuelle. |

Conserver une enceinte physique fermée pour les futurs essais. Un résultat positif en simulation ne valide pas l’antichute.
