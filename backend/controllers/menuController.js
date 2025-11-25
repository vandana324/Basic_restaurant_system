import MenuItem from "../models/MenuItem.js";

// Get all menu items
export const getMenu = async (req, res) => {
  try {
    const items = await MenuItem.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Error fetching menu items" });
  }
};

// Add new menu item (Admin only)
export const addItem = async (req, res) => {
  try {
    const item = new MenuItem({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
    });

    await item.save();
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: "Error adding menu item" });
  }
};

// Update menu item (Admin)
export const updateItem = async (req, res) => {
  try {
    const updated = await MenuItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating item" });
  }
};

// Delete menu item (Admin)
export const deleteItem = async (req, res) => {
  try {
    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Menu item deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting item" });
  }
};
