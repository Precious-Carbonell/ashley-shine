import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Container, ProductCard, SectionHeading } from "../components/ui";
import { useProducts, useCategories, mockCategories, mockProducts } from "../hooks/useProducts";
import type { ProductFilters } from "../lib/api";

function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Read filters from URL
  const filters: ProductFilters = {
    category: searchParams.get("category") || undefined,
    minPrice: searchParams.get("minPrice") || undefined,
    maxPrice: searchParams.get("maxPrice") || undefined,
    search: searchParams.get("search") || undefined,
    sortBy: searchParams.get("sortBy") || undefined,
    isFeatured: searchParams.get("isFeatured") || undefined,
    page: searchParams.get("page") || "1",
    limit: "12",
  };

  const { data, loading } = useProducts(filters);
  const { categories } = useCategories();

  const displayCategories = categories.length > 0 ? categories : mockCategories;
  const displayProducts = data?.items ?? mockProducts;
  const totalPages = data?.totalPages ?? 1;
  const currentPage = data?.page ?? 1;

  function updateFilter(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    // Reset page when filters change
    if (key !== "page") params.delete("page");
    setSearchParams(params);
  }

  const activeCategory = filters.category || null;
  const activeSortBy = filters.sortBy || "newest";

  // Page title
  const categoryName = displayCategories.find((c) => c.slug === activeCategory)?.name;
  const pageTitle = categoryName || (filters.isFeatured ? "Bestsellers" : "All Products");

  return (
    <section className="py-8">
      <Container>
        <SectionHeading title={pageTitle} subtitle="Discover your new favorites" />

        <div className="flex gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <FilterPanel
              categories={displayCategories}
              activeCategory={activeCategory}
              minPrice={filters.minPrice || ""}
              maxPrice={filters.maxPrice || ""}
              onFilterChange={updateFilter}
            />
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Top bar: sort + mobile filter toggle */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-text/60">
                {data?.total ?? displayProducts.length} products
              </p>

              <div className="flex items-center gap-3">
                {/* Sort dropdown */}
                <select
                  value={activeSortBy}
                  onChange={(e) => updateFilter("sortBy", e.target.value)}
                  className="text-sm border border-border rounded-2xl px-4 py-2 bg-secondary focus:outline-none focus:border-accent"
                  aria-label="Sort products"
                >
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>

                {/* Mobile filter button */}
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden btn-secondary py-2 px-4 text-sm flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
                  </svg>
                  Filters
                </button>
              </div>
            </div>

            {/* Product Grid */}
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="card animate-pulse h-72" />
                ))}
              </div>
            ) : displayProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-text/50 text-lg">No products found</p>
                <button
                  onClick={() => setSearchParams({})}
                  className="btn-primary mt-4"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {displayProducts.map((product) => (
                  <ProductCard
                    key={product._id}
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
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-10">
                <button
                  disabled={currentPage <= 1}
                  onClick={() => updateFilter("page", String(currentPage - 1))}
                  className="btn-secondary py-2 px-4 text-sm disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-sm text-text/60 px-3">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  disabled={currentPage >= totalPages}
                  onClick={() => updateFilter("page", String(currentPage + 1))}
                  className="btn-secondary py-2 px-4 text-sm disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <MobileFilterDrawer
          categories={displayCategories}
          activeCategory={activeCategory}
          minPrice={filters.minPrice || ""}
          maxPrice={filters.maxPrice || ""}
          onFilterChange={updateFilter}
          onClose={() => setMobileFiltersOpen(false)}
        />
      )}
    </section>
  );
}

/* ─── Filter Panel ─── */
interface FilterPanelProps {
  categories: { _id: string; name: string; slug: string; productCount: number }[];
  activeCategory: string | null;
  minPrice: string;
  maxPrice: string;
  onFilterChange: (key: string, value: string | null) => void;
}

function FilterPanel({ categories, activeCategory, minPrice, maxPrice, onFilterChange }: FilterPanelProps) {
  const [localMin, setLocalMin] = useState(minPrice);
  const [localMax, setLocalMax] = useState(maxPrice);

  useEffect(() => {
    setLocalMin(minPrice);
    setLocalMax(maxPrice);
  }, [minPrice, maxPrice]);

  function applyPriceFilter() {
    onFilterChange("minPrice", localMin || null);
    onFilterChange("maxPrice", localMax || null);
  }

  return (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h4 className="font-heading font-semibold text-sm mb-3">Category</h4>
        <ul className="space-y-1.5">
          <li>
            <button
              onClick={() => onFilterChange("category", null)}
              className={`text-sm w-full text-left px-3 py-1.5 rounded-xl transition-colors ${
                !activeCategory ? "bg-accent text-white" : "text-text/70 hover:bg-highlight/50"
              }`}
            >
              All Categories
            </button>
          </li>
          {categories.map((cat) => (
            <li key={cat._id}>
              <button
                onClick={() => onFilterChange("category", cat.slug)}
                className={`text-sm w-full text-left px-3 py-1.5 rounded-xl transition-colors flex justify-between ${
                  activeCategory === cat.slug
                    ? "bg-accent text-white"
                    : "text-text/70 hover:bg-highlight/50"
                }`}
              >
                <span>{cat.name}</span>
                <span className={activeCategory === cat.slug ? "text-white/70" : "text-text/40"}>
                  {cat.productCount}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-heading font-semibold text-sm mb-3">Price Range</h4>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={localMin}
            onChange={(e) => setLocalMin(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-border rounded-xl bg-secondary focus:outline-none focus:border-accent"
            min="0"
          />
          <span className="text-text/40">–</span>
          <input
            type="number"
            placeholder="Max"
            value={localMax}
            onChange={(e) => setLocalMax(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-border rounded-xl bg-secondary focus:outline-none focus:border-accent"
            min="0"
          />
        </div>
        <button
          onClick={applyPriceFilter}
          className="mt-2 w-full text-sm btn-secondary py-1.5"
        >
          Apply
        </button>
      </div>

      {/* Rating filter */}
      <div>
        <h4 className="font-heading font-semibold text-sm mb-3">Rating</h4>
        <ul className="space-y-1.5">
          {[4, 3, 2, 1].map((stars) => (
            <li key={stars}>
              <button className="flex items-center gap-2 text-sm text-text/70 hover:text-accent transition-colors">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-3.5 h-3.5 ${i < stars ? "text-accent" : "text-border"}`}
                      fill={i < stars ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth={1.5}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                      />
                    </svg>
                  ))}
                </div>
                <span>{stars}+ stars</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ─── Mobile Filter Drawer ─── */
interface MobileFilterDrawerProps extends FilterPanelProps {
  onClose: () => void;
}

function MobileFilterDrawer(props: MobileFilterDrawerProps) {
  const { onClose, ...filterProps } = props;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-text/30 backdrop-blur-sm" onClick={onClose} />

      {/* Drawer */}
      <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-secondary p-6 overflow-y-auto shadow-soft-lg">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-heading font-semibold text-lg">Filters</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-highlight/50 transition-colors"
            aria-label="Close filters"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <FilterPanel {...filterProps} />
      </div>
    </div>
  );
}

export default Catalog;
