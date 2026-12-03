import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { categories, getCategoryBySlug } from '../data/categories';
import { getProductsByCategory } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function CategoryPage() {
  const { categorySlug } = useParams();
  const category = getCategoryBySlug(categorySlug);

  const [activeSubtype, setActiveSubtype] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    setActiveSubtype('All');
    setSortBy('default');
  }, [categorySlug]);

  const categoryProducts = useMemo(() => {
    if (!category) return [];
    let list = getProductsByCategory(category.slug);

    if (activeSubtype !== 'All') {
      list = list.filter((p) => p.subtype === activeSubtype);
    }

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [category, activeSubtype, sortBy]);

  if (!category) {
    return (
      <section className="section">
        <div className="container empty-state card">
          <h2>Category Not Found</h2>
          <p>The department you are looking for doesn&apos;t exist.</p>
          <Link to="/products" className="btn btn--primary">
            Back to All Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/products">Products</Link>
            <ChevronRight size={14} />
            <span>{category.name}</span>
          </nav>

          <h1 className="page-banner__title">{category.name}</h1>
          <p className="page-banner__desc">{category.heroSubtitle}</p>

          {/* Quick switcher between category pages */}
          <div className="category-pills">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/products/${cat.slug}`}
                className={`pill ${cat.slug === category.slug ? 'pill--active' : ''}`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="toolbar">
            <div className="chip-group">
              {category.subtypes.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  className={`chip ${activeSubtype === sub ? 'chip--active' : ''}`}
                  onClick={() => setActiveSubtype(sub)}
                >
                  {sub}
                </button>
              ))}
            </div>

            <select
              className="select-input"
              aria-label="Sort category products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Sort: Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          <p className="results-count">
            Showing <strong>{categoryProducts.length}</strong> items in {category.name}
          </p>

          <div className="grid grid--3">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
