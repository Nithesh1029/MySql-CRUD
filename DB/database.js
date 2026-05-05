import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

// load env variables
dotenv.config();

const db = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

console.log("Connected to database");

export default db;