import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  Star,
  ShieldCheck,
  Truck,
  RefreshCw,
  ArrowLeft,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice, getDiscountPercent } from '../utils/format';
import ProductCard from '../components/ProductCard';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, isInWishlist } = useStore();

  const product = useMemo(() => products.find((p) => p.id === id), [products, id]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSelectedImage(0);
    setQty(1);
  }, [id]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = products.filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category ||
          (p.tags && product.tags && p.tags.some((t) => product.tags.includes(t))))
    );
    const others = products.filter((p) => p.id !== product.id && !sameCategory.includes(p));
    return [...sameCategory, ...others].slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h3>Piece Not Found</h3>
            <p>This jewellery item may have been removed from the demo catalog.</p>
            <Link to="/shop" className="btn btn-primary">
              Return to Collections
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const activeImg = gallery[selectedImage] || product.image;
  const saved = isInWishlist(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  return (
    <div>
      <section className="section-sm">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumbs-sep">/</span>
            <Link to="/shop">Collections</Link>
            <span className="breadcrumbs-sep">/</span>
            <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>
              {product.category}
            </Link>
            <span className="breadcrumbs-sep">/</span>
            <span style={{ color: 'var(--dark-cocoa)', fontWeight: 500 }}>{product.name}</span>
          </nav>

          <div className="product-detail-grid">
            {/* Gallery */}
            <div>
              <div className="product-gallery-main">
                <img src={activeImg} alt={product.name} />
              </div>

              {gallery.length > 1 && (
                <div className="product-gallery-thumbs">
                  {gallery.map((imgSrc, idx) => (
                    <button
                      key={`${product.id}-img-${idx}`}
                      type="button"
                      className={`gallery-thumb ${selectedImage === idx ? 'active' : ''}`}
                      onClick={() => setSelectedImage(idx)}
                      aria-label={`View image ${idx + 1}`}
                    >
                      <img src={imgSrc} alt={`${product.name} view ${idx + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="product-info-col">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <span className="eyebrow">{product.category}</span>
                {product.badge && <span className="badge badge-gold">{product.badge}</span>}
                {discount > 0 && <span className="badge badge-success">Save {discount}%</span>}
              </div>

              <h1 className="product-info-title">{product.name}</h1>

              <div className="product-card-rating" style={{ fontSize: '0.88rem' }}>
                <Star size={16} fill="#b69a75" color="#b69a75" />
                <strong>{product.rating.toFixed(1)}</strong>
                <span className="text-muted">({product.reviewCount} verified customer reviews)</span>
              </div>

              <div className="product-info-price-row">
                <span className="product-info-price">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="product-info-old-price">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                <span className="badge badge-ivory" style={{ fontSize: '0.68rem' }}>
                  Incl. of all taxes
                </span>
              </div>

              <p className="product-info-desc">{product.description}</p>

              {/* Specs */}
              <div className="product-specs-card">
                <div className="product-specs-title">Craftsmanship & Sample Specifications</div>
                <div className="product-specs-grid">
                  <div className="spec-item">
                    <span className="spec-label">Material</span>
                    <span className="spec-value">{product.material}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Jewellery Type</span>
                    <span className="spec-value">{product.type}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Purity</span>
                    <span className="spec-value">{product.purity}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Approx. Weight</span>
                    <span className="spec-value">{product.weight}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Size / Dimensions</span>
                    <span className="spec-value">{product.size}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Availability</span>
                    <span className="spec-value" style={{ color: 'var(--success-text)' }}>
                      {product.stock > 0 ? `In Stock (${product.stock} left)` : 'Made to Order'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quantity & Buy */}
              <div className="product-buy-row">
                <div className="qty-control">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="qty-value">{qty}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQty((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                  >
                    <Plus size={15} />
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  style={{ flex: 1, minWidth: 190 }}
                  onClick={() => addToCart(product.id, qty)}
                >
                  <ShoppingBag size={18} />
                  Add to Bag
                </button>

                <button
                  type="button"
                  className={`btn btn-outline btn-lg ${saved ? 'icon-btn-active' : ''}`}
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
                  {saved ? 'Saved' : 'Wishlist'}
                </button>
              </div>

              <button
                type="button"
                className="btn btn-gold btn-block"
                onClick={() => {
                  addToCart(product.id, qty);
                  navigate('/checkout');
                }}
              >
                Buy Now — Proceed to Demo Checkout
              </button>

              {/* Assurances */}
              <div className="product-assurances">
                <div className="assurance-pill">
                  <ShieldCheck size={20} />
                  <span>Certified Authenticity</span>
                </div>
                <div className="assurance-pill">
                  <Truck size={20} />
                  <span>Insured Delivery</span>
                </div>
                <div className="assurance-pill">
                  <RefreshCw size={20} />
                  <span>15-Day Easy Return</span>
                </div>
              </div>

              <Link
                to="/shop"
                className="btn btn-ghost btn-sm"
                style={{ alignSelf: 'flex-start', paddingLeft: 0 }}
              >
                <ArrowLeft size={15} />
                Back to Collections
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">You May Also Cherish</span>
              <h2 className="section-title" style={{ marginTop: 6 }}>
                Related Creations
              </h2>
            </div>
            <Link to="/shop" className="btn btn-outline btn-sm">
              Explore All
            </Link>
          </div>

          <div className="products-grid">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
