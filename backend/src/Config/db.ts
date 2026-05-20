import pg from "pg";
import dotenv from "dotenv";
dotenv.config();

const pool = new pg.Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

pool.connect((err: Error, client: any, release: any) => {
  if (err) {
    console.error("DB connection error:", err);
  } else {
    client.query("SELECT current_database()", (err: Error, result: any) => {
      release();
      console.log("Connected to database:", result.rows[0].current_database);
    });
  }
});

// pool.on("connect", () => {
//   console.log("Database connected successfully");
// });

// pool.on("error", (err: Error) => {
//   console.error("Unexpected database error:", err);
//   process.exit(-1);
// });

export default pool;