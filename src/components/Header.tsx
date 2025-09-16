import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store";
const Header = () => {
  const totalItems = useSelector((state: RootState) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem",
        background: "#2f855a",
        color: "white",
      }}
    >
      <h1>🌱 Plant Paradise</h1>
      <nav>
        <Link to="/" style={{ margin: "0 1rem", color: "white" }}>
          Home
        </Link>
        <Link to="/products" style={{ margin: "0 1rem", color: "white" }}>
          Products
        </Link>
        <Link to="/cart" style={{ margin: "0 1rem", color: "white" }}>
          🛒 Cart ({totalItems})
        </Link>
      </nav>
    </header>
  );
};
export default Header;