import { Link } from 'react-router-dom';
import { Mail, Truck, Shield, RotateCcw, ArrowRight, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { useState } from 'react';
import { newsletterAPI } from '../services/api';
import toast from 'react-hot-toast';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterMessage, setNewsletterMessage] = useState({ type: '', text: '' });

  const handleNewsletterSubscribe = async (e) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email) return;
    
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      setNewsletterMessage({ type: 'error', text: 'Please enter a valid email address' });
      return;
    }

    setNewsletterLoading(true);
    setNewsletterMessage({ type: '', text: '' });
    
    try {
      const res = await newsletterAPI.subscribe(email);
      if (res.data.success) {
        setNewsletterMessage({ type: 'success', text: res.data.message });
        setNewsletterEmail('');
      } else {
        setNewsletterMessage({ type: 'error', text: res.data.message });
      }
    } catch (err) {
      setNewsletterMessage({ type: 'error', text: err.response?.data?.message || 'Failed to subscribe. Please try again.' });
    } finally {
      setNewsletterLoading(false);
    }
  };

  const features = [
    { icon: Shield, title: 'Secure Checkout', description: 'SSL encrypted payment processing' },
    { icon: Truck, title: 'Free Shipping', description: 'On orders over $500' },
    { icon: RotateCcw, title: 'Easy Returns', description: '30-day hassle-free returns' },
    { icon: Mail, title: '24/7 Support', description: 'Dedicated customer service' },
  ];

  const footerLinks = {
    shop: [
      { label: 'All Products', href: '/products' },
      { label: 'New Arrivals', href: '/products?sort=newest' },
      { label: 'Best Sellers', href: '/products?sort=popularity' },
      { label: 'Categories', href: '/products' },
      { label: 'Brands', href: '/products' },
    ],
    support: [
      { label: 'Contact Us', href: '#' },
      { label: 'Shipping & Delivery', href: '#' },
      { label: 'Returns & Exchanges', href: '#' },
      { label: 'FAQs', href: '#' },
      { label: 'Track Order', href: '/orders' },
    ],
    company: [
      { label: 'About Us', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
      { label: 'Sustainability', href: '#' },
      { label: 'Blog', href: '#' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' },
      { label: 'Accessibility', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  return (
    <footer className="bg-neutral-950 text-neutral-300" role="contentinfo">
      {/* Features Bar */}
      <div className="container-premium py-12 border-b border-neutral-800">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-premium-lg bg-neutral-900 flex items-center justify-center shrink-0">
                <feature.icon className="w-6 h-6 text-bronze-500" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-body-md font-semibold text-white">{feature.title}</h4>
                <p className="text-body-sm text-neutral-400">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container-premium py-16 lg:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-6" aria-label="ECommerceApp Home">
              <div className="w-10 h-10 bg-white rounded-premium flex items-center justify-center">
                <span className="text-neutral-950 font-bold text-heading-md tracking-tight">E</span>
              </div>
              <span className="text-heading-lg font-bold text-white tracking-tight">ECommerceApp</span>
            </Link>
            <p className="text-body-md text-neutral-400 max-w-xs mb-8 leading-relaxed">
              Your premium destination for curated quality products. We believe shopping should be effortless, enjoyable, and inspiring.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center text-neutral-400 hover:bg-neutral-800 hover:text-white transition-all duration-200"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <nav aria-label="Shop links">
            <h4 className="text-body-sm font-semibold text-white uppercase tracking-wider mb-4">Shop</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-body-sm text-neutral-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    {link.label}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support */}
          <nav aria-label="Support links">
            <h4 className="text-body-sm font-semibold text-white uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-body-sm text-neutral-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    {link.label}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-200" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company links">
            <h4 className="text-body-sm font-semibold text-white uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-body-sm text-neutral-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    {link.label}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-200" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <h4 className="text-body-sm font-semibold text-white uppercase tracking-wider mb-4">Newsletter</h4>
            <p className="text-body-sm text-neutral-400 mb-6">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form onSubmit={handleNewsletterSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-xs">
              <input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-premium-lg text-white placeholder:text-neutral-500
                           focus:outline-none focus:border-bronze-500 focus:ring-2 focus:ring-bronze-500/20"
                aria-label="Email address"
                disabled={newsletterLoading}
              />
              <button type="submit" className="btn-primary px-6 py-3 whitespace-nowrap" disabled={newsletterLoading}>
                {newsletterLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                    Subscribing...
                  </>
                ) : (
                  <>
                    Subscribe
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
            {newsletterMessage.text && (
              <p className={`text-body-xs mt-3 ${newsletterMessage.type === 'success' ? 'text-sage-400' : 'text-red-400'}`}>
                {newsletterMessage.text}
              </p>
            )}
            <p className="text-body-xs text-neutral-500 mt-3">
              By subscribing you agree to our <a href="#" className="underline hover:text-white">Privacy Policy</a>.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800">
        <div className="container-premium py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <p className="text-body-sm text-neutral-500">
              &copy; {currentYear} ECommerceApp. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-body-xs text-neutral-500 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-body-xs text-neutral-500 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-body-xs text-neutral-500 hover:text-white transition-colors">Cookie Settings</a>
            </div>
            <div className="flex items-center gap-2 text-body-xs text-neutral-500">
              <span>Made with care</span>
              <span className="text-red-500">♥</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
