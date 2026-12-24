import unittest
from unittest.mock import MagicMock
from tachi import Interlock, diagnostic


class Tests(unittest.TestCase):
    def test_start_locked(self):
        self.assertEqual(Interlock().step("sol", "sol"), (0, 0))

    def test_arm_requires_next_reading(self):
        guard = Interlock()
        self.assertEqual(guard.step("sol", "sol", True), (0, 0))
        self.assertEqual(guard.step("sol", "sol"), (10, 10))

    def test_latched(self):
        for fault in ("vide", "perte", "ancien", None):
            for pair in [(fault, "sol"), ("sol", fault)]:
                guard = Interlock(True)
                self.assertEqual(guard.step(*pair), (0, 0))
                self.assertEqual(guard.step("sol", "sol"), (0, 0))

    def test_bad_reset(self):
        guard = Interlock()
        guard.step("sol", "vide", True)
        self.assertFalse(guard.armed)

    def test_usb(self):
        find = MagicMock()
        brick = find.return_value.__enter__.return_value
        brick.get_firmware_version.return_value = ((1, 0), (1, 31))
        brick.get_battery_level.return_value = 7820
        self.assertIn("7.820 V", diagnostic(find))
        find.assert_called_once_with(backends=["usb"], config=None)
        self.assertEqual([x[0] for x in brick.method_calls],
                         ["get_firmware_version", "get_battery_level"])
        find.return_value.__exit__.assert_called_once()
