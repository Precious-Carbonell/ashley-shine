import { Router, Request, Response } from "express";
import { Review, Product } from "../models/index.js";
import { protect, AuthRequest } from "../middleware/auth.js";

const router = Router();

// GET /api/reviews/product/:productId
router.get("/product/:productId", async (req: Request, res: Response) => {
  try {
    const { page = "1", limit = "10" } = req.query;
    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(50, Math.max(1, Number(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [reviews, total] = await Promise.all([
      Review.find({ product: req.params.productId })
        .populate("user", "name avatar")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum),
      Review.countDocuments({ product: req.params.productId }),
    ]);

    res.json({
      success: true,
      data: {
        items: reviews,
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

// POST /api/reviews/product/:productId
router.post(
  "/product/:productId",
  protect,
  async (req: AuthRequest, res: Response) => {
    try {
      const { productId } = req.params;
      const { rating, title, comment } = req.body;

      const product = await Product.findById(productId);
      if (!product) {
        res.status(404).json({ success: false, error: "Product not found" });
        return;
      }

      // Check if user already reviewed this product
      const existing = await Review.findOne({
        user: req.user!._id,
        product: productId,
      });

      if (existing) {
        res.status(400).json({
          success: false,
          error: "You have already reviewed this product",
        });
        return;
      }

      const review = await Review.create({
        user: req.user!._id,
        product: productId,
        rating,
        title,
        comment,
      });

      // Update product rating
      const allReviews = await Review.find({ product: productId });
      const avgRating =
        allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

      await Product.findByIdAndUpdate(productId, {
        rating: Number(avgRating.toFixed(1)),
        numReviews: allReviews.length,
      });

      const populated = await review.populate("user", "name avatar");
      res.status(201).json({ success: true, data: populated });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  }
);

// PUT /api/reviews/:id
router.put("/:id", protect, async (req: AuthRequest, res: Response) => {
  try {
    const review = await Review.findOne({
      _id: req.params.id,
      user: req.user!._id,
    });

    if (!review) {
      res.status(404).json({ success: false, error: "Review not found" });
      return;
    }

    review.rating = req.body.rating ?? review.rating;
    review.title = req.body.title ?? review.title;
    review.comment = req.body.comment ?? review.comment;
    await review.save();

    // Recalculate product rating
    const allReviews = await Review.find({ product: review.product });
    const avgRating =
      allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

    await Product.findByIdAndUpdate(review.product, {
      rating: Number(avgRating.toFixed(1)),
    });

    const populated = await review.populate("user", "name avatar");
    res.json({ success: true, data: populated });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// DELETE /api/reviews/:id
router.delete("/:id", protect, async (req: AuthRequest, res: Response) => {
  try {
    const review = await Review.findOneAndDelete({
      _id: req.params.id,
      user: req.user!._id,
    });

    if (!review) {
      res.status(404).json({ success: false, error: "Review not found" });
      return;
    }

    // Recalculate product rating
    const allReviews = await Review.find({ product: review.product });
    const avgRating =
      allReviews.length > 0
        ? allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
        : 0;

    await Product.findByIdAndUpdate(review.product, {
      rating: Number(avgRating.toFixed(1)),
      numReviews: allReviews.length,
    });

    res.json({ success: true, message: "Review deleted" });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export { router as reviewRoutes };
