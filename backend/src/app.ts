import express, { Request, Response } from "express";
import cors from "cors";
import productRoutes from "./modules/product/product.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", productRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: "Route not found" });
});

export default app;