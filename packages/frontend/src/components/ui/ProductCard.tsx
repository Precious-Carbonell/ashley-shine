import { Link } from "react-router-dom";
import RatingStars from "./RatingStars";

interface ProductCardProps {
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  rating: number;
  numReviews: number;
  createdAt: string;
  isFeatured?: boolean;
}

function ProductCard({
  slug,
  name,
  price,
  compareAtPrice,
  images,
  rating,
  numReviews,
  createdAt,
}: ProductCardProps) {
  const isOnSale = compareAtPrice && compareAtPrice > price;
  const isNew = isRecentProduct(createdAt);
  const discount = isOnSale
    ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
    : 0;

  return (
    <Link
      to={`/product/${slug}`}
      className="group card p-0 overflow-hidden flex flex-col hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative aspect-square bg-highlight/30 overflow-hidden">
        <img
          src={images[0] || "/placeholder-product.jpg"}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Ribbon badges */}
        {isOnSale && (
          <span className="absolute top-3 left-3 bg-accent text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-soft">
            -{discount}%
          </span>
        )}
        {isNew && !isOnSale && (
          <span className="absolute top-3 left-3 bg-highlight text-text text-xs font-semibold px-2.5 py-1 rounded-full shadow-soft">
            New
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-body font-medium text-sm text-text leading-snug line-clamp-2 group-hover:text-accent transition-colors">
          {name}
        </h3>

        <RatingStars rating={rating} numReviews={numReviews} size="sm" />

        <div className="mt-auto flex items-center gap-2">
          <span className="font-semibold text-accent text-base">
            ${price.toFixed(2)}
          </span>
          {isOnSale && (
            <span className="text-text/40 text-sm line-through">
              ${compareAtPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

function isRecentProduct(createdAt: string): boolean {
  const created = new Date(createdAt);
  const now = new Date();
  const diffDays = (now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24);
  return diffDays <= 14;
}

export default ProductCard;
