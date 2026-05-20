import productRepository from "./product.repository";

const fetchProducts = async () => {
  return await productRepository.getAllProducts();
};



export default {
  fetchProducts
  
};