import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { productAPI, categoryAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { formatCurrency } from '../utils/helpers';
import { Filter, X, ChevronDown, SlidersHorizontal } from 'lucide-react';

const FALLBACK_IMAGE = 'https://via.placeholder.com/400x400?text=Product';

export default function ProductCatalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    brand: searchParams.get('brand') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    rating: searchParams.get('rating') || '',
    search: searchParams.get('search') || '',
    sort: searchParams.get('sort') || '',
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    const category = searchParams.get('category') || '';
    const search = searchParams.get('search') || '';
    const sort = searchParams.get('sort') || '';
    const brand = searchParams.get('brand') || '';
    const minPrice = searchParams.get('minPrice') || '';
    const maxPrice = searchParams.get('maxPrice') || '';
    const rating = searchParams.get('rating') || '';

    setFilters(prev => ({
      ...prev,
      category,
      search,
      sort,
      brand,
      minPrice,
      maxPrice,
      rating,
    }));
  }, [searchParams]);

  const loadCategories = async () => {
    try {
      const res = await categoryAPI.getAll();
      setCategories(res.data.data.categories || []);
    } catch (err) {
      console.error(err);
      setCategories([]);
    }
  };

  const loadProducts = async () => {
    setLoading(true);
    try {
      const params = { ...filters, limit: 100 };
      if (!params.minPrice) delete params.minPrice;
      if (!params.maxPrice) delete params.maxPrice;
      if (!params.category) delete params.category;
      if (!params.brand) delete params.brand;
      if (!params.rating) delete params.rating;
      if (!params.search) delete params.search;
      if (!params.sort) delete params.sort;
      const res = await productAPI.getAll(params);
      setProducts(res.data.data.products || []);
    } catch (err) {
      console.error(err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(loadProducts, 300);
    return () => clearTimeout(timer);
  }, [filters]);

  const hasActiveFilters = Object.values(filters).some(v => v !== '');

  const clearFilters = () => {
    setSearchParams({});
    setFilters({
      category: '',
      brand: '',
      minPrice: '',
      maxPrice: '',
      rating: '',
      search: '',
      sort: '',
    });
  };

  const activeFilterCount = Object.entries(filters).filter(([_, v]) => v !== '').length;

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Page Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="container-premium py-8 lg:py-12">
          <nav className="flex items-center gap-2 text-body-sm text-neutral-500 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-neutral-700 transition-colors">Home</Link>
            <ChevronDown className="w-4 h-4" />
            <Link to="/products" className="hover:text-neutral-700 transition-colors">Shop</Link>
            <ChevronDown className="w-4 h-4" />
            <span className="text-neutral-900 font-medium">All Products</span>
          </nav>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-heading-lg font-bold text-neutral-950">All Products</h1>
              <p className="text-body-md text-neutral-500 mt-1">
                {products.length} product{products.length !== 1 ? 's' : ''} found
              </p>
            </div>
            <div className="flex items-center gap-3">
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="btn-secondary lg:hidden flex-1 justify-center"
              >
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters
                {hasActiveFilters && (
                  <span className="ml-2 w-5 h-5 rounded-full bg-bronze-600 text-white text-xs font-semibold flex items-center justify-center">
                    {activeFilterCount > 9 ? '9+' : activeFilterCount}
                  </span>
                )}
              </button>

              {/* Sort Dropdown - Desktop */}
              <div className="hidden lg:block">
                <select
                  value={filters.sort}
                  onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                  className="input-sm w-48 appearance-none bg-white"
                >
                  <option value="">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                  <option value="popularity">Most Popular</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-premium py-8 lg:py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside
            className={`lg:w-72 flex-shrink-0 transition-all duration-300 ease-premium ${
              sidebarOpen ? 'block' : 'lg:block hidden'
            }`}
            aria-label="Product filters"
          >
            <div className="card p-5 lg:p-6 space-y-6 animate-in">
              {/* Header with Clear Filters */}
              <div className="flex items-center justify-between">
                <h3 className="text-heading-sm font-semibold text-neutral-900">Filters</h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-body-xs font-medium text-bronze-600 hover:text-bronze-700 flex items-center gap-1"
                  >
                    <X className="w-3 h-3" />
                    Clear All
                  </button>
                )}
              </div>

              {/* Search */}
              <div>
                <label htmlFor="catalog-search" className="label">Search Products</label>
                <div className="relative">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  <input
                    id="catalog-search"
                    type="search"
                    placeholder="Search products..."
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    className="input-sm pl-10"
                  />
                </div>
              </div>

              {/* Category Filter */}
              {categories.length > 0 && (
                <div>
                  <label className="label">Category</label>
                  <div className="space-y-2">
                    <button
                      onClick={() => setFilters({ ...filters, category: '' })}
                      className={`w-full text-left px-3 py-2 rounded-premium text-body-sm transition-all duration-200 ${
                        !filters.category
                          ? 'bg-bronze-50 text-bronze-700 font-medium'
                          : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                      }`}
                    >
                      All Categories
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat._id}
                        onClick={() => setFilters({ ...filters, category: cat._id })}
                        className={`w-full text-left px-3 py-2 rounded-premium text-body-sm transition-all duration-200 ${
                          filters.category === cat._id
                            ? 'bg-bronze-50 text-bronze-700 font-medium'
                            : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Brand Filter */}
              <div>
                <label htmlFor="brand-filter" className="label">Brand</label>
                <input
                  id="brand-filter"
                  type="text"
                  placeholder="Search brand..."
                  value={filters.brand}
                  onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
                  className="input-sm"
                />
              </div>

              {/* Price Range */}
              <div>
                <label className="label">Price Range</label>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="min-price" className="sr-only">Min Price</label>
                      <input
                        id="min-price"
                        type="number"
                        placeholder="Min"
                        value={filters.minPrice}
                        onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                        className="input-sm"
                        min="0"
                      />
                    </div>
                    <div>
                      <label htmlFor="max-price" className="sr-only">Max Price</label>
                      <input
                        id="max-price"
                        type="number"
                        placeholder="Max"
                        value={filters.maxPrice}
                        onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                        className="input-sm"
                        min="0"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-body-xs text-neutral-500">
                    <span>$0</span>
                    <span>$1000+</span>
                  </div>
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <label className="label">Rating</label>
                <select
                  value={filters.rating}
                  onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
                  className="input-sm"
                >
                  <option value="">Any Rating</option>
                  <option value="4">4 Stars & Up</option>
                  <option value="3">3 Stars & Up</option>
                </select>
              </div>

              {/* Sort - Mobile */}
              <div className="lg:hidden">
                <label htmlFor="sort-select" className="label">Sort By</label>
                <select
                  id="sort-select"
                  value={filters.sort}
                  onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                  className="input-sm"
                >
                  <option value="">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                  <option value="popularity">Most Popular</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Mobile Sidebar Overlay */}
          {sidebarOpen && (
            <div
              className="fixed inset-0 bg-neutral-900/50 z-40 lg:hidden animate-fade-in"
              onClick={() => setSidebarOpen(false)}
              aria-hidden="true"
            />
          )}

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {/* Sort - Desktop */}
            <div className="hidden lg:flex lg:items-center lg:justify-end mb-6">
              <label htmlFor="sort-select-desktop" className="text-body-sm text-neutral-500 mr-3">Sort:</label>
              <select
                id="sort-select-desktop"
                value={filters.sort}
                onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                className="input-sm w-48 appearance-none bg-white"
              >
                <option value="">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest First</option>
                <option value="popularity">Most Popular</option>
              </select>
            </div>

            {/* Active Filters Tags */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mb-6 animate-in">
                {filters.category && categories.find(c => c._id === filters.category) && (
                  <span className="badge-bronze flex items-center gap-1">
                    Category: {categories.find(c => c._id === filters.category).name}
                    <button onClick={() => setFilters({ ...filters, category: '' })} className="ml-1 hover:text-bronze-700">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.brand && (
                  <span className="badge-bronze flex items-center gap-1">
                    Brand: {filters.brand}
                    <button onClick={() => setFilters({ ...filters, brand: '' })} className="ml-1 hover:text-bronze-700">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {(filters.minPrice || filters.maxPrice) && (
                  <span className="badge-bronze flex items-center gap-1">
                    Price: {filters.minPrice ? `$${filters.minPrice}` : '$0'} - {filters.maxPrice ? `$${filters.maxPrice}` : '∞'}
                    <button onClick={() => setFilters({ ...filters, minPrice: '', maxPrice: '' })} className="ml-1 hover:text-bronze-700">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.rating && (
                  <span className="badge-bronze flex items-center gap-1">
                    Rating: {filters.rating}+ Stars
                    <button onClick={() => setFilters({ ...filters, rating: '' })} className="ml-1 hover:text-bronze-700">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.search && (
                  <span className="badge-bronze flex items-center gap-1">
                    Search: "{filters.search}"
                    <button onClick={() => setFilters({ ...filters, search: '' })} className="ml-1 hover:text-bronze-700">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            )}

            {/* Product Grid */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" role="status" aria-label="Loading products">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="animate-in" style={{ animationDelay: `${i * 50}ms` }}>
                    <div className="skeleton-image rounded-premium-lg mb-4" />
                    <div className="skeleton-title w-3/4 mb-2" />
                    <div className="skeleton-text w-1/2 mb-2" />
                    <div className="skeleton h-10 w-full rounded-premium" />
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <EmptyState
                title="No products found"
                description="Try adjusting your filters or search terms"
                icon={<svg className="w-16 h-16 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                actionText="Clear Filters"
                actionHref="/products"
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" role="list" aria-label="Products">
                {products.map((product, index) => (
                  <ProductCard key={product._id} product={product} style={{ animationDelay: `${index * 30}ms` }} />
                ))}
              </div>
            )}

            {/* Pagination placeholder */}
            {products.length > 0 && !loading && (
              <div className="mt-10 flex items-center justify-center gap-2">
                <button className="btn-secondary px-4 py-2" disabled>Previous</button>
                <span className="px-4 py-2 text-body-sm font-medium text-neutral-900">Page 1</span>
                <button className="btn-secondary px-4 py-2" disabled>Next</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
