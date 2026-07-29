import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

interface ProductRow {
  _id: string;
  name: string;
  slug: string;
  price: number;
  stock: number;
  category: { name: string };
  isFeatured: boolean;
  images: string[];
}

function AdminProducts() {
  const { token } = useAuth();
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductRow | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => { loadProducts(); }, []);

  function loadProducts() {
    setLoading(true);
    fetch("/api/products?limit=50", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((res) => { if (res.success) setProducts(res.data.items); })
      .catch(() => {
        setProducts([
          { _id: "1", name: "Velvet Eyeshadow Palette", slug: "velvet-eyeshadow-palette-rose-garden", price: 42.00, stock: 85, category: { name: "Eye Makeup" }, isFeatured: true, images: [] },
          { _id: "2", name: "Satin Kiss Lipstick", slug: "satin-kiss-lipstick-cherry-blossom", price: 22.00, stock: 180, category: { name: "Lip Makeup" }, isFeatured: true, images: [] },
          { _id: "3", name: "Silk Foundation", slug: "silk-foundation-medium-warm", price: 38.00, stock: 100, category: { name: "Face Makeup" }, isFeatured: true, images: [] },
          { _id: "4", name: "Pro Brush Set", slug: "pro-12-piece-brush-set-rose-gold", price: 54.00, stock: 60, category: { name: "Makeup Tools" }, isFeatured: true, images: [] },
          { _id: "5", name: "Hyaluronic Glow Serum", slug: "hyaluronic-glow-serum", price: 36.00, stock: 70, category: { name: "Skin Care" }, isFeatured: true, images: [] },
        ]);
      })
      .finally(() => setLoading(false));
  }

  async function handleDelete(id: string) {
    try {
      await fetch(`/api/products/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch { /* ignore */ }
    setDeleteConfirm(null);
  }

  async function handleStockUpdate(id: string, newStock: number) {
    setProducts((prev) => prev.map((p) => p._id === id ? { ...p, stock: newStock } : p));
    try {
      await fetch(`/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ stock: newStock }),
      });
    } catch { /* optimistic */ }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-heading">Products</h1>
        <button
          onClick={() => { setEditingProduct(null); setShowForm(true); }}
          className="btn-primary text-sm py-2 px-4"
        >
          + Add Product
        </button>
      </div>

      {showForm && (
        <ProductForm
          product={editingProduct}
          token={token}
          onClose={() => setShowForm(false)}
          onSaved={() => { setShowForm(false); loadProducts(); }}
        />
      )}

      {loading ? (
        <div className="space-y-3">{[1,2,3].map((i) => <div key={i} className="card animate-pulse h-16" />)}</div>
      ) : products.length === 0 ? (
        <div className="card text-center py-10">
          <p className="text-text/50">No products found.</p>
        </div>
      ) : (
        <div className="card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-text/50 border-b border-border bg-background/50">
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Stock</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id} className="border-b border-border/50 last:border-0 hover:bg-highlight/20 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-highlight/30 overflow-hidden flex-shrink-0">
                          {product.images[0] && <img src={product.images[0]} alt="" className="w-full h-full object-cover" />}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{product.name}</p>
                          {product.isFeatured && <span className="text-[10px] text-accent">Featured</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-text/60">{product.category?.name || "—"}</td>
                    <td className="px-4 py-3 font-medium">${product.price.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleStockUpdate(product._id, Math.max(0, product.stock - 1))}
                          className="w-6 h-6 rounded border border-border text-xs hover:bg-highlight/50 transition-colors"
                        >−</button>
                        <span className={`min-w-[2.5rem] text-center font-medium ${product.stock < 10 ? "text-accent" : ""}`}>
                          {product.stock}
                        </span>
                        <button
                          onClick={() => handleStockUpdate(product._id, product.stock + 1)}
                          className="w-6 h-6 rounded border border-border text-xs hover:bg-highlight/50 transition-colors"
                        >+</button>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => { setEditingProduct(product); setShowForm(true); }}
                          className="p-1.5 rounded-lg hover:bg-highlight/50 text-text/50 hover:text-accent transition-colors"
                          aria-label="Edit"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" /></svg>
                        </button>
                        {deleteConfirm === product._id ? (
                          <div className="flex items-center gap-1">
                            <button onClick={() => handleDelete(product._id)} className="text-xs bg-accent text-white px-2 py-1 rounded">Yes</button>
                            <button onClick={() => setDeleteConfirm(null)} className="text-xs bg-border text-text px-2 py-1 rounded">No</button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setDeleteConfirm(product._id)}
                            className="p-1.5 rounded-lg hover:bg-accent/10 text-text/50 hover:text-accent transition-colors"
                            aria-label="Delete"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminProducts;

/* ─── Product Form (Add/Edit) ─── */
function ProductForm({
  product,
  token,
  onClose,
  onSaved,
}: {
  product: ProductRow | null;
  token: string | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const isEdit = !!product;
  const [form, setForm] = useState({
    name: product?.name || "",
    price: product?.price?.toString() || "",
    stock: product?.stock?.toString() || "0",
    description: "",
    category: "",
    isFeatured: product?.isFeatured || false,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function update(field: string, value: string | boolean) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.price) { setError("Name and price are required"); return; }

    setSaving(true);
    setError("");

    const body = {
      name: form.name,
      price: Number(form.price),
      stock: Number(form.stock),
      description: form.description || form.name,
      isFeatured: form.isFeatured,
      ...(form.category ? { category: form.category } : {}),
    };

    try {
      const url = isEdit ? `/api/products/${product._id}` : "/api/products";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      onSaved();
    } catch (err: any) {
      setError(err.message || "Failed to save product");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="card mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading font-semibold">{isEdit ? "Edit Product" : "Add New Product"}</h2>
        <button onClick={onClose} className="text-text/40 hover:text-accent" aria-label="Close">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
        </button>
      </div>

      {error && <p className="text-sm text-accent bg-accent/10 px-3 py-2 rounded-xl mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="text-sm font-medium block mb-1">Name</label>
          <input value={form.name} onChange={(e) => update("name", e.target.value)} className="form-input" placeholder="Product name" />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Price ($)</label>
          <input type="number" step="0.01" value={form.price} onChange={(e) => update("price", e.target.value)} className="form-input" placeholder="0.00" />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Stock</label>
          <input type="number" value={form.stock} onChange={(e) => update("stock", e.target.value)} className="form-input" placeholder="0" />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-medium block mb-1">Description</label>
          <textarea value={form.description} onChange={(e) => update("description", e.target.value)} className="form-input resize-none" rows={3} placeholder="Product description..." />
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" id="featured" checked={form.isFeatured} onChange={(e) => update("isFeatured", e.target.checked)} className="rounded" />
          <label htmlFor="featured" className="text-sm">Featured product</label>
        </div>
        <div className="sm:col-span-2 flex gap-3">
          <button type="submit" disabled={saving} className="btn-primary text-sm py-2 px-6 disabled:opacity-50">
            {saving ? "Saving..." : isEdit ? "Update Product" : "Add Product"}
          </button>
          <button type="button" onClick={onClose} className="btn-secondary text-sm py-2 px-6">Cancel</button>
        </div>
      </form>
    </div>
  );
}
