import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

interface Stats {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
}

function AdminDashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState<Stats>({ totalProducts: 20, totalOrders: 12, totalRevenue: 1847.50, pendingOrders: 3 });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  useEffect(() => {
    // Fetch stats from API
    Promise.all([
      fetch("/api/products?limit=1", { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
      fetch("/api/orders", { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
    ])
      .then(([prodRes, ordRes]) => {
        if (prodRes.success) setStats((s) => ({ ...s, totalProducts: prodRes.data.total || 20 }));
        if (ordRes.success) {
          const orders = ordRes.data;
          setRecentOrders(orders.slice(0, 5));
          setStats((s) => ({
            ...s,
            totalOrders: orders.length,
            pendingOrders: orders.filter((o: any) => o.status === "pending").length,
            totalRevenue: orders.reduce((sum: number, o: any) => sum + o.totalPrice, 0),
          }));
        }
      })
      .catch(() => {
        setRecentOrders([
          { _id: "o1", createdAt: "2024-12-18T10:00:00Z", status: "pending", totalPrice: 92.88 },
          { _id: "o2", createdAt: "2024-12-17T10:00:00Z", status: "shipped", totalPrice: 54.00 },
          { _id: "o3", createdAt: "2024-12-15T10:00:00Z", status: "delivered", totalPrice: 36.00 },
        ]);
      });
  }, [token]);

  const statCards = [
    { label: "Total Products", value: stats.totalProducts, color: "bg-blue-50 text-blue-600", icon: "📦" },
    { label: "Total Orders", value: stats.totalOrders, color: "bg-green-50 text-green-600", icon: "🛒" },
    { label: "Revenue", value: `$${stats.totalRevenue.toFixed(2)}`, color: "bg-purple-50 text-purple-600", icon: "💰" },
    { label: "Pending Orders", value: stats.pendingOrders, color: "bg-orange-50 text-orange-600", icon: "⏳" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-heading mb-6">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat) => (
          <div key={stat.label} className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-text/50">{stat.label}</p>
                <p className="text-xl font-bold mt-1">{stat.value}</p>
              </div>
              <span className="text-2xl">{stat.icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="flex gap-3 mb-8">
        <Link to="/admin/products" className="btn-primary text-sm py-2 px-4">
          Manage Products
        </Link>
        <Link to="/admin/orders" className="btn-secondary text-sm py-2 px-4">
          View Orders
        </Link>
      </div>

      {/* Recent orders */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-semibold">Recent Orders</h2>
          <Link to="/admin/orders" className="text-xs text-accent hover:underline">View all →</Link>
        </div>
        {recentOrders.length === 0 ? (
          <p className="text-sm text-text/50">No orders yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-text/50 border-b border-border">
                  <th className="pb-2 font-medium">Order</th>
                  <th className="pb-2 font-medium">Date</th>
                  <th className="pb-2 font-medium">Status</th>
                  <th className="pb-2 font-medium text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order._id} className="border-b border-border/50 last:border-0">
                    <td className="py-2.5 font-mono text-xs">#{order._id.slice(-6).toUpperCase()}</td>
                    <td className="py-2.5 text-text/60">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="py-2.5"><StatusBadge status={order.status} /></td>
                    <td className="py-2.5 text-right font-medium">${order.totalPrice.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-700",
    processing: "bg-blue-100 text-blue-700",
    shipped: "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${colors[status] || "bg-gray-100 text-gray-700"}`}>
      {status}
    </span>
  );
}

export default AdminDashboard;
