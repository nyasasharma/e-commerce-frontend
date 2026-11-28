import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const cartItems = useSelector((state) => state.cart.cartItems);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="bg-blue-700 text-white p-4">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="text-2xl font-bold">
          My Store
        </Link>

        <div className="flex flex-wrap items-center gap-6">
          <Link to="/" className="hover:text-gray-200">
            Home
          </Link>

          <Link to="/products" className="hover:text-gray-200">
            Products
          </Link>

          <Link to="/login" className="hover:text-gray-200">
            Login
          </Link>

          <Link to="/register" className="hover:text-gray-200">
            Register
          </Link>

          <Link to="/cart" className="font-bold hover:text-gray-200">
            Cart ({cartCount})
          </Link>

          <Link to="/orders">My Orders</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
