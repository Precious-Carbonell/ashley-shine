import { Router, Response } from "express";
import { Order, CartItem, Product } from "../models/index.js";
import { protect, adminOnly, AuthRequest } from "../middleware/auth.js";

const router = Router();

router.use(protect);

// GET /api/orders
router.get("/", async (req: AuthRequest, res: Response) => {
  try {
    const orders = await Order.find({ user: req.user!._id }).sort({
      createdAt: -1,
    });
    res.json({ success: true, data: orders });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/orders/:id
router.get("/:id", async (req: AuthRequest, res: Response) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user!._id,
    });

    if (!order) {
      res.status(404).json({ success: false, error: "Order not found" });
      return;
    }

    res.json({ success: true, data: order });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/orders (checkout)
router.post("/", async (req: AuthRequest, res: Response) => {
  try {
    const { shippingAddress, paymentMethod = "card" } = req.body;

    if (!shippingAddress) {
      res.status(400).json({ success: false, error: "Shipping address required" });
      return;
    }

    // Get cart items
    const cartItems = await CartItem.find({ user: req.user!._id }).populate(
      "product"
    );

    if (cartItems.length === 0) {
      res.status(400).json({ success: false, error: "Cart is empty" });
      return;
    }

    // Build order items and validate stock
    const orderItems = [];
    for (const cartItem of cartItems) {
      const product = cartItem.product as any;

      if (product.stock < cartItem.quantity) {
        res.status(400).json({
          success: false,
          error: `Insufficient stock for ${product.name}`,
        });
        return;
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.images[0] || "",
        price: product.price,
        quantity: cartItem.quantity,
      });
    }

    // Calculate totals
    const itemsTotal = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const shippingPrice = itemsTotal > 50 ? 0 : 5.99;
    const taxPrice = Number((itemsTotal * 0.08).toFixed(2));
    const totalPrice = Number(
      (itemsTotal + shippingPrice + taxPrice).toFixed(2)
    );

    // Create order
    const order = await Order.create({
      user: req.user!._id,
      items: orderItems,
      shippingAddress,
      paymentMethod,
      itemsTotal,
      shippingPrice,
      taxPrice,
      totalPrice,
    });

    // Reduce stock
    for (const cartItem of cartItems) {
      const product = cartItem.product as any;
      await Product.findByIdAndUpdate(product._id, {
        $inc: { stock: -cartItem.quantity },
      });
    }

    // Clear cart
    await CartItem.deleteMany({ user: req.user!._id });

    res.status(201).json({ success: true, data: order });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT /api/orders/:id/cancel
router.put("/:id/cancel", async (req: AuthRequest, res: Response) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user!._id,
    });

    if (!order) {
      res.status(404).json({ success: false, error: "Order not found" });
      return;
    }

    if (order.status !== "pending") {
      res.status(400).json({
        success: false,
        error: "Can only cancel pending orders",
      });
      return;
    }

    order.status = "cancelled";
    await order.save();

    // Restore stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity },
      });
    }

    res.json({ success: true, data: order });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT /api/orders/:id/status (admin only)
router.put("/:id/status", adminOnly, async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.body;
    const validStatuses = ["pending", "processing", "shipped", "delivered", "cancelled"];

    if (!status || !validStatuses.includes(status)) {
      res.status(400).json({ success: false, error: "Invalid status" });
      return;
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      res.status(404).json({ success: false, error: "Order not found" });
      return;
    }

    // If cancelling, restore stock
    if (status === "cancelled" && order.status !== "cancelled") {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity },
        });
      }
    }

    // If marking as delivered
    if (status === "delivered") {
      order.isDelivered = true;
      order.deliveredAt = new Date();
    }

    order.status = status;
    await order.save();

    res.json({ success: true, data: order });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export { router as orderRoutes };
