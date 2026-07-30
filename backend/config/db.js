const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'btl_iot_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// In-memory Fallback Store
const memoryStore = {
  telemetry: [],
  aiLogs: [],
  gardens: [
    {
      garden_id: 1,
      name: "Trang Trại Nấm Vân Chi Đỏ Công Nghệ Cao - Khu A",
      location: "Khu Công Nghệ Cao Hòa Lạc, Thạch Thất, Hà Nội",
      area_sqm: 500,
      mushroom_type: "Nấm Vân Chi Đỏ (Ganoderma lucidum)",
      status: "ACTIVE"
    }
  ]
};

let pool = null;

async function initDatabase() {
  try {
    const rawConnection = await mysql.createConnection({
      host: dbConfig.host,
      port: dbConfig.port,
      user: dbConfig.user,
      password: dbConfig.password
    });
    await rawConnection.query(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\`;`);
    await rawConnection.end();

    pool = mysql.createPool(dbConfig);
    console.log(`[MySQL XAMPP] Khởi tạo & Kết nối Database ${dbConfig.database} thành công!`);
    return pool;
  } catch (error) {
    console.warn(`[MySQL XAMPP Warning] Không thể kết nối XAMPP (Sẽ dùng In-Memory Fallback):`, error.message);
    return null;
  }
}

initDatabase();

async function query(sql, params) {
  if (pool) {
    try {
      const [rows] = await pool.execute(sql, params);
      return rows;
    } catch (e) {
      console.error('[DB Query Error]:', e.message);
      throw e;
    }
  }
  return [];
}

async function executeQuery(sql, params) {
  return await query(sql, params);
}

module.exports = {
  dbPool: pool,
  query,
  executeQuery
};
