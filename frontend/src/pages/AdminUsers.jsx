import React, { useEffect, useState } from 'react';
import { adminAPI } from '../services/api';
import { formatDate } from '../utils/helpers';
import { Search, ChevronDown, ChevronUp, Shield, Mail, User, MoreVertical } from 'lucide-react';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await adminAPI.getUsers();
      setUsers(res.data.data.users);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, isActive) => {
    try {
      await adminAPI.updateUserStatus(id, isActive);
      setUsers(users.map((u) => (u._id === id ? { ...u, isActive } : u)));
    } catch (err) {
      console.error(err);
    }
  };

  const handleRoleChange = async (id, role) => {
    try {
      await adminAPI.updateUserRole(id, role);
      setUsers(users.map((u) => (u._id === id ? { ...u, role } : u)));
    } catch (err) {
      console.error(err);
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = !roleFilter || u.role === roleFilter;
    const matchesStatus = !statusFilter || (statusFilter === 'active' ? u.isActive : !u.isActive);
    return matchesSearch && matchesRole && matchesStatus;
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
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
          <h1 className="text-display-sm font-bold text-neutral-950">User Management</h1>
          <p className="text-body-md text-neutral-500 mt-1">{filteredUsers.length} users</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6 animate-in" style={{ animationDelay: '100ms' }}>
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="search"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input pl-11"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="input w-full sm:w-40"
        >
          <option value="">All Roles</option>
          <option value="customer">Customer</option>
          <option value="admin">Admin</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input w-full sm:w-40"
        >
          <option value="">All Statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="card-elevated overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50 border-b border-neutral-200">
              <tr>
                {['Name', 'Email', 'Role', 'Status', 'Registered', 'Actions'].map((header, index) => (
                  <th
                    key={header}
                    className="px-6 py-4 text-left text-caption font-semibold text-neutral-500 cursor-pointer hover:bg-neutral-100"
                    onClick={() => handleSort(['name', 'email', 'role', 'isActive', 'createdAt'][index])}
                  >
                    <div className="flex items-center gap-1">
                      {header}
                      {sortConfig.key === ['name', 'email', 'role', 'isActive', 'createdAt'][index] && (
                        sortConfig.direction === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {sortedUsers.map((u) => (
                <tr key={u._id} className="hover:bg-neutral-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                        <span className="text-indigo-700 font-semibold text-body-sm">
                          {u.name?.charAt(0).toUpperCase() || 'U'}
                        </span>
                      </div>
                      <div>
                        <p className="text-body-sm font-medium text-neutral-900">{u.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-body-sm text-neutral-600">{u.email}</td>
                  <td className="px-6 py-4">
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u._id, e.target.value)}
                      className={`px-3 py-1.5 rounded-premium-lg text-body-xs font-medium border-0 bg-transparent appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                        u.role === 'admin' ? 'bg-bronze-100 text-bronze-700' : 'bg-indigo-100 text-indigo-700'
                      }`}
                      disabled={u._id === 'admin-protected'}
                    >
                      <option value="customer">Customer</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1.5 rounded-full text-caption font-medium ${u.isActive ? 'bg-sage-100 text-sage-700' : 'bg-red-100 text-red-700'}`}>
                      {u.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-body-sm text-neutral-500">{formatDate(u.createdAt)}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleStatusChange(u._id, !u.isActive)}
                      className={`btn-ghost p-2 ${u.isActive ? 'text-amber-600 hover:text-amber-700 hover:bg-amber-50' : 'text-sage-600 hover:text-sage-700 hover:bg-sage-50'}`}
                      aria-label={u.isActive ? 'Deactivate user' : 'Activate user'}
                    >
                      {u.isActive ? (
                        <User className="w-4 h-4" />
                      ) : (
                        <Shield className="w-4 h-4" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {sortedUsers.length === 0 && (
          <div className="p-12 text-center">
            <Search className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
            <p className="text-body-md text-neutral-500">No users found</p>
            <p className="text-body-sm text-neutral-400 mt-1">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
