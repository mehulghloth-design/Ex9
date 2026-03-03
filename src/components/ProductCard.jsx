import React from "react";

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div data-testid="product-card">
      <h3>{product.name}</h3>
      <p>Price: ₹{product.price}</p>
      <button onClick={() => onAddToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;