const mysql = require('mysql2/promise');
require('dotenv').config();

const cfg = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'signin_db'
};

console.log('Using DB config:', cfg);

async function test() {
  let conn;
  try {
    conn = await mysql.createConnection(cfg);
    const [rows] = await conn.query('SELECT 1 + 1 AS solution');
    console.log('Connected OK. Query result:', rows);
    process.exit(0);
  } catch (err) {
    console.error('Direct connection failed:', {
      message: err.message,
      code: err.code,
      errno: err.errno,
      sqlState: err.sqlState,
      stack: err.stack
    });
    process.exit(1);
  } finally {
    if (conn) await conn.end();
  }
}

test();
