const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Using promise-based pool for easier async/await usage
const promisePool = pool.promise();

exports.query = async (sql, params) => {
    try {
        const [results] = await promisePool.query(sql, params);
        return results;
    } catch (error) {
        console.error('Database Query Error:', error);
        throw error;
    }
};

exports.getConnection = async () => {
    return await promisePool.getConnection();
};

exports.pool = promisePool;
