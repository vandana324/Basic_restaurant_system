import { useEffect, useState } from "react";
import api from "../api";

const AdminMenu = () => {
  const [menu, setMenu] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
  });
  const [editId, setEditId] = useState(null);

  // LOAD MENU SAFE
  const load = async () => {
    try {
      const res = await api.get("/menu");
      setMenu(res.data);
    } catch (err) {
      console.error("Error loading menu:", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        // UPDATE
        await api.patch(`/menu/${editId}`, {
          name: form.name,
          description: form.description,
          price: Number(form.price),
          category: form.category,
        });
      } else {
        // ADD NEW
        await api.post("/menu", {
          name: form.name,
          description: form.description,
          price: Number(form.price),
          category: form.category,
        });
      }

      // RESET STATE
      setEditId(null);
      setForm({ name: "", description: "", price: "", category: "" });

      load();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-8">
      {/* FORM */}
      <form
        onSubmit={submit}
        className="bg-white shadow p-6 rounded mb-6 space-y-3"
      >
        <h2 className="text-2xl font-bold text-blue-600">
          {editId ? "Edit Menu Item" : "Add Menu Item"}
        </h2>

        <input
          name="name"
          placeholder="Name"
          className="w-full border px-3 py-2 rounded"
          onChange={handleChange}
          value={form.name}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          className="w-full border px-3 py-2 rounded"
          onChange={handleChange}
          value={form.description}
          rows="2"
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          className="w-full border px-3 py-2 rounded"
          onChange={handleChange}
          value={form.price}
          required
        />

        <input
          name="category"
          placeholder="Category"
          className="w-full border px-3 py-2 rounded"
          onChange={handleChange}
          value={form.category}
          required
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          {editId ? "Update" : "Add"}
        </button>

        {editId && (
          <button
            type="button"
            className="ml-3 bg-gray-500 text-white px-4 py-2 rounded"
            onClick={() => {
              setEditId(null);
              setForm({ name: "", description: "", price: "", category: "" });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      {/* MENU ITEMS */}
      <h3 className="text-xl font-semibold mb-3">Menu Items</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {menu.map((item) => (
          <div
            key={item._id}
            className="bg-white shadow p-4 rounded border hover:shadow-lg transition-all"
          >
            <h4 className="text-lg font-bold">{item.name}</h4>
            <p className="text-gray-600">{item.description}</p>
            <p className="font-semibold mt-1 text-blue-600">₹{item.price}</p>
            <p className="text-gray-500 text-sm">Category: {item.category}</p>

            <div className="flex gap-3 mt-3">
              <button
                className="bg-yellow-500 text-white px-3 py-1 rounded"
                onClick={() => {
                  setEditId(item._id);
                  setForm({
                    name: item.name || "",
                    description: item.description || "",
                    price: item.price || "",
                    category: item.category || "",
                  });
                }}
              >
                Edit
              </button>

              <button
                className="bg-red-500 text-white px-3 py-1 rounded"
                onClick={() => {
                  api.delete(`/menu/${item._id}`).then(load);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminMenu;
