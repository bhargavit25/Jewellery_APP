import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  RefreshCw,
  Award,
  Star,
  Mail,
} from 'lucide-react';
import { CATEGORIES, CUSTOMER_REVIEWS, MEDIA } from '../data/products';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import ProductCard from '../components/ProductCard';

const FEATURED_COLLECTIONS = [
  {
    title: 'Heirloom Bridal',
    tag: 'Signature Trousseau',
    description: 'Hand-crafted Kundan and diamond ensembles created for radiant wedding vows.',
    image: MEDIA.bridalChoker,
    link: '/shop?category=Bridal%20Jewellery',
  },
  {
    title: '22K Hallmarked Gold',
    tag: 'Timeless Purity',
    description: 'Fluid pendants, bangles, and chandbalis carrying generations of warmth.',
    image: MEDIA.goldBangles,
    link: '/shop?category=Gold%20Jewellery',
  },
  {
    title: 'Quiet Everyday Grace',
    tag: 'Daily Wear Edit',
    description: 'Weightless diamonds, modern mangalsutras, and satin-finish sterling pieces.',
    image: MEDIA.mangalsutra,
    link: '/shop?category=Daily%20Wear',
  },
];

export default function HomePage() {
  const { products } = useStore();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');

  const bestSellers = useMemo(
    () => products.filter((p) => p.isBestSeller).slice(0, 4),
    [products]
  );

  const newArrivals = useMemo(
    () => products.filter((p) => p.isNewArrival).slice(0, 4),
    [products]
  );

  const categoryCounts = useMemo(() => {
    const counts = {};
    CATEGORIES.forEach((cat) => {
      counts[cat.name] = products.filter(
        (p) => p.category === cat.name || (p.tags && p.tags.includes(cat.name))
      ).length;
    });
    return counts;
  }, [products]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    showToast('Welcome to the Aurelia Private Circle! (Demo subscription)', 'success');
    setEmail('');
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero-section">
        <img
          src={MEDIA.heroBanner}
          alt="22K Gold and diamond collar necklace draped across ivory travertine stone"
          className="hero-bg"
        />
        <div className="hero-overlay" />
        <div className="container">
          <div className="hero-content">
            <span className="eyebrow">
              <Sparkles size={13} />
              New Heritage Collection 2026
            </span>
            <h1 className="hero-title">
              Jewellery Crafted in <em>Quiet</em> Luxury
            </h1>
            <p className="hero-subtitle">
              Discover hallmarked gold, certified diamonds, serene sterling silver, and royal Kundan
              heirlooms thoughtfully designed for every milestone and everyday radiance.
            </p>
            <div className="hero-actions">
              <Link to="/shop" className="btn btn-primary btn-lg">
                Shop Collections
                <ArrowRight size={17} />
              </Link>
              <Link to="/shop?category=Bridal%20Jewellery" className="btn btn-outline btn-lg">
                Explore Bridal Edit
              </Link>
            </div>

            <div className="hero-trust-row">
              <div className="hero-trust-item">
                <ShieldCheck size={17} />
                <span>BIS 916 Hallmarked</span>
              </div>
              <div className="hero-trust-item">
                <Award size={17} />
                <span>IGI Certified Diamonds</span>
              </div>
              <div className="hero-trust-item">
                <Truck size={17} />
                <span>Insured Free Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promise Strip */}
      <section className="promises-strip" aria-label="Our promises">
        <div className="container promises-grid">
          <div className="promise-item">
            <span className="promise-icon"><ShieldCheck size={20} /></span>
            <div>
              <div className="promise-title">100% Certified Purity</div>
              <div className="promise-desc">Every gold & diamond piece verified</div>
            </div>
          </div>
          <div className="promise-item">
            <span className="promise-icon"><Truck size={20} /></span>
            <div>
              <div className="promise-title">Complimentary Shipping</div>
              <div className="promise-desc">Insured delivery above ₹25,000</div>
            </div>
          </div>
          <div className="promise-item">
            <span className="promise-icon"><RefreshCw size={20} /></span>
            <div>
              <div className="promise-title">15-Day Easy Returns</div>
              <div className="promise-desc">Simple, transparent care policy</div>
            </div>
          </div>
          <div className="promise-item">
            <span className="promise-icon"><Award size={20} /></span>
            <div>
              <div className="promise-title">Lifetime Exchange</div>
              <div className="promise-desc">Value preserved for generations</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Curated Stories</span>
            <h2 className="section-title">Featured Collections</h2>
            <p className="section-subtitle">
              Timeless edits shaped in soft champagne hues, delicate craftsmanship, and balanced
              proportions that feel effortless across generations.
            </p>
          </div>

          <div className="collections-grid">
            {FEATURED_COLLECTIONS.map((col) => (
              <Link key={col.title} to={col.link} className="collection-card">
                <img src={col.image} alt={col.title} loading="lazy" />
                <div className="collection-card-overlay">
                  <span className="collection-card-tag">{col.tag}</span>
                  <h3>{col.title}</h3>
                  <p>{col.description}</p>
                  <span className="collection-card-cta">
                    Discover Collection <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Most Cherished</span>
              <h2 className="section-title" style={{ marginTop: 6 }}>
                Best-Selling Creations
              </h2>
            </div>
            <Link to="/shop?sort=popular" className="btn btn-outline btn-sm">
              View All Best Sellers <ArrowRight size={15} />
            </Link>
          </div>

          <div className="products-grid">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Browse By Style</span>
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">
              Explore all thirteen curated categories — from heirloom bridal sets and Kundan craft
              to weightless daily wear pieces.
            </p>
          </div>

          <div className="categories-grid">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="category-tile"
              >
                <div className="category-tile-img">
                  <img src={cat.image} alt={cat.name} loading="lazy" />
                </div>
                <div>
                  <div className="category-tile-name">{cat.name}</div>
                  <div className="category-tile-count">
                    {categoryCounts[cat.name] || 0} pieces
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Bridal Banner */}
      <section className="section-sm">
        <div className="container">
          <div className="promo-banner">
            <img src={MEDIA.bridalBanner} alt="Heirloom Indian Bridal Kundan Choker" loading="lazy" />
            <div className="promo-banner-overlay" />
            <div className="promo-banner-content">
              <span className="badge badge-gold">The Wedding Season Edit</span>
              <h2>Begin Your Forever in Soft Golden Radiance</h2>
              <p>
                Reserve a private styling moment with our bridal specialists and explore uncut
                Kundan, polki chokers, and carved 22K bangle stacks with up to 10% savings on
                selected trousseau suites.
              </p>
              <div className="hero-actions">
                <Link to="/shop?category=Bridal%20Jewellery" className="btn btn-primary">
                  Shop Bridal Suite <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="btn btn-outline">
                  Book Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Fresh From Our Atelier</span>
              <h2 className="section-title" style={{ marginTop: 6 }}>
                New Arrivals
              </h2>
            </div>
            <Link to="/shop?sort=newest" className="btn btn-outline btn-sm">
              Explore New In <ArrowRight size={15} />
            </Link>
          </div>

          <div className="products-grid">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Kind Words</span>
            <h2 className="section-title">Stories From Our Patrons</h2>
          </div>

          <div className="reviews-grid">
            {CUSTOMER_REVIEWS.map((review) => (
              <article key={review.id} className="review-card">
                <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} size={15} fill="#b69a75" color="#b69a75" />
                  ))}
                </div>
                <p className="review-text">“{review.quote}”</p>
                <div className="review-author">
                  <div className="review-avatar">{review.name.charAt(0)}</div>
                  <div>
                    <div className="review-name">{review.name}</div>
                    <div className="review-meta">
                      {review.city} • {review.piece}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section">
        <div className="container">
          <div className="newsletter-box">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>
              <Mail size={13} />
              The Private Circle
            </span>
            <h2>Receive Early Access & Styling Notes</h2>
            <p>
              Join our quiet seasonal dispatch for new collection previews, heirloom care tips, and
              invitations to private trunk shows.
            </p>
            <form className="newsletter-form" onSubmit={handleSubscribe} noValidate>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address for newsletter"
              />
              <button type="submit" className="btn btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
