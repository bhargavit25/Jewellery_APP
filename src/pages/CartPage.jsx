import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Heart,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

export default function CartPage() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    shippingFee,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    toggleWishlist,
    isInWishlist,
  } = useStore();

  if (cartItems.length === 0) {
    return (
      <div>
        <section className="page-banner">
          <div className="container">
            <span className="eyebrow">Your Selection</span>
            <h1>Shopping Bag</h1>
            <p>Pieces you select will be lovingly saved here in your browser.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="empty-state">
              <div className="empty-state-icon">
                <ShoppingBag size={28} />
              </div>
              <h3>Your Shopping Bag is Empty</h3>
              <p>
                Explore our gold, diamond, silver, and bridal heirloom collections to find a piece
                that speaks to you.
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/shop" className="btn btn-primary">
                  Explore Collections
                  <ArrowRight size={16} />
                </Link>
                <Link to="/wishlist" className="btn btn-outline">
                  View Wishlist
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">Your Selection</span>
          <h1>Shopping Bag ({cartCount})</h1>
          <p>Review your chosen pieces before proceeding to our frontend-only demo checkout.</p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="cart-layout">
            <div className="cart-list">
              {cartItems.map(({ product, quantity }) => {
                const saved = isInWishlist(product.id);
                return (
                  <article key={product.id} className="cart-item">
                    <Link to={`/product/${product.id}`} className="cart-item-img">
                      <img src={product.image} alt={product.name} />
                    </Link>

                    <div className="cart-item-info">
                      <span className="product-card-category">{product.category}</span>
                      <Link to={`/product/${product.id}`} className="cart-item-title">
                        {product.name}
                      </Link>
                      <div className="cart-item-meta">
                        {product.purity} • {product.weight} • {formatPrice(product.price)} each
                      </div>

                      <div className="cart-item-actions">
                        <div className="qty-control">
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => updateCartQuantity(product.id, quantity - 1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="qty-value">{quantity}</span>
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => updateCartQuantity(product.id, quantity + 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          type="button"
                          className={`btn btn-ghost btn-sm ${saved ? 'icon-btn-active' : ''}`}
                          style={{ padding: '6px 10px' }}
                          onClick={() => toggleWishlist(product.id)}
                        >
                          <Heart size={14} fill={saved ? 'currentColor' : 'none'} />
                          {saved ? 'Saved' : 'Save for later'}
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-right">
                      <div className="cart-item-subtotal">
                        {formatPrice(product.price * quantity)}
                      </div>
                      <button
                        type="button"
                        className="btn btn-danger-outline btn-sm"
                        style={{ padding: '7px 12px' }}
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </div>
                  </article>
                );
              })}

              <div style={{ marginTop: 8 }}>
                <Link to="/shop" className="btn btn-outline">
                  <ArrowLeft size={16} />
                  Continue Shopping
                </Link>
              </div>
            </div>

            <aside className="summary-card">
              <h3>Order Summary</h3>

              <div className="summary-row">
                <span>Subtotal ({cartCount} item{cartCount === 1 ? '' : 's'})</span>
                <strong>{formatPrice(cartSubtotal)}</strong>
              </div>

              <div className="summary-row">
                <span>Insured Delivery</span>
                <strong style={{ color: shippingFee === 0 ? 'var(--success-text)' : undefined }}>
                  {shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}
                </strong>
              </div>

              {shippingFee > 0 && (
                <div
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--warm-brown)',
                    backgroundColor: 'var(--beige-light)',
                    padding: '9px 12px',
                    borderRadius: 'var(--radius-sm)',
                    margin: '8px 0',
                  }}
                >
                  Add {formatPrice(25000 - cartSubtotal)} more for complimentary insured shipping.
                </div>
              )}

              <div className="summary-row summary-row-total">
                <span>Estimated Total</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>

              <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Link to="/checkout" className="btn btn-primary btn-lg btn-block">
                  Proceed to Checkout
                  <ArrowRight size={17} />
                </Link>
                <Link to="/shop" className="btn btn-ghost btn-block">
                  Continue Shopping
                </Link>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginTop: 20,
                  paddingTop: 16,
                  borderTop: '1px solid var(--border)',
                  fontSize: '0.78rem',
                  color: 'var(--warm-brown)',
                }}
              >
                <ShieldCheck size={16} color="var(--gold-deep)" />
                <span>Frontend Demo Only • Cart persisted in LocalStorage</span>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
