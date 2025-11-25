// src/pages/Menu.jsx
import { useEffect, useState } from "react";
import api from "../api";
import { useCart } from "../context/CartContext";

const Menu = () => {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart, removeFromCart, items } = useCart();

  const getQty = (id) =>
    items.find((i) => i.menuItem._id === id)?.quantity || 0;

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await api.get("/menu");
        setMenu(res.data);
      } catch (err) {
        console.error("Error fetching menu", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  if (loading)
    return (
      <div className="text-center mt-20 text-xl font-semibold">
        Loading menu...
      </div>
    );

  if (!loading && menu.length === 0)
    return (
      <div className="text-center mt-20 text-xl font-semibold text-gray-600">
        No menu items available 😞
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto mt-10 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

      {menu.map((item) => (
        <div
          key={item._id}
          className="bg-white rounded-xl shadow-md hover:shadow-xl border p-5 transition-all duration-300 flex flex-col justify-between"
          style={{ minHeight: "230px" }}
        >
          {/* Name */}
          <h3 className="text-xl font-bold text-gray-900">
            {item.name}
          </h3>

          {/* Description */}
          <p className="text-gray-600 mt-1 text-sm line-clamp-2">
            {item.description}
          </p>

          {/* Category */}
          <p className="text-xs text-gray-500 mt-1 italic">
            {item.category}
          </p>

          {/* Price */}
          <p className="text-lg font-bold text-blue-600 mt-3">
            ₹{item.price}
          </p>

          {/* Add / Remove */}
          <div className="flex items-center justify-between mt-4 bg-gray-100 rounded-full px-3 py-2">
            {/* Remove Button */}
            <button
              onClick={() => removeFromCart(item._id)}
              className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded-full text-lg font-bold shadow-sm transition"
            >
              –
            </button>

            {/* Quantity */}
            <span className="text-xl font-semibold text-gray-800">
              {getQty(item._id)}
            </span>

            {/* Add button */}
            <button
              onClick={() => addToCart(item)}
              className="bg-green-500 hover:bg-green-600 text-white py-1 px-3 rounded-full text-lg font-bold shadow-sm transition"
            >
              +
            </button>
          </div>
        </div>
      ))}

    </div>
  );
};

export default Menu;
