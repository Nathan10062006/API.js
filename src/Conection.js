import mysql from "mysql2/promise.js"
const Conection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'desenhos'
})

export {Conection}