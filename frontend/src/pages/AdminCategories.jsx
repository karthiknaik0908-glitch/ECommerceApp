import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { categoryAPI } from '../services/api';
import { Trash2, Edit3, Plus, Search } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const res = await categoryAPI.getAll();
      const data = res.data.data.categories;
      setCategories(data);
      setFilteredCategories(data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const filtered = categories.filter((c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.description || '').toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredCategories(filtered);
  }, [searchQuery, categories]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;
    try {
      await categoryAPI.delete(id);
      toast.success('Category deleted');
      setCategories(categories.filter((c) => c._id !== id));
      setFilteredCategories(filteredCategories.filter((c) => c._id !== id));
    } catch (err) {
      toast.error('Failed to delete category');
    }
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
          <h1 className="text-display-sm font-bold text-neutral-950">Category Management</h1>
          <p className="text-body-md text-neutral-500 mt-1">{filteredCategories.length} categories</p>
        </div>
        <Link to="/admin/categories/add" className="btn-primary w-full sm:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </Link>
      </div>

      {/* Search */}
      <div className="mb-6 animate-in" style={{ animationDelay: '100ms' }}>
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="search"
            placeholder="Search categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input pl-11"
          />
        </div>
      </div>

      <div className="card-elevated overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50 border-b border-neutral-200">
              <tr>
                <th className="px-6 py-4 text-left text-caption font-semibold text-neutral-500">Name</th>
                <th className="px-6 py-4 text-left text-caption font-semibold text-neutral-500">Description</th>
                <th className="px-6 py-4 text-left text-caption font-semibold text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filteredCategories.map((c) => (
                <tr key={c._id} className="hover:bg-neutral-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-body-sm font-medium text-neutral-900">{c.name}</p>
                  </td>
                  <td className="px-6 py-4 text-body-sm text-neutral-600 max-w-md truncate">{c.description || '-'}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/admin/categories/${c._id}`}
                        className="btn-ghost p-2"
                        aria-label="Edit category"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => handleDelete(c._id)}
                        className="btn-ghost p-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                        aria-label="Delete category"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredCategories.length === 0 && (
          <div className="p-12 text-center">
            <Search className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
            <p className="text-body-md text-neutral-500">No categories found</p>
            <p className="text-body-sm text-neutral-400 mt-1">Try adjusting your search</p>
          </div>
        )}
      </div>
    </div>
  );
}
