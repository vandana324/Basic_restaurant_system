import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  items: [
    {
      menuItem: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem" },
      quantity: Number,
    }
  ],
  totalAmount: Number,
  status: { type: String, enum: ["ordered", "delivered", "cancelled"], default: "ordered" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Order", orderSchema);





