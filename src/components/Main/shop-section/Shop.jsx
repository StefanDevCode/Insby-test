import React, { useState } from "react";
import products from "./Products.js";
import "./Shop.css";
import paw from "../../../assets/pictures/Paws/coloredPaws.png";
import ProductCard from "./ProductCard.jsx";

const Shop = () => {
  // FIKSNI redosled kategorija
  const categories = ["Random", "Cats", "Dogs", "Fish", "Birds"];
  const [activeCategory, setActiveCategory] = useState("Random");

  // Funkcija za filtriranje proizvoda
  const getFilteredProducts = () => {
    if (activeCategory === "Random") {
      return products.sort(() => 0.5 - Math.random()).slice(0, 3);
    }
    return products.filter((p) => p.category === activeCategory);
  };

  return (
    <section className="main-sections">
      <div className="shop-section-container container">
        {/* Header */}
        <div className="shop-header align-items-center">
          <div className="shop-image">
            <img src={paw} alt="paw print" />
          </div>
          <h2 className="section-title">Shop</h2>
        </div>

        {/* Products */}
        <div className="shop-products">
          <h3 className="shop-subtitle">Featured Products</h3>

          {/* Tabs */}
          <div className="shop-tabs mb-4">
            <ul className="shop-categories nav" id="shopTabs" role="tablist">
              {categories.map((cat, index) => (
                <li
                  key={index}
                  className={`nav-item ${
                    activeCategory === cat ? "active" : ""
                  }`}
                  onClick={() => setActiveCategory(cat)}
                  role="tab"
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>

          {/* Grid */}
          <div className="row g-4 justify-content-center text-center mb-2">
            {getFilteredProducts().map((product) => (
              <div key={product.id} className="col-12 col-sm-6 col-lg-4">
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* View More */}
          <div className="shop-view-more">
            <a href="#">View more &gt;&gt;&gt;</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Shop;
