import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../services/api';
import { formatCurrency } from '../utils/helpers';
import { Trash2, Edit3, Plus, Search, Filter } from 'lucide-react';
import toast from 'react-hot-toast';

const FALLBACK_IMAGE = 'https://via.placeholder.com/60x60?text=Product';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [imageErrors, setImageErrors] = useState(new Set());

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await productAPI.getAll({ limit: 100 });
      const data = res.data.data.products;
      setProducts(data);
      setFilteredProducts(data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const q = searchQuery.toLowerCase();
    const filtered = products.filter((p) =>
      (p.name || '').toLowerCase().includes(q) ||
      (p.brand || '').toLowerCase().includes(q) ||
      (p.category?.name || (typeof p.category === 'string' ? p.category : '')).toLowerCase().includes(q)
    );
    setFilteredProducts(filtered);
  }, [searchQuery, products]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await productAPI.delete(id);
      toast.success('Product deleted');
      setProducts(products.filter((p) => p._id !== id));
      setFilteredProducts(filteredProducts.filter((p) => p._id !== id));
    } catch (err) {
      toast.error('Failed to delete product');
    }
  };

  const handleImageError = (productId) => {
    setImageErrors(prev => new Set([...prev, productId]));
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
          <h1 className="text-display-sm font-bold text-neutral-950">Product Management</h1>
          <p className="text-body-md text-neutral-500 mt-1">{filteredProducts.length} products</p>
        </div>
        <Link to="/admin/products/add" className="btn-primary w-full sm:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Link>
      </div>

      {/* Search */}
      <div className="mb-6 animate-in" style={{ animationDelay: '100ms' }}>
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="search"
            placeholder="Search products..."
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
                <th className="px-6 py-4 text-left text-caption font-semibold text-neutral-500">Product</th>
                <th className="px-6 py-4 text-left text-caption font-semibold text-neutral-500">Category</th>
                <th className="px-6 py-4 text-left text-caption font-semibold text-neutral-500">Price</th>
                <th className="px-6 py-4 text-left text-caption font-semibold text-neutral-500">Stock</th>
                <th className="px-6 py-4 text-left text-caption font-semibold text-neutral-500">Status</th>
                <th className="px-6 py-4 text-left text-caption font-semibold text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filteredProducts.map((p) => {
                const hasError = imageErrors.has(p._id);
                return (
                  <tr key={p._id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-premium-lg overflow-hidden bg-neutral-100 flex-shrink-0">
                          <img
                            src={hasError ? FALLBACK_IMAGE : (p.images?.[0] || FALLBACK_IMAGE)}
                            alt={p.name}
                            onError={() => handleImageError(p._id)}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <Link
                            to={`/admin/products/${p._id}`}
                            className="text-body-sm font-medium text-neutral-900 hover:text-bronze-600 truncate block"
                          >
                            {p.name}
                          </Link>
                          <p className="text-body-xs text-neutral-500">{p.brand}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-body-sm text-neutral-600">{p.category?.name || p.category}</td>
                    <td className="px-6 py-4 text-body-sm font-medium text-neutral-900">{formatCurrency(p.discountPrice || p.price)}</td>
                    <td className="px-6 py-4">
                      <span className={`badge ${p.stock === 0 ? 'badge-danger' : p.stock < 10 ? 'badge-warning' : 'badge-success'}`}>
                        {p.stock === 0 ? 'Out of Stock' : p.stock < 10 ? `Low: ${p.stock}` : p.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`badge ${p.isActive ? 'badge-success' : 'badge-danger'}`}>
                        {p.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/admin/products/${p._id}`}
                          className="btn-ghost p-2"
                          aria-label="Edit product"
                        >
                          <Edit3 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(p._id)}
                          className="btn-ghost p-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                          aria-label="Delete product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 && (
          <div className="p-12 text-center">
            <Search className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
            <p className="text-body-md text-neutral-500">No products found</p>
            <p className="text-body-sm text-neutral-400 mt-1">Try adjusting your search</p>
          </div>
        )}
      </div>
    </div>
  );
}
