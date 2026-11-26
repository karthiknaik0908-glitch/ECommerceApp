import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderAPI } from '../services/api';
import { formatCurrency, formatDate } from '../utils/helpers';
import { ChevronRight, Package, MapPin, Phone, Shield, Truck, RotateCcw, Clock } from 'lucide-react';

const FALLBACK_IMAGE = 'https://via.placeholder.com/100x100?text=Product';

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageErrors, setImageErrors] = useState(new Set());

  const handleImageError = (itemId) => {
    setImageErrors(prev => new Set([...prev, itemId]));
  };

  useEffect(() => {
    const loadOrder = async () => {
      try {
        const res = await orderAPI.getById(id);
        setOrder(res.data?.data?.order || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-bronze-600" />
      </div>
    );
  }
  if (!order) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center py-20">
        <div className="container-premium text-center">
          <h3 className="text-heading-md font-semibold text-neutral-900">Order not found</h3>
          <Link to="/orders" className="btn-primary mt-4 inline-flex">
            Back to Orders
            <ChevronRight className="w-4 h-4 rotate-180 ml-2" />
          </Link>
        </div>
      </div>
    );
  }

  const statusColors = {
    pending: 'bg-amber-100 text-amber-700',
    confirmed: 'bg-blue-100 text-blue-700',
    processing: 'bg-indigo-100 text-indigo-700',
    shipped: 'bg-purple-100 text-purple-700',
    delivered: 'bg-sage-100 text-sage-700',
    cancelled: 'bg-red-100 text-red-700',
  };

  const statusIcons = {
    pending: Clock,
    confirmed: Package,
    processing: Package,
    shipped: Truck,
    delivered: Truck,
    cancelled: Package,
  };

  const StatusIcon = statusIcons[order.orderStatus] || Package;

  return (
    <div className="min-h-screen bg-neutral-50 py-8 lg:py-12">
      <div className="container-premium">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 animate-in">
          <div>
            <h1 className="text-display-sm font-bold text-neutral-950">Order Details</h1>
            <p className="text-body-md text-neutral-500 mt-1">Order #{id.slice(-8).toUpperCase()}</p>
          </div>
          <Link to="/orders" className="btn-secondary w-full sm:w-auto">
            <ChevronRight className="w-4 h-4 rotate-180 mr-2" />
            Back to Orders
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Order Items */}
            <div className="card-elevated">
              <div className="p-6 border-b border-neutral-200">
                <h2 className="text-heading-md font-semibold text-neutral-900">Order Items</h2>
              </div>
              <div className="divide-y divide-neutral-100">
                {order.items.map((item) => {
                  const hasError = imageErrors.has(item._id);
                  return (
                    <div key={item._id} className="p-6 flex items-center gap-4">
                      <div className="w-16 h-16 rounded-premium-lg overflow-hidden bg-neutral-100 flex-shrink-0">
                        <img
                          src={hasError ? FALLBACK_IMAGE : (item.image || FALLBACK_IMAGE)}
                          alt={item.name}
                          onError={() => handleImageError(item._id)}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-neutral-900">{item.name}</h4>
                        <p className="text-body-sm text-neutral-500">Qty: {item.quantity}</p>
                      </div>
                      <span className="font-semibold text-neutral-900">{formatCurrency(item.price)}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="card-elevated p-6">
              <h2 className="text-heading-md font-semibold text-neutral-900 mb-4">Shipping Address</h2>
              <div className="space-y-2 text-body-sm text-neutral-600">
                <p>{order.shippingAddress?.street || 'N/A'}</p>
                <p>{order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.postalCode}</p>
                <p>{order.shippingAddress?.country}</p>
                <p>{order.shippingAddress?.phone}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="card-elevated p-6 sticky top-24 animate-in">
              <h2 className="text-heading-md font-semibold text-neutral-900 mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6 divide-y divide-neutral-200">
                <div className="flex justify-between py-3">
                  <span className="text-body-sm text-neutral-600">Subtotal</span>
                  <span className="font-medium text-neutral-900">{formatCurrency(order.subtotal)}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-body-sm text-neutral-600">Shipping</span>
                  <span className="font-medium text-neutral-900">
                    {order.shippingFee === 0 ? 'Free' : formatCurrency(order.shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-body-md font-semibold text-neutral-900">Total</span>
                  <span className="text-display-sm font-bold text-neutral-950">{formatCurrency(order.totalAmount)}</span>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-neutral-200">
                <div className="flex items-center gap-2 p-3 rounded-premium-lg bg-sage-50">
                  <Shield className="w-5 h-5 text-sage-600" />
                  <div>
                    <p className="text-body-xs font-medium text-sage-700">Secure Checkout</p>
                    <p className="text-body-xs text-sage-600">SSL encrypted payment</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-premium-lg bg-neutral-50">
                  <Truck className="w-5 h-5 text-neutral-500" />
                  <div>
                    <p className="text-body-xs font-medium text-neutral-700">Fast Shipping</p>
                    <p className="text-body-xs text-neutral-500">Free on orders $500+</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-premium-lg bg-neutral-50">
                  <RotateCcw className="w-5 h-5 text-neutral-500" />
                  <div>
                    <p className="text-body-xs font-medium text-neutral-700">Easy Returns</p>
                    <p className="text-body-xs text-neutral-500">30-day return policy</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-bronze-50 rounded-premium-lg">
                <p className="text-body-sm text-bronze-700">
                  <strong>Payment Method:</strong> {order.paymentMethod.toUpperCase()}<br />
                  <strong>Payment Status:</strong> {order.paymentStatus}<br />
                  <strong>Order Status:</strong>{' '}
                  <span className={`px-2 py-1 rounded-full text-caption font-medium ${statusColors[order.orderStatus] || 'bg-neutral-100 text-neutral-700'}`}>
                    <StatusIcon className="w-3 h-3 inline mr-1" />
                    {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
