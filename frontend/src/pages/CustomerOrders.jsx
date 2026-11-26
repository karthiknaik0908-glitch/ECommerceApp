import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../services/api';
import { formatCurrency, formatDate } from '../utils/helpers';
import { Link } from 'react-router-dom';
import { Package, Clock, Truck, ChevronRight } from 'lucide-react';

export default function CustomerOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const res = await orderAPI.getMyOrders();
        setOrders(res.data.data.orders);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, []);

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

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-bronze-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-8 lg:py-12">
      <div className="container-premium">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 animate-in">
          <div>
            <h1 className="text-display-sm font-bold text-neutral-950">My Orders</h1>
            <p className="text-body-md text-neutral-500 mt-1">Track and manage your orders</p>
          </div>
          <Link to="/products" className="btn-secondary w-full sm:w-auto">
            <ChevronRight className="w-4 h-4 rotate-180 mr-2" />
            Continue Shopping
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="card-elevated p-12 text-center animate-in">
            <Package className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
            <h3 className="text-heading-md font-semibold text-neutral-900 mb-2">No orders yet</h3>
            <p className="text-body-md text-neutral-500 mb-6">You haven't placed any orders yet.</p>
            <Link to="/products" className="btn-primary inline-flex">
              Start Shopping
              <ChevronRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        ) : (
          <div className="card-elevated overflow-hidden animate-in">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-50 border-b border-neutral-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-caption font-semibold text-neutral-500">Order ID</th>
                    <th className="px-6 py-4 text-left text-caption font-semibold text-neutral-500">Date</th>
                    <th className="px-6 py-4 text-left text-caption font-semibold text-neutral-500">Items</th>
                    <th className="px-6 py-4 text-left text-caption font-semibold text-neutral-500">Total</th>
                    <th className="px-6 py-4 text-left text-caption font-semibold text-neutral-500">Status</th>
                    <th className="px-6 py-4 text-left text-caption font-semibold text-neutral-500">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {orders.map((order) => {
                    const StatusIcon = statusIcons[order.orderStatus] || Package;
                    return (
                      <tr key={order._id} className="hover:bg-neutral-50 transition-colors">
                        <td className="px-6 py-4">
                          <span className="text-body-sm font-medium text-neutral-900 font-mono">#{order._id.slice(-8).toUpperCase()}</span>
                        </td>
                        <td className="px-6 py-4 text-body-sm text-neutral-500">{formatDate(order.createdAt)}</td>
                        <td className="px-6 py-4 text-body-sm text-neutral-500">
                          {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                        </td>
                        <td className="px-6 py-4 text-body-sm font-semibold text-neutral-900">
                          {formatCurrency(order.totalAmount)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <StatusIcon className="w-4 h-4" />
                            <span className={`px-3 py-1 rounded-full text-caption font-medium ${statusColors[order.orderStatus] || 'bg-neutral-100 text-neutral-700'}`}>
                              {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <Link
                            to={`/orders/${order._id}`}
                            className="text-body-sm font-medium text-bronze-600 hover:text-bronze-700 flex items-center gap-1"
                          >
                            View Details
                            <ChevronRight className="w-4 h-4" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
