# Tachi OS

[**Lancer le simulateur sur GitHub Pages**](https://gjoyeux.github.io/tachi-os/docs/?v=0.3.1) · [Plan de G1 V0.2 en grand](plans/g1-v0.2.svg)

## [Banc de décision NXT](nxt/README.md)

[Tester sur iPhone](https://gjoyeux.github.io/tachi-os/docs/nxt.html) · [Programme NXC](nxt/G1.nxc)

Le banc reprend les mêmes transitions en JavaScript et en NXC. Compilation vérifiée pour la cible 1.28. Aucun moteur commandé. Les fonctions de cartographie et de reconnaissance à distance de Discover restent expérimentales dans le navigateur.

**[MotorCheck](nxt/README.md) est un programme actif séparé.** Roues levées uniquement, bouton droit maintenu, puissance 15, durée nominale maximale de deux secondes. Aucune validation matérielle.

## Mission · Retrouver la boule rouge

Sélectionne **v0.3.1** puis **Discover**. Change de pièce avec **Pièce ↻** pour recommencer dans un autre décor. La carte se construit au fil des balayages. Le noir indique les zones inconnues, le bleu le sol observé, l’orange les surfaces détectées et le rouge la cible. G1 s’arrête devant la boule. Une flèche reprend la main et **STOP** désarme le robot virtuel.

Le simulateur fournit un balayage virtuel à 360° avec une portée de 150 cm, une identification du rouge et une position sans dérive. La navigation utilise ces mesures pour explorer les passages libres et revenir aux bifurcations. Ces capacités restent à développer et à tester sur le NXT.

## Carnet mécanique

### [G1 V0.2 · Châssis suspendu](plans/g1-v0.2.svg)

![G1 V0.2 vu en isométrie, de profil et de dessus](plans/g1-v0.2.svg)

Schémas de principe d’après les photos du montage. Les proportions, perçages et débattements sont indicatifs. Le cercle pointillé représente la rotation de la roulette.

| Ensemble | Montage de référence |
|---|---|
| Châssis | Brique NXT sur appuis jaunes, longerons noirs et traverses rouges. Avant du côté des entrées 1 à 4. |
| Traction | Deux moteurs NXT latéraux, grandes roues blanches à pneus noirs et deux axes de roue indépendants. Convention prévue B à gauche et C à droite. |
| Suspension | Deux ressorts côté roues motrices et un troisième sur le bras de la roulette arrière. |
| Roulette | Fixation centrale sur la traverse arrière, pivot vertical et roue déportée. Rotation manuelle sur 360° confirmée. |

Le gabarit provisoire de huit briques a servi à choisir la hauteur arrière. L’empattement, la voie, les diamètres, le déport du pivot et les courses sous charge restent à mesurer. Les essais motorisés restent à faire, roues levées puis en zone fermée, loin des escaliers.

Pour chaque évolution mécanique, conserver le plan précédent dans [plans](plans/) et ajouter une entrée avec les changements et les essais réalisés.

## Historique du simulateur

| Version | Évolution |
|---|---|
| 0.3.1 | Surveillance indépendante des encodeurs B et C, simulation de panne et arrêt verrouillé |
| [0.3.0](https://github.com/gjoyeux/tachi-os/commit/5d80060) | Carte initialement vide, trois pièces, recherche et approche de la boule rouge |
| [0.2.2](https://github.com/gjoyeux/tachi-os/commit/64943db) | Contournement de quatre obstacles connus |
| [0.2.1](https://github.com/gjoyeux/tachi-os/commit/b920a8c) | Recul et pivot après arrêt frontal, tour d’une pièce vide |
| [0.2.0](https://github.com/gjoyeux/tachi-os/commit/e8bb6b7) | Arrêt frontal à seuil réglable |
| [0.1.0](https://github.com/gjoyeux/tachi-os/commit/6a68289) | Pilotage et simulation antichute M05 |

## Logiciel NXT · Python 0.1.0


Atelier Python pour Tachi G1 V0.2 sous macOS ou Linux. Python 3.10+ recommandé. Sans Raspberry Pi. Aucun ordre moteur et aucune modification du firmware.

### Démonstration hors ligne

Depuis le dossier décompressé, sans dépendance externe :

    python3 tachi.py demo
    python3 -m unittest -v

B désigne la gauche et C la droite, dans le sens de marche vers les prises 1 à 4. A reste réservé. La simulation affiche deux consignes fictives, sans communication avec la brique. Après un vide ou une lecture non reconnue, le retour du sol maintient l’arrêt. Un réarmement explicite et une nouvelle lecture valide sont nécessaires.

### Diagnostic USB

Installe libusb avec Homebrew sur macOS (brew install libusb) ou sur Debian/Ubuntu (sudo apt install libusb-1.0-0 python3-venv). Puis :

    python3 -m venv .venv
    source .venv/bin/activate
    python -m pip install -r requirements.txt
    python tachi.py usb

Branche une seule brique NXT allumée avec un câble USB de données. Laisse les moteurs débranchés et quitte les autres programmes NXT. La commande lit les versions du protocole et du firmware, puis la tension en volts. Elle ne mesure pas la capacité restante. Sous Linux, si l’accès est refusé, installe la règle udev indiquée dans la [documentation NXT-Python](https://ni.srht.site/nxt-python/latest/installation.html) et rebranche la brique. Lance le programme sans sudo.

### Limites de M05

Aucune protection physique active. Les capteurs restent à identifier. Le modèle suppose des lectures déjà classées et ne surveille ni les délais ni la liaison. Il faudra une logique locale avec arrêt sur perte de liaison ou donnée périmée, essais roues levées puis sur sol plat en zone fermée, mesure de la distance d’arrêt et protection des directions de recul et de virage. Maintenir une barrière physique aux escaliers.
