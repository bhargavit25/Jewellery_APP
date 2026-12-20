import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice, getDiscountPercent } from '../utils/format';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct } = useStore();
  const saved = isInWishlist(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  return (
    <article className="product-card">
      <div className="product-card-media">
        <Link to={`/product/${product.id}`} aria-label={product.name}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>

        <div className="product-card-badges">
          {product.badge && <span className="badge badge-ivory">{product.badge}</span>}
          {discount > 0 && <span className="badge badge-gold">{discount}% Off</span>}
        </div>

        <div className="product-card-actions-float">
          <button
            type="button"
            className={`icon-btn icon-btn-surface ${saved ? 'icon-btn-active' : ''}`}
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
            title={saved ? 'Saved to wishlist' : 'Add to wishlist'}
          >
            <Heart size={16} fill={saved ? 'currentColor' : 'none'} strokeWidth={1.8} />
          </button>

          <button
            type="button"
            className="icon-btn icon-btn-surface"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            title="Quick View"
          >
            <Eye size={16} strokeWidth={1.8} />
          </button>
        </div>

        <div className="product-card-quick-add">
          <button
            type="button"
            className="btn btn-primary btn-sm btn-block"
            onClick={() => addToCart(product.id, 1)}
          >
            <ShoppingBag size={14} />
            Add to Bag
          </button>
        </div>
      </div>

      <div className="product-card-body">
        <div className="product-card-category">{product.category}</div>
        <Link to={`/product/${product.id}`} className="product-card-title">
          {product.name}
        </Link>
        <div className="product-card-rating">
          <Star size={13} fill="#b69a75" color="#b69a75" />
          <span>{product.rating.toFixed(1)}</span>
          <span className="text-muted">({product.reviewCount})</span>
        </div>

        <div className="product-card-footer">
          <div className="product-price">
            <span className="price-current">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="price-old">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
