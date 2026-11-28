import { useState, useEffect } from "react";
import mockOrders from "../data/mockOrders";
import OrderItem from "../components/OrderItem";

function OrderHistoryPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        // Simulate an API request
        await new Promise((resolve) => setTimeout(resolve, 500));

        setOrders(mockOrders);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
        setError("Unable to load your orders. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20 text-xl">Loading your orders...</div>
    );
  }

  if (error) {
    return <div className="text-center py-20 text-red-500">{error}</div>;
  }

  return (
    <div className="container mx-auto p-6 min-h-screen">
      <h1 className="text-3xl font-bold text-center my-8">My Order History</h1>

      {orders.length === 0 ? (
        <p className="text-center text-xl text-gray-600">
          You haven't placed any orders yet.
        </p>
      ) : (
        orders.map((order) => <OrderItem key={order._id} order={order} />)
      )}
    </div>
  );
}

export default OrderHistoryPage;
