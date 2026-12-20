import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function ContactPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = 'Please share a brief message (at least 10 characters).';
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
    setSubmitted(true);
    showToast('Your message has been received (demo submission)', 'success');
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">Concierge Care</span>
          <h1>Contact Us</h1>
          <p>
            Whether you’re choosing a bridal suite, inquiring about sizing, or seeking gift advice,
            our team is warmly here to assist.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info-card">
              <div>
                <span className="eyebrow">Reach Our Atelier</span>
                <h2 style={{ fontSize: '2rem', marginTop: 6 }}>We’d Love to Hear From You</h2>
                <p className="text-muted" style={{ marginTop: 8, fontSize: '0.92rem' }}>
                  Placeholder contact details below are provided for demonstration purposes.
                </p>
              </div>

              <div className="contact-item">
                <span className="contact-item-icon"><Phone size={19} /></span>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.9rem' }}>Telephone</strong>
                  <span className="text-muted" style={{ fontSize: '0.9rem' }}>
                    +91 98200 00000
                  </span>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-item-icon"><Mail size={19} /></span>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.9rem' }}>Email Concierge</strong>
                  <span className="text-muted" style={{ fontSize: '0.9rem' }}>
                    concierge@aureliajewels.demo
                  </span>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-item-icon"><MapPin size={19} /></span>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.9rem' }}>Flagship Boutique</strong>
                  <span className="text-muted" style={{ fontSize: '0.9rem' }}>
                    24 Heritage Arcade, Bandra West, Mumbai 400050 (Placeholder Address)
                  </span>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-item-icon"><Clock size={19} /></span>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.9rem' }}>Opening Hours</strong>
                  <span className="text-muted" style={{ fontSize: '0.9rem' }}>
                    Monday – Saturday: 10:30 AM – 7:30 PM<br />
                    Sunday: By Private Appointment
                  </span>
                </div>
              </div>

              <div className="divider" style={{ margin: '6px 0' }} />

              <a
                href="https://wa.me/919820000000?text=Hello%20Aurelia%20Jewels%2C%20I%20would%20like%20assistance%20with%20a%20collection."
                target="_blank"
                rel="noopener noreferrer"
                className="btn whatsapp-btn btn-lg btn-block"
              >
                <MessageCircle size={19} />
                Chat on WhatsApp (Placeholder Link)
              </a>
            </div>

            <div className="checkout-card">
              <h2 className="checkout-section-title">Send a Message</h2>

              {submitted && (
                <div
                  style={{
                    backgroundColor: 'var(--success-bg)',
                    border: '1px solid var(--success-border)',
                    color: 'var(--success-text)',
                    padding: '14px 16px',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 20,
                    fontSize: '0.88rem',
                  }}
                >
                  <CheckCircle2 size={18} />
                  <span>Thank you! Your demo enquiry has been recorded.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="c-name" className="form-label">Your Name *</label>
                    <input
                      id="c-name"
                      name="name"
                      type="text"
                      placeholder="Full name"
                      className={`form-control ${errors.name ? 'error' : ''}`}
                      value={form.name}
                      onChange={handleChange}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="c-email" className="form-label">Email Address *</label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      className={`form-control ${errors.email ? 'error' : ''}`}
                      value={form.email}
                      onChange={handleChange}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="c-phone" className="form-label">Phone (Optional)</label>
                    <input
                      id="c-phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 98200 00000"
                      className="form-control"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="c-subject" className="form-label">Subject</label>
                    <input
                      id="c-subject"
                      name="subject"
                      type="text"
                      placeholder="Bridal Consultation, Sizing, Gift..."
                      className="form-control"
                      value={form.subject}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="c-message" className="form-label">Message *</label>
                  <textarea
                    id="c-message"
                    name="message"
                    placeholder="How may our jewellery concierge assist you?"
                    className={`form-control ${errors.message ? 'error' : ''}`}
                    value={form.message}
                    onChange={handleChange}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary btn-lg">
                  <Send size={16} />
                  Send Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
