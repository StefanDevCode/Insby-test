import React, { useState, useEffect, useRef } from "react";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const [showOverlay, setShowOverlay] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);
  const cardRef = useRef(null);

  // Zatvori overlay kad quantity padne ispod 1
  useEffect(() => {
    if (quantity < 1) {
      setQuantity(0);
      setShowOverlay(false);
    }
  }, [quantity]);

  // Klik van kartice -> zatvori overlay
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (cardRef.current && !cardRef.current.contains(e.target)) {
        setShowOverlay(false);
      }
    };
    if (showOverlay) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showOverlay]);

  const toggleOverlay = () => {
    setShowOverlay(!showOverlay);
  };

  const increaseQuantity = () => setQuantity(quantity + 1);
  const decreaseQuantity = () => setQuantity(quantity - 1);

  return (
    <div className="product-card" ref={cardRef}>
      <img
        src={product.src}
        alt={product.alt}
        className="img-fluid shop-product"
        onClick={toggleOverlay}
      />

      {showOverlay && (
        <div className="overlay">
          {/* Gornji red: cena i srce */}
          <div className="overlay-top">
            <div>
              <p className="price">{product.price}</p>
            </div>
            <div>
              <img
                src={product.like}
                alt="heart icon"
                className={`heart ${liked ? "liked" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setLiked(!liked);
                }}
              />
            </div>
          </div>
          <div>
            <h2>{product.title}</h2>
            <p className="desc">{product.desc}</p>
          </div>

          {/* Donji red: quantity i Add to cart */}
          <div className="overlay-bottom">
            <div className="quantity-controls">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  increaseQuantity();
                }}
              >
                +
              </button>
              <span>{quantity}</span>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  decreaseQuantity();
                }}
              >
                -
              </button>
            </div>

            <button
              className="add-to-cart"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              Add to cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductCard;
