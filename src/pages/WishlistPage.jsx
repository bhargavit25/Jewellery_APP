import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist, addToCart } = useStore();

  if (wishlistItems.length === 0) {
    return (
      <div>
        <section className="page-banner">
          <div className="container">
            <span className="eyebrow">Curated Favourites</span>
            <h1>Your Wishlist</h1>
            <p>Save timeless jewellery pieces to revisit whenever inspiration strikes.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="empty-state">
              <div className="empty-state-icon">
                <Heart size={28} />
              </div>
              <h3>Your Wishlist is Empty</h3>
              <p>
                Tap the heart icon on any piece while browsing to collect your most cherished
                designs here.
              </p>
              <Link to="/shop" className="btn btn-primary">
                Discover Jewellery
                <ArrowRight size={16} />
              </Link>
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
          <span className="eyebrow">Curated Favourites</span>
          <h1>Your Wishlist ({wishlistItems.length})</h1>
          <p>Move saved creations effortlessly into your shopping bag anytime.</p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="products-grid">
            {wishlistItems.map((product) => (
              <article key={product.id} className="product-card">
                <div className="product-card-media">
                  <Link to={`/product/${product.id}`}>
                    <img src={product.image} alt={product.name} />
                  </Link>
                  <div className="product-card-actions-float">
                    <button
                      type="button"
                      className="icon-btn icon-btn-surface"
                      onClick={() => removeFromWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      title="Remove from wishlist"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <div className="product-card-body">
                  <div className="product-card-category">{product.category}</div>
                  <Link to={`/product/${product.id}`} className="product-card-title">
                    {product.name}
                  </Link>
                  <div className="product-price" style={{ marginTop: 4 }}>
                    <span className="price-current">{formatPrice(product.price)}</span>
                    {product.originalPrice && (
                      <span className="price-old">{formatPrice(product.originalPrice)}</span>
                    )}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 14 }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm btn-block"
                      onClick={() => addToCart(product.id, 1)}
                    >
                      <ShoppingBag size={14} />
                      Add to Bag
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm btn-block"
                      onClick={() => removeFromWishlist(product.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
