import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="hero-eyebrow">BIG SALE</p>
        <h1 className="hero-title">Up to 50% Off</h1>
        <p className="hero-subtitle">On Selected Products</p>
        <p className="hero-description">
          Shop the latest products at amazing discounts. Limited time offer!
        </p>
        <Link to="/product" className="btn btn-primary">
          Shop Now
        </Link>
      </div>
      <div className="hero-art">
        
        <span className="hero-main" img src="https://images.unsplash.com/file-1715714113747-b8b0561c490eimage?w=416&dpr=2&auto=format&fit=crop&q=60"></span>
      </div>
    </section>
  );
}
