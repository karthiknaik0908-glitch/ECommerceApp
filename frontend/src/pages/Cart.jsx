import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/helpers';
import { ShoppingCart, Truck, ChevronRight, Trash2, Minus, Plus, ArrowLeft } from 'lucide-react';
import EmptyState from '../components/EmptyState';

const FALLBACK_IMAGE = 'https://via.placeholder.com/200x200?text=Product';

export default function Cart() {
  const { cart, removeItem, updateQuantity, clearCart, subtotal, itemCount } = useCart();
  const navigate = useNavigate();
  const shippingFee = subtotal > 500 ? 0 : 50;
  const total = subtotal + shippingFee;
  const [imageErrors, setImageErrors] = useState(new Set());

  const continueShopping = () => navigate('/products');

  const handleImageError = (productId) => {
    setImageErrors(prev => new Set([...prev, productId]));
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center py-20">
        <div className="container-premium">
          <EmptyState
            title="Your cart is empty"
            description="Looks like you haven't added anything to your cart yet. Start shopping to fill it up!"
            icon={<ShoppingCart className="w-16 h-16 text-neutral-300" />}
            actionText="Start Shopping"
            actionHref="/products"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-8 lg:py-12">
      <div className="container-premium">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-display-sm font-bold text-neutral-950">Shopping Cart</h1>
            <p className="text-body-md text-neutral-500 mt-1">{itemCount} item{itemCount !== 1 ? 's' : ''} in your cart</p>
          </div>
          <button
            onClick={continueShopping}
            className="btn-ghost flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-premium-2xl border border-neutral-200 overflow-hidden">
              <div className="divide-y divide-neutral-100">
                {cart.map((item) => {
                  const p = item.product;
                  const price = p.discountPrice || p.price;
                  const hasError = imageErrors.has(p._id);
                  return (
                    <div
                      key={p._id}
                      className="p-4 lg:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center"
                    >
                      {/* Product Image */}
                      <Link
                        to={`/products/${p._id}`}
                        className="relative w-24 h-24 lg:w-28 lg:h-28 rounded-premium-lg overflow-hidden bg-neutral-100 flex-shrink-0"
                        aria-label={`View ${p.name}`}
                      >
                        <img
                          src={hasError ? FALLBACK_IMAGE : (p.images?.[0] || FALLBACK_IMAGE)}
                          alt={p.name}
                          onError={() => handleImageError(p._id)}
                          className="image-fit-cover"
                        />
                      </Link>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 w-full">
                        <div className="flex-1 min-w-0">
                          <Link
                            to={`/products/${p._id}`}
                            className="text-body-md font-semibold text-neutral-900 hover:text-bronze-600 transition-colors line-clamp-2 block"
                          >
                            {p.name}
                          </Link>
                          <p className="text-body-sm text-neutral-500 mt-1">{p.brand}</p>
                          {p.SKU && <p className="text-body-xs text-neutral-400 mt-0.5">SKU: {p.SKU}</p>}
                        </div>

                        {/* Price */}
                        <div className="text-right sm:text-left">
                          <p className="text-body-md font-semibold text-neutral-950">{formatCurrency(price)}</p>
                          {p.discountPrice && (
                            <p className="text-body-sm text-neutral-400 line-through">{formatCurrency(p.price)}</p>
                          )}
                        </div>
                      </div>

                      {/* Quantity & Actions */}
                      <div className="flex items-center gap-4 w-full sm:w-auto">
                        {/* Quantity Selector */}
                        <div className="flex items-center border border-neutral-300 rounded-premium-lg overflow-hidden">
                          <button
                            onClick={() => updateQuantity(p._id, item.quantity - 1)}
                            disabled={item.quantity === 1}
                            className="w-10 h-10 flex items-center justify-center text-neutral-600 hover:bg-neutral-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-12 text-center font-medium text-neutral-900 border-x border-neutral-300">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(p._id, item.quantity + 1)}
                            disabled={item.quantity >= p.stock}
                            className="w-10 h-10 flex items-center justify-center text-neutral-600 hover:bg-neutral-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Line Total */}
                        <div className="w-24 text-right sm:w-auto font-semibold text-neutral-950 text-body-md">
                          {formatCurrency(price * item.quantity)}
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => removeItem(p._id)}
                          className="p-2 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-premium transition-all duration-200"
                          aria-label={`Remove ${p.name} from cart`}
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cart Actions */}
            <div className="mt-6 flex flex-col sm:flex-row sm:justify-between gap-4">
              <button
                onClick={continueShopping}
                className="btn-secondary w-full sm:w-auto"
              >
                <ArrowLeft className="w-4 h-4" />
                Continue Shopping
              </button>
              <button
                onClick={() => { if (window.confirm('Clear all items from cart?')) clearCart(); }}
                className="btn-ghost text-red-600 hover:text-red-700 hover:bg-red-50 w-full sm:w-auto"
              >
                <Trash2 className="w-4 h-4" />
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card-elevated p-6 sticky top-24">
              <h2 className="text-heading-md font-semibold text-neutral-900 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-body-sm">
                  <span className="text-neutral-600">Subtotal ({itemCount} items)</span>
                  <span className="font-medium text-neutral-900">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-body-sm">
                  <span className="text-neutral-600">Shipping</span>
                  <span className="font-medium text-neutral-900">
                    {shippingFee === 0 ? (
                      <span className="text-sage-600 font-semibold">Free</span>
                    ) : (
                      formatCurrency(shippingFee)
                    )}
                  </span>
                </div>
                {shippingFee > 0 && (
                  <p className="text-body-xs text-bronze-600 bg-bronze-50 px-3 py-2 rounded-premium">
                    Add ${formatCurrency(500 - subtotal).replace('$', '')} more for free shipping!
                  </p>
                )}
                <div className="flex justify-between text-body-md border-t border-neutral-200 pt-4">
                  <span className="font-semibold text-neutral-900">Total</span>
                  <span className="text-display-sm font-bold text-neutral-950">{formatCurrency(total)}</span>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={continueShopping}
                  className="w-full btn-secondary-lg"
                >
                  <ChevronRight className="w-5 h-5 rotate-180" />
                  Continue Shopping
                </button>
                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full btn-primary-lg"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Proceed to Checkout
                </button>
              </div>

              {/* Trust Signals */}
              <div className="mt-8 pt-6 border-t border-neutral-200 space-y-3">
                <div className="flex items-center gap-3 text-body-sm text-neutral-600">
                  <Truck className="w-5 h-5 text-neutral-400 shrink-0" />
                  <span>Free shipping on orders $500+</span>
                </div>
                <div className="flex items-center gap-3 text-body-sm text-neutral-600">
                  <svg className="w-5 h-5 text-neutral-400 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  <span>Secure checkout guaranteed</span>
                </div>
                <div className="flex items-center gap-3 text-body-sm text-neutral-600">
                  <svg className="w-5 h-5 text-neutral-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  <span>30-day easy returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
