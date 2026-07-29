import { Router, Request, Response } from "express";
import { Product, Category } from "../models/index.js";
import { protect, adminOnly, AuthRequest } from "../middleware/auth.js";

const router = Router();

// GET /api/products
router.get("/", async (req: Request, res: Response) => {
  try {
    const {
      category,
      minPrice,
      maxPrice,
      search,
      sortBy,
      isFeatured,
      page = "1",
      limit = "12",
    } = req.query;

    const query: any = {};

    if (category) {
      const cat = await Category.findOne({ slug: category });
      if (cat) query.category = cat._id;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (search) {
      query.$text = { $search: search as string };
    }

    if (isFeatured === "true") {
      query.isFeatured = true;
    }

    let sortOption: any = { createdAt: -1 };
    switch (sortBy) {
      case "price-asc":
        sortOption = { price: 1 };
        break;
      case "price-desc":
        sortOption = { price: -1 };
        break;
      case "rating":
        sortOption = { rating: -1 };
        break;
      case "newest":
        sortOption = { createdAt: -1 };
        break;
    }

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(50, Math.max(1, Number(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [items, total] = await Promise.all([
      Product.find(query)
        .populate("category", "name slug")
        .sort(sortOption)
        .skip(skip)
        .limit(limitNum),
      Product.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: {
        items,
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/products/:slug
router.get("/:slug", async (req: Request, res: Response) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug }).populate(
      "category",
      "name slug"
    );

    if (!product) {
      res.status(404).json({ success: false, error: "Product not found" });
      return;
    }

    res.json({ success: true, data: product });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/products (admin only)
router.post(
  "/",
  protect,
  adminOnly,
  async (req: AuthRequest, res: Response) => {
    try {
      const { name, description, price, compareAtPrice, category, images, stock, isFeatured, tags } =
        req.body;

      const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

      const product = await Product.create({
        name,
        slug,
        description,
        price,
        compareAtPrice,
        category,
        images,
        stock,
        isFeatured,
        tags,
      });

      res.status(201).json({ success: true, data: product });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  }
);

// PUT /api/products/:id (admin only)
router.put(
  "/:id",
  protect,
  adminOnly,
  async (req: AuthRequest, res: Response) => {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        res.status(404).json({ success: false, error: "Product not found" });
        return;
      }

      if (req.body.name && req.body.name !== product.name) {
        req.body.slug = req.body.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
      }

      const updated = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      ).populate("category", "name slug");

      res.json({ success: true, data: updated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  }
);

// DELETE /api/products/:id (admin only)
router.delete(
  "/:id",
  protect,
  adminOnly,
  async (req: AuthRequest, res: Response) => {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);
      if (!product) {
        res.status(404).json({ success: false, error: "Product not found" });
        return;
      }

      res.json({ success: true, message: "Product deleted" });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
);

export { router as productRoutes };
