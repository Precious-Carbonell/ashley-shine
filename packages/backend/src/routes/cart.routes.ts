import { Router, Response } from "express";
import { CartItem, Product } from "../models/index.js";
import { protect, AuthRequest } from "../middleware/auth.js";

const router = Router();

// All cart routes require authentication
router.use(protect);

// GET /api/cart
router.get("/", async (req: AuthRequest, res: Response) => {
  try {
    const items = await CartItem.find({ user: req.user!._id }).populate(
      "product",
      "name price images stock slug"
    );

    res.json({ success: true, data: items });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/cart
router.post("/", async (req: AuthRequest, res: Response) => {
  try {
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      res.status(404).json({ success: false, error: "Product not found" });
      return;
    }

    if (product.stock < quantity) {
      res.status(400).json({ success: false, error: "Insufficient stock" });
      return;
    }

    // Upsert: update quantity if already in cart, otherwise create
    const existing = await CartItem.findOne({
      user: req.user!._id,
      product: productId,
    });

    if (existing) {
      existing.quantity += quantity;
      if (existing.quantity > product.stock) {
        res.status(400).json({ success: false, error: "Exceeds available stock" });
        return;
      }
      await existing.save();
      const populated = await existing.populate("product", "name price images stock slug");
      res.json({ success: true, data: populated });
    } else {
      const item = await CartItem.create({
        user: req.user!._id,
        product: productId,
        quantity,
      });
      const populated = await item.populate("product", "name price images stock slug");
      res.status(201).json({ success: true, data: populated });
    }
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// PUT /api/cart/:id
router.put("/:id", async (req: AuthRequest, res: Response) => {
  try {
    const { quantity } = req.body;

    const item = await CartItem.findOne({
      _id: req.params.id,
      user: req.user!._id,
    });

    if (!item) {
      res.status(404).json({ success: false, error: "Cart item not found" });
      return;
    }

    const product = await Product.findById(item.product);
    if (product && quantity > product.stock) {
      res.status(400).json({ success: false, error: "Exceeds available stock" });
      return;
    }

    item.quantity = quantity;
    await item.save();
    const populated = await item.populate("product", "name price images stock slug");

    res.json({ success: true, data: populated });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// DELETE /api/cart/:id
router.delete("/:id", async (req: AuthRequest, res: Response) => {
  try {
    const item = await CartItem.findOneAndDelete({
      _id: req.params.id,
      user: req.user!._id,
    });

    if (!item) {
      res.status(404).json({ success: false, error: "Cart item not found" });
      return;
    }

    res.json({ success: true, message: "Item removed from cart" });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /api/cart (clear entire cart)
router.delete("/", async (req: AuthRequest, res: Response) => {
  try {
    await CartItem.deleteMany({ user: req.user!._id });
    res.json({ success: true, message: "Cart cleared" });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export { router as cartRoutes };
