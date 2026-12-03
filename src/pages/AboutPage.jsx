import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Cpu, HeartHandshake, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="page-banner__kicker">About Us</span>
          <h1 className="page-banner__title">Hardware Without the Noise.</h1>
          <p className="page-banner__desc">
            PC Root started with a simple idea: finding reliable tech shouldn&apos;t mean scrolling
            through hundreds of confusing specs. We curate hardware that lasts.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div className="card card--padded">
            <h2>Our Mission</h2>
            <p className="body-text">
              Whether you&apos;re writing your first line of code, rendering 4K video, or building a
              quiet custom workstation, your tools should feel effortless. At{' '}
              <strong>PC Root</strong>, we evaluate thermals, color accuracy, build quality, and
              long-term reliability before any product enters our catalog.
            </p>
            <ul className="check-list">
              <li>
                <CheckCircle2 size={18} /> Curated across 4 core departments: Laptops, Accessories,
                Monitors &amp; Components
              </li>
              <li>
                <CheckCircle2 size={18} /> Transparent specifications with zero hidden compromises
              </li>
              <li>
                <CheckCircle2 size={18} /> Real human support from hardware enthusiasts
              </li>
            </ul>
            <div style={{ marginTop: '1.5rem' }}>
              <Link to="/products" className="btn btn--primary">
                Browse the Store <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="about-values">
            <div className="feature-box">
              <span className="feature-box__icon">
                <Cpu size={22} />
              </span>
              <h3>Tested by Builders</h3>
              <p>Every SKU is benchmarked for acoustics, thermal headroom, and everyday comfort.</p>
            </div>
            <div className="feature-box">
              <span className="feature-box__icon">
                <HeartHandshake size={22} />
              </span>
              <h3>Customer-First Care</h3>
              <p>Direct replacements and clear troubleshooting without endless ticket loops.</p>
            </div>
            <div className="feature-box">
              <span className="feature-box__icon">
                <Award size={22} />
              </span>
              <h3>Built to Last</h3>
              <p>We prioritize repairable, upgradeable laptops and standard-form-factor parts.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
