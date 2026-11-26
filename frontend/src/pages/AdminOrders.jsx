import React, { useEffect, useState } from 'react';
import { adminAPI } from '../services/api';
import { formatCurrency, formatDate } from '../utils/helpers';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';

const statusColors = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-blue-100 text-blue-700',
  processing: 'bg-indigo-100 text-indigo-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-sage-100 text-sage-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const res = await adminAPI.getOrders();
      setOrders(res.data.data.orders);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await adminAPI.updateOrderStatus(id, newStatus);
      setOrders(orders.map((o) => (o._id === id ? { ...o, orderStatus: newStatus } : o)));
    } catch (err) {
      console.error(err);
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchesSearch = o._id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (o.user?.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (o.user?.email || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !statusFilter || o.orderStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const sortedOrders = [...filteredOrders].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
    if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-bronze-600" />
      </div>
    );
  }

  return (
    <div className="animate-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-display-sm font-bold text-neutral-950">Order Management</h1>
          <p className="text-body-md text-neutral-500 mt-1">{filteredOrders.length} orders</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6 animate-in" style={{ animationDelay: '100ms' }}>
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="search"
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input pl-11"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input w-full sm:w-48"
        >
          <option value="">All Statuses</option>
          {Object.keys(statusColors).map((s) => (
            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>

      <div className="card-elevated overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50 border-b border-neutral-200">
              <tr>
                {['Order ID', 'Customer', 'Date', 'Total', 'Status', 'Payment', 'Actions'].map((header, index) => (
                  <th
                    key={header}
                    className="px-6 py-4 text-left text-caption font-semibold text-neutral-500 cursor-pointer hover:bg-neutral-100"
                    onClick={() => handleSort(['_id', 'user.name', 'createdAt', 'totalAmount', 'orderStatus', 'paymentMethod'][index] || '_id')}
                  >
                    <div className="flex items-center gap-1">
                      {header}
                      {sortConfig.key === ['_id', 'user.name', 'createdAt', 'totalAmount', 'orderStatus', 'paymentMethod'][index] && (
                        sortConfig.direction === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {sortedOrders.map((o) => (
                <tr key={o._id} className="hover:bg-neutral-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-body-sm font-medium text-neutral-900 font-mono">#{o._id.slice(-8).toUpperCase()}</p>
                  </td>
                  <td className="px-6 py-4 text-body-sm text-neutral-600">{o.user?.name || 'Unknown'}</td>
                  <td className="px-6 py-4 text-body-sm text-neutral-500">{formatDate(o.createdAt)}</td>
                  <td className="px-6 py-4 text-body-sm font-medium text-neutral-900">{formatCurrency(o.totalAmount)}</td>
                  <td className="px-6 py-4">
                    <select
                      value={o.orderStatus}
                      onChange={(e) => handleStatusChange(o._id, e.target.value)}
                      className={`px-3 py-1.5 rounded-premium-lg text-body-xs font-medium border-0 bg-transparent appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 ${statusColors[o.orderStatus]}`}
                    >
                      {Object.keys(statusColors).map((s) => (
                        <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-6 py-4 text-body-sm text-neutral-600">{o.paymentMethod}</td>
                  <td className="px-6 py-4">
                    <button className="btn-ghost p-2 text-neutral-500 hover:text-neutral-700" aria-label="View order details">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {sortedOrders.length === 0 && (
          <div className="p-12 text-center">
            <Search className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
            <p className="text-body-md text-neutral-500">No orders found</p>
            <p className="text-body-sm text-neutral-400 mt-1">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
