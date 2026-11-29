import { Pool } from "pg";

const connectionString = "postgresql://postgres:postgres@localhost:5432/wt_lab11";
const pool = new Pool({ connectionString });

export default pool;