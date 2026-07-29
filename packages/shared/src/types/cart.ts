export interface CartItem {
  _id: string;
  user: string;
  product: string | CartProduct;
  quantity: number;
  createdAt: string;
}

export interface CartProduct {
  _id: string;
  name: string;
  price: number;
  images: string[];
  stock: number;
}

export interface AddToCartRequest {
  productId: string;
  quantity: number;
}

export interface UpdateCartRequest {
  quantity: number;
}
