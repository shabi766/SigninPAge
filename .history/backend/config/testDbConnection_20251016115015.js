const pool = require('./db');

async function test() {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS solution');
    console.log('DB connection successful. Query result:', rows);
    process.exit(0);
  } catch (err) {
    console.error('DB connection failed:', {
      message: err.message,
      code: err.code,
      errno: err.errno,
      sqlState: err.sqlState,
      stack: err.stack
    });
    process.exit(1);
  }
}

test();
