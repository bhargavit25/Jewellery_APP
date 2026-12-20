import { Link } from 'react-router-dom';
import { Gem, Mail, MapPin, Phone, Instagram, Facebook, Share2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand-logo">
              <span className="brand-mark">
                <Gem size={17} strokeWidth={1.6} />
              </span>
              <span className="brand-wordmark">
                <span className="brand-name">AURELIA</span>
                <span className="brand-tagline">Fine Jewels</span>
              </span>
            </Link>
            <p className="footer-desc">
              Timeless gold, certified diamond, silver, bridal, and Kundan creations crafted with
              calm elegance to celebrate every meaningful chapter of your life.
            </p>
            <div className="footer-socials">
              <a href="#instagram" className="footer-social-btn" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
                <Instagram size={16} />
              </a>
              <a href="#facebook" className="footer-social-btn" aria-label="Facebook" onClick={(e) => e.preventDefault()}>
                <Facebook size={16} />
              </a>
              <a href="#share" className="footer-social-btn" aria-label="Share" onClick={(e) => e.preventDefault()}>
                <Share2 size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Explore</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">All Collections</Link></li>
              <li><Link to="/about">Our Story</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/admin">Admin Dashboard Demo</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Collections</h4>
            <ul className="footer-links">
              <li><Link to="/shop?category=Gold%20Jewellery">Gold Jewellery</Link></li>
              <li><Link to="/shop?category=Diamond%20Jewellery">Diamond Jewellery</Link></li>
              <li><Link to="/shop?category=Bridal%20Jewellery">Bridal Jewellery</Link></li>
              <li><Link to="/shop?category=Kundan%20Jewellery">Kundan Jewellery</Link></li>
              <li><Link to="/shop?category=Mangalsutra">Mangalsutra</Link></li>
              <li><Link to="/shop?category=Daily%20Wear">Daily Wear</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Visit & Contact</h4>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <MapPin size={16} />
                <span>24 Heritage Arcade, Bandra West, Mumbai 400050 (Placeholder Address)</span>
              </li>
              <li className="footer-contact-item">
                <Phone size={16} />
                <span>+91 98200 00000 (Mon–Sat, 10:30 AM – 7:30 PM)</span>
              </li>
              <li className="footer-contact-item">
                <Mail size={16} />
                <span>concierge@aureliajewels.demo</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Aurelia Jewels. Frontend demonstration only — no real transactions.</span>
          <div className="footer-bottom-links">
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/cart">Shopping Bag</Link>
            <Link to="/login">Account</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
