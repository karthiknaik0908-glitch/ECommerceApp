import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, ArrowLeft, CheckCircle, AlertTriangle } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email address');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(trimmed)) {
      setError('Please enter a valid email address');
      return;
    }

    setError('');
    setLoading(true);

    // Simulate password reset email trigger (or call API if available)
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-10 animate-in">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-6" aria-label="ECommerceApp Home">
            <div className="w-12 h-12 bg-neutral-900 rounded-premium-xl flex items-center justify-center">
              <span className="text-white font-bold text-heading-lg tracking-tight">E</span>
            </div>
            <span className="text-heading-lg font-bold text-neutral-950 tracking-tight">ECommerceApp</span>
          </Link>
          <h1 className="text-display-sm font-bold text-neutral-950 tracking-tight mb-2">Reset Password</h1>
          <p className="text-body-lg text-neutral-500">
            {submitted
              ? 'Check your inbox for reset instructions'
              : 'Enter your email address to receive password reset instructions'}
          </p>
        </div>

        {/* Card */}
        <div className="card-elevated p-6 lg:p-8 animate-in" style={{ animationDelay: '100ms' }}>
          {error && (
            <div className="mb-6 p-4 rounded-premium-lg bg-red-50 border border-red-200 flex items-center gap-3 animate-in">
              <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <p className="text-body-sm text-red-700">{error}</p>
            </div>
          )}

          {submitted ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-emerald-600" />
              </div>
              <h2 className="text-heading-sm font-semibold text-neutral-900">Reset Link Sent</h2>
              <p className="text-body-sm text-neutral-600">
                If an account exists with <span className="font-medium text-neutral-900">{email}</span>, you will receive an email with instructions on how to reset your password.
              </p>
              <div className="pt-4">
                <Link to="/login" className="btn-primary w-full justify-center">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Sign In
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="reset-email" className="label">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <input
                    id="reset-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="input pl-12"
                    autoComplete="email"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary-lg py-3.5"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending Instructions...
                  </>
                ) : (
                  <>
                    Send Reset Link
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </button>

              <div className="text-center pt-2">
                <Link to="/login" className="inline-flex items-center text-body-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors">
                  <ArrowLeft className="w-4 h-4 mr-1.5" />
                  Back to Sign In
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
