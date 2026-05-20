import { Router } from "express";
import productController from "./product.controller";

const router = Router();

router.get("/products", productController.getProducts);


export default router;