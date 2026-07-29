import { Link } from "react-router-dom";
import { Container, ProductCard, SectionHeading } from "../components/ui";
import { useCategories, useNewArrivals, mockCategories, mockProducts } from "../hooks/useProducts";
import heroBg from "../assets/landingbg.jpg";
import imgLipstick from "../assets/lipstick.png";
import imgBlush from "../assets/blush.png";
import imgEyeshadow from "../assets/eyeshadow.png";
import imgBbcream from "../assets/bbcream.png";

function Home() {
  const { categories, loading: catLoading } = useCategories();
  const { data: newArrivals, loading: productsLoading } = useNewArrivals(8);

  // Use mock data as fallback when API is unavailable
  const displayCategories = categories.length > 0 ? categories : mockCategories;
  const displayProducts = newArrivals?.items ?? mockProducts;

  return (
    <>
      <HeroBanner />
      <ProductMarquee />
      <FeaturedCategories categories={displayCategories} loading={catLoading} />
      <NewArrivals products={displayProducts} loading={productsLoading} />
      <PromoBanner />
    </>
  );
}

/* ─── Hero Banner ─── */
function HeroBanner() {
  return (
    <section className="relative overflow-hidden min-h-[85vh] flex items-center">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay — heavier on the left for text readability, transparent on right for the girl */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute top-10 left-[5%] w-8 h-8 text-accent/20 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        <svg className="absolute bottom-20 left-[12%] w-5 h-5 text-highlight animate-pulse delay-700" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        <svg className="absolute top-1/4 left-[30%] w-6 h-6 text-accent/10 animate-pulse delay-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </div>

      <div className="relative z-10 pl-10 sm:pl-14 lg:pl-24 xl:pl-32">
        <div className="max-w-lg text-left">
          {/* Mini bow accent */}
          <div className="mb-6">
            <svg width="64" height="32" viewBox="0 0 64 32" fill="none" className="text-accent">
              <path d="M32 16C32 16 24 5 16 5C8 5 5 10 5 13C5 18 10 18 16 15C22 12 32 16 32 16Z" fill="currentColor" opacity="0.4" />
              <path d="M32 16C32 16 40 5 48 5C56 5 59 10 59 13C59 18 54 18 48 15C42 12 32 16 32 16Z" fill="currentColor" opacity="0.4" />
              <circle cx="32" cy="16" r="4" fill="currentColor" />
              <path d="M30 16C30 16 28 22 28 26C28 30 30 32 32 32C34 32 36 30 36 26C36 22 34 16 34 16" fill="currentColor" opacity="0.3" />
            </svg>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading leading-tight">
            Your Natural
            <span className="block text-accent">Glow Awaits</span>
          </h1>

          <p className="mt-6 text-lg text-text/80 max-w-md leading-relaxed">
            Premium, cruelty-free makeup & skincare crafted to enhance your unique beauty. Because you deserve to shine.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link to="/catalog" className="btn-primary text-base">
              Shop Collection
            </Link>
            <Link to="/catalog?isFeatured=true" className="btn-secondary text-base">
              View Bestsellers
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap gap-6 text-xs text-text/60">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" /></svg>
              Cruelty-Free
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0H21M3.375 14.25h-.008v-.008h.008v.008Zm0 0H7.5m-4.125 0h-.008v-.008h.008v.008ZM7.5 14.25h3.375m0 0h-.008v-.008h.008v.008Zm0 0H14.25m-3.375 0h-.008v-.008h.008v.008Z" /></svg>
              Free Shipping $50+
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
              Clean Ingredients
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Product Marquee Carousel ─── */
function ProductMarquee() {
  const products = [
    { src: imgLipstick, name: "Ashley Shine Matte Lipstick", price: "₱59" },
    { src: imgBbcream, name: "Ashley Shine BB Cream Natural Long-Lasting", price: "₱59" },
    { src: imgBlush, name: "Ashley Shine Waterproof Blush Powder", price: "₱59" },
    { src: imgEyeshadow, name: "Ashley Shine Asile & Dazzlins Eyeshadow Palette", price: "₱169" },
  ];

  // Triple for seamless infinite scroll
  const marqueeItems = [...products, ...products, ...products];

  return (
    <section className="py-14 overflow-hidden bg-accent">
      <div className="flex items-center gap-3 justify-center mb-10">
        <svg width="20" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-white/40">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        <span className="text-3xl md:text-4xl font-heading font-bold text-white">Loved by Many</span>
        <svg width="20" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-white/40">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-accent to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-accent to-transparent z-10 pointer-events-none" />

        {/* Scrolling track */}
        <div className="marquee-track flex items-start gap-12 w-max">
          {marqueeItems.map((product, idx) => (
            <div key={idx} className="flex flex-col items-center gap-3 group w-44">
              {/* Heart-shaped frame */}
              <div className="relative w-36 h-36 transition-transform duration-500 group-hover:scale-105">
                {/* Heart shape using clip-path */}
                <div className="absolute inset-0 heart-shape bg-gradient-to-br from-highlight via-highlight/60 to-accent/10 shadow-soft" />
                <div className="absolute inset-[3px] heart-shape bg-secondary overflow-hidden">
                  <img
                    src={product.src}
                    alt={product.name}
                    className="w-full h-full object-cover scale-125 drop-shadow-sm group-hover:scale-[1.4] transition-transform duration-500"
                  />
                </div>
                {/* Tiny bow on top of heart */}
                <svg className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-5 text-accent" viewBox="0 0 32 16" fill="currentColor">
                  <path d="M16 8C16 8 12 2 8 2C4 2 3 5 3 6.5C3 9 5.5 9 8 7.5C10.5 6 16 8 16 8Z" opacity="0.6" />
                  <path d="M16 8C16 8 20 2 24 2C28 2 29 5 29 6.5C29 9 26.5 9 24 7.5C21.5 6 16 8 16 8Z" opacity="0.6" />
                  <circle cx="16" cy="8" r="1.5" />
                </svg>
              </div>

              {/* Product name & price */}
              <div className="text-center px-1">
                <p className="text-xs font-medium text-white/80 leading-tight line-clamp-2 group-hover:text-white transition-colors">
                  {product.name}
                </p>
                <p className="text-sm font-bold text-white mt-1">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Featured Categories ─── */
interface CategoriesProps {
  categories: { _id: string; name: string; slug: string; description: string; image?: string; productCount: number }[];
  loading: boolean;
}

const categoryIcons: Record<string, JSX.Element> = {
  "eye-makeup": (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth={1.2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
  ),
  "lip-makeup": (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth={1.2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
    </svg>
  ),
  "face-makeup": (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth={1.2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
    </svg>
  ),
  "makeup-tools": (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth={1.2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
    </svg>
  ),
  "skin-care": (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth={1.2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
    </svg>
  ),
};

function FeaturedCategories({ categories, loading }: CategoriesProps) {
  if (loading) {
    return (
      <section className="py-16">
        <Container>
          <SectionHeading title="Shop by Category" subtitle="Find your perfect match" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="card animate-pulse h-44" />
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-16">
      <Container>
        <SectionHeading title="Shop by Category" subtitle="Find your perfect match" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat._id}
              to={`/catalog?category=${cat.slug}`}
              className="card group text-center hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex justify-center mb-3 text-accent group-hover:scale-110 transition-transform">
                {categoryIcons[cat.slug] || categoryIcons["face-makeup"]}
              </div>
              <h3 className="font-heading font-semibold text-sm">{cat.name}</h3>
              <p className="text-xs text-text/50 mt-1">{cat.productCount} products</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ─── New Arrivals / Carousel ─── */
interface NewArrivalsProps {
  products: {
    _id: string;
    slug: string;
    name: string;
    price: number;
    compareAtPrice?: number;
    images: string[];
    rating: number;
    numReviews: number;
    createdAt: string;
    isFeatured?: boolean;
  }[];
  loading: boolean;
}

function NewArrivals({ products, loading }: NewArrivalsProps) {
  if (loading) {
    return (
      <section className="py-16 bg-secondary/50">
        <Container>
          <SectionHeading title="New Arrivals" subtitle="The latest additions to our collection" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="card animate-pulse h-72" />
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-16 bg-secondary/50">
      <Container>
        <SectionHeading title="New Arrivals" subtitle="The latest additions to our collection" />

        {/* Horizontal scrollable carousel on mobile, grid on desktop */}
        <div className="relative">
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
            {products.map((product) => (
              <div
                key={product._id}
                className="min-w-[260px] snap-start lg:min-w-0"
              >
                <ProductCard
                  slug={product.slug}
                  name={product.name}
                  price={product.price}
                  compareAtPrice={product.compareAtPrice}
                  images={product.images}
                  rating={product.rating}
                  numReviews={product.numReviews}
                  createdAt={product.createdAt}
                  isFeatured={product.isFeatured}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <Link to="/catalog?sortBy=newest" className="btn-secondary">
            View All New Arrivals
          </Link>
        </div>
      </Container>
    </section>
  );
}

/* ─── Promo Banner ─── */
function PromoBanner() {
  return (
    <section className="py-16">
      <Container>
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-accent to-accent-hover p-10 md:p-14 text-white text-center">
          {/* Decorative bows */}
          <svg className="absolute top-4 left-4 w-16 h-16 text-white/10" viewBox="0 0 64 32" fill="currentColor">
            <path d="M32 16C32 16 24 5 16 5C8 5 5 10 5 13C5 18 10 18 16 15C22 12 32 16 32 16Z" />
            <path d="M32 16C32 16 40 5 48 5C56 5 59 10 59 13C59 18 54 18 48 15C42 12 32 16 32 16Z" />
            <circle cx="32" cy="16" r="4" />
          </svg>
          <svg className="absolute bottom-4 right-4 w-16 h-16 text-white/10 rotate-180" viewBox="0 0 64 32" fill="currentColor">
            <path d="M32 16C32 16 24 5 16 5C8 5 5 10 5 13C5 18 10 18 16 15C22 12 32 16 32 16Z" />
            <path d="M32 16C32 16 40 5 48 5C56 5 59 10 59 13C59 18 54 18 48 15C42 12 32 16 32 16Z" />
            <circle cx="32" cy="16" r="4" />
          </svg>

          <h2 className="text-3xl md:text-4xl font-heading">Get 15% Off Your First Order</h2>
          <p className="mt-3 text-white/80 max-w-md mx-auto">
            Sign up for our newsletter and receive an exclusive welcome discount.
          </p>
          <Link to="/catalog" className="inline-block mt-6 bg-white text-accent font-medium px-8 py-3 rounded-2xl hover:bg-secondary transition-colors">
            Start Shopping
          </Link>
        </div>
      </Container>
    </section>
  );
}

export default Home;
