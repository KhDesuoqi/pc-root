import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="empty-state card">
          <span className="page-banner__kicker">404</span>
          <h2>Page Not Found</h2>
          <p>The page you are looking for might have been moved or doesn&apos;t exist.</p>
          <Link to="/" className="btn btn--primary">
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
