import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI, categoryAPI, newsletterAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { ArrowRight, Sparkles, Truck, Shield, RotateCcw, Star } from 'lucide-react';
import toast from 'react-hot-toast';

const FALLBACK_IMAGE = 'https://via.placeholder.com/400x400?text=Category';

const whyShopFeatures = [
  { icon: Shield, title: 'Secure Checkout', description: 'Bank-grade encryption for every transaction' },
  { icon: Truck, title: 'Fast & Free Shipping', description: 'Complimentary delivery on orders over $500' },
  { icon: RotateCcw, title: 'Easy Returns', description: '30-day hassle-free return policy' },
  { icon: Star, title: 'Quality Guaranteed', description: 'Curated selection of premium products' },
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryImages, setCategoryImages] = useState({});
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterMessage, setNewsletterMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          productAPI.getAll({ limit: 8, sort: 'newest' }),
          categoryAPI.getAll(),
        ]);
        setProducts(prodRes.data.data.products);
        setCategories(catRes.data.data.categories);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleNewsletterSubscribe = async (e) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email) return;
    
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      setNewsletterMessage({ type: 'error', text: 'Please enter a valid email address' });
      return;
    }

    setNewsletterLoading(true);
    setNewsletterMessage({ type: '', text: '' });
    
    try {
      const res = await newsletterAPI.subscribe(email);
      if (res.data.success) {
        setNewsletterMessage({ type: 'success', text: res.data.message });
        setNewsletterEmail('');
      } else {
        setNewsletterMessage({ type: 'error', text: res.data.message });
      }
    } catch (err) {
      setNewsletterMessage({ type: 'error', text: err.response?.data?.message || 'Failed to subscribe. Please try again.' });
    } finally {
      setNewsletterLoading(false);
    }
  };

  // Category placeholder images - in production these would come from the API
  const categoryImageMap = {
    Electronics: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80',
    Fashion: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80',
    'Home & Kitchen': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80',
    Sports: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400&q=80',
    Books: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&q=80',
    Beauty: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80',
  };

  if (loading) {
    return (
      <>
        {/* Hero Skeleton */}
        <section className="relative overflow-hidden bg-neutral-100">
          <div className="container-premium py-20 lg:py-28">
            <div className="max-w-3xl animate-pulse">
              <div className="skeleton-title w-3/4 mb-6" />
              <div className="skeleton-text w-full mb-6" />
              <div className="skeleton-text w-2/3 mb-8" />
              <div className="skeleton h-12 w-48 rounded-premium" />
            </div>
          </div>
        </section>

        {/* Categories Skeleton */}
        <section className="section bg-white">
          <div className="container-premium">
            <div className="flex items-center justify-between mb-8">
              <div className="skeleton-title w-1/3" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="skeleton-card aspect-square rounded-premium-lg" />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products Skeleton */}
        <section className="section bg-neutral-50">
          <div className="container-premium">
            <div className="flex items-center justify-between mb-8">
              <div className="skeleton-title w-1/3" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i}>
                  <div className="skeleton-image rounded-premium-lg mb-4" />
                  <div className="skeleton-title w-3/4 mb-2" />
                  <div className="skeleton-text w-1/2 mb-2" />
                  <div className="skeleton h-10 w-full rounded-premium" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-neutral-100">
        <div className="absolute inset-0 bg-gradient-to-br from-bronze-50/50 via-transparent to-indigo-50/50" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%239C92AC%22 fill-opacity=%220.03%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
        <div className="container-premium relative py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-neutral-200 mb-6 animate-in">
              <Sparkles className="w-4 h-4 text-bronze-600" />
              <span className="text-body-sm font-medium text-neutral-700">New Collection Just Launched</span>
            </div>
            <h1 className="text-display-md lg:text-display-lg font-bold text-neutral-950 tracking-tight leading-tight mb-6 animate-in-delayed">
              Discover Products.<br />Shop Smarter.
            </h1>
            <p className="text-body-lg text-neutral-600 max-w-2xl mb-8 animate-in-delayed" style={{ animationDelay: '200ms' }}>
              Experience a curated selection of premium products designed for modern living. 
              Quality, style, and value — all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-in-delayed" style={{ animationDelay: '300ms' }}>
              <Link to="/products" className="btn-primary-lg w-full sm:w-auto">
                Explore Collection
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/products" className="btn-secondary-lg w-full sm:w-auto">
                Discover More
              </Link>
            </div>
          </div>

          {/* Hero Visual - Using a product image from the database */}
          <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-1/2 max-w-md">
            <div className="relative aspect-[3/4] image-zoom-hover">
              <img
                src={products[0]?.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80'}
                alt="Featured product"
                className="image-fit-contain rounded-premium-2xl shadow-premium-xl bg-white p-4"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80'; }}
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-premium-xl shadow-premium-lg p-6 animate-in" style={{ animationDelay: '400ms' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-premium-lg bg-bronze-100 flex items-center justify-center">
                    <Star className="w-6 h-6 text-bronze-600" />
                  </div>
                  <div>
                    <p className="text-body-sm font-semibold text-neutral-900">Premium Quality</p>
                    <p className="text-body-xs text-neutral-500">Handpicked selection</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      {categories.length > 0 && (
        <section className="section bg-white">
          <div className="container-premium">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-heading-lg font-bold text-neutral-950">Shop by Category</h2>
                <p className="text-body-md text-neutral-500 mt-1">Explore our curated collections</p>
              </div>
              <Link
                to="/products"
                className="btn-ghost text-body-sm font-medium hidden sm:block"
              >
                View All Categories
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.slice(0, 6).map((category, index) => {
                const imageUrl = categoryImageMap[category.name] || `https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80`;
                return (
                  <Link
                    key={category._id}
                    to={`/products?category=${category._id}`}
                    className="group relative aspect-square rounded-premium-xl overflow-hidden bg-neutral-100 animate-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="absolute inset-0 image-zoom-hover">
                      <img
                        src={imageUrl}
                        alt={category.name}
                        className="image-fit-cover"
                        onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
                        loading="lazy"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="text-body-md font-semibold text-white">{category.name}</h3>
                      <p className="text-body-xs text-neutral-300 mt-1">{category.description || 'Explore products'}</p>
                    </div>
                    <ArrowRight className="absolute bottom-5 right-5 w-5 h-5 text-white opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-300" />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* FEATURED PRODUCTS SECTION */}
      <section className="section bg-neutral-50">
        <div className="container-premium">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-heading-lg font-bold text-neutral-950">Featured Products</h2>
              <p className="text-body-md text-neutral-500 mt-1">Our latest arrivals and customer favorites</p>
            </div>
            <Link
              to="/products"
              className="btn-ghost text-body-sm font-medium hidden sm:block"
            >
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {products.length === 0 ? (
            <EmptyState
              title="No products available"
              description="Check back soon for new arrivals."
              icon={<div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center"><svg className="w-8 h-8 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg></div>}
              actionText="Browse Categories"
              actionHref="/products"
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product, index) => (
                <ProductCard key={product._id} product={product} style={{ animationDelay: `${index * 50}ms` }} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PROMOTIONAL BANNER */}
      <section className="section bg-neutral-950">
        <div className="container-premium">
          <div className="relative rounded-premium-2xl overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-950 to-bronze-950/30 p-8 lg:p-16">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%239C92AC%22 fill-opacity=%220.05%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30" />
            <div className="relative max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 mb-4 text-body-xs font-medium text-white">
                <Sparkles className="w-3 h-3 text-bronze-400" />
                Exclusive Offer
              </div>
              <h2 className="text-display-sm font-bold text-white tracking-tight mb-4">
                Elevate Your Shopping Experience
              </h2>
              <p className="text-body-lg text-neutral-300 mb-8 max-w-md">
                Join thousands of satisfied customers. Get early access to new collections, exclusive discounts, and personalized recommendations.
              </p>
              <Link to="/products" className="btn-primary-lg bg-white text-neutral-950 hover:bg-neutral-100">
                Start Shopping
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="absolute right-0 bottom-0 top-0 w-1/2 hidden lg:block">
              <img
                src={products[1]?.images?.[0] || 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80'}
                alt="Promotional product"
                className="w-full h-full object-cover opacity-60"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80'; }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHY SHOP WITH US */}
      <section className="section bg-white">
        <div className="container-premium">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-heading-lg font-bold text-neutral-950">Why Shop With Us</h2>
            <p className="text-body-lg text-neutral-500 mt-3">We're committed to delivering the best shopping experience</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyShopFeatures.map((feature, index) => (
              <div
                key={index}
                className="card p-6 text-center hover:shadow-premium-md transition-shadow duration-300 animate-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-premium-xl bg-neutral-100 flex items-center justify-center mx-auto mb-5">
                  <feature.icon className="w-7 h-7 text-neutral-700" />
                </div>
                <h3 className="text-body-md font-semibold text-neutral-900 mb-2">{feature.title}</h3>
                <p className="text-body-sm text-neutral-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="section bg-neutral-50">
        <div className="container-premium">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-heading-lg font-bold text-neutral-950">Stay Updated</h2>
            <p className="text-body-lg text-neutral-500 mt-3">Subscribe to our newsletter for exclusive offers and new arrivals</p>
            <form onSubmit={handleNewsletterSubscribe} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="input-lg flex-1"
                aria-label="Email address"
                disabled={newsletterLoading}
              />
              <button type="submit" className="btn-primary-lg whitespace-nowrap" disabled={newsletterLoading}>
                {newsletterLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                    Subscribing...
                  </>
                ) : (
                  <>
                    Subscribe
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
            {newsletterMessage.text && (
              <p className={`text-body-xs mt-4 ${newsletterMessage.type === 'success' ? 'text-sage-600' : 'text-red-600'}`}>
                {newsletterMessage.text}
              </p>
            )}
            <p className="text-body-xs text-neutral-400 mt-4">
              By subscribing you agree to our <a href="#" className="underline hover:text-neutral-700">Privacy Policy</a>. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
