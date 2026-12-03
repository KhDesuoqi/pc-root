import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Heart, ShoppingCart, Star, CheckCircle2 } from 'lucide-react';
import { getProductById, getProductsByCategory } from '../data/products';
import { getCategoryBySlug } from '../data/categories';
import { useStore } from '../context/StoreContext';
import ProductVisual from '../components/ProductVisual';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = getProductById(id);
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <section className="section">
        <div className="container empty-state card">
          <h2>Product Not Found</h2>
          <p>We couldn&apos;t find the item you requested.</p>
          <Link to="/products" className="btn btn--primary">
            Back to Products
          </Link>
        </div>
      </section>
    );
  }

  const category = getCategoryBySlug(product.category);
  const isSaved = wishlist.includes(product.id);
  const related = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  return (
    <section className="section">
      <div className="container">
        <nav className="breadcrumbs breadcrumbs--dark" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to="/products">Products</Link>
          <ChevronRight size={14} />
          {category && (
            <>
              <Link to={`/products/${category.slug}`}>{category.name}</Link>
              <ChevronRight size={14} />
            </>
          )}
          <span>{product.name}</span>
        </nav>

        <div className="detail-grid card card--padded">
          <div className="detail-media">
            {product.badge && <span className="product-badge">{product.badge}</span>}
            <ProductVisual category={product.category} size="detail" />
          </div>

          <div className="detail-info">
            <span className="product-card__brand">{product.brand}</span>
            <h1 className="detail-title">{product.name}</h1>

            <div className="detail-rating">
              <Star size={16} fill="#0D9488" stroke="#0D9488" />
              <strong>{product.rating}</strong>
              <span>({product.reviews} verified reviews)</span>
              <span className="stock-tag">
                <CheckCircle2 size={14} /> In Stock ({product.stock} left)
              </span>
            </div>

            <div className="price-group price-group--lg">
              <span className="price-current">${product.price.toLocaleString()}</span>
              {product.oldPrice && (
                <span className="price-old">${product.oldPrice.toLocaleString()}</span>
              )}
            </div>

            <p className="body-text">{product.shortDescription}</p>

            <div className="detail-actions">
              <div className="qty-control">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="btn btn--primary btn--lg"
                onClick={() => addToCart(product, quantity)}
              >
                <ShoppingCart size={18} /> Add to Cart
              </button>

              <button
                type="button"
                className={`btn btn--secondary ${isSaved ? 'btn--saved' : ''}`}
                onClick={() => toggleWishlist(product.id, product.name)}
              >
                <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} />
                {isSaved ? 'Saved' : 'Wishlist'}
              </button>
            </div>

            <div className="specs-box">
              <h3>Technical Specifications</h3>
              <dl className="specs-list">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="specs-row">
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div style={{ marginTop: '3.5rem' }}>
            <h2 className="section__title" style={{ marginBottom: '1.25rem' }}>
              More in {category?.name}
            </h2>
            <div className="grid grid--3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
