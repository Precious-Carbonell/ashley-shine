import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Container } from "../components/ui";

interface OrderData {
  _id: string;
  items: { name: string; image: string; price: number; quantity: number }[];
  shippingAddress: { fullName: string; street: string; city: string; state: string; zipCode: string; country: string };
  itemsTotal: number;
  shippingPrice: number;
  taxPrice: number;
  totalPrice: number;
  status: string;
  createdAt: string;
}

function OrderConfirmation() {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try to fetch order; fallback to mock
    const token = localStorage.getItem("token") || "";
    fetch(`/api/orders/${orderId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((res) => { if (res.success) setOrder(res.data); else throw new Error(); })
      .catch(() => {
        setOrder({
          _id: orderId || "ORD-" + Date.now(),
          items: [
            { name: "Velvet Eyeshadow Palette", image: "", price: 42.00, quantity: 1 },
            { name: "Satin Kiss Lipstick", image: "", price: 22.00, quantity: 2 },
          ],
          shippingAddress: { fullName: "Jane Doe", street: "123 Beauty Lane", city: "Los Angeles", state: "CA", zipCode: "90210", country: "US" },
          itemsTotal: 86.00,
          shippingPrice: 0,
          taxPrice: 6.88,
          totalPrice: 92.88,
          status: "pending",
          createdAt: new Date().toISOString(),
        });
      })
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) {
    return (
      <Container className="py-16 text-center">
        <div className="card max-w-lg mx-auto animate-pulse h-64" />
      </Container>
    );
  }

  return (
    <Container className="py-16 max-w-2xl">
      {/* Success header */}
      <div className="text-center mb-10">
        <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>
        </div>
        <h1 className="text-3xl font-heading">Order Confirmed!</h1>
        <p className="text-text/60 mt-2">
          Thank you for your purchase. Your order has been placed successfully.
        </p>
        <p className="text-sm text-text/40 mt-1">
          Order ID: <span className="font-mono text-text/60">{order?._id?.slice(-8).toUpperCase()}</span>
        </p>
      </div>

      {order && (
        <div className="space-y-6">
          {/* Items */}
          <div className="card">
            <h3 className="font-heading font-semibold text-sm mb-4">Order Items</h3>
            <div className="space-y-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-highlight/30 overflow-hidden flex-shrink-0">
                    {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.name}</p>
                    <p className="text-xs text-text/50">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="card">
            <h3 className="font-heading font-semibold text-sm mb-4">Payment Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text/60">Subtotal</span>
                <span>${order.itemsTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text/60">Shipping</span>
                <span>{order.shippingPrice === 0 ? "Free" : `$${order.shippingPrice.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text/60">Tax</span>
                <span>${order.taxPrice.toFixed(2)}</span>
              </div>
              <div className="border-t border-border pt-2 mt-2 flex justify-between font-semibold">
                <span>Total</span>
                <span className="text-accent">${order.totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Shipping address */}
          <div className="card">
            <h3 className="font-heading font-semibold text-sm mb-3">Shipping Address</h3>
            <p className="text-sm text-text/70">
              {order.shippingAddress.fullName}<br />
              {order.shippingAddress.street}<br />
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br />
              {order.shippingAddress.country}
            </p>
          </div>

          {/* What's next */}
          <div className="card bg-highlight/20 border-highlight">
            <h3 className="font-heading font-semibold text-sm mb-2">What's Next?</h3>
            <ul className="text-sm text-text/60 space-y-1.5">
              <li className="flex items-start gap-2">
                <span className="text-accent mt-0.5">✓</span>
                You'll receive an order confirmation email shortly.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-0.5">✓</span>
                We'll notify you when your order ships with tracking info.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-0.5">✓</span>
                Estimated delivery: 5-7 business days.
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/catalog" className="btn-primary flex-1 text-center">
              Continue Shopping
            </Link>
            <Link to="/" className="btn-secondary flex-1 text-center">
              Back to Home
            </Link>
          </div>
        </div>
      )}
    </Container>
  );
}

export default OrderConfirmation;
