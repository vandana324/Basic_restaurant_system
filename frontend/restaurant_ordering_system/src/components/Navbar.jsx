// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { role, logout, token } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-bold text-blue-600">Restaurant App</h1>

      <div className="flex items-center gap-5">
        {role === "customer" && (
          <>
            <Link className="hover:text-blue-600" to="/menu">Menu</Link>
            <Link className="hover:text-blue-600" to="/orders">My Orders</Link>
            <Link className="hover:text-blue-600" to="/checkout">
              Cart ({totalItems})
            </Link>
          </>
        )}

        {role === "admin" && (
          <>
            <Link className="hover:text-blue-600" to="/admin/menu">Manage Menu</Link>
            <Link className="hover:text-blue-600" to="/admin/orders">Orders</Link>
          </>
        )}

        {!token && (
          <>
            <Link className="hover:text-blue-600" to="/login">Login</Link>
            <Link className="hover:text-blue-600" to="/register">Register</Link>
          </>
        )}

        {token && (
          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
