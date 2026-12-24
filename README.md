# Tachi OS 0.1.0

Atelier Python pour Tachi G1 V0.2 sous macOS ou Linux. Python 3.10+ recommandé. Sans Raspberry Pi. Aucun ordre moteur et aucune modification du firmware.

## Démonstration hors ligne

Depuis le dossier décompressé, sans dépendance externe :

    python3 tachi.py demo
    python3 -m unittest -v

B désigne la gauche et C la droite, dans le sens de marche vers les prises 1 à 4. A reste réservé. La simulation affiche deux consignes fictives, sans communication avec la brique. Après un vide ou une lecture non reconnue, le retour du sol maintient l’arrêt. Un réarmement explicite et une nouvelle lecture valide sont nécessaires.

## Diagnostic USB

Installe libusb avec Homebrew sur macOS (brew install libusb) ou sur Debian/Ubuntu (sudo apt install libusb-1.0-0 python3-venv). Puis :

    python3 -m venv .venv
    source .venv/bin/activate
    python -m pip install -r requirements.txt
    python tachi.py usb

Branche une seule brique NXT allumée avec un câble USB de données. Laisse les moteurs débranchés et quitte les autres programmes NXT. La commande lit les versions du protocole et du firmware, puis la tension en volts. Elle ne mesure pas la capacité restante. Sous Linux, si l’accès est refusé, installe la règle udev indiquée dans la [documentation NXT-Python](https://ni.srht.site/nxt-python/latest/installation.html) et rebranche la brique. Lance le programme sans sudo.

## Limites de M05

Aucune protection physique active. Les capteurs restent à identifier. Le modèle suppose des lectures déjà classées et ne surveille ni les délais ni la liaison. Il faudra une logique locale avec arrêt sur perte de liaison ou donnée périmée, essais roues levées puis sur sol plat en zone fermée, mesure de la distance d’arrêt et protection des directions de recul et de virage. Maintenir une barrière physique aux escaliers.
