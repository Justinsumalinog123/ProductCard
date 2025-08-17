import React from "react";

export default function ProductCard({ image, name, price, description, onBuy }) {
  return (
    <div className="card">
      {/* Product Image */}
      <img src={image} alt={name} className="card-img" />

      {/* Product Name */}
      <h2>{name}</h2>

      {/* Product Price */}
      <p className="price">₱{price}</p>

      {/* Product Description */}
      <p>{description}</p>

      {/* Buy Button */}
      <button onClick={() => onBuy(name)}>Buy Now</button>
    </div>
  );
}
