import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productAPI, categoryAPI } from '../services/api';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { Plus, ArrowLeft, Save, ChevronLeft } from 'lucide-react';

export default function AdminAddProduct() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    brand: '',
    price: '',
    discountPrice: '',
    images: '',
    stock: '',
    SKU: '',
    specifications: {},
    isActive: true,
  });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [specKeys, setSpecKeys] = useState(['']);
  const [specValues, setSpecValues] = useState(['']);
  const navigate = useNavigate();

  useEffect(() => {
    categoryAPI.getAll().then((res) => setCategories(res.data.data.categories));
  }, []);

  const addSpecField = () => {
    setSpecKeys([...specKeys, '']);
    setSpecValues([...specValues, '']);
  };

  const removeSpecField = (index) => {
    setSpecKeys(specKeys.filter((_, i) => i !== index));
    setSpecValues(specValues.filter((_, i) => i !== index));
  };

  const handleSpecKeyChange = (index, value) => {
    const newKeys = [...specKeys];
    newKeys[index] = value;
    setSpecKeys(newKeys);
  };

  const handleSpecValueChange = (index, value) => {
    const newValues = [...specValues];
    newValues[index] = value;
    setSpecValues(newValues);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const specifications = {};
      specKeys.forEach((key, index) => {
        if (key && specValues[index]) {
          specifications[key] = specValues[index];
        }
      });

      const payload = {
        ...formData,
        price: Number(formData.price),
        discountPrice: formData.discountPrice ? Number(formData.discountPrice) : null,
        stock: Number(formData.stock),
        images: formData.images ? [formData.images] : [],
        specifications,
      };
      await productAPI.create(payload);
      toast.success('Product created');
      navigate('/admin/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/admin/products" className="btn-ghost p-2" aria-label="Back">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-display-sm font-bold text-neutral-950">Add Product</h1>
          <p className="text-body-md text-neutral-500 mt-1">Create a new product listing</p>
        </div>
      </div>

      <div className="max-w-3xl">
        <form onSubmit={handleSubmit} className="card-elevated p-6 space-y-6">
          {/* Basic Info */}
          <div className="border-b border-neutral-200 pb-6">
            <h2 className="text-heading-md font-semibold text-neutral-900 mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-bronze-600" />
              Basic Information
            </h2>
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="label">Product Name *</label>
                <input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input"
                  placeholder="Enter product name"
                />
              </div>
              <div>
                <label htmlFor="description" className="label">Description *</label>
                <textarea
                  id="description"
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input"
                  placeholder="Enter product description"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="category" className="label">Category *</label>
                  <select
                    id="category"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="input"
                  >
                    <option value="">Select category</option>
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="brand" className="label">Brand *</label>
                  <input
                    id="brand"
                    required
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="input"
                    placeholder="Enter brand name"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="SKU" className="label">SKU</label>
                <input
                  id="SKU"
                  value={formData.SKU}
                  onChange={(e) => setFormData({ ...formData, SKU: e.target.value })}
                  className="input"
                  placeholder="Optional: Stock Keeping Unit"
                />
              </div>
            </div>
          </div>

          {/* Pricing & Inventory */}
          <div className="border-b border-neutral-200 py-6">
            <h2 className="text-heading-md font-semibold text-neutral-900 mb-4 flex items-center gap-2">
              <Save className="w-5 h-5 text-bronze-600" />
              Pricing & Inventory
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <div>
                <label htmlFor="price" className="label">Price *</label>
                <input
                  id="price"
                  required
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="input"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label htmlFor="discountPrice" className="label">Discount Price</label>
                <input
                  id="discountPrice"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.discountPrice}
                  onChange={(e) => setFormData({ ...formData, discountPrice: e.target.value })}
                  className="input"
                  placeholder="Optional: Sale price"
                />
              </div>
              <div>
                <label htmlFor="stock" className="label">Stock Quantity *</label>
                <input
                  id="stock"
                  required
                  type="number"
                  min="0"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  className="input"
                  placeholder="0"
                />
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="border-b border-neutral-200 py-6">
            <h2 className="text-heading-md font-semibold text-neutral-900 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-bronze-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              Images
            </h2>
            <div>
              <label htmlFor="images" className="label">Primary Image URL *</label>
              <input
                id="images"
                value={formData.images}
                onChange={(e) => setFormData({ ...formData, images: e.target.value })}
                className="input"
                placeholder="https://example.com/image.jpg"
              />
              <p className="form-hint">Enter a direct image URL. Additional images can be added after creation.</p>
            </div>
          </div>

          {/* Specifications */}
          <div className="py-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-heading-md font-semibold text-neutral-900 flex items-center gap-2">
                <svg className="w-5 h-5 text-bronze-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                Specifications
              </h2>
              <button type="button" onClick={addSpecField} className="btn-ghost text-body-sm">
                <Plus className="w-4 h-4 mr-1" />
                Add Specification
              </button>
            </div>
            <div className="space-y-3">
              {specKeys.map((_, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex-1">
                    <label className="label">Key</label>
                    <input
                      value={specKeys[index]}
                      onChange={(e) => handleSpecKeyChange(index, e.target.value)}
                      className="input"
                      placeholder="e.g., Color, Material, Size"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="label">Value</label>
                    <input
                      value={specValues[index]}
                      onChange={(e) => handleSpecValueChange(index, e.target.value)}
                      className="input"
                      placeholder="e.g., Red, Cotton, Large"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeSpecField(index)}
                    className="btn-ghost p-2 text-red-600 hover:text-red-700 hover:bg-red-50 self-end mb-5"
                    aria-label="Remove specification"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Status */}
          <div className="border-t border-neutral-200 pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-neutral-900">Product Status</p>
                <p className="text-body-sm text-neutral-500">Active products are visible to customers</p>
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

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-neutral-200">
            <Link to="/admin/products" className="btn-secondary flex-1 sm:w-auto justify-center">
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
                  Creating...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Create Product
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
