function OrderItem({ order }) {
  return (
    <div className="border rounded-lg shadow-md p-6 mb-6 bg-white">
      <div className="flex flex-col md:flex-row justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold">Order ID: {order._id}</h2>

          <p className="text-gray-600 mt-1">
            Order Date: {new Date(order.orderDate).toLocaleDateString("en-IN")}
          </p>
        </div>

        <div className="mt-3 md:mt-0">
          <p className="text-lg font-bold text-green-600">
            Total: ₹{order.totalAmount.toFixed(2)}
          </p>

          <span className="inline-block mt-2 text-sm font-medium py-1 px-3 rounded-full bg-green-100 text-green-800">
            {order.status}
          </span>
        </div>
      </div>

      <div className="border-t pt-4">
        <h3 className="font-semibold mb-3">Items Purchased:</h3>

        {order.items.map((item) => (
          <div
            key={item.productId}
            className="flex justify-between py-2 border-b last:border-b-0"
          >
            <div>
              <p className="font-medium">{item.productName}</p>

              <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
            </div>

            <p className="font-semibold">
              ₹{(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderItem;
