import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, RatingStars } from "../components/ui";
import { api, ProductResponse, ReviewResponse, PaginatedReviews } from "../lib/api";
import { mockProducts } from "../hooks/useProducts";

function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<ProductResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    api.getProduct(slug)
      .then((res) => setProduct(res.data))
      .catch(() => {
        // Fallback to mock
        const mock = mockProducts.find((p) => p.slug === slug) || mockProducts[0];
        setProduct(mock);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <Container className="py-12">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="aspect-square bg-highlight/30 rounded-2xl animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 bg-highlight/30 rounded-xl animate-pulse w-3/4" />
            <div className="h-5 bg-highlight/30 rounded-xl animate-pulse w-1/4" />
            <div className="h-32 bg-highlight/30 rounded-xl animate-pulse" />
          </div>
        </div>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container className="py-20 text-center">
        <h2 className="text-2xl font-heading">Product Not Found</h2>
        <Link to="/catalog" className="btn-primary mt-6 inline-block">Back to Shop</Link>
      </Container>
    );
  }

  return (
    <Container className="py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-text/50 mb-6 flex items-center gap-2">
        <Link to="/" className="hover:text-accent">Home</Link>
        <span>/</span>
        <Link to="/catalog" className="hover:text-accent">Shop</Link>
        <span>/</span>
        <span className="text-text/70 truncate">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-14">
        <ImageGallery images={product.images} name={product.name} />
        <ProductInfo product={product} />
      </div>

      <ProductTabs product={product} />
      <ReviewsSection productId={product._id} rating={product.rating} numReviews={product.numReviews} />
    </Container>
  );
}

export default ProductDetail;

/* ─── Image Gallery ─── */
function ImageGallery({ images, name }: { images: string[]; name: string }) {
  const displayImages = images.length > 0 ? images : ["/placeholder-product.jpg"];
  const [selected, setSelected] = useState(0);

  return (
    <div className="space-y-4">
      {/* Main image */}
      <div className="aspect-square rounded-2xl overflow-hidden bg-highlight/20 border border-border">
        <img
          src={displayImages[selected]}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Thumbnails */}
      {displayImages.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {displayImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelected(idx)}
              className={`w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                selected === idx ? "border-accent shadow-soft" : "border-border opacity-60 hover:opacity-100"
              }`}
            >
              <img src={img} alt={`${name} ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Product Info (price, shade selector, add-to-cart, wishlist) ─── */
function ProductInfo({ product }: { product: ProductResponse }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedShade, setSelectedShade] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  const isOnSale = product.compareAtPrice && product.compareAtPrice > product.price;
  const discount = isOnSale
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;

  // Mock shades from tags (in a real app these would come from product variants)
  const shades = product.tags.length > 0
    ? product.tags.slice(0, 5)
    : ["Rose", "Nude", "Berry", "Coral"];

  const shadeColors: Record<string, string> = {
    rose: "#E8A0B4", nude: "#D4A484", berry: "#8B2252",
    coral: "#F08080", pink: "#FFB6C1", red: "#DC143C",
    mauve: "#B784A7", peach: "#FFDAB9", brown: "#8B6914",
  };

  function handleAddToCart() {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
    // In production: api.addToCart(product._id, quantity, token)
  }

  return (
    <div className="flex flex-col">
      {/* Category badge */}
      <Link
        to={`/catalog?category=${typeof product.category === "string" ? product.category : product.category.slug}`}
        className="text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full w-fit hover:bg-accent/20 transition-colors"
      >
        {typeof product.category === "string" ? "Category" : product.category.name}
      </Link>

      {/* Name */}
      <h1 className="mt-3 text-2xl md:text-3xl font-heading leading-tight">{product.name}</h1>

      {/* Rating */}
      <div className="mt-2">
        <RatingStars rating={product.rating} numReviews={product.numReviews} size="md" />
      </div>

      {/* Price */}
      <div className="mt-4 flex items-center gap-3">
        <span className="text-2xl font-bold text-accent">${product.price.toFixed(2)}</span>
        {isOnSale && (
          <>
            <span className="text-lg text-text/40 line-through">${product.compareAtPrice!.toFixed(2)}</span>
            <span className="text-sm font-semibold bg-accent text-white px-2 py-0.5 rounded-full">
              -{discount}%
            </span>
          </>
        )}
      </div>

      {/* Short description */}
      <p className="mt-4 text-sm text-text/70 leading-relaxed line-clamp-3">
        {product.description}
      </p>

      {/* Shade/Variant Selector */}
      <div className="mt-6">
        <label className="text-sm font-medium">
          Shade: <span className="text-text/60 capitalize">{shades[selectedShade]}</span>
        </label>
        <div className="flex gap-2 mt-2">
          {shades.map((shade, idx) => {
            const color = shadeColors[shade.toLowerCase()] || "#F7C5D8";
            return (
              <button
                key={idx}
                onClick={() => setSelectedShade(idx)}
                className={`w-8 h-8 rounded-full border-2 transition-all ${
                  selectedShade === idx
                    ? "border-accent scale-110 shadow-soft"
                    : "border-border hover:scale-105"
                }`}
                style={{ backgroundColor: color }}
                aria-label={shade}
                title={shade}
              />
            );
          })}
        </div>
      </div>

      {/* Quantity + Add to Cart */}
      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        {/* Quantity */}
        <div className="flex items-center border border-border rounded-2xl overflow-hidden">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-4 py-3 hover:bg-highlight/50 transition-colors text-lg"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="px-4 py-3 font-medium text-center min-w-[3rem]">{quantity}</span>
          <button
            onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
            className="px-4 py-3 hover:bg-highlight/50 transition-colors text-lg"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={`btn-primary flex-1 flex items-center justify-center gap-2 ${
            product.stock === 0 ? "opacity-50 cursor-not-allowed" : ""
          } ${addedToCart ? "!bg-green-500" : ""}`}
        >
          {addedToCart ? (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
              Added!
            </>
          ) : product.stock === 0 ? (
            "Out of Stock"
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              Add to Cart
            </>
          )}
        </button>

        {/* Wishlist */}
        <button
          onClick={() => setWishlisted(!wishlisted)}
          className={`p-3 rounded-2xl border transition-all ${
            wishlisted
              ? "bg-accent/10 border-accent text-accent"
              : "border-border text-text/60 hover:border-accent hover:text-accent"
          }`}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <svg className="w-5 h-5" fill={wishlisted ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
          </svg>
        </button>
      </div>

      {/* Stock info */}
      <p className="mt-3 text-xs text-text/50">
        {product.stock > 0 ? (
          product.stock < 10 ? (
            <span className="text-accent font-medium">Only {product.stock} left in stock!</span>
          ) : (
            <span>In stock — ships within 1-3 business days</span>
          )
        ) : (
          <span className="text-accent">Currently out of stock</span>
        )}
      </p>

      {/* Tags */}
      {product.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.tags.map((tag) => (
            <span key={tag} className="text-xs bg-highlight/50 text-text/60 px-2.5 py-1 rounded-full capitalize">
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Description / Ingredients Tabs ─── */
function ProductTabs({ product }: { product: ProductResponse }) {
  const [activeTab, setActiveTab] = useState<"description" | "ingredients" | "shipping">("description");

  const tabs = [
    { id: "description" as const, label: "Description" },
    { id: "ingredients" as const, label: "Ingredients" },
    { id: "shipping" as const, label: "Shipping" },
  ];

  return (
    <section className="mt-14 border-t border-border pt-10">
      {/* Tab buttons */}
      <div className="flex gap-1 border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-3 text-sm font-medium transition-colors relative ${
              activeTab === tab.id
                ? "text-accent"
                : "text-text/50 hover:text-text"
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="py-6 text-sm text-text/70 leading-relaxed max-w-3xl">
        {activeTab === "description" && (
          <div className="space-y-4">
            <p>{product.description}</p>
            <ul className="list-disc list-inside space-y-1.5 text-text/60">
              <li>Highly pigmented, long-wearing formula</li>
              <li>Cruelty-free and vegan</li>
              <li>Dermatologist tested</li>
              <li>Paraben-free, sulfate-free</li>
            </ul>
          </div>
        )}

        {activeTab === "ingredients" && (
          <div className="space-y-4">
            <p className="font-medium text-text">Key Ingredients:</p>
            <ul className="list-disc list-inside space-y-1.5 text-text/60">
              <li><strong>Vitamin E</strong> — Antioxidant protection and moisture</li>
              <li><strong>Shea Butter</strong> — Deep hydration and smooth application</li>
              <li><strong>Jojoba Oil</strong> — Nourishes without clogging pores</li>
              <li><strong>Hyaluronic Acid</strong> — Plumps and hydrates all day</li>
            </ul>
            <p className="text-xs text-text/40 mt-4">
              Full ingredient list: Aqua, Cyclopentasiloxane, Glycerin, Dimethicone, Tocopheryl Acetate,
              Butyrospermum Parkii Butter, Simmondsia Chinensis Seed Oil, Sodium Hyaluronate, Phenoxyethanol.
            </p>
          </div>
        )}

        {activeTab === "shipping" && (
          <div className="space-y-3">
            <p><strong>Free standard shipping</strong> on orders over $50.</p>
            <p>Standard delivery: 3-5 business days.</p>
            <p>Express delivery: 1-2 business days ($8.99).</p>
            <p>Free returns within 30 days of purchase. Items must be unused and in original packaging.</p>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── Reviews Section ─── */
function ReviewsSection({ productId, rating, numReviews }: { productId: string; rating: number; numReviews: number }) {
  const [reviews, setReviews] = useState<ReviewResponse[]>([]);
  const [reviewsData, setReviewsData] = useState<PaginatedReviews | null>(null);
  const [page, setPage] = useState(1);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    setLoadingReviews(true);
    api.getReviews(productId, page)
      .then((res) => {
        setReviews(res.data.items);
        setReviewsData(res.data);
      })
      .catch(() => {
        // Mock reviews for demo
        setReviews(mockReviews);
      })
      .finally(() => setLoadingReviews(false));
  }, [productId, page]);

  return (
    <section className="mt-14 border-t border-border pt-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-heading">Customer Reviews</h2>
          <div className="flex items-center gap-3 mt-2">
            <RatingStars rating={rating} size="lg" />
            <span className="text-sm text-text/60">
              {rating.toFixed(1)} out of 5 ({numReviews} reviews)
            </span>
          </div>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary text-sm"
        >
          Write a Review
        </button>
      </div>

      {/* Review form */}
      {showForm && <ReviewForm productId={productId} onSubmitted={() => { setShowForm(false); setPage(1); }} />}

      {/* Reviews list */}
      {loadingReviews ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card animate-pulse h-24" />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <p className="text-center text-text/50 py-10">No reviews yet. Be the first to share your thoughts!</p>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <ReviewCard key={review._id} review={review} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {reviewsData && reviewsData.totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="btn-secondary py-2 px-4 text-sm disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-sm text-text/60 py-2 px-3">
            {page} / {reviewsData.totalPages}
          </span>
          <button
            disabled={page >= reviewsData.totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="btn-secondary py-2 px-4 text-sm disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}

/* ─── Review Card ─── */
function ReviewCard({ review }: { review: ReviewResponse }) {
  return (
    <div className="card">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-highlight flex items-center justify-center text-sm font-semibold text-accent">
            {review.user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-sm">{review.user.name}</p>
            <p className="text-xs text-text/40">
              {new Date(review.createdAt).toLocaleDateString("en-US", {
                month: "short", day: "numeric", year: "numeric",
              })}
            </p>
          </div>
        </div>
        <RatingStars rating={review.rating} size="sm" />
      </div>
      <h4 className="font-medium text-sm mt-3">{review.title}</h4>
      <p className="text-sm text-text/60 mt-1 leading-relaxed">{review.comment}</p>
    </div>
  );
}

/* ─── Review Form ─── */
function ReviewForm({ productId, onSubmitted }: { productId: string; onSubmitted: () => void }) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (rating === 0) { setError("Please select a rating"); return; }
    if (!title.trim()) { setError("Please add a title"); return; }
    if (!comment.trim()) { setError("Please add your review"); return; }

    setSubmitting(true);
    setError("");

    try {
      const token = localStorage.getItem("token") || "";
      await api.createReview(productId, { rating, title, comment }, token);
      onSubmitted();
    } catch (err: any) {
      setError(err.message || "Failed to submit review. Please log in first.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card mb-8">
      <h3 className="font-heading font-semibold mb-4">Write Your Review</h3>

      {error && (
        <p className="text-sm text-accent bg-accent/10 px-4 py-2 rounded-xl mb-4">{error}</p>
      )}

      {/* Star rating input */}
      <div className="mb-4">
        <label className="text-sm font-medium block mb-2">Rating</label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="transition-transform hover:scale-110"
              aria-label={`${star} star${star > 1 ? "s" : ""}`}
            >
              <svg
                className={`w-7 h-7 ${
                  star <= (hoveredRating || rating) ? "text-accent" : "text-border"
                }`}
                fill={star <= (hoveredRating || rating) ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
              </svg>
            </button>
          ))}
        </div>
      </div>

      {/* Title */}
      <div className="mb-4">
        <label htmlFor="review-title" className="text-sm font-medium block mb-1">Title</label>
        <input
          id="review-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Summarize your experience"
          className="w-full px-4 py-2.5 text-sm border border-border rounded-2xl bg-background focus:outline-none focus:border-accent"
          maxLength={100}
        />
      </div>

      {/* Comment */}
      <div className="mb-4">
        <label htmlFor="review-comment" className="text-sm font-medium block mb-1">Review</label>
        <textarea
          id="review-comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your thoughts on this product..."
          rows={4}
          className="w-full px-4 py-2.5 text-sm border border-border rounded-2xl bg-background focus:outline-none focus:border-accent resize-none"
          maxLength={1000}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary text-sm disabled:opacity-50"
      >
        {submitting ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
}

/* ─── Mock reviews for fallback ─── */
const mockReviews: ReviewResponse[] = [
  {
    _id: "r1",
    user: { _id: "u1", name: "Sarah M." },
    product: "",
    rating: 5,
    title: "Absolutely stunning!",
    comment: "The pigmentation is incredible and it lasts all day without creasing. My new holy grail product!",
    createdAt: "2024-11-15T10:00:00Z",
    updatedAt: "2024-11-15T10:00:00Z",
  },
  {
    _id: "r2",
    user: { _id: "u2", name: "Emily K." },
    product: "",
    rating: 4,
    title: "Great quality, beautiful packaging",
    comment: "Love the formula and the shade range. Packaging feels luxurious. Only wish it came in more sizes.",
    createdAt: "2024-11-10T10:00:00Z",
    updatedAt: "2024-11-10T10:00:00Z",
  },
  {
    _id: "r3",
    user: { _id: "u3", name: "Mia R." },
    product: "",
    rating: 5,
    title: "Perfect for everyday wear",
    comment: "Lightweight but buildable coverage. Doesn't settle into fine lines. Will definitely repurchase!",
    createdAt: "2024-10-28T10:00:00Z",
    updatedAt: "2024-10-28T10:00:00Z",
  },
];
