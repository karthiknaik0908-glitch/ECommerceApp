import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { categoryAPI } from '../services/api';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { Save, ArrowLeft, ChevronLeft } from 'lucide-react';

export default function AdminEditCategory() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: '',
    isActive: true,
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    categoryAPI.getAll().then((res) => {
      const cat = res.data.data.categories.find((c) => c._id === id);
      if (cat) setFormData({ 
        name: cat.name, 
        description: cat.description || '', 
        image: cat.image || '',
        isActive: cat.isActive !== false,
      });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...formData,
        image: formData.image || '',
      };
      await categoryAPI.update(id, payload);
      toast.success('Category updated');
      navigate('/admin/categories');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update category');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-bronze-600" /></div>;

  return (
    <div className="animate-in">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/admin/categories" className="btn-ghost p-2" aria-label="Back">
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-display-sm font-bold text-neutral-950">Edit Category</h1>
          <p className="text-body-md text-neutral-500 mt-1">Update category information</p>
        </div>
      </div>

      <div className="max-w-2xl">
        <form onSubmit={handleSubmit} className="card-elevated p-6 space-y-6">
          <div>
            <h2 className="text-heading-md font-semibold text-neutral-900 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-bronze-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
              Category Details
            </h2>
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="label">Category Name *</label>
                <input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input"
                />
              </div>
              <div>
                <label htmlFor="description" className="label">Description</label>
                <textarea
                  id="description"
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input"
                />
              </div>
              <div>
                <label htmlFor="image" className="label">Image URL</label>
                <input
                  id="image"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="input"
                />
                <p className="form-hint">Optional: Category banner/image URL</p>
              </div>
            </div>
          </div>

          <div className="border-t border-neutral-200 pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-neutral-900">Category Status</p>
                <p className="text-body-sm text-neutral-500">Active categories are visible to customers</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-bronze-600"></div>
              </label>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-neutral-200">
            <Link to="/admin/categories" className="btn-secondary flex-1 sm:w-auto justify-center">
              <ChevronLeft className="w-4 h-4 mr-2" />
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1 sm:w-auto justify-center"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                  Updating...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Update Category
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
