import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Package, Heart, Save } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function AccountPage() {
  const { user, orders, wishlist, updateUserProfile } = useStore();
  const [activeTab, setActiveTab] = useState('profile');
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
  });

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateUserProfile(formData);
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="page-banner__kicker">{user.tier}</span>
          <h1 className="page-banner__title">Welcome back, {user.name}</h1>
          <p className="page-banner__desc">
            Manage your personal details, track your PC Root orders, and revisit saved gear.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container account-layout">
          <aside className="account-nav card">
            <button
              type="button"
              className={`account-tab ${activeTab === 'profile' ? 'account-tab--active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <User size={18} /> Profile Details
            </button>
            <button
              type="button"
              className={`account-tab ${activeTab === 'orders' ? 'account-tab--active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <Package size={18} /> Order History ({orders.length})
            </button>
            <button
              type="button"
              className={`account-tab ${activeTab === 'wishlist' ? 'account-tab--active' : ''}`}
              onClick={() => setActiveTab('wishlist')}
            >
              <Heart size={18} /> Saved Wishlist ({savedProducts.length})
            </button>
          </aside>

          <div className="account-content">
            {activeTab === 'profile' && (
              <form className="card card--padded" onSubmit={handleSaveProfile}>
                <h2 style={{ marginBottom: '1.25rem' }}>Profile Information</h2>
                <div className="form-grid">
                  <label className="form-field">
                    <span>Full Name</span>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </label>

                  <label className="form-field">
                    <span>Email Address</span>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </label>

                  <label className="form-field">
                    <span>Phone Number</span>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </label>

                  <label className="form-field">
                    <span>Member Since</span>
                    <input type="text" value={user.memberSince} disabled />
                  </label>

                  <label className="form-field form-field--full">
                    <span>Shipping Address</span>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </label>
                </div>

                <div style={{ marginTop: '1.5rem' }}>
                  <button type="submit" className="btn btn--primary">
                    <Save size={16} /> Save Changes
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'orders' && (
              <div className="orders-list">
                {orders.length === 0 ? (
                  <div className="empty-state card">
                    <h3>No orders yet</h3>
                    <p>Your completed orders will appear here.</p>
                    <Link to="/products" className="btn btn--primary">
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  orders.map((order) => (
                    <div key={order.id} className="order-card card card--padded">
                      <div className="order-card__header">
                        <div>
                          <strong>{order.id}</strong>
                          <span className="order-card__date">Placed on {order.date}</span>
                        </div>
                        <div className="order-card__right">
                          <span className="status-badge">{order.status}</span>
                          <strong>${order.total.toLocaleString()}</strong>
                        </div>
                      </div>
                      <ul className="order-card__items">
                        {order.items.map((item) => (
                          <li key={item.id}>
                            <Link to={`/product/${item.id}`}>{item.name}</Link>
                            <span>
                              {item.quantity} × ${item.price.toLocaleString()}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                {savedProducts.length === 0 ? (
                  <div className="empty-state card">
                    <h3>Your wishlist is empty</h3>
                    <p>Tap the heart icon on any product to save it for later.</p>
                    <Link to="/products" className="btn btn--primary">
                      Explore Products
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid--2">
                    {savedProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
