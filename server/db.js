require('dotenv').config()

const fs = require('fs')
const path = require('path')
const mysql = require('mysql2/promise')

const serverPublicKey = fs.readFileSync(
    path.join(__dirname, 'mysql-public-key.pem'),
    'utf8'
)

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    serverPublicKey,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
})

module.exports = pool