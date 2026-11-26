import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Menu, X, ShoppingCart, Search, User, ChevronDown } from 'lucide-react';

const FALLBACK_IMAGE = 'https://via.placeholder.com/40x40?text=Product';

export default function Navbar() {
  const { user, logout, loading: authLoading } = useAuth();
  const { itemCount } = useCart();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const userMenuRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchOpen(false);
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  const isActive = (path) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-200 transition-all duration-300">
      <div className="container-premium">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="ECommerceApp Home">
            <div className="w-9 h-9 bg-neutral-900 rounded-premium flex items-center justify-center">
              <span className="text-white font-bold text-heading-sm tracking-tight">E</span>
            </div>
            <span className="text-heading-lg font-bold text-neutral-950 tracking-tight hidden sm:block">
              ECommerceApp
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex lg:items-center lg:gap-1 lg:flex-1 lg:justify-center" aria-label="Main navigation">
            <Link
              to="/"
              className={`px-4 py-2.5 text-body-sm font-medium rounded-premium transition-all duration-200 ${
                isActive('/') ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
              }`}
            >
              Home
            </Link>
            <Link
              to="/products"
              className={`px-4 py-2.5 text-body-sm font-medium rounded-premium transition-all duration-200 ${
                isActive('/products') ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
              }`}
            >
              Shop
            </Link>
            <Link
              to="/products"
              className={`px-4 py-2.5 text-body-sm font-medium rounded-premium transition-all duration-200 ${
                isActive('/products') ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
              }`}
            >
              Categories
            </Link>
          </nav>

          {/* Search, Cart, User Actions */}
          <div className="flex items-center gap-2 lg:gap-3">
            {/* Search - Desktop */}
            <div className="hidden lg:block relative" ref={searchRef}>
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchOpen(true)}
                  onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
                  placeholder="Search products..."
                  className="w-64 lg:w-72 pl-11 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-premium-lg text-body-sm text-neutral-900 placeholder:text-neutral-400
                             focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20
                             transition-all duration-200"
                  aria-label="Search products"
                />
              </form>
            </div>

            {/* Search - Mobile */}
            <button
              className="lg:hidden btn-ghost p-2"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
              aria-expanded={searchOpen}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart */}
            <Link to="/cart" className="relative btn-ghost p-2 lg:p-2.5" aria-label={`Shopping cart${itemCount > 0 ? ` with ${itemCount} items` : ''}`}>
              <ShoppingCart className="w-5 h-5 lg:w-6 lg:h-6 text-neutral-700" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 lg:-top-1.5 lg:-right-1.5 flex h-5 w-5 lg:h-5.5 lg:w-5.5 items-center justify-center bg-bronze-600 text-white text-xs font-semibold rounded-full">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>

            {/* User Menu / Auth */}
            {authLoading ? (
              <div className="w-10 h-10 rounded-full bg-neutral-200 animate-pulse" />
            ) : user ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-premium-lg hover:bg-neutral-100 transition-colors"
                  aria-label="User menu"
                  aria-expanded={userMenuOpen}
                  aria-haspopup="true"
                >
                  <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center">
                    <span className="text-indigo-700 font-semibold text-body-md">
                      {user.name?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  </div>
                  <span className="hidden lg:block text-body-sm font-medium text-neutral-700">{user.name}</span>
                  <ChevronDown className="w-4 h-4 text-neutral-400 lg:hidden" />
                </button>

                {userMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} aria-hidden="true" />
                    <div className="dropdown dropdown-open animate-in">
                      <div className="px-4 py-3 border-b border-neutral-100">
                        <p className="text-body-sm font-medium text-neutral-900">{user.name}</p>
                        <p className="text-body-xs text-neutral-500 truncate">{user.email}</p>
                        <span className={`badge ${user.role === 'admin' ? 'badge-bronze' : 'badge-primary'} mt-1.5`}>
                          {user.role}
                        </span>
                      </div>
                      <Link
                        to="/profile"
                        className="dropdown-item"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <User className="w-4 h-4" />
                        My Profile
                      </Link>
                      <Link
                        to="/orders"
                        className="dropdown-item"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <ShoppingCart className="w-4 h-4" />
                        My Orders
                      </Link>
                      {user.role === 'admin' && (
                        <Link
                          to="/admin"
                          className="dropdown-item"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                          Admin Dashboard
                        </Link>
                      )}
                      <hr className="my-2 border-neutral-100" />
                      <button
                        onClick={logout}
                        className="dropdown-item text-red-600 hover:bg-red-50"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                        Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="hidden lg:block btn-ghost px-4 py-2 text-body-sm">
                  Sign In
                </Link>
                <Link to="/register" className="btn-primary px-5 py-2.5 text-body-sm">
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden btn-ghost p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        {searchOpen && (
          <div className="lg:hidden animate-slide-down border-t border-neutral-100 py-4">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-11 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-premium-lg text-body-md text-neutral-900 placeholder:text-neutral-400
                           focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                autoFocus
                aria-label="Search products"
              />
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden animate-slide-down border-t border-neutral-100 py-4">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              <Link
                to="/"
                className="px-1 py-3 text-body-md font-medium text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50 rounded-premium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/products"
                className="px-1 py-3 text-body-md font-medium text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50 rounded-premium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                to="/products"
                className="px-1 py-3 text-body-md font-medium text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50 rounded-premium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Categories
              </Link>
              <Link
                to="/cart"
                className="px-1 py-3 text-body-md font-medium text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50 rounded-premium flex items-center gap-3"
                onClick={() => setMobileMenuOpen(false)}
              >
                <ShoppingCart className="w-5 h-5" />
                Cart
                {itemCount > 0 && (
                  <span className="ml-auto badge-primary">{itemCount}</span>
                )}
              </Link>
              {user ? (
                <>
                  <Link
                    to="/profile"
                    className="px-1 py-3 text-body-md font-medium text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50 rounded-premium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    My Profile
                  </Link>
                  <Link
                    to="/orders"
                    className="px-1 py-3 text-body-md font-medium text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50 rounded-premium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    My Orders
                  </Link>
                  <button
                    onClick={logout}
                    className="px-1 py-3 text-body-md font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-premium text-left w-full"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-2 pt-2">
                  <Link to="/login" className="btn-secondary w-full" onClick={() => setMobileMenuOpen(false)}>
                    Sign In
                  </Link>
                  <Link to="/register" className="btn-primary w-full" onClick={() => setMobileMenuOpen(false)}>
                    Register
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
