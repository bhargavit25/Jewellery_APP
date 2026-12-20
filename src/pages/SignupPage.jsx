import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, Info } from 'lucide-react';
import { MEDIA } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function SignupPage() {
  const { loginDemo } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      next.name = 'Please enter your full name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (!form.password || form.password.length < 6)
      next.password = 'Password must be at least 6 characters.';
    if (form.confirm !== form.password) next.confirm = 'Passwords do not match.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    loginDemo({ name: form.name.trim(), email: form.email.trim() });
    navigate('/');
  };

  return (
    <section className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-visual">
          <img src={MEDIA.kundanSet} alt="Royal Kundan necklace and earrings" />
          <div className="auth-visual-overlay">
            <span className="eyebrow" style={{ color: 'var(--champagne)' }}>
              Join Aurelia Jewels
            </span>
            <h2>Curate Your Personal Heirloom List</h2>
            <p>
              Enjoy effortless wishlist saving, private seasonal previews, and serene demo
              checkout.
            </p>
          </div>
        </div>

        <div className="auth-form-panel">
          <span className="eyebrow">Demo Registration</span>
          <h1>Create Account</h1>
          <p className="text-muted" style={{ fontSize: '0.9rem' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--gold-deep)', fontWeight: 600 }}>
              Sign in here
            </Link>
          </p>

          <div className="demo-notice" style={{ marginTop: 18, marginBottom: 0 }}>
            <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>Frontend-only demo signup — no data is sent to any server.</span>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="signup-name" className="form-label">Full Name</label>
              <input
                id="signup-name"
                type="text"
                placeholder="e.g., Meera Nair"
                className={`form-control ${errors.name ? 'error' : ''}`}
                value={form.name}
                onChange={(e) => {
                  setForm((f) => ({ ...f, name: e.target.value }));
                  if (errors.name) setErrors((err) => ({ ...err, name: '' }));
                }}
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="signup-email" className="form-label">Email Address</label>
              <input
                id="signup-email"
                type="email"
                placeholder="you@example.com"
                className={`form-control ${errors.email ? 'error' : ''}`}
                value={form.email}
                onChange={(e) => {
                  setForm((f) => ({ ...f, email: e.target.value }));
                  if (errors.email) setErrors((err) => ({ ...err, email: '' }));
                }}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="signup-password" className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="signup-password"
                  type={showPwd ? 'text' : 'password'}
                  placeholder="Create a password (min 6 chars)"
                  className={`form-control ${errors.password ? 'error' : ''}`}
                  style={{ paddingRight: 44 }}
                  value={form.password}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, password: e.target.value }));
                    if (errors.password) setErrors((err) => ({ ...err, password: '' }));
                  }}
                />
                <button
                  type="button"
                  className="icon-btn"
                  style={{ position: 'absolute', right: 4, top: '50%', transform: 'translateY(-50%)', width: 34, height: 34 }}
                  onClick={() => setShowPwd((v) => !v)}
                  aria-label={showPwd ? 'Hide password' : 'Show password'}
                >
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="signup-confirm" className="form-label">Confirm Password</label>
              <input
                id="signup-confirm"
                type={showPwd ? 'text' : 'password'}
                placeholder="Re-enter your password"
                className={`form-control ${errors.confirm ? 'error' : ''}`}
                value={form.confirm}
                onChange={(e) => {
                  setForm((f) => ({ ...f, confirm: e.target.value }));
                  if (errors.confirm) setErrors((err) => ({ ...err, confirm: '' }));
                }}
              />
              {errors.confirm && <span className="form-error">{errors.confirm}</span>}
            </div>

            <button type="submit" className="btn btn-primary btn-lg btn-block" style={{ marginTop: 6 }}>
              Create Demo Account
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
