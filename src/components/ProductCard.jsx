
import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.title}
        className="product-image"
      />

      <h3>{product.title}</h3>

      <p className="price">
        ${product.price.toFixed(2)}
      </p>

      <p className="rating">
        ⭐ {product.rating.rate} ({product.rating.count} reviews)
      </p>

      <div className="product-buttons">

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <Link to={`/product/${product.id}`}>
          View Details
        </Link>

      </div>

    </div>
  );
}

export default ProductCard;
