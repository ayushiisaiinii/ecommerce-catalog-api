import express from "express";
import categoryRoutes from "./routes/category.routes.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "E-commerce API running" });
});

app.use("/api/categories", categoryRoutes);

export default app;