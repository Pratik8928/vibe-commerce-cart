import express from "express";
import cors from "cors";
import morgan from "morgan";
import products from "./routes/products.js";
import cart from "./routes/cart.js";
import checkout from "./routes/checkout.js";

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (_, res) => res.json({ ok: true }));
app.use("/api/products", products);
app.use("/api/cart", cart);
app.use("/api/checkout", checkout);

const PORT = 4000;
app.listen(PORT, () => console.log(`✅ API running at http://localhost:${PORT}`));
