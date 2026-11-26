import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { productAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/helpers';
import { ShoppingCart, Truck, Shield, RotateCcw, Star, Minus, Plus, ChevronLeft, ChevronRight } from 'lucide-react';

const FALLBACK_IMAGE = 'https://via.placeholder.com/800x800?text=Product+Image';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [mainImageError, setMainImageError] = useState(false);
  const { addItem } = useCart();

  const handleMainImageError = () => {
    if (!mainImageError) {
      setMainImageError(true);
    }
  };

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const res = await productAPI.getById(id);
        const productData = res.data.data.product;
        setProduct(productData);
        setSelectedImageIndex(0);
        setMainImageError(false);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-bronze-600" />
      </div>
    );
  }
  if (!product) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <EmptyState
          title="Product not found"
          description="The product you're looking for doesn't exist or has been removed."
          icon={<svg className="w-16 h-16 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          actionText="Back to Shop"
          actionHref="/products"
        />
      </div>
    );
  }

  const images = product.images || [];
  const mainImage = images[selectedImageIndex] || FALLBACK_IMAGE;
  const price = product.discountPrice || product.price;
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast.success(`Added ${quantity} ${product.name} to cart`);
  };

  const handleQuantityChange = (delta) => {
    setQuantity(prev => {
      const newQty = prev + delta;
      if (newQty < 1) return 1;
      if (newQty > product.stock) return product.stock;
      return newQty;
    });
  };

  const specs = product.specifications || {};

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Breadcrumb */}
      <nav className="bg-white border-b border-neutral-200" aria-label="Breadcrumb">
        <div className="container-premium py-4">
          <ol className="flex items-center gap-2 text-body-sm text-neutral-500">
            <li><Link to="/" className="hover:text-neutral-700 transition-colors">Home</Link></li>
            <li><ChevronRight className="w-4 h-4 flex-shrink-0" /></li>
            <li><Link to="/products" className="hover:text-neutral-700 transition-colors">Shop</Link></li>
            <li><ChevronRight className="w-4 h-4 flex-shrink-0" /></li>
            <li className="text-neutral-900 font-medium truncate max-w-xs" aria-current="page">{product.name}</li>
          </ol>
        </div>
      </nav>

      <div className="container-premium py-8 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* PRODUCT GALLERY */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square rounded-premium-2xl overflow-hidden bg-neutral-100 shadow-premium-sm image-zoom-hover">
              <img
                src={mainImageError ? FALLBACK_IMAGE : mainImage}
                alt={product.name}
                onError={handleMainImageError}
                className="image-fit-contain p-4 lg:p-8 bg-white"
              />
              {hasDiscount && (
                <span className="absolute top-4 left-4 badge-bronze px-3 py-1.5 text-caption">
                  -{discountPercent}%
                </span>
              )}
              {product.stock === 0 && (
                <div className="absolute inset-0 bg-neutral-950/60 flex items-center justify-center">
                  <span className="text-body-md font-medium text-white bg-neutral-900 px-6 py-3 rounded-premium">
                    Out of Stock
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide" role="list" aria-label="Product images">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`relative flex-shrink-0 w-20 h-20 rounded-premium-lg overflow-hidden border-2 transition-all duration-200 ${
                      selectedImageIndex === index
                        ? 'border-bronze-500 shadow-premium-sm'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                    aria-label={`View image ${index + 1}`}
                    aria-current={selectedImageIndex === index}
                  >
                    <img
                      src={img}
                      alt={`${product.name} - view ${index + 1}`}
                      className="image-fit-cover"
                      onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* PRODUCT INFO */}
          <div className="space-y-6">
            {/* Category & Title */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Link
                  to={`/products?category=${product.category?._id || product.category}`}
                  className="badge-secondary hover:bg-neutral-200 transition-colors"
                >
                  {product.category?.name || (typeof product.category === 'string' ? product.category : 'Category')}
                </Link>
                {product.brand && (
                  <span className="text-body-sm text-neutral-500">|</span>
                )}
                {product.brand && (
                  <span className="text-body-sm text-neutral-500">{product.brand}</span>
                )}
              </div>
              <h1 className="text-display-sm font-bold text-neutral-950 tracking-tight mb-3">{product.name}</h1>

              {/* Rating */}
              {(product.rating || product.numReviews) && (
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-body-md font-semibold text-neutral-900">{product.rating?.toFixed(1) || '0.0'}</span>
                  </div>
                  {product.numReviews && (
                    <span className="text-body-sm text-neutral-500">({product.numReviews} reviews)</span>
                  )}
                </div>
              )}

              <p className="text-body-lg text-neutral-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Price */}
            <div className="bg-neutral-50 rounded-premium-xl p-6 border border-neutral-100">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-display-sm font-bold text-neutral-950">{formatCurrency(price)}</span>
                {hasDiscount && (
                  <span className="text-heading-md text-neutral-400 line-through">{formatCurrency(product.price)}</span>
                )}
              </div>
              <div className="flex items-center gap-4 text-body-sm text-neutral-600">
                <span className={`flex items-center gap-1 ${product.stock > 0 ? 'text-sage-600' : 'text-red-600'}`}>
                  {product.stock > 0 ? (
                    <>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                      In Stock: {product.stock} units available
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                      Out of Stock
                    </>
                  )}
                </span>
                {product.SKU && (
                  <span className="text-neutral-400">SKU: {product.SKU}</span>
                )}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="bg-white p-6 rounded-premium-xl border border-neutral-200">
              <h3 className="text-body-md font-semibold text-neutral-900 mb-4">Quantity</h3>
              <div className="flex items-center gap-4 max-w-xs">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity === 1}
                  className="w-12 h-12 rounded-premium-lg border border-neutral-300 flex items-center justify-center text-neutral-600 hover:bg-neutral-50 hover:border-neutral-400 hover:text-neutral-900 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 1;
                    setQuantity(Math.min(Math.max(1, val), product.stock));
                  }}
                  onBlur={(e) => {
                    const val = parseInt(e.target.value) || 1;
                    setQuantity(Math.min(Math.max(1, val), product.stock));
                  }}
                  min="1"
                  max={product.stock}
                  className="w-16 h-12 text-center text-body-lg font-medium text-neutral-900 border border-neutral-300 rounded-premium-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  aria-label="Quantity"
                />
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= product.stock}
                  className="w-12 h-12 rounded-premium-lg border border-neutral-300 flex items-center justify-center text-neutral-600 hover:bg-neutral-50 hover:border-neutral-400 hover:text-neutral-900 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <p className="text-body-xs text-neutral-500 mt-3">Maximum available: {product.stock}</p>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="w-full btn-primary-lg py-4 text-body-md disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-5 h-5" />
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>

            {/* Trust Signals */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-neutral-200">
              <div className="flex flex-col items-center text-center p-3">
                <Truck className="w-6 h-6 text-neutral-400 mb-2" />
                <span className="text-body-xs font-medium text-neutral-700">Free Shipping</span>
                <span className="text-body-xs text-neutral-400">On orders $500+</span>
              </div>
              <div className="flex flex-col items-center text-center p-3 border-x border-neutral-200">
                <Shield className="w-6 h-6 text-neutral-400 mb-2" />
                <span className="text-body-xs font-medium text-neutral-700">Secure Payment</span>
                <span className="text-body-xs text-neutral-400">100% protected</span>
              </div>
              <div className="flex flex-col items-center text-center p-3">
                <RotateCcw className="w-6 h-6 text-neutral-400 mb-2" />
                <span className="text-body-xs font-medium text-neutral-700">Easy Returns</span>
                <span className="text-body-xs text-neutral-400">30-day policy</span>
              </div>
            </div>
          </div>
        </div>

        {/* SPECIFICATIONS & DETAILS */}
        {(Object.keys(specs).length > 0) && (
          <section className="mt-16 lg:mt-20">
            <div className="bg-white rounded-premium-2xl border border-neutral-200 overflow-hidden">
              <div className="px-6 py-5 border-b border-neutral-200 bg-neutral-50">
                <h2 className="text-heading-md font-semibold text-neutral-900">Specifications</h2>
              </div>
              <div className="divide-y divide-neutral-100">
                {Object.entries(specs).map(([key, value]) => (
                  <div key={key} className="px-6 py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <dt className="text-body-sm text-neutral-500 capitalize">{key}</dt>
                    <dd className="text-body-sm font-medium text-neutral-900">{value}</dd>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* RELATED PRODUCTS - Placeholder */}
        <section className="mt-16 lg:mt-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-heading-lg font-bold text-neutral-950">You May Also Like</h2>
            <Link to="/products" className="btn-ghost text-body-sm font-medium">
              View All
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" role="list">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="skeleton-image rounded-premium-lg mb-4" />
                <div className="skeleton-title w-3/4 mb-2" />
                <div className="skeleton-text w-1/2 mb-2" />
                <div className="skeleton h-10 w-full rounded-premium" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
