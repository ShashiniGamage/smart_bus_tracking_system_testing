// Creates the TEST database from the app's schema.sql (drops & recreates it) and inserts the admin account.
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

async function resetDb() {
  const DB_NAME = process.env.DB_NAME || 'lankabus_test_db';
  const BACKEND_DIR = path.resolve(__dirname, '..', process.env.BACKEND_DIR || '../../SmartBus_Tracking_System/backend');

  if (!/test/i.test(DB_NAME)) {
    throw new Error(`SAFETY STOP: DB_NAME "${DB_NAME}" does not contain "test". Refusing to wipe it.`);
  }
  const schemaFile = path.join(BACKEND_DIR, 'database', 'schema.sql');
  if (!fs.existsSync(schemaFile)) {
    throw new Error(`schema.sql not found at ${schemaFile}. Fix BACKEND_DIR in .env`);
  }
  let conn;
  try {
    conn = await mysql.createConnection({
      host: process.env.DB_HOST || '127.0.0.1',
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      multipleStatements: true,
    });
  } catch (e) {
   throw new Error(`Cannot connect to MySQL (${e.code}). Start MySQL Server and check DB_PORT / DB_PASSWORD in .env (you can test the login in MySQL Workbench)`);
  }
  const schema = fs.readFileSync(schemaFile, 'utf8')
    .replace(/lankabus_tracking_db/g, DB_NAME)
    .replace(/CREATE DATABASE[^;]*;/gi, '')
    .replace(/USE\s+`?\w+`?\s*;/gi, '');

  await conn.query(`DROP DATABASE IF EXISTS \`${DB_NAME}\``);
  await conn.query(`CREATE DATABASE \`${DB_NAME}\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await conn.query(`USE \`${DB_NAME}\``);
  await conn.query(schema);
  await conn.query(
    `INSERT INTO Users (name,email,password,role,status) VALUES ('Admin','admin@test.lk',?,'admin','approved')`,
    [await bcrypt.hash('Admin123', 10)]
  );
  await conn.end();
  console.log(`Test database "${DB_NAME}" is clean and ready.`);
}

module.exports = { resetDb };

if (require.main === module) {
  resetDb().catch((e) => { console.error('SETUP-DB ERROR:', e.message); process.exit(2); });
}