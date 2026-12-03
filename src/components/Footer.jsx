import { Link } from 'react-router-dom';
import { Cpu } from 'lucide-react';
import { categories } from '../data/categories';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Link to="/" className="brand brand--light">
            <span className="brand__icon">
              <Cpu size={19} />
            </span>
            <span className="brand__text">
              PC <strong>Root</strong>
            </span>
          </Link>
          <p className="footer__desc">
            Thoughtfully curated laptops, monitors, PC components, and desk accessories built for
            developers, creators, and gamers.
          </p>
        </div>

        <div>
          <h4 className="footer__heading">Categories</h4>
          <ul className="footer__list">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link to={`/products/${cat.slug}`}>{cat.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="footer__heading">Store</h4>
          <ul className="footer__list">
            <li>
              <Link to="/products">All Products</Link>
            </li>
            <li>
              <Link to="/about">About PC Root</Link>
            </li>
            <li>
              <Link to="/account">My Account</Link>
            </li>
            <li>
              <Link to="/cart">Shopping Cart</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="footer__heading">Support</h4>
          <p className="footer__meta">support@pcroot.dev</p>
          <p className="footer__meta">Sun – Thu: 9:00 AM – 8:00 PM</p>
          <p className="footer__meta">2-Year Hardware Warranty on all orders</p>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} PC Root. All rights reserved.</span>
        <span>Built with React & Vite</span>
      </div>
    </footer>
  );
}
