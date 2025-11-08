import { Router } from "express";
import db from "../db.js";

const router = Router();

router.get("/", (req, res) => {
  const products = db.prepare(
    "SELECT id, name, price, image FROM products"
  ).all();
  res.json(products);
});

export default router;
