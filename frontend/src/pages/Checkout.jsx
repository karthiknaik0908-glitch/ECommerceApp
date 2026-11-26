import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/helpers';
import { CreditCard, MapPin, Phone, CheckCircle, AlertTriangle, Shield, Truck, RotateCcw, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import EmptyState from '../components/EmptyState';
import { Link } from 'react-router-dom';

const FALLBACK_IMAGE = 'https://via.placeholder.com/80x80?text=Product';

export default function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
    paymentMethod: 'cod',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [activeStep, setActiveStep] = useState(1);

  const shippingFee = subtotal > 500 ? 0 : 50;
  const total = subtotal + shippingFee;

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.street.trim()) newErrors.street = 'Street address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.postalCode.trim()) newErrors.postalCode = 'Postal code is required';
    if (!formData.country.trim()) newErrors.country = 'Country is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (cart.length === 0) {
      navigate('/cart');
      return;
    }

    setSubmitting(true);
    try {
      const items = cart.map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
      }));

      await orderAPI.create({
        items,
        shippingAddress: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          postalCode: formData.postalCode,
          country: formData.country,
          phone: formData.phone,
        },
        paymentMethod: formData.paymentMethod,
      });

      clearCart();
      navigate('/orders');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Checkout failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center py-20">
        <div className="container-premium">
          <EmptyState
            title="Your cart is empty"
            description="Add items to your cart before checking out."
            icon={<svg className="w-16 h-16 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>}
            actionText="Continue Shopping"
            actionHref="/products"
          />
        </div>
      </div>
    );
  }

  const steps = [
    { number: 1, title: 'Shipping', href: '#' },
    { number: 2, title: 'Payment', href: '#' },
    { number: 3, title: 'Review', href: '#' },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 py-8 lg:py-12">
      <div className="container-premium">
        {/* Progress Steps */}
        <div className="hidden lg:flex mb-10">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-body-sm font-semibold transition-all duration-300 ${
                    activeStep >= step.number
                      ? 'bg-neutral-900 text-white'
                      : 'bg-neutral-200 text-neutral-400'
                  }`}
                >
                  {activeStep > step.number ? <CheckCircle className="w-5 h-5" /> : step.number}
                </div>
                <span className={`ml-3 text-body-sm font-medium ${activeStep >= step.number ? 'text-neutral-900' : 'text-neutral-400'}`}>
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-24 h-1 mx-4 ${activeStep > step.number ? 'bg-neutral-900' : 'bg-neutral-200'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Mobile Step Indicator */}
        <div className="lg:hidden mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-body-sm font-semibold transition-all duration-300 ${
                    activeStep >= step.number
                      ? 'bg-neutral-900 text-white'
                      : 'bg-neutral-200 text-neutral-400'
                  }`}
                >
                  {activeStep > step.number ? <CheckCircle className="w-6 h-6" /> : step.number}
                </div>
                <span className={`mt-1 text-body-xs font-medium ${activeStep >= step.number ? 'text-neutral-900' : 'text-neutral-400'}`}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Shipping Address */}
              <div className="card-elevated p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-heading-md font-semibold text-neutral-900">Shipping Address</h2>
                    <p className="text-body-sm text-neutral-500 mt-1">Where should we deliver your order?</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="label">Full Name</label>
                    <input
                      id="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className={`input ${errors.fullName ? 'input-error' : ''}`}
                      autoComplete="name"
                    />
                    {errors.fullName && <p className="form-error">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="label">Email</label>
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`input ${errors.email ? 'input-error' : ''}`}
                      autoComplete="email"
                    />
                    {errors.email && <p className="form-error">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="label">Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`input ${errors.phone ? 'input-error' : ''}`}
                      autoComplete="tel"
                    />
                    {errors.phone && <p className="form-error">{errors.phone}</p>}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="sm:col-span-2">
                    <label htmlFor="street" className="label">Street Address</label>
                    <input
                      id="street"
                      type="text"
                      value={formData.street}
                      onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                      className={`input ${errors.street ? 'input-error' : ''}`}
                      autoComplete="street-address"
                      placeholder="Street address, P.O. box, company name, etc."
                    />
                    {errors.street && <p className="form-error">{errors.street}</p>}
                  </div>
                  <div>
                    <label htmlFor="city" className="label">City</label>
                    <input
                      id="city"
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className={`input ${errors.city ? 'input-error' : ''}`}
                      autoComplete="address-level2"
                    />
                    {errors.city && <p className="form-error">{errors.city}</p>}
                  </div>
                  <div>
                    <label htmlFor="state" className="label">State / Province</label>
                    <input
                      id="state"
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className={`input ${errors.state ? 'input-error' : ''}`}
                      autoComplete="address-level1"
                    />
                    {errors.state && <p className="form-error">{errors.state}</p>}
                  </div>
                  <div>
                    <label htmlFor="postalCode" className="label">Postal Code</label>
                    <input
                      id="postalCode"
                      type="text"
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      className={`input ${errors.postalCode ? 'input-error' : ''}`}
                      autoComplete="postal-code"
                    />
                    {errors.postalCode && <p className="form-error">{errors.postalCode}</p>}
                  </div>
                  <div>
                    <label htmlFor="country" className="label">Country</label>
                    <input
                      id="country"
                      type="text"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className={`input ${errors.country ? 'input-error' : ''}`}
                      autoComplete="country"
                    />
                    {errors.country && <p className="form-error">{errors.country}</p>}
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="card-elevated p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-heading-md font-semibold text-neutral-900">Payment Method</h2>
                    <p className="text-body-sm text-neutral-500 mt-1">Choose how you'd like to pay</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="relative flex items-center p-4 rounded-premium-lg border-2 cursor-pointer transition-all duration-200
                    peer-checked:border-bronze-500 peer-checked:bg-bronze-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      className="peer sr-only"
                    />
                    <div className="absolute inset-0 rounded-premium-lg bg-bronze-50 opacity-0 peer-checked:opacity-100 transition-opacity" />
                    <div className="relative flex items-center gap-4">
                      <div className="w-12 h-12 rounded-premium-lg bg-white border border-neutral-200 flex items-center justify-center peer-checked:border-bronze-500 transition-colors">
                        <svg className="w-6 h-6 text-neutral-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-body-md font-semibold text-neutral-900">Cash on Delivery</h3>
                        <p className="text-body-sm text-neutral-500">Pay when you receive your order</p>
                      </div>
                      <div className="w-6 h-6 rounded-full border-2 border-neutral-300 flex items-center justify-center peer-checked:border-bronze-500 peer-checked:bg-bronze-500 transition-colors">
                        <div className="w-2 h-2 rounded-full bg-white peer-checked:block hidden" />
                      </div>
                    </div>
                  </label>

                  <label className="relative flex items-center p-4 rounded-premium-lg border-2 border-neutral-200 bg-neutral-50 opacity-50 cursor-not-allowed">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="online"
                      disabled
                      className="sr-only"
                    />
                    <div className="relative flex items-center gap-4">
                      <div className="w-12 h-12 rounded-premium-lg bg-white border border-neutral-200 flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-neutral-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-body-md font-semibold text-neutral-500">Online Payment</h3>
                        <p className="text-body-sm text-neutral-400">Coming soon - payment gateway integration required</p>
                      </div>
                      <span className="badge-secondary text-body-xs">Soon</span>
                    </div>
                  </label>
                </div>
                <p className="text-body-xs text-neutral-500 mt-4">
                  We do not process real online payments without a payment gateway integration.
                </p>
              </div>

              {/* Place Order Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full btn-primary-lg py-4 text-body-md disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                    Placing Order...
                  </>
                ) : (
                  <>
                    <Shield className="w-5 h-5 mr-2" />
                    Place Order
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card-elevated p-6 sticky top-24 animate-in">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-heading-md font-semibold text-neutral-900">Order Summary</h2>
                <Link
                  to="/cart"
                  className="text-body-sm text-bronze-600 hover:text-bronze-700 font-medium flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Edit Cart
                </Link>
              </div>

              {/* Order Items */}
              <div className="space-y-3 mb-6 divide-y divide-neutral-200">
                {cart.map((item) => {
                  const p = item.product;
                  const price = p.discountPrice || p.price;
                  return (
                    <div key={p._id} className="flex gap-3 py-3">
                      <Link
                        to={`/products/${p._id}`}
                        className="relative w-16 h-16 rounded-premium-lg overflow-hidden bg-neutral-100 flex-shrink-0"
                      >
                        <img
                          src={p.images?.[0] || FALLBACK_IMAGE}
                          alt={p.name}
                          className="image-fit-cover"
                          onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/products/${p._id}`}
                          className="text-body-sm font-medium text-neutral-900 hover:text-bronze-600 line-clamp-1 block"
                        >
                          {p.name}
                        </Link>
                        <p className="text-body-xs text-neutral-500">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-body-sm font-semibold text-neutral-950 whitespace-nowrap">
                        {formatCurrency(price * item.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Totals */}
              <div className="space-y-3 mb-6 divide-y divide-neutral-200">
                <div className="flex justify-between py-3">
                  <span className="text-body-sm text-neutral-600">Subtotal</span>
                  <span className="font-medium text-neutral-900">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-body-sm text-neutral-600">Shipping</span>
                  <span className="font-medium text-neutral-900">
                    {shippingFee === 0 ? (
                      <span className="text-sage-600 font-semibold flex items-center gap-1">
                        <Truck className="w-4 h-4" />
                        Free
                      </span>
                    ) : (
                      formatCurrency(shippingFee)
                    )}
                  </span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-body-md font-semibold text-neutral-900">Total</span>
                  <span className="text-display-sm font-bold text-neutral-950">{formatCurrency(total)}</span>
                </div>
              </div>

              {/* Trust Signals */}
              <div className="space-y-3 pt-4 border-t border-neutral-200">
                <div className="flex items-center gap-3 p-3 rounded-premium-lg bg-sage-50">
                  <Shield className="w-5 h-5 text-sage-600" />
                  <div>
                    <p className="text-body-xs font-medium text-sage-700">Secure Checkout</p>
                    <p className="text-body-xs text-sage-600">SSL encrypted payment</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-premium-lg bg-neutral-50">
                  <Truck className="w-5 h-5 text-neutral-500" />
                  <div>
                    <p className="text-body-xs font-medium text-neutral-700">Fast Shipping</p>
                    <p className="text-body-xs text-neutral-500">Free on orders $500+</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-premium-lg bg-neutral-50">
                  <RotateCcw className="w-5 h-5 text-neutral-500" />
                  <div>
                    <p className="text-body-xs font-medium text-neutral-700">Easy Returns</p>
                    <p className="text-body-xs text-neutral-500">30-day return policy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
