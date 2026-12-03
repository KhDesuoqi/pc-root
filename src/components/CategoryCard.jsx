import { Link } from 'react-router-dom';
import { ArrowRight, Laptop, Headphones, Monitor, Cpu } from 'lucide-react';

const ICON_MAP = {
  laptops: Laptop,
  accessories: Headphones,
  monitors: Monitor,
  components: Cpu,
};

export default function CategoryCard({ category }) {
  const Icon = ICON_MAP[category.slug] || Cpu;

  return (
    <Link to={`/products/${category.slug}`} className="category-card">
      <div className="category-card__top">
        <span className="category-card__icon">
          <Icon size={24} />
        </span>
        <span className="category-card__count">{category.itemCountLabel}</span>
      </div>
      <h3 className="category-card__title">{category.name}</h3>
      <p className="category-card__desc">{category.shortDesc}</p>
      <span className="category-card__cta">
        Explore {category.name} <ArrowRight size={16} />
      </span>
    </Link>
  );
}
