import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, Info } from 'lucide-react';
import { MEDIA } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function LoginPage() {
  const { loginDemo } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (!form.password || form.password.length < 6)
      next.password = 'Password must be at least 6 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const derivedName = form.email
      .split('@')[0]
      .replace(/[._-]/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
    loginDemo({ name: derivedName, email: form.email.trim() });
    navigate('/');
  };

  return (
    <section className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-visual">
          <img src={MEDIA.bridalChoker} alt="Luxury bridal champagne choker" />
          <div className="auth-visual-overlay">
            <span className="eyebrow" style={{ color: 'var(--champagne)' }}>
              Aurelia Member Circle
            </span>
            <h2>Welcome Back to Quiet Elegance</h2>
            <p>
              Sign in to access your saved wishlist, personal style preferences, and demo order
              history.
            </p>
          </div>
        </div>

        <div className="auth-form-panel">
          <span className="eyebrow">Demo Account</span>
          <h1>Sign In</h1>
          <p className="text-muted" style={{ fontSize: '0.9rem' }}>
            New to Aurelia Jewels?{' '}
            <Link to="/signup" style={{ color: 'var(--gold-deep)', fontWeight: 600 }}>
              Create an account
            </Link>
          </p>

          <div className="demo-notice" style={{ marginTop: 18, marginBottom: 0 }}>
            <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>Demo login only — enter any valid email and 6+ character password.</span>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="login-email" className="form-label">Email Address</label>
              <input
                id="login-email"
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
              <label htmlFor="login-password" className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="login-password"
                  type={showPwd ? 'text' : 'password'}
                  placeholder="Enter your password"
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

            <button type="submit" className="btn btn-primary btn-lg btn-block" style={{ marginTop: 6 }}>
              Sign In (Demo)
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
