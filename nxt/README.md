# Tachi G1 · Bancs NXT

**G1.rxe** affiche les décisions sans commander les moteurs. **MotorCheck.rxe fait tourner B et C**. Ce sont deux programmes indépendants. Aucun ne lance Discover. Compilation NBC 1.2.1.r4, cible standard 1.28. Aucun essai sur brique.

## Transfert USB sous Linux ou macOS

Depuis le dossier extrait contenant les RXE. Vérifier le firmware, les piles et la disponibilité de l’USB. Sur Debian/Ubuntu installer `sudo apt install libusb-1.0-0 python3-venv`, sur Mac `brew install libusb`. Utiliser Python 3.10 ou ultérieur.

    python3 -m venv .venv
    source .venv/bin/activate
    python -m pip install nxt-python==3.5.1 pyusb
    nxt-push --help

Brancher une seule brique allumée par câble USB de données, sans programme en marche. **nxt-push remplace tout fichier homonyme**. Sauvegarder les fichiers existants avant le transfert. Envoyer uniquement le programme choisi.

    nxt-push --backend usb G1.rxe

Pour le banc actif uniquement, une fois le châssis calé :

    nxt-push --backend usb MotorCheck.rxe

Le transfert ne lance pas le programme. Sur le NXT, ouvrir Mes fichiers, Fichiers logiciels, choisir le programme et Exécuter. Si Linux refuse l’accès, consulter les [règles udev NXT-Python](https://ni.srht.site/nxt-python/latest/installation.html). Ne pas exécuter le transfert en root. Transfert et macOS non testés ici.

## MotorCheck · essai actif réservé aux roues levées

1. Immobiliser fermement le châssis sur support, roues libres et loin de tout bord. B à gauche, C à droite, A libre. Moteurs NXT avec encodeurs. Aucun capteur S1–S4 nécessaire. Vérifier les câbles à l’arrêt.
2. Lancer MotorCheck. Garder les doigts hors des roues. Maintenir la flèche droite pour un seul essai à puissance 15 sur 100 pendant deux secondes au maximum nominal. Relâcher pour arrêter. Aucun redémarrage automatique.
3. Un message CHECK B, C ou B+C indique une rotation insuffisante. Relâcher, vérifier hors tension les connexions et la mécanique avant toute nouvelle exécution. Ne jamais bloquer une roue à la main.

Chaque encodeur dispose de son propre délai depuis sa dernière variation absolue d’au moins 3°. Après 400 ms sans progrès, arrêt des deux moteurs. Échantillonnage nominal 10 ms plus exécution et ordonnancement. Le temps de freinage s’ajoute. Seuils à mesurer, sans garantie temps réel. Vérifier le sens visuellement. Une roue qui patine, une dérive, une transmission cassée après l’encodeur ou une rotation inversée peuvent échapper au contrôle. Un défaut de câble, un frottement ou des piles faibles peuvent donner la même alerte. Aucun dispositif antichute actif.

## Vérification hors ligne

Depuis la racine du dépôt ou de l’archive, avec Node 18+, un compilateur C et NBC :

    node nxt/motors.cjs
    cc -std=c99 nxt/bench.c -o bench && ./bench
    nbc -v=128 -O=MotorCheck.rxe nxt/MotorCheck.nxc

Le test C exécute la boucle source avec boutons, temps et encodeurs synthétiques. Il vérifie les pannes B, C et simultanées, le relâchement et l’arrêt temporel sur 5 628 scénarios. Il ne teste ni le bytecode ni les moteurs. Le simulateur v0.3.1 utilise la même règle de délai avec une rotation virtuelle.

---

# Banc de décision G1 · 0.1

[Essayer le banc web](https://gjoyeux.github.io/tachi-os/docs/nxt.html) · [Source pour la brique](G1.nxc)

## Périmètre vérifié

Le compilateur NBC 1.2.1.r4 produit un fichier RXE de 3 680 octets pour la cible standard 1.28. Aucune exécution physique vérifiée. Le NXT affiche seulement la décision. Les moteurs restent hors commande. Pour G1, aucun ordinateur ni Raspberry Pi nécessaire à l’exécution une fois le fichier transféré.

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
