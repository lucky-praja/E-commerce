import { Link } from "react-router-dom";
import Rating from "./Rating.jsx";
import { currency } from "./data.js";

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-card-image" style={{ background: product.color }}>
        {product.image ? (
          <img src={product.image} alt={product.name} className="product-card-img" />
        ) : (
          <span>{product.emoji}</span>
        )}
      </div>
      <div className="product-card-body">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-category">{product.category}</p>
        <div className="product-card-price-row">
          <span className="price">{currency(product.price)}</span>
          {product.mrp && <span className="mrp">{currency(product.mrp)}</span>}
        </div>
        <Rating value={product.rating} reviews={product.reviews} />
      </div>
    </Link>
  );
}