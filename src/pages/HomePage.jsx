import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import ResponsiveContainer from "../components/ResponsiveContainer";

function HomePage() {
  const navigate = useNavigate();

  return (
    <ResponsiveContainer>
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold text-blue-600 text-center">
          Welcome to Our E-commerce Store!
        </h1>

        <p className="mt-4 text-lg text-gray-700 text-center">
          Discover amazing products at great prices.
        </p>

        <Button onClick={() => navigate("/products")} className="mt-6">
          Shop Now
        </Button>
      </div>
    </ResponsiveContainer>
  );
}

export default HomePage;
