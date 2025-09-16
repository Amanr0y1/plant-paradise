import { Link } from "react-router-dom";
const Landing = () => {
  return (
    <div
      style={{
        backgroundImage: "url('https://picsum.photos/seed/plants/800/400')",
        backgroundSize: "cover",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textShadow: "2px 2px 4px rgba(0,0,0,0.7)",
      }}
    >
      <h1>🌱 Plant Paradise</h1>
      <p style={{ maxWidth: "500px", textAlign: "center" }}>
        Welcome to Plant Paradise! We bring you the healthiest and most
        beautiful houseplants, carefully categorized for your needs. From
        indoor greens to flowering beauties, we have something for everyone.
      </p>
      <Link to="/products">
        <button
          style={{
            padding: "10px 20px",
            background: "#38a169",
            border: "none",
            borderRadius: "8px",
            marginTop: "20px",
            cursor: "pointer",
            color: "white",
            fontSize: "16px",
          }}
        >
          Get Started
        </button>
      </Link>
    </div>
  );
};
export default Landing;