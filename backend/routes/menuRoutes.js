import express from "express";
import { getMenu, addItem, updateItem, deleteItem } from "../controllers/menuController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = express.Router();

router.get("/", auth, getMenu);
router.post("/", auth, admin, addItem);
router.patch("/:id", auth, admin, updateItem);
router.delete("/:id", auth, admin, deleteItem);

export default router;
