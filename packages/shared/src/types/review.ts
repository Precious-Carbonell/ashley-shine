export interface Review {
  _id: string;
  user: string | ReviewUser;
  product: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReviewUser {
  _id: string;
  name: string;
  avatar?: string;
}

export interface CreateReviewRequest {
  rating: number;
  title: string;
  comment: string;
}
