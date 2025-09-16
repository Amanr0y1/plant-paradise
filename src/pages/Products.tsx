import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { addToCart } from "../slices/cartSlice";
import { products } from "../data/products";
const Products = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const handleAdd = (id: number) => {
  const product = products.find((p) => p.id === id);
  if (product) {
    // Add quantity here:
    dispatch(addToCart({ ...product, quantity: 1 }));
  }
};

  return (
    <div style={{ padding: "2rem" }}>
      <h2>🌿 Our Plants</h2>

      {["Indoor", "Medicinal", "Flowering"].map((category) => (
        <div key={category} style={{ marginBottom: "2rem" }}>
          <h3>{category} Plants</h3>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {products
              .filter((p) => p.category === category)
              .map((p) => {
                const inCart = cartItems.find((item) => item.id === p.id);
                return (
                  <div
                    key={p.id}
                    style={{
                      border: "1px solid #ccc",
                      borderRadius: "8px",
                      padding: "1rem",
                      width: "180px",
                      textAlign: "center",
                    }}
                  >
                    <img src={p.thumbnail} alt={p.name} />
                    <h4>{p.name}</h4>
                    <p>${p.price}</p>
                    <button
                      disabled={!!inCart}
                      onClick={() => handleAdd(p.id)}
                      style={{
                        padding: "6px 12px",
                        background: inCart ? "#999" : "#38a169",
                        border: "none",
                        borderRadius: "6px",
                        color: "white",
                        cursor: inCart ? "not-allowed" : "pointer",
                      }}
                    >
                      {inCart ? "Added" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
          </div>
        </div>
      ))}
    </div>
  );
};
export default Products;