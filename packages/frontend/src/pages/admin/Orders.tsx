import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { StatusBadge } from "./Dashboard";

interface OrderRow {
  _id: string;
  user: string | { name?: string; email?: string };
  items: { name: string; quantity: number; price: number }[];
  totalPrice: number;
  status: string;
  shippingAddress: { fullName: string; city: string; state: string };
  createdAt: string;
}

const statusOptions = ["pending", "processing", "shipped", "delivered", "cancelled"];

function AdminOrders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => { loadOrders(); }, []);

  function loadOrders() {
    setLoading(true);
    fetch("/api/orders", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((res) => { if (res.success) setOrders(res.data); })
      .catch(() => {
        setOrders([
          { _id: "ord1", user: { name: "Jane Doe", email: "jane@example.com" }, items: [{ name: "Velvet Eyeshadow Palette", quantity: 1, price: 42 }, { name: "Satin Kiss Lipstick", quantity: 2, price: 22 }], totalPrice: 92.88, status: "pending", shippingAddress: { fullName: "Jane Doe", city: "Los Angeles", state: "CA" }, createdAt: "2024-12-18T10:00:00Z" },
          { _id: "ord2", user: { name: "Emily K.", email: "emily@example.com" }, items: [{ name: "Pro Brush Set", quantity: 1, price: 54 }], totalPrice: 58.31, status: "shipped", shippingAddress: { fullName: "Emily K.", city: "New York", state: "NY" }, createdAt: "2024-12-17T10:00:00Z" },
          { _id: "ord3", user: { name: "Sarah M.", email: "sarah@example.com" }, items: [{ name: "Hyaluronic Glow Serum", quantity: 1, price: 36 }], totalPrice: 38.88, status: "delivered", shippingAddress: { fullName: "Sarah M.", city: "Chicago", state: "IL" }, createdAt: "2024-12-15T10:00:00Z" },
          { _id: "ord4", user: { name: "Mia R.", email: "mia@example.com" }, items: [{ name: "Cloud Cream Moisturizer", quantity: 2, price: 32 }], totalPrice: 69.12, status: "processing", shippingAddress: { fullName: "Mia R.", city: "Miami", state: "FL" }, createdAt: "2024-12-14T10:00:00Z" },
        ]);
      })
      .finally(() => setLoading(false));
  }

  async function updateStatus(orderId: string, newStatus: string) {
    setOrders((prev) => prev.map((o) => o._id === orderId ? { ...o, status: newStatus } : o));
    try {
      await fetch(`/api/orders/${orderId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch { /* optimistic */ }
  }

  const filteredOrders = filterStatus ? orders.filter((o) => o.status === filterStatus) : orders;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-heading">Orders</h1>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="form-input w-auto text-sm"
          aria-label="Filter by status"
        >
          <option value="">All Statuses</option>
          {statusOptions.map((s) => (
            <option key={s} value={s} className="capitalize">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="space-y-3">{[1,2,3].map((i) => <div key={i} className="card animate-pulse h-16" />)}</div>
      ) : filteredOrders.length === 0 ? (
        <div className="card text-center py-10">
          <p className="text-text/50">No orders found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredOrders.map((order) => (
            <div key={order._id} className="card p-4">
              {/* Order header row */}
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
              >
                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-mono text-xs font-medium">#{order._id.slice(-6).toUpperCase()}</p>
                    <p className="text-xs text-text/50 mt-0.5">
                      {new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </p>
                  </div>
                  <StatusBadge status={order.status} />
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-semibold text-sm">${order.totalPrice.toFixed(2)}</span>
                  <svg className={`w-4 h-4 text-text/40 transition-transform ${expandedOrder === order._id ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                  </svg>
                </div>
              </div>

              {/* Expanded details */}
              {expandedOrder === order._id && (
                <div className="mt-4 pt-4 border-t border-border space-y-4">
                  {/* Customer info */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-medium text-text/50 mb-1">Customer</p>
                      <p className="text-sm">
                        {order.shippingAddress.fullName}<br />
                        <span className="text-text/50">{order.shippingAddress.city}, {order.shippingAddress.state}</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-text/50 mb-1">Update Status</p>
                      <select
                        value={order.status}
                        onChange={(e) => updateStatus(order._id, e.target.value)}
                        className="form-input text-sm py-1.5"
                      >
                        {statusOptions.map((s) => (
                          <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Items */}
                  <div>
                    <p className="text-xs font-medium text-text/50 mb-2">Items</p>
                    <div className="space-y-1.5">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span className="text-text/70">{item.name} × {item.quantity}</span>
                          <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminOrders;
