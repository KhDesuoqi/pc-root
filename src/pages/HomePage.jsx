import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, RefreshCw, Sparkles } from 'lucide-react';
import { categories } from '../data/categories';
import { products } from '../data/products';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const featuredProducts = products.filter((p) => p.featured);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="eyebrow">
              <Sparkles size={14} /> Built for Makers, Coders & Gamers
            </span>
            <h1 className="hero__title">
              Upgrade Your Setup from the <span>Root</span> Up.
            </h1>
            <p className="hero__subtitle">
              Discover high-performance laptops, crisp 4K monitors, precision peripherals, and
              dependable PC components—handpicked and tested by PC Root.
            </p>
            <div className="hero__actions">
              <Link to="/products" className="btn btn--primary btn--lg">
                Shop All Products <ArrowRight size={18} />
              </Link>
              <Link to="/products/laptops" className="btn btn--outline-light btn--lg">
                Explore Laptops
              </Link>
            </div>
          </div>

          <div className="hero__panel">
            <div className="hero__stat-card">
              <span className="hero__stat-num">16+</span>
              <span className="hero__stat-label">Curated Hardware Picks</span>
            </div>
            <div className="hero__stat-card">
              <span className="hero__stat-num">4</span>
              <span className="hero__stat-label">Dedicated Store Branches</span>
            </div>
            <div className="hero__stat-card">
              <span className="hero__stat-num">2 Yr</span>
              <span className="hero__stat-label">Direct Hardware Warranty</span>
            </div>
            <div className="hero__stat-card">
              <span className="hero__stat-num">10%</span>
              <span className="hero__stat-label">Off with code PCROOT10</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section">
        <div className="container">
          <div className="section__header">
            <div>
              <h2 className="section__title">Shop by Category</h2>
              <p className="section__subtitle">
                Choose a department to jump directly into its dedicated storefront.
              </p>
            </div>
            <Link to="/products" className="text-link">
              View full catalog <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid--4">
            {categories.map((cat) => (
              <CategoryCard key={cat.slug} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section section--tinted">
        <div className="container">
          <div className="section__header">
            <div>
              <h2 className="section__title">Featured Hardware</h2>
              <p className="section__subtitle">
                Our most popular gear rated highly by engineers and gamers.
              </p>
            </div>
            <Link to="/products" className="text-link">
              See all products <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid--3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            <div className="feature-box">
              <span className="feature-box__icon">
                <Truck size={22} />
              </span>
              <h3>Free Express Shipping</h3>
              <p>Complimentary tracked delivery on all orders over $250.</p>
            </div>
            <div className="feature-box">
              <span className="feature-box__icon">
                <ShieldCheck size={22} />
              </span>
              <h3>2-Year PC Root Warranty</h3>
              <p>Every laptop, monitor, and component is backed by hassle-free support.</p>
            </div>
            <div className="feature-box">
              <span className="feature-box__icon">
                <RefreshCw size={22} />
              </span>
              <h3>30-Day Easy Returns</h3>
              <p>Test your gear at your own desk with straightforward 30-day returns.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
