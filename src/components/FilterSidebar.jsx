import { X, RotateCcw } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { formatPrice } from '../utils/format';

export default function FilterSidebar({
  selectedCategory,
  onSelectCategory,
  maxPrice,
  onChangeMaxPrice,
  categoryCounts,
  onReset,
  isOpen,
  onClose,
}) {
  return (
    <aside className={`filter-sidebar ${isOpen ? 'open' : ''}`} aria-label="Product filters">
      <div className="filter-header">
        <h3>Filters</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ padding: '6px 10px' }}
            onClick={onReset}
          >
            <RotateCcw size={13} />
            Reset
          </button>
          {isOpen && (
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close filters"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      <div className="filter-group">
        <div className="filter-group-title">Category</div>
        <div className="filter-category-list">
          <button
            type="button"
            className={`filter-category-btn ${selectedCategory === 'All' ? 'active' : ''}`}
            onClick={() => {
              onSelectCategory('All');
              if (isOpen) onClose();
            }}
          >
            <span>All Jewellery</span>
            <span style={{ opacity: 0.72, fontSize: '0.78rem' }}>{categoryCounts.All || 0}</span>
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              type="button"
              className={`filter-category-btn ${selectedCategory === cat.name ? 'active' : ''}`}
              onClick={() => {
                onSelectCategory(cat.name);
                if (isOpen) onClose();
              }}
            >
              <span>{cat.name}</span>
              <span style={{ opacity: 0.72, fontSize: '0.78rem' }}>
                {categoryCounts[cat.name] || 0}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="divider" />

      <div className="filter-group" style={{ marginBottom: 8 }}>
        <div className="filter-group-title">Maximum Price</div>
        <input
          type="range"
          min="5000"
          max="250000"
          step="5000"
          value={maxPrice}
          onChange={(e) => onChangeMaxPrice(Number(e.target.value))}
          className="price-range-slider"
          aria-label="Maximum price filter"
        />
        <div className="price-range-labels">
          <span>₹5,000</span>
          <strong style={{ color: 'var(--dark-cocoa)' }}>Up to {formatPrice(maxPrice)}</strong>
        </div>
      </div>
    </aside>
  );
}
