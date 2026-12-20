import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  Gem,
  ChevronRight,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Collections' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
  { to: '/admin', label: 'Admin Demo' },
];

export default function Navbar() {
  const { cartCount, wishlist, products, user, logoutDemo } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products.slice(0, 3);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [products, searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    navigate(q ? `/shop?search=${encodeURIComponent(q)}` : '/shop');
  };

  return (
    <>
      <div className="announcement-bar">
        Complimentary Insured Delivery on Orders Above ₹25,000
        <span>•</span>
        BIS Hallmarked & IGI Certified Craftsmanship
      </div>

      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="brand-logo" aria-label="Aurelia Jewels Home">
            <span className="brand-mark">
              <Gem size={17} strokeWidth={1.6} />
            </span>
            <span className="brand-wordmark">
              <span className="brand-name">AURELIA</span>
              <span className="brand-tagline">Fine Jewels</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search jewellery"
              title="Search"
            >
              {searchOpen ? <X size={19} strokeWidth={1.7} /> : <Search size={19} strokeWidth={1.7} />}
            </button>

            <Link
              to="/wishlist"
              className="icon-btn"
              aria-label={`Wishlist (${wishlist.length} items)`}
              title="Wishlist"
            >
              <Heart size={19} strokeWidth={1.7} />
              {wishlist.length > 0 && <span className="badge-count">{wishlist.length}</span>}
            </Link>

            <Link
              to="/cart"
              className="icon-btn"
              aria-label={`Shopping bag (${cartCount} items)`}
              title="Shopping Bag"
            >
              <ShoppingBag size={19} strokeWidth={1.7} />
              {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
            </Link>

            {user ? (
              <button
                type="button"
                className="icon-btn"
                onClick={logoutDemo}
                aria-label="Sign out"
                title={`Signed in as ${user.name} (Click to sign out)`}
              >
                <LogOut size={18} strokeWidth={1.7} />
              </button>
            ) : (
              <Link to="/login" className="icon-btn" aria-label="Login" title="Account">
                <User size={19} strokeWidth={1.7} />
              </Link>
            )}

            <button
              type="button"
              className="icon-btn mobile-menu-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={21} strokeWidth={1.7} />
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="header-search-panel">
            <div className="container">
              <form className="header-search-form" onSubmit={handleSearchSubmit}>
                <Search size={18} className="text-muted" />
                <input
                  type="text"
                  placeholder="Search gold necklaces, diamond rings, kundan sets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Search
                </button>
              </form>

              {suggestions.length > 0 && (
                <div className="header-search-suggestions">
                  {suggestions.map((item) => (
                    <Link
                      key={item.id}
                      to={`/product/${item.id}`}
                      className="search-suggestion-item"
                      onClick={() => setSearchOpen(false)}
                    >
                      <img src={item.image} alt={item.name} />
                      <div className="search-suggestion-meta">
                        <div className="search-suggestion-name">{item.name}</div>
                        <div className="search-suggestion-price">{formatPrice(item.price)}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {mobileOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setMobileOpen(false)}
          role="presentation"
        >
          <div
            className="mobile-drawer"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Mobile Navigation"
          >
            <div className="mobile-drawer-header">
              <div className="brand-logo">
                <span className="brand-mark">
                  <Gem size={16} strokeWidth={1.6} />
                </span>
                <span className="brand-wordmark">
                  <span className="brand-name" style={{ fontSize: '1.3rem' }}>
                    AURELIA
                  </span>
                  <span className="brand-tagline">Fine Jewels</span>
                </span>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mobile-drawer-links">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{link.label}</span>
                  <ChevronRight size={16} opacity={0.5} />
                </NavLink>
              ))}
              <NavLink
                to="/wishlist"
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                <span>Wishlist ({wishlist.length})</span>
                <ChevronRight size={16} opacity={0.5} />
              </NavLink>
              <NavLink
                to="/cart"
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                <span>Shopping Bag ({cartCount})</span>
                <ChevronRight size={16} opacity={0.5} />
              </NavLink>
            </div>

            <div className="mobile-drawer-footer">
              {user ? (
                <>
                  <div style={{ fontSize: '0.84rem', color: 'var(--warm-brown)' }}>
                    Signed in as <strong>{user.name}</strong>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-block"
                    onClick={() => {
                      logoutDemo();
                      setMobileOpen(false);
                    }}
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="btn btn-primary btn-block"
                    onClick={() => setMobileOpen(false)}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="btn btn-outline btn-block"
                    onClick={() => setMobileOpen(false)}
                  >
                    Create Account
                  </Link>
                </>
              )}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.75rem',
                  color: 'var(--warm-brown)',
                  marginTop: 6,
                }}
              >
                <ShieldCheck size={14} color="var(--gold-deep)" />
                Frontend Demo Store • LocalStorage Enabled
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
