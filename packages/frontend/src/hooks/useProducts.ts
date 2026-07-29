import { useState, useEffect } from "react";
import { api, ProductResponse, PaginatedProducts, ProductFilters } from "../lib/api";

export function useProducts(filters: ProductFilters = {}) {
  const [data, setData] = useState<PaginatedProducts | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    api
      .getProducts(filters)
      .then((res) => {
        if (!cancelled) {
          setData(res.data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [JSON.stringify(filters)]);

  return { data, loading, error };
}

export function useFeaturedProducts(limit = 8) {
  return useProducts({ isFeatured: "true", limit: String(limit) });
}

export function useNewArrivals(limit = 8) {
  return useProducts({ sortBy: "newest", limit: String(limit) });
}

export function useCategories() {
  const [categories, setCategories] = useState<
    { _id: string; name: string; slug: string; description: string; image?: string; productCount: number }[]
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getCategories()
      .then((res) => setCategories(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return { categories, loading };
}

// Mock data for when the API is not available (dev/preview)
export const mockCategories = [
  { _id: "1", name: "Eye Makeup", slug: "eye-makeup", description: "Eyeshadows, eyeliners, mascaras", image: "", productCount: 4 },
  { _id: "2", name: "Lip Makeup", slug: "lip-makeup", description: "Lipsticks, glosses, liners", image: "", productCount: 4 },
  { _id: "3", name: "Face Makeup", slug: "face-makeup", description: "Foundations, blush, highlighters", image: "", productCount: 4 },
  { _id: "4", name: "Makeup Tools", slug: "makeup-tools", description: "Brushes, sponges, accessories", image: "", productCount: 4 },
  { _id: "5", name: "Skin Care", slug: "skin-care", description: "Cleansers, serums, moisturizers", image: "", productCount: 4 },
];

export const mockProducts: ProductResponse[] = [
  { _id: "1", name: "Velvet Eyeshadow Palette - Rose Garden", slug: "velvet-eyeshadow-palette-rose-garden", description: "", price: 42.00, compareAtPrice: 52.00, category: { _id: "1", name: "Eye Makeup", slug: "eye-makeup" }, images: [], stock: 85, rating: 4.7, numReviews: 124, isFeatured: true, tags: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { _id: "2", name: "Satin Kiss Lipstick - Cherry Blossom", slug: "satin-kiss-lipstick-cherry-blossom", description: "", price: 22.00, category: { _id: "2", name: "Lip Makeup", slug: "lip-makeup" }, images: [], stock: 180, rating: 4.8, numReviews: 156, isFeatured: true, tags: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { _id: "3", name: "Silk Foundation - Medium Warm", slug: "silk-foundation-medium-warm", description: "", price: 38.00, category: { _id: "3", name: "Face Makeup", slug: "face-makeup" }, images: [], stock: 100, rating: 4.7, numReviews: 287, isFeatured: true, tags: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { _id: "4", name: "Pro 12-Piece Brush Set - Rose Gold", slug: "pro-12-piece-brush-set-rose-gold", description: "", price: 54.00, compareAtPrice: 68.00, category: { _id: "4", name: "Makeup Tools", slug: "makeup-tools" }, images: [], stock: 60, rating: 4.9, numReviews: 214, isFeatured: true, tags: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { _id: "5", name: "Hyaluronic Glow Serum", slug: "hyaluronic-glow-serum", description: "", price: 36.00, compareAtPrice: 44.00, category: { _id: "5", name: "Skin Care", slug: "skin-care" }, images: [], stock: 70, rating: 4.9, numReviews: 312, isFeatured: true, tags: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { _id: "6", name: "Lash Drama Volumizing Mascara", slug: "lash-drama-volumizing-mascara", description: "", price: 24.00, compareAtPrice: 28.00, category: { _id: "1", name: "Eye Makeup", slug: "eye-makeup" }, images: [], stock: 150, rating: 4.6, numReviews: 203, isFeatured: true, tags: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { _id: "7", name: "Golden Hour Highlighter", slug: "golden-hour-highlighter", description: "", price: 26.00, category: { _id: "3", name: "Face Makeup", slug: "face-makeup" }, images: [], stock: 110, rating: 4.8, numReviews: 176, isFeatured: true, tags: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { _id: "8", name: "Petal Soft Cleansing Balm", slug: "petal-soft-cleansing-balm", description: "", price: 28.00, category: { _id: "5", name: "Skin Care", slug: "skin-care" }, images: [], stock: 90, rating: 4.8, numReviews: 167, isFeatured: true, tags: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];
