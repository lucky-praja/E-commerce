import { Link } from "react-router-dom";
import Hero from "./hero.jsx";
import ProductCard from "./productCard.jsx";
import { PRODUCTS, FEATURED_IDS } from "./data.js";

export default function Pages() {
  const featured = PRODUCTS.filter((p) => FEATURED_IDS.includes(p.id));

  return (
    <div className="page container">
      <Hero />

      <div className="section-header">
        <h2>Featured Products</h2>
        <Link to="/products" className="view-all-link">
          View All →
        </Link>
      </div>

      <div className="product-grid">
        {featured.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
