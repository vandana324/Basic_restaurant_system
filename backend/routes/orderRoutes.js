import express from "express";
import {
  placeOrder,
  getUserOrders,
  getAllOrders,
  updateStatus
} from "../controllers/orderController.js";

import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = express.Router();

router.post("/", auth, placeOrder);
router.get("/", auth, getUserOrders);
router.get("/admin/orders", auth, admin, getAllOrders);
router.patch("/admin/orders/:id", auth, admin, updateStatus);

export default router;
