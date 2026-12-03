import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { categories } from '../data/categories';
import { products } from '../data/products';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    let list = products.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="page-banner__kicker">PC Root Catalog</span>
          <h1 className="page-banner__title">All Products</h1>
          <p className="page-banner__desc">
            Select a category below to open its dedicated page, or search and filter the entire
            catalog right here.
          </p>
        </div>
      </section>

      {/* Dedicated Branch Cards */}
      <section className="section section--compact">
        <div className="container">
          <h2 className="section__title" style={{ marginBottom: '1rem' }}>
            Explore by Department
          </h2>
          <div className="grid grid--4">
            {categories.map((cat) => (
              <CategoryCard key={cat.slug} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Filter Bar + All Products */}
      <section className="section section--tinted">
        <div className="container">
          <div className="toolbar">
            <div className="search-input">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search laptops, monitors, keyboards..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="toolbar__controls">
              <select
                className="select-input"
                aria-label="Filter by category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <select
                className="select-input"
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          <p className="results-count">
            Showing <strong>{filteredProducts.length}</strong> of {products.length} products
          </p>

          {filteredProducts.length === 0 ? (
            <div className="empty-state card">
              <h3>No matching products found</h3>
              <p>Try clearing your search term or switching categories.</p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid--3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
