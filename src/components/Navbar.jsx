import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Cpu, ShoppingCart, User, Menu, X, ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { categories } from '../data/categories';

export default function Navbar() {
  const { cartCount } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const closeMenus = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="brand" onClick={closeMenus}>
          <span className="brand__icon">
            <Cpu size={20} />
          </span>
          <span className="brand__text">
            PC <strong>Root</strong>
          </span>
        </Link>

        <nav className={`nav-links ${mobileOpen ? 'nav-links--open' : ''}`}>
          <NavLink to="/" end className="nav-link" onClick={closeMenus}>
            Home
          </NavLink>

          <div
            className="nav-dropdown"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <NavLink to="/products" className="nav-link nav-dropdown__trigger" onClick={closeMenus}>
              Products <ChevronDown size={15} />
            </NavLink>
            <div className={`nav-dropdown__menu ${dropdownOpen ? 'nav-dropdown__menu--open' : ''}`}>
              <Link to="/products" className="nav-dropdown__item" onClick={closeMenus}>
                All Products
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/products/${cat.slug}`}
                  className="nav-dropdown__item"
                  onClick={closeMenus}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          <NavLink to="/about" className="nav-link" onClick={closeMenus}>
            About
          </NavLink>
          <NavLink to="/account" className="nav-link" onClick={closeMenus}>
            Account
          </NavLink>
        </nav>

        <div className="navbar__actions">
          <Link to="/account" className="icon-btn" aria-label="User Account" onClick={closeMenus}>
            <User size={19} />
          </Link>

          <Link to="/cart" className="cart-btn" aria-label="Shopping Cart" onClick={closeMenus}>
            <ShoppingCart size={19} />
            <span className="cart-btn__label">Cart</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          <button
            type="button"
            className="icon-btn mobile-toggle"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
