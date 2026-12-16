require('dotenv').config()

const mysql = require('mysql2/promise')

const serverPublicKey = process.env.MYSQL_PUBLIC_KEY
    ? process.env.MYSQL_PUBLIC_KEY.replace(/\\n/g, '\n')
    : undefined

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ...(serverPublicKey && { serverPublicKey }),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
})

module.exports = pool