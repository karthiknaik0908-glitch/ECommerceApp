import React, { useEffect, useState } from 'react';
import { adminAPI } from '../services/api';
import { formatCurrency } from '../utils/helpers';
import { Package, Users, ShoppingCart, DollarSign, Clock, CheckCircle, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const statCards = [
  { name: 'Total Products', value: 'totalProducts', icon: Package, color: 'bg-indigo-100 text-indigo-600', href: '/admin/products' },
  { name: 'Total Users', value: 'totalUsers', icon: Users, color: 'bg-bronze-100 text-bronze-600', href: '/admin/users' },
  { name: 'Total Orders', value: 'totalOrders', icon: ShoppingCart, color: 'bg-sage-100 text-sage-600', href: '/admin/orders' },
  { name: 'Total Revenue', value: 'totalRevenue', icon: DollarSign, color: 'bg-amber-100 text-amber-600', formatter: formatCurrency, href: '/admin/orders' },
];

const quickStats = [
  { label: 'Pending Orders', key: 'pendingOrders', icon: Clock, color: 'text-amber-600' },
  { label: 'Completed Orders', key: 'completedOrders', icon: CheckCircle, color: 'text-sage-600' },
  { label: 'Low Stock Products', key: 'lowStockProducts', icon: AlertTriangle, color: 'text-red-600' },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await adminAPI.getStats();
        setStats(res.data.data.stats);
        setRecentOrders(res.data.data.recentOrders);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-bronze-600" />
      </div>
    );
  }

  return (
    <div className="animate-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-display-sm font-bold text-neutral-950">Dashboard Overview</h1>
          <p className="text-body-md text-neutral-500 mt-1">Monitor your store performance</p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/products/add" className="btn-primary">
            <Package className="w-4 h-4 mr-2" />
            Add Product
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <Link
            key={stat.value}
            to={stat.href}
            className="card-elevated p-6 hover:shadow-premium-md transition-shadow duration-300 group animate-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-caption text-neutral-500 mb-2">{stat.name}</p>
                <p className="text-display-sm font-bold text-neutral-950">
                  {stat.formatter ? stat.formatter(stats?.[stat.value] ?? 0) : (stats?.[stat.value] ?? 0)}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-premium-xl ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Stats & Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card-elevated p-6">
          <h3 className="text-heading-md font-semibold text-neutral-900 mb-4">Quick Stats</h3>
          <div className="space-y-4">
            {quickStats.map((stat) => (
              <div key={stat.key} className="flex items-center justify-between py-3 border-b border-neutral-100 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-premium-lg bg-neutral-100 flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <span className="text-body-sm text-neutral-600">{stat.label}</span>
                </div>
                <span className="text-heading-sm font-bold text-neutral-950">{stats?.[stat.key] ?? 0}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-elevated p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-heading-md font-semibold text-neutral-900">Recent Orders</h3>
            <Link to="/admin/orders" className="text-body-sm font-medium text-bronze-600 hover:text-bronze-700 flex items-center gap-1">
              View All
              <TrendingUp className="w-4 h-4" />
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingCart className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
              <p className="text-body-md text-neutral-500">No recent orders</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentOrders.slice(0, 5).map((o) => (
                <Link
                  key={o._id}
                  to={`/admin/orders`}
                  className="flex items-center justify-between p-4 bg-neutral-50 rounded-premium-lg hover:bg-neutral-100 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-premium-lg bg-indigo-100 flex items-center justify-center">
                      <ShoppingCart className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-body-sm font-medium text-neutral-900">#{o._id.slice(-8).toUpperCase()}</p>
                      <p className="text-body-xs text-neutral-500">{o.user?.name || 'Unknown'}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-body-sm font-semibold text-neutral-900">{formatCurrency(o.totalAmount)}</p>
                    <span className={`text-caption font-medium px-2 py-1 rounded-full ${
                      o.orderStatus === 'delivered' ? 'bg-sage-100 text-sage-700' :
                      o.orderStatus === 'pending' ? 'bg-amber-100 text-amber-700' :
                      'bg-neutral-100 text-neutral-700'
                    }`}>
                      {o.orderStatus.charAt(0).toUpperCase() + o.orderStatus.slice(1)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
