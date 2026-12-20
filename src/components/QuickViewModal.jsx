import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, ShoppingBag, Minus, Plus, ArrowRight, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isInWishlist } =
    useStore();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, setQuickViewProduct]);

  if (!quickViewProduct) return null;

  const saved = isInWishlist(quickViewProduct.id);

  return (
    <div
      className="modal-backdrop"
      onClick={() => setQuickViewProduct(null)}
      role="presentation"
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={quickViewProduct.name}
      >
        <button
          type="button"
          className="icon-btn modal-close"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
        >
          <X size={18} />
        </button>

        <div className="quick-view-grid">
          <div className="quick-view-media">
            <img src={quickViewProduct.image} alt={quickViewProduct.name} />
          </div>

          <div className="quick-view-body">
            <div className="eyebrow">{quickViewProduct.category}</div>
            <h2 style={{ fontSize: '2rem', lineHeight: 1.15 }}>{quickViewProduct.name}</h2>

            <div className="product-card-rating">
              <Star size={14} fill="#b69a75" color="#b69a75" />
              <span>{quickViewProduct.rating.toFixed(1)}</span>
              <span className="text-muted">({quickViewProduct.reviewCount} reviews)</span>
            </div>

            <div className="product-info-price-row">
              <span className="product-info-price" style={{ fontSize: '1.45rem' }}>
                {formatPrice(quickViewProduct.price)}
              </span>
              {quickViewProduct.originalPrice && (
                <span className="product-info-old-price">
                  {formatPrice(quickViewProduct.originalPrice)}
                </span>
              )}
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--warm-brown)', lineHeight: 1.7 }}>
              {quickViewProduct.description}
            </p>

            <div className="product-specs-card" style={{ padding: '14px 16px' }}>
              <div className="product-specs-grid">
                <div className="spec-item">
                  <span className="spec-label">Material</span>
                  <span className="spec-value" style={{ fontSize: '0.84rem' }}>
                    {quickViewProduct.material}
                  </span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Purity</span>
                  <span className="spec-value" style={{ fontSize: '0.84rem' }}>
                    {quickViewProduct.purity}
                  </span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Weight</span>
                  <span className="spec-value" style={{ fontSize: '0.84rem' }}>
                    {quickViewProduct.weight}
                  </span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Size</span>
                  <span className="spec-value" style={{ fontSize: '0.84rem' }}>
                    {quickViewProduct.size}
                  </span>
                </div>
              </div>
            </div>

            <div className="product-buy-row">
              <div className="qty-control">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="qty-value">{qty}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={() => {
                  addToCart(quickViewProduct.id, qty);
                  setQuickViewProduct(null);
                }}
              >
                <ShoppingBag size={16} />
                Add to Bag
              </button>

              <button
                type="button"
                className={`icon-btn icon-btn-surface ${saved ? 'icon-btn-active' : ''}`}
                onClick={() => toggleWishlist(quickViewProduct.id)}
                aria-label="Toggle wishlist"
              >
                <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
              </button>
            </div>

            <Link
              to={`/product/${quickViewProduct.id}`}
              className="btn btn-ghost btn-sm"
              style={{ alignSelf: 'flex-start', paddingLeft: 0 }}
              onClick={() => setQuickViewProduct(null)}
            >
              View Full Product Details <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
