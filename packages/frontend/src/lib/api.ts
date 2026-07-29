const API_BASE = "/api";

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Something went wrong");
  }

  return data;
}

export interface ProductResponse {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: { _id: string; name: string; slug: string };
  images: string[];
  stock: number;
  rating: number;
  numReviews: number;
  isFeatured: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CategoryResponse {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image?: string;
  productCount: number;
  createdAt: string;
}

export interface PaginatedProducts {
  items: ProductResponse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ProductFilters {
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  search?: string;
  sortBy?: string;
  isFeatured?: string;
  page?: string;
  limit?: string;
}

export interface ReviewResponse {
  _id: string;
  user: { _id: string; name: string; avatar?: string };
  product: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedReviews {
  items: ReviewResponse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export const api = {
  getProducts: (filters: ProductFilters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, val]) => {
      if (val) params.set(key, val);
    });
    const query = params.toString();
    return request<{ success: boolean; data: PaginatedProducts }>(
      `/products${query ? `?${query}` : ""}`
    );
  },

  getProduct: (slug: string) =>
    request<{ success: boolean; data: ProductResponse }>(`/products/${slug}`),

  getCategories: () =>
    request<{ success: boolean; data: CategoryResponse[] }>("/categories"),

  getReviews: (productId: string, page = 1) =>
    request<{ success: boolean; data: PaginatedReviews }>(
      `/reviews/product/${productId}?page=${page}&limit=5`
    ),

  createReview: (productId: string, data: { rating: number; title: string; comment: string }, token: string) =>
    request<{ success: boolean; data: ReviewResponse }>(`/reviews/product/${productId}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    }),

  addToCart: (productId: string, quantity: number, token: string) =>
    request<{ success: boolean; data: CartItemResponse }>("/cart", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ productId, quantity }),
    }),

  getCart: (token: string) =>
    request<{ success: boolean; data: CartItemResponse[] }>("/cart", {
      headers: { Authorization: `Bearer ${token}` },
    }),

  updateCartItem: (itemId: string, quantity: number, token: string) =>
    request<{ success: boolean; data: CartItemResponse }>(`/cart/${itemId}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ quantity }),
    }),

  removeCartItem: (itemId: string, token: string) =>
    request<{ success: boolean; message: string }>(`/cart/${itemId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }),

  clearCart: (token: string) =>
    request<{ success: boolean; message: string }>("/cart", {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }),

  createOrder: (orderData: CreateOrderRequest, token: string) =>
    request<{ success: boolean; data: OrderResponse }>("/orders", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(orderData),
    }),
};

export interface CartItemResponse {
  _id: string;
  user: string;
  product: {
    _id: string;
    name: string;
    price: number;
    images: string[];
    stock: number;
    slug: string;
  };
  quantity: number;
  createdAt: string;
}

export interface CreateOrderRequest {
  shippingAddress: {
    fullName: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    phone: string;
  };
  paymentMethod: string;
}

export interface OrderResponse {
  _id: string;
  user: string;
  items: { product: string; name: string; image: string; price: number; quantity: number }[];
  shippingAddress: CreateOrderRequest["shippingAddress"];
  paymentMethod: string;
  itemsTotal: number;
  shippingPrice: number;
  taxPrice: number;
  totalPrice: number;
  isPaid: boolean;
  status: string;
  createdAt: string;
}
