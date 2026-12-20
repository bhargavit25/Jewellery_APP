import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

export default function CheckoutPage() {
  const { cartItems, cartCount, cartSubtotal, shippingFee, cartTotal, placeOrder, user } =
    useStore();

  const [form, setForm] = useState({
    fullName: user?.name || '',
    phone: '',
    email: user?.email || '',
    address: '',
    city: '',
    pincode: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.phone.trim() || !/^[+\d\s-]{8,15}$/.test(form.phone.trim()))
      next.phone = 'Please enter a valid phone number.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (!form.address.trim() || form.address.trim().length < 8)
      next.address = 'Please enter your complete street address.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.pincode.trim() || !/^\d{5,8}$/.test(form.pincode.trim()))
      next.pincode = 'Enter a valid postal code.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const order = placeOrder(form);
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <section className="section">
        <div className="container">
          <div className="order-confirmation-card">
            <div className="order-confirmation-icon">
              <CheckCircle2 size={36} />
            </div>
            <span className="eyebrow" style={{ justifyContent: 'center' }}>
              Demo Order Confirmed
            </span>
            <h1 style={{ fontSize: '2.5rem', marginTop: 8 }}>
              Thank You, {confirmedOrder.customer}
            </h1>
            <p className="text-muted" style={{ marginTop: 10, lineHeight: 1.7 }}>
              Your demo order has been recorded locally in this browser and now appears inside the
              Admin Dashboard under Order Management. No real payment was charged.
            </p>

            <div className="order-ref-pill">Order ID: {confirmedOrder.id}</div>

            <div
              style={{
                textAlign: 'left',
                backgroundColor: 'var(--ivory)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                padding: '18px 20px',
                fontSize: '0.9rem',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                marginBottom: 28,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <span className="text-muted">Items:</span>
                <strong style={{ textAlign: 'right' }}>{confirmedOrder.itemsCount} piece(s)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <span className="text-muted">Total Amount:</span>
                <strong>{formatPrice(confirmedOrder.total)}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <span className="text-muted">Delivery To:</span>
                <span style={{ textAlign: 'right' }}>{confirmedOrder.address}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <span className="text-muted">Status:</span>
                <span className="badge badge-warning">{confirmedOrder.status}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/shop" className="btn btn-primary">
                Continue Shopping
                <ArrowRight size={16} />
              </Link>
              <Link to="/admin" className="btn btn-outline">
                View in Admin Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">
              <ShoppingBag size={28} />
            </div>
            <h3>No Items Ready for Checkout</h3>
            <p>Add your favourite jewellery pieces to your shopping bag before checking out.</p>
            <Link to="/shop" className="btn btn-primary">
              Browse Collections
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">Frontend Demonstration</span>
          <h1>Checkout</h1>
          <p>Complete your delivery details below to preview the order confirmation experience.</p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="cart-layout">
            <form className="checkout-card" onSubmit={handleSubmit} noValidate>
              <div className="demo-notice">
                <Info size={18} style={{ flexShrink: 0, marginTop: 1 }} />
                <span>
                  <strong>Demo Mode:</strong> No payment gateway is connected. Placing an order
                  stores a simulated order locally for display in the Admin Dashboard.
                </span>
              </div>

              <h2 className="checkout-section-title">Customer & Delivery Details</h2>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="fullName" className="form-label">Full Name *</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="e.g., Priya Sharma"
                    className={`form-control ${errors.fullName ? 'error' : ''}`}
                    value={form.fullName}
                    onChange={handleChange}
                  />
                  {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">Phone Number *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 98200 00000"
                    className={`form-control ${errors.phone ? 'error' : ''}`}
                    value={form.phone}
                    onChange={handleChange}
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-group" style={{ marginTop: 18 }}>
                <label htmlFor="email" className="form-label">Email Address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="priya@example.com"
                  className={`form-control ${errors.email ? 'error' : ''}`}
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-group" style={{ marginTop: 18 }}>
                <label htmlFor="address" className="form-label">Delivery Address *</label>
                <textarea
                  id="address"
                  name="address"
                  placeholder="House/Flat No., Building Name, Street & Landmark"
                  className={`form-control ${errors.address ? 'error' : ''}`}
                  value={form.address}
                  onChange={handleChange}
                  style={{ minHeight: 92 }}
                />
                {errors.address && <span className="form-error">{errors.address}</span>}
              </div>

              <div className="form-grid-2" style={{ marginTop: 18 }}>
                <div className="form-group">
                  <label htmlFor="city" className="form-label">City *</label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    placeholder="Mumbai"
                    className={`form-control ${errors.city ? 'error' : ''}`}
                    value={form.city}
                    onChange={handleChange}
                  />
                  {errors.city && <span className="form-error">{errors.city}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="pincode" className="form-label">Postal / PIN Code *</label>
                  <input
                    id="pincode"
                    name="pincode"
                    type="text"
                    placeholder="400050"
                    className={`form-control ${errors.pincode ? 'error' : ''}`}
                    value={form.pincode}
                    onChange={handleChange}
                  />
                  {errors.pincode && <span className="form-error">{errors.pincode}</span>}
                </div>
              </div>

              <div className="form-group" style={{ marginTop: 18 }}>
                <label htmlFor="notes" className="form-label">Gift Message or Note (Optional)</label>
                <input
                  id="notes"
                  name="notes"
                  type="text"
                  placeholder="Complimentary silk ribbon wrapping or handwritten note..."
                  className="form-control"
                  value={form.notes}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-block" style={{ marginTop: 28 }}>
                Place Demo Order • {formatPrice(cartTotal)}
              </button>
            </form>

            <aside className="summary-card">
              <h3>Order Summary ({cartCount})</h3>

              <div className="summary-mini-items">
                {cartItems.map(({ product, quantity }) => (
                  <div key={product.id} className="summary-mini-item">
                    <img src={product.image} alt={product.name} />
                    <div className="summary-mini-meta">
                      <div className="summary-mini-name">{product.name}</div>
                      <div className="summary-mini-qty">Qty: {quantity}</div>
                    </div>
                    <strong style={{ fontSize: '0.88rem' }}>
                      {formatPrice(product.price * quantity)}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="divider" />

              <div className="summary-row">
                <span>Subtotal</span>
                <strong>{formatPrice(cartSubtotal)}</strong>
              </div>
              <div className="summary-row">
                <span>Insured Delivery</span>
                <strong style={{ color: shippingFee === 0 ? 'var(--success-text)' : undefined }}>
                  {shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}
                </strong>
              </div>
              <div className="summary-row summary-row-total">
                <span>Total</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginTop: 18,
                  fontSize: '0.78rem',
                  color: 'var(--warm-brown)',
                }}
              >
                <ShieldCheck size={16} color="var(--gold-deep)" />
                <span>Simulated frontend checkout • Zero real payment</span>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
