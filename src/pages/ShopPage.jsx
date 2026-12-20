import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';

const MAX_PRICE_DEFAULT = 250000;

export default function ShopPage() {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';
  const initialSort = searchParams.get('sort') || 'popular';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE_DEFAULT);
  const [sortBy, setSortBy] = useState(initialSort);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync local state when navigating from navbar/footer category links
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
    setSearchQuery(searchParams.get('search') || '');
    setSortBy(searchParams.get('sort') || 'popular');
  }, [searchParams]);

  const categoryCounts = useMemo(() => {
    const counts = { All: products.length };
    CATEGORIES.forEach((cat) => {
      counts[cat.name] = products.filter(
        (p) => p.category === cat.name || (p.tags && p.tags.includes(cat.name))
      ).length;
    });
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const result = products.filter((p) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        p.category === selectedCategory ||
        (p.tags && p.tags.includes(selectedCategory));
      const matchesPrice = p.price <= maxPrice;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCategory && matchesPrice && matchesQuery;
    });

    const sorted = [...result];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    } else {
      sorted.sort((a, b) => b.popularity - a.popularity);
    }
    return sorted;
  }, [products, selectedCategory, maxPrice, searchQuery, sortBy]);

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    const next = new URLSearchParams(searchParams);
    if (category === 'All') next.delete('category');
    else next.set('category', category);
    setSearchParams(next);
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setMaxPrice(MAX_PRICE_DEFAULT);
    setSortBy('popular');
    setSearchParams({});
  };

  const hasActiveFilters =
    selectedCategory !== 'All' || searchQuery.trim() !== '' || maxPrice < MAX_PRICE_DEFAULT;

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">
            <Sparkles size={13} />
            Curated Boutique
          </span>
          <h1>{selectedCategory === 'All' ? 'All Collections' : selectedCategory}</h1>
          <p>
            Explore finely handcrafted gold, certified diamond, sterling silver, bridal, and Kundan
            jewellery thoughtfully curated for timeless grace.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="shop-layout">
            <FilterSidebar
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
              maxPrice={maxPrice}
              onChangeMaxPrice={setMaxPrice}
              categoryCounts={categoryCounts}
              onReset={handleResetFilters}
              isOpen={mobileFilterOpen}
              onClose={() => setMobileFilterOpen(false)}
            />

            <div>
              <div className="shop-toolbar">
                <div className="shop-search-box">
                  <Search size={17} />
                  <input
                    type="text"
                    placeholder="Search jewellery by name or material..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search products"
                  />
                </div>

                <div className="shop-toolbar-right">
                  <button
                    type="button"
                    className="btn btn-outline btn-sm mobile-filter-btn"
                    onClick={() => setMobileFilterOpen(true)}
                  >
                    <SlidersHorizontal size={15} />
                    Filters
                  </button>

                  <span className="shop-result-count">
                    Showing <strong>{filteredProducts.length}</strong> piece
                    {filteredProducts.length === 1 ? '' : 's'}
                  </span>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="shop-sort-select"
                    aria-label="Sort products"
                  >
                    <option value="popular">Sort by: Popularity</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="newest">Newest Arrivals</option>
                  </select>
                </div>
              </div>

              {hasActiveFilters && (
                <div className="active-filters-bar">
                  {selectedCategory !== 'All' && (
                    <span className="filter-chip">
                      {selectedCategory}
                      <button
                        type="button"
                        onClick={() => handleSelectCategory('All')}
                        aria-label="Clear category filter"
                      >
                        <X size={13} />
                      </button>
                    </span>
                  )}
                  {searchQuery.trim() && (
                    <span className="filter-chip">
                      “{searchQuery.trim()}”
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search query"
                      >
                        <X size={13} />
                      </button>
                    </span>
                  )}
                  {maxPrice < MAX_PRICE_DEFAULT && (
                    <span className="filter-chip">
                      Under {formatPrice(maxPrice)}
                      <button
                        type="button"
                        onClick={() => setMaxPrice(MAX_PRICE_DEFAULT)}
                        aria-label="Clear price filter"
                      >
                        <X size={13} />
                      </button>
                    </span>
                  )}
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ padding: '4px 10px' }}
                    onClick={handleResetFilters}
                  >
                    Clear All
                  </button>
                </div>
              )}

              {filteredProducts.length > 0 ? (
                <div className="products-grid products-grid-3">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-state-icon">
                    <Search size={26} />
                  </div>
                  <h3>No Jewellery Matched</h3>
                  <p>
                    We couldn’t find any pieces matching your current filters. Try widening your
                    price range or exploring all collections.
                  </p>
                  <button type="button" className="btn btn-primary" onClick={handleResetFilters}>
                    Reset All Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
