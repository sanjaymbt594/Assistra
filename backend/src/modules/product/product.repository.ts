import pool from "../../Config/db";

const getAllProducts = async () => {
  const result = await pool.query("SELECT * FROM products");  // ✅ product not products
  console.log("Query result:", result.rows);      // ✅ add this
  console.log("Row count:", result.rowCount);
  return result.rows;
  
};

export default {
  getAllProducts
};