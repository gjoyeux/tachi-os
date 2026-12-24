"""Tachi OS 0.1.0 — G1 V0.2, simulation et diagnostic USB."""
import argparse
import sys
from dataclasses import dataclass


@dataclass
class Interlock:
    """Maquette M05. Un appel représente une paire de lectures simulées."""
    armed: bool = False

    def step(self, left, right, reset=False):
        if left != "sol" or right != "sol":
            self.armed = False
        elif reset:
            self.armed = True
            return (0, 0)
        return (10, 10) if self.armed else (0, 0)


def demo():
    guard = Interlock()
    print("SIMULATION M05 | B gauche et C droite | unités fictives")
    for event in ("sol", "armer", "sol", "vide", "sol", "armer", "sol", "perte"):
        left = event if event in ("vide", "perte") else "sol"
        bc = guard.step(left, "sol", reset=event == "armer")
        print(f"{event:8} B,C={bc}  {'armé' if guard.armed else 'arrêt verrouillé'}")


def diagnostic(find):
    with find(backends=["usb"], config=None) as brick:
        protocol, firmware = brick.get_firmware_version()
        voltage = brick.get_battery_level() / 1000
        return (f"NXT USB | firmware {firmware[0]}.{firmware[1]:02d} | "
                f"protocole {protocol[0]}.{protocol[1]:02d} | {voltage:.3f} V")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", choices=["demo", "usb"], nargs="?", default="demo")
    if parser.parse_args().mode == "demo":
        demo()
        return 0
    try:
        from nxt.locator import find
        print(diagnostic(find))
    except ImportError as exc:
        print(f"Installer requirements.txt dans le venv. {exc}", file=sys.stderr)
        return 2
    except Exception as exc:
        print(f"Diagnostic impossible ({type(exc).__name__} {exc}). "
              "Vérifie alimentation, câble USB, libusb et droits USB.", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
