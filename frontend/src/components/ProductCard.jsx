import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { formatCurrency } from '../utils/helpers';
import { useCart } from '../context/CartContext';

const FALLBACK_IMAGE = 'https://via.placeholder.com/400x400?text=Product+Image';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [imageSrc, setImageSrc] = useState(product.images?.[0] || FALLBACK_IMAGE);
  const [imageError, setImageError] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const price = product.discountPrice || product.price;
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;

  const handleImageError = () => {
    if (!imageError) {
      setImageError(true);
      setImageSrc(FALLBACK_IMAGE);
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    toast.success(`Added ${product.name} to cart`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const nextState = !wishlisted;
    setWishlisted(nextState);
    toast.success(nextState ? 'Added to wishlist' : 'Removed from wishlist');
  };

  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return (
    <article className="card-interactive group image-zoom-hover animate-in" style={{ animationDelay: `${Math.random() * 200}ms` }}>
      <Link to={`/products/${product._id}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 rounded-premium-lg" aria-label={`View ${product.name}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
          <img
            src={imageSrc}
            alt={product.name}
            onError={handleImageError}
            className="image-fit-cover"
            loading="lazy"
          />
          {hasDiscount && (
            <span className="absolute top-3 left-3 badge-bronze px-3 py-1 text-caption">
              -{discountPercent}%
            </span>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-neutral-950/60 flex items-center justify-center">
              <span className="text-body-sm font-medium text-white bg-neutral-900 px-4 py-2 rounded-premium">
                Out of Stock
              </span>
            </div>
          )}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 ease-premium">
            <button
              onClick={handleWishlist}
              className={`w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-premium-sm
                ${wishlisted ? 'text-red-500' : 'text-neutral-600 hover:text-red-500'}
                transition-colors duration-200`}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              aria-pressed={wishlisted}
            >
              <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
            </button>
            <button
              className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-premium-sm text-neutral-600 hover:text-neutral-900 transition-colors duration-200"
              aria-label="Quick view"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
            </button>
          </div>
        </div>
        <div className="p-4 pt-5 space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-caption text-neutral-500">
              {product.category?.name || (typeof product.category === 'string' && product.category.length < 20 ? product.category : 'Product')}
            </span>
          </div>
          <h3 className="text-body-md font-semibold text-neutral-950 line-clamp-2 group-hover:text-bronze-600 transition-colors duration-200">
            {product.name}
          </h3>
          <div className="flex items-baseline gap-2.5">
            <span className="text-heading-sm font-bold text-neutral-950">{formatCurrency(price)}</span>
            {hasDiscount && (
              <span className="text-body-sm text-neutral-400 line-through">{formatCurrency(product.price)}</span>
            )}
          </div>
          {(product.rating || product.numReviews) && (
            <div className="flex items-center gap-2 text-body-xs">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium text-neutral-700">{product.rating?.toFixed(1) || '0.0'}</span>
              {product.numReviews && (
                <span className="text-neutral-400">({product.numReviews})</span>
              )}
            </div>
          )}
        </div>
      </Link>
      <div className="px-4 pb-4 pt-2 border-t border-neutral-100">
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="w-full btn-primary py-2.5 text-body-sm disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label={product.stock === 0 ? 'Out of stock' : `Add ${product.name} to cart`}
        >
          <ShoppingCart className="w-4 h-4" />
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </article>
  );
}
