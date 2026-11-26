import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import { formatCurrency, formatDate } from '../utils/helpers';
import { User, Mail, Phone, Settings, CreditCard, Package, LogOut, ChevronRight, Shield, Truck, RotateCcw } from 'lucide-react';

export default function Profile() {
  const { user, logout, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    });
    setEditing(false);
    setError('');
    setSuccess('');
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const res = await authAPI.updateProfile(formData);
      updateUser(res.data?.data?.user || res.data?.data);
      setEditing(false);
      setSuccess('Profile updated successfully');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 py-8 lg:py-12">
      <div className="container-premium">
        {/* Header */}
        <div className="mb-8 animate-in">
          <h1 className="text-display-sm font-bold text-neutral-950 tracking-tight">My Account</h1>
          <p className="text-body-md text-neutral-500 mt-1">Manage your profile, orders, and settings</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="card-elevated p-6 sticky top-24 animate-in">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="text-indigo-700 font-bold text-heading-lg">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-body-lg font-semibold text-neutral-900 truncate">{user?.name}</h2>
                  <p className="text-body-sm text-neutral-500 truncate">{user?.email}</p>
                </div>
              </div>

              <span className={`badge ${user?.role === 'admin' ? 'badge-bronze' : 'badge-primary'} mb-6 inline-block`}>
                {user?.role}
              </span>

              <nav className="space-y-1" aria-label="Account navigation">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-premium-lg text-body-sm font-medium transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-neutral-900 text-white'
                        : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                ))}
              </nav>

              <div className="mt-6 pt-6 border-t border-neutral-200">
                <button
                  onClick={logout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-premium-lg bg-red-50 text-red-600 hover:bg-red-100 text-body-sm font-medium transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  Logout
                </button>
              </div>
            </div>
          </aside>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === 'profile' && (
              <div className="animate-in">
                {/* Profile Header Card */}
                <div className="card-elevated p-6 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                      <span className="text-indigo-700 font-bold text-display-sm">
                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                      </span>
                    </div>
                    <div>
                      <h2 className="text-heading-lg font-bold text-neutral-900">{user?.name}</h2>
                      <p className="text-body-md text-neutral-500">{user?.email}</p>
                      <span className={`badge ${user?.role === 'admin' ? 'badge-bronze' : 'badge-primary'} mt-2 inline-block`}>
                        {user?.role}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Profile Form */}
                <div className="card-elevated p-6">
                  {!editing ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div className="sm:col-span-2 p-4 bg-neutral-50 rounded-premium-lg">
                          <p className="text-caption text-neutral-400 mb-1">Full Name</p>
                          <p className="text-body-md font-medium text-neutral-900">{formData.name || 'Not provided'}</p>
                        </div>
                        <div className="sm:col-span-2 p-4 bg-neutral-50 rounded-premium-lg">
                          <p className="text-caption text-neutral-400 mb-1">Email Address</p>
                          <p className="text-body-md font-medium text-neutral-900">{formData.email}</p>
                        </div>
                        <div className="p-4 bg-neutral-50 rounded-premium-lg">
                          <p className="text-caption text-neutral-400 mb-1">Phone Number</p>
                          <p className="text-body-md font-medium text-neutral-900">{formData.phone || 'Not provided'}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setEditing(true)}
                        className="btn-ghost flex items-center gap-2"
                      >
                        <Settings className="w-4 h-4" />
                        Edit Profile
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleUpdate} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="label">Full Name</label>
                          <input
                            id="name"
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="input"
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="label">Email Address</label>
                          <input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="input"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="phone" className="label">Phone Number</label>
                        <input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="input"
                        />
                      </div>
                      {error && <p className="text-body-sm text-red-500">{error}</p>}
                      {success && <p className="text-body-sm text-sage-600">{success}</p>}
                      <div className="flex gap-3 pt-4">
                        <button type="submit" className="btn-primary flex-1">
                          Save Changes
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditing(false);
                            setError('');
                            setSuccess('');
                          }}
                          className="btn-secondary flex-1"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="animate-in">
                <div className="card-elevated overflow-hidden">
                  <div className="p-6 border-b border-neutral-200">
                    <h2 className="text-heading-md font-semibold text-neutral-900">Order History</h2>
                  </div>
                  <div className="p-6">
                    <p className="text-body-md text-neutral-500 text-center py-12">
                      Order history functionality would be displayed here.
                      <a href="/orders" className="text-bronze-600 hover:text-bronze-700 font-medium ml-2">
                        View Orders
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="animate-in space-y-6">
                <div className="card-elevated p-6">
                  <h2 className="text-heading-md font-semibold text-neutral-900 mb-6">Account Settings</h2>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-premium-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-premium-lg bg-indigo-100 flex items-center justify-center">
                          <Shield className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                          <p className="font-medium text-neutral-900">Security</p>
                          <p className="text-body-sm text-neutral-500">Manage password and two-factor authentication</p>
                        </div>
                      </div>
                      <button className="btn-ghost">Manage</button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-premium-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-premium-lg bg-bronze-100 flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-bronze-600" />
                        </div>
                        <div>
                          <p className="font-medium text-neutral-900">Payment Methods</p>
                          <p className="text-body-sm text-neutral-500">Manage saved payment methods</p>
                        </div>
                      </div>
                      <button className="btn-ghost">Manage</button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-premium-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-premium-lg bg-sage-100 flex items-center justify-center">
                          <Truck className="w-5 h-5 text-sage-600" />
                        </div>
                        <div>
                          <p className="font-medium text-neutral-900">Shipping Addresses</p>
                          <p className="text-body-sm text-neutral-500">Manage saved delivery addresses</p>
                        </div>
                      </div>
                      <button className="btn-ghost">Manage</button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-premium-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-premium-lg bg-amber-100 flex items-center justify-center">
                          <Settings className="w-5 h-5 text-amber-600" />
                        </div>
                        <div>
                          <p className="font-medium text-neutral-900">Notifications</p>
                          <p className="text-body-sm text-neutral-500">Email and push notification preferences</p>
                        </div>
                      </div>
                      <button className="btn-ghost">Manage</button>
                    </div>
                  </div>
                </div>

                <div className="card-elevated p-6 border border-red-200 bg-red-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-red-700">Danger Zone</h3>
                      <p className="text-body-sm text-red-600 mt-1">Irreversible actions</p>
                    </div>
                    <button className="btn-danger">Delete Account</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
