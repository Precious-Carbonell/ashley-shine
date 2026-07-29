import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "./models/User.js";
import { Category } from "./models/Category.js";
import { Product } from "./models/Product.js";
import { Review } from "./models/Review.js";
import { CartItem } from "./models/CartItem.js";
import { Order } from "./models/Order.js";

dotenv.config();

const categories = [
  {
    name: "Eye Makeup",
    slug: "eye-makeup",
    description: "Eyeshadows, eyeliners, mascaras, and brow products to define and enhance your eyes.",
    image: "/images/categories/eye-makeup.jpg",
  },
  {
    name: "Lip Makeup",
    slug: "lip-makeup",
    description: "Lipsticks, glosses, liners, and lip care for the perfect pout.",
    image: "/images/categories/lip-makeup.jpg",
  },
  {
    name: "Face Makeup",
    slug: "face-makeup",
    description: "Foundations, concealers, blush, bronzer, and highlighters for a flawless complexion.",
    image: "/images/categories/face-makeup.jpg",
  },
  {
    name: "Makeup Tools",
    slug: "makeup-tools",
    description: "Brushes, sponges, and accessories for professional application.",
    image: "/images/categories/makeup-tools.jpg",
  },
  {
    name: "Skin Care",
    slug: "skin-care",
    description: "Cleansers, serums, moisturizers, and treatments for healthy, glowing skin.",
    image: "/images/categories/skin-care.jpg",
  },
];

const getProducts = (categoryMap: Record<string, string>) => [
  // Eye Makeup
  {
    name: "Velvet Eyeshadow Palette - Rose Garden",
    slug: "velvet-eyeshadow-palette-rose-garden",
    description: "A stunning 12-shade eyeshadow palette with buttery mattes and shimmering metallics in romantic rose tones. Highly pigmented and blendable for endless eye looks.",
    price: 42.00,
    compareAtPrice: 52.00,
    category: categoryMap["Eye Makeup"],
    images: ["/images/products/rose-garden-palette.jpg"],
    stock: 85,
    rating: 4.7,
    numReviews: 124,
    isFeatured: true,
    tags: ["eyeshadow", "palette", "shimmer", "matte", "rose"],
  },
  {
    name: "Precision Liquid Eyeliner - Jet Black",
    slug: "precision-liquid-eyeliner-jet-black",
    description: "Ultra-fine tip liquid eyeliner for precise wing application. Waterproof, smudge-proof formula lasts up to 24 hours.",
    price: 18.50,
    category: categoryMap["Eye Makeup"],
    images: ["/images/products/precision-eyeliner.jpg"],
    stock: 200,
    rating: 4.5,
    numReviews: 89,
    isFeatured: false,
    tags: ["eyeliner", "liquid", "waterproof", "black"],
  },
  {
    name: "Lash Drama Volumizing Mascara",
    slug: "lash-drama-volumizing-mascara",
    description: "Buildable volume mascara with a curved wand that lifts and separates every lash. Clump-free, flake-free formula for dramatic yet natural-looking lashes.",
    price: 24.00,
    compareAtPrice: 28.00,
    category: categoryMap["Eye Makeup"],
    images: ["/images/products/lash-drama-mascara.jpg"],
    stock: 150,
    rating: 4.6,
    numReviews: 203,
    isFeatured: true,
    tags: ["mascara", "volume", "lengthening", "waterproof"],
  },
  {
    name: "Brow Sculpt Pencil - Soft Brown",
    slug: "brow-sculpt-pencil-soft-brown",
    description: "Micro-tip brow pencil that mimics natural hair strokes. Includes a built-in spoolie for seamless blending.",
    price: 16.00,
    category: categoryMap["Eye Makeup"],
    images: ["/images/products/brow-sculpt-pencil.jpg"],
    stock: 120,
    rating: 4.4,
    numReviews: 67,
    isFeatured: false,
    tags: ["brow", "pencil", "natural", "micro-tip"],
  },

  // Lip Makeup
  {
    name: "Satin Kiss Lipstick - Cherry Blossom",
    slug: "satin-kiss-lipstick-cherry-blossom",
    description: "Creamy satin-finish lipstick enriched with vitamin E and shea butter. Delivers rich color with comfortable all-day wear.",
    price: 22.00,
    category: categoryMap["Lip Makeup"],
    images: ["/images/products/satin-kiss-cherry.jpg"],
    stock: 180,
    rating: 4.8,
    numReviews: 156,
    isFeatured: true,
    tags: ["lipstick", "satin", "moisturizing", "pink"],
  },
  {
    name: "Glass Gloss - Petal Pink",
    slug: "glass-gloss-petal-pink",
    description: "High-shine lip gloss with a non-sticky formula. Plumps lips with a mirror-like finish and subtle shimmer.",
    price: 16.00,
    category: categoryMap["Lip Makeup"],
    images: ["/images/products/glass-gloss-pink.jpg"],
    stock: 140,
    rating: 4.3,
    numReviews: 78,
    isFeatured: false,
    tags: ["lip gloss", "shine", "plumping", "pink"],
  },
  {
    name: "Matte Liquid Lip - Cinnamon Spice",
    slug: "matte-liquid-lip-cinnamon-spice",
    description: "Long-wearing matte liquid lipstick that dries down to a velvety finish. Transfer-proof and lightweight — you'll forget you're wearing it.",
    price: 20.00,
    compareAtPrice: 24.00,
    category: categoryMap["Lip Makeup"],
    images: ["/images/products/matte-lip-cinnamon.jpg"],
    stock: 95,
    rating: 4.6,
    numReviews: 112,
    isFeatured: true,
    tags: ["liquid lipstick", "matte", "long-wearing", "nude"],
  },
  {
    name: "Lip Liner Pencil - Mauve Moment",
    slug: "lip-liner-pencil-mauve-moment",
    description: "Creamy lip liner that glides on smoothly to define and shape lips. Prevents lipstick feathering and bleeding.",
    price: 14.00,
    category: categoryMap["Lip Makeup"],
    images: ["/images/products/lip-liner-mauve.jpg"],
    stock: 160,
    rating: 4.2,
    numReviews: 45,
    isFeatured: false,
    tags: ["lip liner", "pencil", "mauve", "defining"],
  },

  // Face Makeup
  {
    name: "Silk Foundation - Medium Warm",
    slug: "silk-foundation-medium-warm",
    description: "Lightweight, buildable foundation with a natural satin finish. Infused with hyaluronic acid for all-day hydration. 30 shades available.",
    price: 38.00,
    category: categoryMap["Face Makeup"],
    images: ["/images/products/silk-foundation.jpg"],
    stock: 100,
    rating: 4.7,
    numReviews: 287,
    isFeatured: true,
    tags: ["foundation", "hydrating", "medium coverage", "satin"],
  },
  {
    name: "Radiant Concealer - Light Peach",
    slug: "radiant-concealer-light-peach",
    description: "Full-coverage concealer that brightens undereyes and covers imperfections without creasing. Lightweight, blendable formula.",
    price: 24.00,
    category: categoryMap["Face Makeup"],
    images: ["/images/products/radiant-concealer.jpg"],
    stock: 130,
    rating: 4.5,
    numReviews: 134,
    isFeatured: false,
    tags: ["concealer", "full coverage", "brightening", "crease-proof"],
  },
  {
    name: "Sunset Blush Duo - Peach & Berry",
    slug: "sunset-blush-duo-peach-berry",
    description: "Two complementary blush shades in one compact — a warm peach and cool berry. Silky powder formula builds effortlessly for a natural flush.",
    price: 28.00,
    compareAtPrice: 34.00,
    category: categoryMap["Face Makeup"],
    images: ["/images/products/sunset-blush-duo.jpg"],
    stock: 75,
    rating: 4.6,
    numReviews: 91,
    isFeatured: true,
    tags: ["blush", "duo", "powder", "peach", "berry"],
  },
  {
    name: "Golden Hour Highlighter",
    slug: "golden-hour-highlighter",
    description: "Finely milled highlighter that gives a lit-from-within glow. Buildable from a subtle sheen to a blinding beam.",
    price: 26.00,
    category: categoryMap["Face Makeup"],
    images: ["/images/products/golden-hour-highlighter.jpg"],
    stock: 110,
    rating: 4.8,
    numReviews: 176,
    isFeatured: true,
    tags: ["highlighter", "glow", "shimmer", "gold"],
  },

  // Makeup Tools
  {
    name: "Pro 12-Piece Brush Set - Rose Gold",
    slug: "pro-12-piece-brush-set-rose-gold",
    description: "Complete professional brush set with ultra-soft synthetic bristles. Includes face, eye, and lip brushes in a vegan leather roll case.",
    price: 54.00,
    compareAtPrice: 68.00,
    category: categoryMap["Makeup Tools"],
    images: ["/images/products/brush-set-rosegold.jpg"],
    stock: 60,
    rating: 4.9,
    numReviews: 214,
    isFeatured: true,
    tags: ["brushes", "brush set", "synthetic", "rose gold", "vegan"],
  },
  {
    name: "Cloud Blending Sponge Set (3-Pack)",
    slug: "cloud-blending-sponge-set",
    description: "Super-soft makeup sponges that expand when wet for flawless foundation and concealer application. Latex-free, reusable.",
    price: 14.00,
    category: categoryMap["Makeup Tools"],
    images: ["/images/products/cloud-sponge-set.jpg"],
    stock: 250,
    rating: 4.5,
    numReviews: 98,
    isFeatured: false,
    tags: ["sponge", "blending", "latex-free", "foundation"],
  },
  {
    name: "Precision Eyelash Curler",
    slug: "precision-eyelash-curler",
    description: "Ergonomic lash curler with silicone pads that lifts and curls lashes without pinching. Includes 2 replacement pads.",
    price: 12.00,
    category: categoryMap["Makeup Tools"],
    images: ["/images/products/lash-curler.jpg"],
    stock: 180,
    rating: 4.3,
    numReviews: 56,
    isFeatured: false,
    tags: ["lash curler", "eyelash", "tool", "curling"],
  },
  {
    name: "LED Vanity Mirror - Compact Travel",
    slug: "led-vanity-mirror-compact-travel",
    description: "Portable LED-lit mirror with 3 light settings (warm, cool, natural) and 1x/5x magnification. USB rechargeable.",
    price: 32.00,
    category: categoryMap["Makeup Tools"],
    images: ["/images/products/led-vanity-mirror.jpg"],
    stock: 45,
    rating: 4.7,
    numReviews: 89,
    isFeatured: true,
    tags: ["mirror", "LED", "travel", "magnifying"],
  },

  // Skin Care
  {
    name: "Petal Soft Cleansing Balm",
    slug: "petal-soft-cleansing-balm",
    description: "Luxurious oil-to-milk cleansing balm that melts away makeup and sunscreen. Infused with rose hip and chamomile extract.",
    price: 28.00,
    category: categoryMap["Skin Care"],
    images: ["/images/products/cleansing-balm.jpg"],
    stock: 90,
    rating: 4.8,
    numReviews: 167,
    isFeatured: true,
    tags: ["cleanser", "balm", "oil", "gentle", "rose"],
  },
  {
    name: "Hyaluronic Glow Serum",
    slug: "hyaluronic-glow-serum",
    description: "Triple-weight hyaluronic acid serum that deeply hydrates all skin layers. Plumps fine lines and gives a dewy, glass-skin finish.",
    price: 36.00,
    compareAtPrice: 44.00,
    category: categoryMap["Skin Care"],
    images: ["/images/products/hyaluronic-serum.jpg"],
    stock: 70,
    rating: 4.9,
    numReviews: 312,
    isFeatured: true,
    tags: ["serum", "hyaluronic acid", "hydrating", "anti-aging"],
  },
  {
    name: "Cloud Cream Moisturizer",
    slug: "cloud-cream-moisturizer",
    description: "Whipped gel-cream moisturizer that absorbs instantly without greasiness. Provides 72-hour hydration with ceramides and squalane.",
    price: 32.00,
    category: categoryMap["Skin Care"],
    images: ["/images/products/cloud-cream.jpg"],
    stock: 100,
    rating: 4.6,
    numReviews: 143,
    isFeatured: false,
    tags: ["moisturizer", "gel cream", "hydrating", "lightweight"],
  },
  {
    name: "Vitamin C Brightening Essence",
    slug: "vitamin-c-brightening-essence",
    description: "Stabilized 15% vitamin C essence that fades dark spots and evens skin tone. Antioxidant protection against environmental damage.",
    price: 34.00,
    category: categoryMap["Skin Care"],
    images: ["/images/products/vitamin-c-essence.jpg"],
    stock: 80,
    rating: 4.5,
    numReviews: 98,
    isFeatured: false,
    tags: ["vitamin c", "brightening", "essence", "antioxidant"],
  },
];

async function seed() {
  try {
    const uri = process.env.DATABASE_URL || "mongodb://localhost:27017/ashley-shine";
    await mongoose.connect(uri);
    console.log("Connected to MongoDB");

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Product.deleteMany({}),
      Review.deleteMany({}),
      CartItem.deleteMany({}),
      Order.deleteMany({}),
    ]);
    console.log("Cleared existing data");

    // Create admin user
    const admin = await User.create({
      name: "Ashley Admin",
      email: "admin@ashleyshine.com",
      password: "admin123456",
      role: "admin",
    });
    console.log(`Created admin user: ${admin.email}`);

    // Create test customer
    const customer = await User.create({
      name: "Jane Doe",
      email: "jane@example.com",
      password: "customer123",
      role: "customer",
    });
    console.log(`Created customer user: ${customer.email}`);

    // Create categories
    const createdCategories = await Category.insertMany(categories);
    console.log(`Created ${createdCategories.length} categories`);

    // Build category map
    const categoryMap: Record<string, string> = {};
    for (const cat of createdCategories) {
      categoryMap[cat.name] = (cat._id as mongoose.Types.ObjectId).toString();
    }

    // Create products
    const products = getProducts(categoryMap);
    const createdProducts = await Product.insertMany(products);
    console.log(`Created ${createdProducts.length} products`);

    // Summary
    console.log("\n--- Seed Complete ---");
    console.log(`Categories: ${createdCategories.length}`);
    console.log(`Products: ${createdProducts.length}`);
    console.log(`Users: 2 (admin + customer)`);
    console.log("\nAdmin login: admin@ashleyshine.com / admin123456");
    console.log("Customer login: jane@example.com / customer123");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error: any) {
    console.error("Seed failed:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seed();
