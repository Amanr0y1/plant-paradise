import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { increase, decrease, remove, clearCart } from "../slices/cartSlice";
import { Link } from "react-router-dom";
const Cart = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state: RootState) => state.cart.items);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>🛒 Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li
                key={item.id}
                style={{
                  borderBottom: "1px solid #ccc",
                  padding: "1rem 0",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <img src={item.thumbnail} alt={item.name} width={60} />
                  <div>
                    <h4>{item.name}</h4>
                    <p>${item.price}</p>
                  </div>
                </div>
                <div>
                  <button onClick={() => dispatch(decrease(item.id))}>-</button>
                  <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                  <button onClick={() => dispatch(increase(item.id))}>+</button>
                </div>
                <button onClick={() => dispatch(remove(item.id))}>❌</button>
              </li>
            ))}
          </ul>

          <h3>Total Items: {totalItems}</h3>
          <h3>Total Cost: ${totalCost}</h3>

          <button
            onClick={() => alert("Checkout Coming Soon!")}
            style={{ marginRight: "1rem", padding: "8px 16px" }}
          >
            Checkout
          </button>

          <Link to="/products">
            <button style={{ marginRight: "1rem", padding: "8px 16px" }}>
              Continue Shopping
            </button>
          </Link>

          <button onClick={() => dispatch(clearCart())} style={{ padding: "8px 16px" }}>
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
};
export default Cart;