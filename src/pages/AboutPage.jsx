import { Link } from 'react-router-dom';
import { Award, Heart, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { MEDIA } from '../data/products';

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Hallmarked Purity',
    desc: 'Every 22K gold piece is BIS Hallmarked and every diamond is accompanied by transparent grading certification.',
  },
  {
    icon: Sparkles,
    title: 'Artisanal Heritage',
    desc: 'Our master goldsmiths blend centuries-old filigree, polki, and Kundan techniques with balanced modern silhouettes.',
  },
  {
    icon: Heart,
    title: 'Effortless Comfort',
    desc: 'Weighted with precision and polished smoothly inside out so every piece feels serene from morning until midnight.',
  },
  {
    icon: Award,
    title: 'Lifetime Care',
    desc: 'Complimentary annual cleaning, gentle re-polishing, and transparent lifetime exchange value for every creation.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">Our Heritage</span>
          <h1>The Story of Aurelia Jewels</h1>
          <p>
            Born from a reverence for quiet luxury, honest craftsmanship, and heirlooms crafted to
            be treasured across generations.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split-section">
            <div className="split-media">
              <img
                src={MEDIA.atelierCraft}
                alt="Master artisan inspecting a handcrafted 22K gold diamond ring at the workbench"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <span className="eyebrow">Crafted With Intention</span>
              <h2 className="section-title">Where Tradition Meets Calm Modernity</h2>
              <p style={{ color: 'var(--warm-brown)', lineHeight: 1.8 }}>
                Aurelia Jewels began as a small family atelier dedicated to creating jewellery that
                whispers elegance rather than shouting for attention. Over three decades, our
                goldsmiths have refined every curve, clasp, and pearl drop to celebrate beauty in
                its purest, most comforting form.
              </p>
              <p style={{ color: 'var(--warm-brown)', lineHeight: 1.8 }}>
                Whether you are selecting a bridal Kundan choker passed down through vows or a
                featherlight daily-wear solitaire, each creation is finished by hand in warm ivory
                light and inspected for lifetime durability.
              </p>
              <div style={{ marginTop: 8 }}>
                <Link to="/shop" className="btn btn-primary">
                  Explore Our Creations
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="stats-row">
            <div>
              <div className="stat-number">30+</div>
              <div className="stat-label">Years of Fine Craftsmanship</div>
            </div>
            <div>
              <div className="stat-number">18,000+</div>
              <div className="stat-label">Families Celebrated</div>
            </div>
            <div>
              <div className="stat-number">100%</div>
              <div className="stat-label">BIS Hallmarked & Certified</div>
            </div>
            <div>
              <div className="stat-number">45+</div>
              <div className="stat-label">Master Atelier Artisans</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Mission & Values</span>
            <h2 className="section-title">Why Patrons Choose Aurelia</h2>
            <p className="section-subtitle">
              Our mission is simple: deliver luminous, heirloom-grade jewellery with gentle warmth,
              complete transparency, and enduring comfort for every age group.
            </p>
          </div>

          <div className="values-grid">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <article key={val.title} className="value-card">
                  <span className="value-card-icon">
                    <Icon size={22} />
                  </span>
                  <h3>{val.title}</h3>
                  <p>{val.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container text-center">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            Private Styling
          </span>
          <h2 className="section-title" style={{ marginTop: 10 }}>
            Visit Our Serene Showroom
          </h2>
          <p className="section-subtitle" style={{ margin: '12px auto 28px' }}>
            Experience bridal trousseau curation, bespoke ring sizing, and heirloom consultations
            at your own unhurried pace.
          </p>
          <Link to="/contact" className="btn btn-gold btn-lg">
            Schedule a Visit
          </Link>
        </div>
      </section>
    </div>
  );
}
