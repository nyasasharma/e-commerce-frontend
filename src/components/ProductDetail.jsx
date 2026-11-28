import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { addItem } from "../store/cartSlice";
import Button from "./Button";

function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          `http://localhost:5000/api/products/${id}`,
        );

        setProduct(response.data);
        setError(null);
      } catch {
        setError("Failed to load product details.");
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    dispatch(addItem(product));
    setMessage("Product added to cart!");
  };

  if (loading) {
    return <div className="text-center py-10">Loading product...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">{error}</div>;
  }

  if (!product) {
    return <div className="text-center py-10">Product not found.</div>;
  }

  return (
    <div className="container mx-auto p-4 flex flex-col md:flex-row items-center">
      <img
        src={product.imageUrl || "https://via.placeholder.com/500x400"}
        alt={product.name}
        className="w-full md:w-1/2 h-auto object-cover rounded-lg shadow-md mb-6 md:mb-0 md:mr-8"
      />

      <div className="md:w-1/2">
        <h2 className="text-3xl font-bold mb-4">{product.name}</h2>

        <p className="text-xl text-green-600 font-bold mb-6">
          ₹{Number(product.price).toFixed(2)}
        </p>

        <p className="text-gray-700 mb-6 leading-relaxed">
          {product.description}
        </p>

        <Button onClick={handleAddToCart} className="px-6 py-3">
          Add to Cart
        </Button>

        {message && <p className="text-green-600 mt-4">{message}</p>}
      </div>
    </div>
  );
}

export default ProductDetail;
