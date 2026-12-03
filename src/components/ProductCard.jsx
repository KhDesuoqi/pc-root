import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductVisual from './ProductVisual';

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const isSaved = wishlist.includes(product.id);

  return (
    <article className="product-card">
      <div className="product-card__media">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          type="button"
          className={`wishlist-btn ${isSaved ? 'wishlist-btn--active' : ''}`}
          aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={() => toggleWishlist(product.id, product.name)}
        >
          <Heart size={17} fill={isSaved ? 'currentColor' : 'none'} />
        </button>

        <Link to={`/product/${product.id}`} className="product-card__visual-link">
          <ProductVisual category={product.category} />
        </Link>
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__brand">{product.brand}</span>
          <span className="product-card__rating">
            <Star size={14} fill="#0D9488" stroke="#0D9488" />
            {product.rating} ({product.reviews})
          </span>
        </div>

        <Link to={`/product/${product.id}`} className="product-card__title">
          {product.name}
        </Link>

        <p className="product-card__desc">{product.shortDescription}</p>

        <div className="product-card__footer">
          <div className="price-group">
            <span className="price-current">${product.price.toLocaleString()}</span>
            {product.oldPrice && (
              <span className="price-old">${product.oldPrice.toLocaleString()}</span>
            )}
          </div>

          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => addToCart(product, 1)}
          >
            <ShoppingCart size={15} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
