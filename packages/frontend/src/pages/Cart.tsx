import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Container } from "../components/ui";
import { api, CartItemResponse } from "../lib/api";

// Mock cart for when API isn't available
const mockCart: CartItemResponse[] = [
  { _id: "c1", user: "u1", product: { _id: "p1", name: "Velvet Eyeshadow Palette - Rose Garden", price: 42.00, images: [], stock: 85, slug: "velvet-eyeshadow-palette-rose-garden" }, quantity: 1, createdAt: "" },
  { _id: "c2", user: "u1", product: { _id: "p2", name: "Satin Kiss Lipstick - Cherry Blossom", price: 22.00, images: [], stock: 180, slug: "satin-kiss-lipstick-cherry-blossom" }, quantity: 2, createdAt: "" },
  { _id: "c3", user: "u1", product: { _id: "p3", name: "Hyaluronic Glow Serum", price: 36.00, images: [], stock: 70, slug: "hyaluronic-glow-serum" }, quantity: 1, createdAt: "" },
];

function Cart() {
  const [items, setItems] = useState<CartItemResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token") || "";
    api.getCart(token)
      .then((res) => setItems(res.data))
      .catch(() => setItems(mockCart))
      .finally(() => setLoading(false));
  }, []);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  async function updateQuantity(itemId: string, newQty: number) {
    if (newQty < 1) return;
    setItems((prev) => prev.map((i) => i._id === itemId ? { ...i, quantity: newQty } : i));
    try {
      const token = localStorage.getItem("token") || "";
      await api.updateCartItem(itemId, newQty, token);
    } catch { /* optimistic update, ignore */ }
  }

  async function removeItem(itemId: string) {
    setItems((prev) => prev.filter((i) => i._id !== itemId));
    try {
      const token = localStorage.getItem("token") || "";
      await api.removeCartItem(itemId, token);
    } catch { /* optimistic update */ }
  }

  if (loading) {
    return (
      <Container className="py-12">
        <h1 className="text-3xl font-heading mb-8">Shopping Bag</h1>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => <div key={i} className="card animate-pulse h-24" />)}
        </div>
      </Container>
    );
  }

  if (items.length === 0) {
    return (
      <Container className="py-20 text-center">
        <div className="max-w-md mx-auto">
          <svg className="w-20 h-20 mx-auto text-border mb-6" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
          </svg>
          <h2 className="text-2xl font-heading mb-2">Your bag is empty</h2>
          <p className="text-text/60 mb-6">Looks like you haven't added anything to your bag yet.</p>
          <Link to="/catalog" className="btn-primary">Start Shopping</Link>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-10">
      <h1 className="text-3xl font-heading mb-8">Shopping Bag</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item._id} className="card flex gap-4 p-4">
              {/* Product image */}
              <Link to={`/product/${item.product.slug}`} className="w-20 h-20 rounded-xl overflow-hidden bg-highlight/30 flex-shrink-0">
                <img
                  src={item.product.images[0] || "/placeholder-product.jpg"}
                  alt={item.product.name}
                  className="w-full h-full object-cover"
                />
              </Link>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.product.slug}`} className="font-medium text-sm hover:text-accent transition-colors line-clamp-2">
                  {item.product.name}
                </Link>
                <p className="text-accent font-semibold mt-1">${item.product.price.toFixed(2)}</p>

                {/* Quantity controls */}
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border border-border rounded-xl overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="px-3 py-1.5 text-sm hover:bg-highlight/50 disabled:opacity-40 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="px-3 py-1.5 text-sm font-medium min-w-[2rem] text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      disabled={item.quantity >= item.product.stock}
                      className="px-3 py-1.5 text-sm hover:bg-highlight/50 disabled:opacity-40 transition-colors"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item._id)}
                    className="text-text/40 hover:text-accent transition-colors p-1"
                    aria-label="Remove item"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Line total */}
              <div className="text-right flex-shrink-0">
                <p className="font-semibold text-sm">${(item.product.price * item.quantity).toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card sticky top-24">
            <h3 className="font-heading font-semibold text-lg mb-4">Order Summary</h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-text/60">Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text/60">Shipping</span>
                <span className="font-medium">{shipping === 0 ? <span className="text-green-600">Free</span> : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text/60">Tax (est.)</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>

              <div className="border-t border-border pt-3 mt-3">
                <div className="flex justify-between text-base">
                  <span className="font-semibold">Total</span>
                  <span className="font-bold text-accent">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {subtotal < 50 && (
              <p className="text-xs text-text/50 mt-3 bg-highlight/30 px-3 py-2 rounded-xl">
                Add ${(50 - subtotal).toFixed(2)} more for free shipping!
              </p>
            )}

            <Link to="/checkout" className="btn-primary w-full mt-5 text-center block">
              Proceed to Checkout
            </Link>

            <Link to="/catalog" className="block text-center text-sm text-text/50 mt-3 hover:text-accent transition-colors">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}

export default Cart;
