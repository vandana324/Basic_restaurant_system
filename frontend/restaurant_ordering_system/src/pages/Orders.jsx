// src/pages/Orders.jsx
import { useEffect, useState } from "react";
import api from "../api";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders").then((res) => setOrders(res.data));
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-6 space-y-4">
      <h2 className="text-2xl font-bold mb-4">My Orders</h2>

      {orders.map((order) => (
        <div
          key={order._id}
          className="bg-white shadow p-4 rounded border"
        >
          <p className="font-semibold">
            Status: <span className="text-blue-600">{order.status}</span>
          </p>

          <p className="text-gray-600">
            Date: {new Date(order.createdAt).toLocaleString()}
          </p>

          <ul className="mt-2">
            {order.items.map((i) => (
              <li key={i._id}>{i.menuItem?.name} x {i.quantity}</li>
            ))}
          </ul>

          <p className="font-bold mt-2">Total: ₹{order.totalAmount}</p>
        </div>
      ))}
    </div>
  );
};

export default Orders;
