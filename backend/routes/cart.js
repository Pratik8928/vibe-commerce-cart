import { Router } from "express";
import db from "../db.js";
import { z } from "zod";

const router = Router();
const userId = 1;

const AddSchema = z.object({
  productId: z.number().int(),
  qty: z.number().int().positive(),
});

router.get("/", (req, res) => {
  const items = db
    .prepare(
      `SELECT ci.id, ci.product_id as productId, p.name, p.price, p.image, ci.qty
       FROM cart_items ci
       JOIN products p ON p.id = ci.product_id
       WHERE ci.user_id = ?`
    )
    .all(userId);

  const total = items.reduce((s, it) => s + it.price * it.qty, 0);
  res.json({ items, total });
});

router.post("/", (req, res) => {
  const parsed = AddSchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ error: parsed.error.flatten() });

  const { productId, qty } = parsed.data;
  const existing = db
    .prepare("SELECT id, qty FROM cart_items WHERE user_id=? AND product_id=?")
    .get(userId, productId);

  if (existing) {
    db.prepare("UPDATE cart_items SET qty = ? WHERE id = ?").run(
      existing.qty + qty,
      existing.id
    );
  } else {
    db.prepare(
      "INSERT INTO cart_items (user_id, product_id, qty) VALUES (?, ?, ?)"
    ).run(userId, productId, qty);
  }
  res.status(201).json({ ok: true });
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const result = db
    .prepare("DELETE FROM cart_items WHERE id = ? AND user_id = ?")
    .run(id, userId);
  if (result.changes === 0)
    return res.status(404).json({ error: "Item not found" });
  res.json({ ok: true });
});

export default router;
