import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Container } from "../components/ui";
import { useAuth } from "../context/AuthContext";

type Tab = "orders" | "addresses" | "wishlist" | "settings";

function Account() {
  const { user, logout, token } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("orders");

  function handleLogout() {
    logout();
    navigate("/");
  }

  const tabs: { id: Tab; label: string; icon: JSX.Element }[] = [
    { id: "orders", label: "Orders", icon: <OrdersIcon /> },
    { id: "addresses", label: "Addresses", icon: <AddressIcon /> },
    { id: "wishlist", label: "Wishlist", icon: <HeartIcon /> },
    { id: "settings", label: "Settings", icon: <SettingsIcon /> },
  ];

  return (
    <Container className="py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-heading">My Account</h1>
          <p className="text-text/60 text-sm mt-1">Welcome back, {user?.name}</p>
        </div>
        <button onClick={handleLogout} className="btn-secondary text-sm py-2 px-4">
          Sign Out
        </button>
      </div>

      {/* Tab navigation */}
      <div className="flex gap-1 border-b border-border mb-8 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors relative ${
              activeTab === tab.id ? "text-accent" : "text-text/50 hover:text-text"
            }`}
          >
            {tab.icon}
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "orders" && <OrderHistory token={token} />}
      {activeTab === "addresses" && <SavedAddresses />}
      {activeTab === "wishlist" && <Wishlist />}
      {activeTab === "settings" && <AccountSettings />}
    </Container>
  );
}

export default Account;

/* ─── Order History ─── */
function OrderHistory({ token }: { token: string | null }) {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((res) => { if (res.success) setOrders(res.data); })
      .catch(() => {
        // Mock orders
        setOrders([
          { _id: "ord1", createdAt: "2024-11-20T10:00:00Z", status: "delivered", totalPrice: 92.88, items: [{ name: "Velvet Eyeshadow Palette", quantity: 1 }, { name: "Satin Kiss Lipstick", quantity: 2 }] },
          { _id: "ord2", createdAt: "2024-12-05T10:00:00Z", status: "shipped", totalPrice: 54.00, items: [{ name: "Pro 12-Piece Brush Set", quantity: 1 }] },
          { _id: "ord3", createdAt: "2024-12-18T10:00:00Z", status: "pending", totalPrice: 36.00, items: [{ name: "Hyaluronic Glow Serum", quantity: 1 }] },
        ]);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-700",
    processing: "bg-blue-100 text-blue-700",
    shipped: "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };

  if (loading) return <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="card animate-pulse h-20" />)}</div>;

  if (orders.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-text/50">No orders yet.</p>
        <Link to="/catalog" className="btn-primary mt-4 inline-block">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div key={order._id} className="card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-3">
                <p className="font-medium text-sm font-mono">#{order._id.slice(-6).toUpperCase()}</p>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium capitalize ${statusColors[order.status] || "bg-gray-100 text-gray-700"}`}>
                  {order.status}
                </span>
              </div>
              <p className="text-xs text-text/50 mt-1">
                {new Date(order.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </p>
              <p className="text-xs text-text/50 mt-0.5">
                {order.items.map((i: any) => `${i.name} x${i.quantity}`).join(", ")}
              </p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-accent">${order.totalPrice.toFixed(2)}</p>
              <Link to={`/order-confirmation/${order._id}`} className="text-xs text-accent hover:underline">
                View Details →
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Saved Addresses ─── */
function SavedAddresses() {
  const [addresses, setAddresses] = useState([
    { id: "1", label: "Home", fullName: "Jane Doe", street: "123 Beauty Lane, Apt 4", city: "Los Angeles", state: "CA", zipCode: "90210", country: "US", isDefault: true },
    { id: "2", label: "Work", fullName: "Jane Doe", street: "456 Sunset Blvd, Floor 3", city: "Los Angeles", state: "CA", zipCode: "90028", country: "US", isDefault: false },
  ]);
  const [showForm, setShowForm] = useState(false);

  function removeAddress(id: string) {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }

  function setDefault(id: string) {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold">Saved Addresses</h3>
        <button onClick={() => setShowForm(!showForm)} className="btn-secondary text-sm py-2 px-4">
          {showForm ? "Cancel" : "+ Add Address"}
        </button>
      </div>

      {showForm && (
        <div className="card mb-4">
          <div className="grid gap-3">
            <input placeholder="Label (e.g. Home, Work)" className="form-input" />
            <input placeholder="Full Name" className="form-input" />
            <input placeholder="Street Address" className="form-input" />
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="City" className="form-input" />
              <input placeholder="State" className="form-input" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="ZIP Code" className="form-input" />
              <input placeholder="Country" className="form-input" />
            </div>
            <button className="btn-primary text-sm w-fit">Save Address</button>
          </div>
        </div>
      )}

      {addresses.length === 0 ? (
        <p className="text-text/50 text-center py-8">No saved addresses.</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <div key={addr.id} className={`card relative ${addr.isDefault ? "border-accent" : ""}`}>
              {addr.isDefault && (
                <span className="absolute top-3 right-3 text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full font-medium">
                  Default
                </span>
              )}
              <p className="font-medium text-sm">{addr.label}</p>
              <p className="text-sm text-text/60 mt-1">
                {addr.fullName}<br />
                {addr.street}<br />
                {addr.city}, {addr.state} {addr.zipCode}
              </p>
              <div className="flex gap-3 mt-3">
                {!addr.isDefault && (
                  <button onClick={() => setDefault(addr.id)} className="text-xs text-accent hover:underline">
                    Set as default
                  </button>
                )}
                <button onClick={() => removeAddress(addr.id)} className="text-xs text-text/40 hover:text-accent">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Wishlist ─── */
function Wishlist() {
  const [items, setItems] = useState([
    { _id: "w1", slug: "golden-hour-highlighter", name: "Golden Hour Highlighter", price: 26.00, image: "" },
    { _id: "w2", slug: "hyaluronic-glow-serum", name: "Hyaluronic Glow Serum", price: 36.00, image: "" },
    { _id: "w3", slug: "lash-drama-volumizing-mascara", name: "Lash Drama Volumizing Mascara", price: 24.00, image: "" },
  ]);

  function removeItem(id: string) {
    setItems((prev) => prev.filter((i) => i._id !== id));
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <svg className="w-16 h-16 mx-auto text-border mb-4" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
        </svg>
        <p className="text-text/50">Your wishlist is empty.</p>
        <Link to="/catalog" className="btn-primary mt-4 inline-block">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <div key={item._id} className="card p-4">
          <Link to={`/product/${item.slug}`} className="block">
            <div className="aspect-square rounded-xl bg-highlight/30 overflow-hidden mb-3">
              {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-cover" />}
            </div>
            <h4 className="font-medium text-sm hover:text-accent transition-colors">{item.name}</h4>
            <p className="text-accent font-semibold text-sm mt-1">${item.price.toFixed(2)}</p>
          </Link>
          <div className="flex gap-2 mt-3">
            <button className="btn-primary text-xs py-1.5 px-3 flex-1">Add to Cart</button>
            <button
              onClick={() => removeItem(item._id)}
              className="p-1.5 rounded-xl border border-border text-text/40 hover:text-accent hover:border-accent transition-colors"
              aria-label="Remove from wishlist"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Account Settings ─── */
function AccountSettings() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    updateUser({ name, email });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="max-w-lg">
      <h3 className="font-heading font-semibold mb-4">Account Settings</h3>
      <form onSubmit={handleSave} className="card">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium block mb-1.5">Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="form-input" />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1.5">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1.5">New Password</label>
            <input type="password" placeholder="Leave blank to keep current" className="form-input" />
          </div>
        </div>
        <button type="submit" className={`btn-primary mt-6 ${saved ? "!bg-green-500" : ""}`}>
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </form>
    </div>
  );
}

/* ─── Tab Icons ─── */
function OrdersIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" /></svg>; }
function AddressIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>; }
function HeartIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>; }
function SettingsIcon() { return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.212-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>; }
