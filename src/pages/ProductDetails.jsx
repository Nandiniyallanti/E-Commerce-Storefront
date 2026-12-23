
import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/CartContext";

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `https://fakestoreapi.com/products/${id}`
        );

        setProduct(response.data);
      } catch (err) {
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <h2 className="message">Loading product...</h2>;
  }

  if (error || !product) {
    return <h2 className="message">{error || "Product not found."}</h2>;
  }

  return (
    <div className="details-container">

      <img
        src={product.image}
        alt={product.title}
        className="details-image"
      />

      <div className="details-info">

        <h1>{product.title}</h1>

        <h2 className="price">
          ${product.price.toFixed(2)}
        </h2>

        <p><strong>Category:</strong> {product.category}</p>

        <p><strong>Rating:</strong> ⭐ {product.rating.rate}</p>

        <p><strong>Reviews:</strong> {product.rating.count}</p>

        <h3>Description</h3>

        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart 🛒
        </button>

        <br />
        <br />

        <Link to="/">← Continue Shopping</Link>

      </div>

    </div>
  );
}

export default ProductDetails;
