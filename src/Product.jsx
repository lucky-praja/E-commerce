import { useMemo, useState } from "react";
import Sidebar from "./Sidebar.jsx";
import ProductCard from "./productCard.jsx";
import { PRODUCTS } from "./data.js";

export default function Product() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const filtered = useMemo(() => {
    let list =
      activeCategory === "All"
        ? [...PRODUCTS] 
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [activeCategory, sort]);
  return (
    <div className="page container">
      <div className="breadcrumbs">
        <span>Home</span> / <span>Products</span>
      </div>

      <div className="products-layout">
        <Sidebar
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          sort={sort}
          onSortChange={setSort}
        />

        <div className="products-main">
          <div className="section-header">
            <div>
              
              <h2>All Products</h2>
              <p className="muted">
                Showing 1-{filtered.length} of {filtered.length} products
              </p>
            </div>
          </div>

          <div className="product-grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
