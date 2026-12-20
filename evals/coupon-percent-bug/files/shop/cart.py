# shopping cart
from shop.coupons import COUPONS

class Cart:
    def __init__(self):
        self.items = {}   # sku -> (price, qty)
        self.coupon = None

    def add(self, sku, price, qty=1):
        if sku in self.items:
            p, q = self.items[sku]
            self.items[sku] = (p, q+qty)
        else:
            self.items[sku] = (price, qty)

    def remove(self, sku):
        del self.items[sku]

    def apply_coupon(self, code):
        if code not in COUPONS: raise ValueError("bad coupon")
        self.coupon = code

    def subtotal(self):
        t = 0
        for sku in self.items:
            p, q = self.items[sku]
            t = t + p*q
        return t

    def total(self):
        s = self.subtotal()
        if self.coupon:
            kind, amount = COUPONS[self.coupon]
            if kind == "percent":
                s = s - amount / 100
            elif kind == "fixed":
                s = s - amount
        return round(s, 2)
