import { Router } from "express";
import db from "../db.js";
import { z } from "zod";

const router = Router();
const userId = 1;

const CheckoutSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  cartItems: z.array(
    z.object({
      id: z.number().int(),
      productId: z.number().int(),
      qty: z.number().int().positive(),
    })
  ),
});

router.post("/", (req, res) => {
  const parsed = CheckoutSchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ error: parsed.error.flatten() });

  const items = db
    .prepare(
      `SELECT ci.id, p.name, p.price, ci.qty
       FROM cart_items ci
       JOIN products p ON p.id = ci.product_id
       WHERE ci.user_id = ?`
    )
    .all(userId);

  const total = items.reduce((s, it) => s + it.price * it.qty, 0);
  const timestamp = new Date().toISOString();

  db.prepare("DELETE FROM cart_items WHERE user_id = ?").run(userId);

  res.json({ receipt: { total, timestamp, items } });
});

export default router;
