import unittest
from shop.cart import Cart

class TestCart(unittest.TestCase):
    def test_subtotal(self):
        c = Cart(); c.add("a", 10.0, 2); c.add("b", 5.0)
        self.assertEqual(c.subtotal(), 25.0)

    def test_fixed_coupon(self):
        c = Cart(); c.add("a", 20.0); c.apply_coupon("FIVEOFF")
        self.assertEqual(c.total(), 15.0)

if __name__ == "__main__":
    unittest.main()
