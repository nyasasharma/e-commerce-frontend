import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "../store/cartSlice";

function CartPage() {
  const dispatch = useDispatch();

  // Get cart items from Redux store
  const cartItems = useSelector((state) => state.cart.cartItems);

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600">Add some products to your cart!</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 text-center">Shopping Cart</h1>

      <div className="space-y-6">
        {cartItems.map((item) => (
          <div
            key={item._id}
            className="flex flex-col md:flex-row items-center justify-between border rounded-lg p-4 shadow-sm gap-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.imageUrl || "https://via.placeholder.com/100"}
                alt={item.name}
                className="w-24 h-24 object-cover rounded"
              />

              <div>
                <h2 className="text-xl font-semibold">{item.name}</h2>

                <p className="text-gray-600">
                  ₹{Number(item.price).toFixed(2)}
                </p>

                <p className="font-semibold mt-2">
                  Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  dispatch(
                    updateQuantity({
                      productId: item._id,
                      quantity: item.quantity - 1,
                    }),
                  )
                }
                className="bg-gray-200 px-3 py-1 rounded"
              >
                -
              </button>

              <span className="font-bold">{item.quantity}</span>

              <button
                onClick={() =>
                  dispatch(
                    updateQuantity({
                      productId: item._id,
                      quantity: item.quantity + 1,
                    }),
                  )
                }
                className="bg-gray-200 px-3 py-1 rounded"
              >
                +
              </button>

              <button
                onClick={() => dispatch(removeItem(item._id))}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-right mt-8">
        <h2 className="text-2xl font-bold">Total: ₹{totalPrice.toFixed(2)}</h2>
      </div>
    </div>
  );
}

export default CartPage;
