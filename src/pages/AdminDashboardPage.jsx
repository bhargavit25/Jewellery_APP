import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Gem,
  ShoppingBag,
  Users,
  Plus,
  Pencil,
  Trash2,
  X,
  IndianRupee,
  ArrowLeft,
  Info,
} from 'lucide-react';
import { CATEGORIES, MEDIA } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

const STATUS_BADGES = {
  Delivered: 'badge-success',
  Shipped: 'badge-info',
  Processing: 'badge-gold',
  Pending: 'badge-warning',
  Cancelled: 'badge-danger',
};

const IMAGE_OPTIONS = [
  { label: 'Gold Necklace', src: MEDIA.goldNecklace },
  { label: 'Diamond Ring', src: MEDIA.diamondRing },
  { label: 'Kundan Set', src: MEDIA.kundanSet },
  { label: 'Gold Earrings', src: MEDIA.goldEarrings },
  { label: 'Gold Bangles', src: MEDIA.goldBangles },
  { label: 'Diamond Bracelet', src: MEDIA.diamondBracelet },
  { label: 'Mangalsutra', src: MEDIA.mangalsutra },
  { label: 'Bridal Choker', src: MEDIA.bridalChoker },
  { label: 'Silver Set', src: MEDIA.silverSet },
  { label: 'Party Wear', src: MEDIA.partyWear },
];

const EMPTY_FORM = {
  name: '',
  category: CATEGORIES[0].name,
  price: '',
  originalPrice: '',
  stock: '5',
  material: '22K Hallmarked Yellow Gold',
  purity: '22K (916)',
  weight: '8.0 g',
  size: 'Standard',
  badge: 'New Arrival',
  image: MEDIA.goldNecklace,
  description: '',
};

export default function AdminDashboardPage() {
  const {
    products,
    orders,
    customersCount,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
  } = useStore();

  const [tab, setTab] = useState('overview');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const totalRevenue = useMemo(
    () => orders.reduce((sum, o) => sum + (o.status === 'Cancelled' ? 0 : o.total), 0),
    [orders]
  );

  const categoryBreakdown = useMemo(() => {
    const map = {};
    products.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    const max = Math.max(1, ...Object.values(map));
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({ name, count, pct: Math.round((count / max) * 100) }));
  }, [products]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      originalPrice: product.originalPrice ? String(product.originalPrice) : '',
      stock: String(product.stock ?? 5),
      material: product.material || '',
      purity: product.purity || '',
      weight: product.weight || '',
      size: product.size || '',
      badge: product.badge || '',
      image: product.image,
      description: product.description || '',
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price || Number(form.price) <= 0) {
      setFormError('Please provide a valid product name and price.');
      return;
    }
    if (editingId) {
      updateProduct(editingId, {
        ...form,
        name: form.name.trim(),
        badge: form.badge.trim() || null,
      });
    } else {
      addProduct({
        ...form,
        name: form.name.trim(),
        badge: form.badge.trim() || null,
      });
    }
    setModalOpen(false);
  };

  const handleDelete = (product) => {
    if (window.confirm(`Delete "${product.name}" from the demo catalog?`)) {
      deleteProduct(product.id);
    }
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-title">
          <span>Frontend Demo</span>
          <h2>Aurelia Admin</h2>
        </div>

        <nav className="admin-nav" aria-label="Admin navigation">
          <button
            type="button"
            className={`admin-nav-btn ${tab === 'overview' ? 'active' : ''}`}
            onClick={() => setTab('overview')}
          >
            <LayoutDashboard size={18} />
            Overview
          </button>
          <button
            type="button"
            className={`admin-nav-btn ${tab === 'products' ? 'active' : ''}`}
            onClick={() => setTab('products')}
          >
            <Gem size={18} />
            Products ({products.length})
          </button>
          <button
            type="button"
            className={`admin-nav-btn ${tab === 'orders' ? 'active' : ''}`}
            onClick={() => setTab('orders')}
          >
            <ShoppingBag size={18} />
            Orders ({orders.length})
          </button>
        </nav>

        <div className="admin-sidebar-footer">
          <Link to="/" className="admin-nav-btn">
            <ArrowLeft size={16} />
            Back to Storefront
          </Link>
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-header">
          <div>
            <span className="eyebrow">Management Preview</span>
            <h1>
              {tab === 'overview' && 'Dashboard Overview'}
              {tab === 'products' && 'Product Catalog'}
              {tab === 'orders' && 'Order Management'}
            </h1>
          </div>

          <button type="button" className="btn btn-primary btn-sm" onClick={openCreateModal}>
            <Plus size={16} />
            Add New Product
          </button>
        </div>

        <div className="demo-notice">
          <Info size={17} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>
            Changes made here update the live storefront immediately and persist in your browser’s
            LocalStorage. No backend database is used.
          </span>
        </div>

        {/* Overview Tab */}
        {tab === 'overview' && (
          <>
            <div className="kpi-grid">
              <div className="kpi-card">
                <div className="kpi-card-top">
                  <span>Total Products</span>
                  <span className="kpi-icon"><Gem size={18} /></span>
                </div>
                <div className="kpi-value">{products.length}</div>
                <div className="kpi-trend">Across 13 curated categories</div>
              </div>

              <div className="kpi-card">
                <div className="kpi-card-top">
                  <span>Total Orders</span>
                  <span className="kpi-icon"><ShoppingBag size={18} /></span>
                </div>
                <div className="kpi-value">{orders.length}</div>
                <div className="kpi-trend">Updated live on checkout</div>
              </div>

              <div className="kpi-card">
                <div className="kpi-card-top">
                  <span>Total Customers</span>
                  <span className="kpi-icon"><Users size={18} /></span>
                </div>
                <div className="kpi-value">{customersCount.toLocaleString('en-IN')}</div>
                <div className="kpi-trend">+12.4% demo growth</div>
              </div>

              <div className="kpi-card">
                <div className="kpi-card-top">
                  <span>Demo Revenue</span>
                  <span className="kpi-icon"><IndianRupee size={18} /></span>
                </div>
                <div className="kpi-value" style={{ fontSize: '1.7rem' }}>
                  {formatPrice(totalRevenue)}
                </div>
                <div className="kpi-trend">Simulated order value</div>
              </div>
            </div>

            <div className="admin-overview-grid">
              <div className="admin-panel">
                <div className="admin-panel-header">
                  <h3>Recent Orders</h3>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setTab('orders')}
                  >
                    Manage All
                  </button>
                </div>
                <div className="table-scroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 5).map((order) => (
                        <tr key={order.id}>
                          <td><strong>{order.id}</strong></td>
                          <td>{order.customer}</td>
                          <td>{formatPrice(order.total)}</td>
                          <td>
                            <span className={`badge ${STATUS_BADGES[order.status] || 'badge-ivory'}`}>
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="admin-panel">
                <div className="admin-panel-header">
                  <h3>Catalog Mix</h3>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setTab('products')}
                  >
                    View Catalog
                  </button>
                </div>
                <div className="chart-bars">
                  {categoryBreakdown.map((item) => (
                    <div key={item.name} className="chart-bar-row">
                      <div className="chart-bar-meta">
                        <span>{item.name}</span>
                        <strong>{item.count}</strong>
                      </div>
                      <div className="chart-bar-track">
                        <div className="chart-bar-fill" style={{ width: `${item.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Products Tab */}
        {tab === 'products' && (
          <div className="admin-panel">
            <div className="admin-panel-header">
              <h3>All Demo Products ({products.length})</h3>
              <button type="button" className="btn btn-outline btn-sm" onClick={openCreateModal}>
                <Plus size={14} /> Add Product
              </button>
            </div>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Purity</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <div className="table-product-cell">
                          <img src={product.image} alt={product.name} />
                          <div>
                            <div style={{ fontWeight: 600 }}>{product.name}</div>
                            <div style={{ fontSize: '0.76rem', color: 'var(--warm-brown)' }}>
                              ID: {product.id}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>{product.category}</td>
                      <td>
                        <strong>{formatPrice(product.price)}</strong>
                      </td>
                      <td>
                        <span className={`badge ${product.stock <= 3 ? 'badge-warning' : 'badge-success'}`}>
                          {product.stock} left
                        </span>
                      </td>
                      <td>{product.purity}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() => openEditModal(product)}
                            aria-label={`Edit ${product.name}`}
                            title="Edit Product"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            className="icon-btn"
                            style={{ color: 'var(--danger-text)' }}
                            onClick={() => handleDelete(product)}
                            aria-label={`Delete ${product.name}`}
                            title="Delete Product"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {tab === 'orders' && (
          <div className="admin-panel">
            <div className="admin-panel-header">
              <h3>Customer Orders ({orders.length})</h3>
            </div>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td><strong>{order.id}</strong></td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{order.customer}</div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--warm-brown)' }}>
                          {order.email}
                        </div>
                      </td>
                      <td>{order.date}</td>
                      <td style={{ maxWidth: 260 }}>
                        <span style={{ fontSize: '0.82rem', color: 'var(--warm-brown)' }}>
                          {order.itemsSummary}
                        </span>
                      </td>
                      <td><strong>{formatPrice(order.total)}</strong></td>
                      <td>
                        <select
                          className="status-select"
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          aria-label={`Status for order ${order.id}`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Add / Edit Product Modal */}
      {modalOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setModalOpen(false)}
          role="presentation"
        >
          <div
            className="modal-content modal-content-sm"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={editingId ? 'Edit product' : 'Add product'}
          >
            <button
              type="button"
              className="icon-btn modal-close"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <form onSubmit={handleSaveProduct} style={{ padding: 30, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <span className="eyebrow">Catalog Editor</span>
                <h2 style={{ fontSize: '1.9rem', marginTop: 4 }}>
                  {editingId ? 'Edit Jewellery Piece' : 'Add New Jewellery Piece'}
                </h2>
              </div>

              {formError && <div className="form-error">{formError}</div>}

              <div className="form-group">
                <label htmlFor="adm-name" className="form-label">Product Name *</label>
                <input
                  id="adm-name"
                  className="form-control"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="e.g., Aurelia Pearl Drop Necklace"
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="adm-cat" className="form-label">Category</label>
                  <select
                    id="adm-cat"
                    className="form-control"
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.name} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="adm-img" className="form-label">Product Image</label>
                  <select
                    id="adm-img"
                    className="form-control"
                    value={form.image}
                    onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                  >
                    {IMAGE_OPTIONS.map((opt) => (
                      <option key={opt.label} value={opt.src}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="adm-price" className="form-label">Price (INR) *</label>
                  <input
                    id="adm-price"
                    type="number"
                    className="form-control"
                    value={form.price}
                    onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                    placeholder="55000"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="adm-stock" className="form-label">Stock Quantity</label>
                  <input
                    id="adm-stock"
                    type="number"
                    className="form-control"
                    value={form.stock}
                    onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))}
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="adm-purity" className="form-label">Purity</label>
                  <input
                    id="adm-purity"
                    className="form-control"
                    value={form.purity}
                    onChange={(e) => setForm((f) => ({ ...f, purity: e.target.value }))}
                    placeholder="22K (916)"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="adm-weight" className="form-label">Weight</label>
                  <input
                    id="adm-weight"
                    className="form-control"
                    value={form.weight}
                    onChange={(e) => setForm((f) => ({ ...f, weight: e.target.value }))}
                    placeholder="8.0 g"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="adm-desc" className="form-label">Description</label>
                <textarea
                  id="adm-desc"
                  className="form-control"
                  style={{ minHeight: 82 }}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="Short description of craftsmanship and styling..."
                />
              </div>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 6 }}>
                <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Save Changes' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
