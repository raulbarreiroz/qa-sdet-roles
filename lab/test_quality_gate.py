import unittest
from quality_gate import decide
class GateTests(unittest.TestCase):
    def test_all_pass(self):
        self.assertEqual(decide(["unit","contract"], [("unit","pass"),("contract","pass")]), (True,[]))
    def test_missing_skipped_failed(self):
        self.assertEqual(decide(["unit","contract","security"], [("unit","skip"),("contract","fail")]), (False,["unit","contract","security"]))
    def test_empty_and_duplicates(self):
        with self.assertRaises(ValueError):
            decide([], [])
        with self.assertRaises(ValueError):
            decide(["unit"], [("unit","pass"),("unit","fail")])
if __name__ == "__main__":
    unittest.main()
