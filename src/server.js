const express = require("express");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(express.json());

/*
========================================
ROOT (กัน Cannot GET /)
========================================
*/
app.get("/", (req, res) => {
  res.json({ message: "API is running 🚀" });
});

/*
========================================
POST /api/products
========================================
*/
/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Create a product
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: number
 *     responses:
 *       201:
 *         description: Product created
 */
app.post("/api/products", async (req, res) => {
  try {
    const { name, price, stock } = req.body;

    if (!name || price == null || stock == null) {
      return res.status(400).json({
        message: "Missing required fields",
      });
    }

    const product = await prisma.product.create({
      data: { name, price, stock },
    });

    res.status(201).json({
      message: "Product created",
      data: product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/*
========================================
PATCH /api/stock/adjust
========================================
*/
/**
 * @swagger
 * /api/stock/adjust:
 *   patch:
 *     summary: Adjust stock
 *     tags: [Stock]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: number
 *               amount:
 *                 type: number
 *     responses:
 *       200:
 *         description: Stock updated
 */
app.patch("/api/stock/adjust", async (req, res) => {
  try {
    const { productId, amount } = req.body;

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const newStock = product.stock + amount;

    if (newStock < 0) {
      return res.status(400).json({
        message: "Stock cannot be negative",
      });
    }

    const result = await prisma.$transaction(async (tx) => {
      const updatedProduct = await tx.product.update({
        where: { id: productId },
        data: { stock: newStock },
      });

      await tx.stockTransaction.create({
        data: {
          productId,
          change: amount,
          previousQty: product.stock,
          newQty: newStock,
        },
      });

      return updatedProduct;
    });

    res.json({
      message: "Stock updated",
      data: result,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/*
========================================
GET /api/products/low-stock
========================================
*/
/**
 * @swagger
 * /api/products/low-stock:
 *   get:
 *     summary: Get low stock products
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: List of low stock products
 */
app.get("/api/products/low-stock", async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      where: {
        stock: { lt: 5 },
      },
      orderBy: {
        stock: "asc",
      },
    });

    res.json({
      count: products.length,
      data: products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/*
========================================
START SERVER (ต้องอยู่ล่างสุด)
========================================
*/
app.listen(3000, () => {
  console.log("Server running on port 3000");
});