// src/pages/Checkout.jsx
import { useState } from "react";
import { useCart } from "../context/CartContext";
import api from "../api";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { items, totalAmount, clearCart } = useCart();
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const placeOrder = async () => {
    await api.post("/orders", {
      items: items.map((i) => ({
        menuItem: i.menuItem._id,
        quantity: i.quantity,
      })),
      totalAmount,
    });

    clearCart();
    setMsg("Order placed!");
    setTimeout(() => navigate("/orders"), 1000);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white shadow p-6 rounded">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>

      {msg && <p className="text-green-600">{msg}</p>}

      {items.map((i) => (
        <p key={i.menuItem._id} className="border-b py-1">
          {i.menuItem.name} x {i.quantity} ={" "}
          <b>₹{i.menuItem.price * i.quantity}</b>
        </p>
      ))}

      <h3 className="text-xl font-bold mt-4">Total: ₹{totalAmount}</h3>

      <button
        onClick={placeOrder}
        className="w-full bg-blue-600 text-white py-2 mt-4 rounded hover:bg-blue-700"
      >
        Place Order
      </button>
    </div>
  );
};

export default Checkout;
