
import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
  } = useContext(CartContext);

  const grandTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your Cart is Empty 🛒</h1>
        <p>You haven't added any products yet.</p>

        <Link to="/" className="continue-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-container">

      <h1>Shopping Cart</h1>

      {cart.map((item) => (

        <div className="cart-item" key={item.id}>

          <img
            src={item.image}
            alt={item.title}
            className="cart-image"
          />

          <div className="cart-info">

            <h3>{item.title}</h3>

            <p>Price: ${item.price.toFixed(2)}</p>

            <div className="quantity-controls">

              <button onClick={() => decreaseQuantity(item.id)}>
                -
              </button>

              <span>{item.quantity}</span>

              <button onClick={() => increaseQuantity(item.id)}>
                +
              </button>

            </div>

            <p>
              Item Total: ${(item.price * item.quantity).toFixed(2)}
            </p>

            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>

          </div>

        </div>

      ))}

      <div className="cart-total">

        <h2>
          Grand Total: ${grandTotal.toFixed(2)}
        </h2>

        <Link to="/" className="continue-btn">
          Continue Shopping
        </Link>

      </div>

    </div>
  );
}

export default Cart;
