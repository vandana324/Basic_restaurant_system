// src/pages/AdminOrders.jsx
import { useEffect, useState } from "react";
import api from "../api";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await api.get("/admin/orders");
      setOrders(res.data);
    } catch (err) {
      console.error("Error loading admin orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/admin/orders/${id}`, { status });
      load();
    } catch (err) {
      console.error("Error updating order:", err);
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-20 text-lg font-semibold">
        Loading orders...
      </div>
    );
  }

  if (!orders.length) {
    return (
      <div className="text-center mt-20 text-lg font-semibold text-gray-600">
        No orders found
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-10 space-y-4">
      <h2 className="text-2xl font-bold mb-4 text-blue-600">All Orders</h2>

      {orders.map((o) => (
        <div
          key={o._id}
          className="bg-white shadow p-4 rounded border"
        >
          <p className="font-semibold">
            Customer: {o.customer?.name || "Unknown"} (
            {o.customer?.email || "No email"})
          </p>

          <p className="text-gray-600">
            Status: <b>{o.status}</b> —{" "}
            {new Date(o.createdAt).toLocaleString()}
          </p>

          <ul className="mt-2">
            {o.items?.length > 0 ? (
              o.items.map((i) => (
                <li key={i._id}>
                  {i.menuItem?.name || "Deleted Item"} × {i.quantity}
                </li>
              ))
            ) : (
              <li>No items</li>
            )}
          </ul>

          <p className="font-bold mt-2 text-blue-600">
            Total: ₹{o.totalAmount}
          </p>

          <div className="flex gap-3 mt-3">
            <button
              className="bg-green-600 text-white px-3 py-1 rounded"
              onClick={() => updateStatus(o._id, "delivered")}
            >
              Delivered
            </button>
            <button
              className="bg-red-600 text-white px-3 py-1 rounded"
              onClick={() => updateStatus(o._id, "cancelled")}
            >
              Cancel
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminOrders;
