import { Request, Response } from "express";
import productService from "./product.service";

const getProducts = async (req: Request, res: Response) => {
  try {
    const products = await productService.fetchProducts();
    res.status(200).json(products);
  } catch (error: any) {
    console.error("getProducts error:", error);
    res.status(500).json({
      error: error.message || "Internal Server Error",
    });
  }
};



export default {
  getProducts

};