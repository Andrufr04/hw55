

// await dbPool.query("SHOW DATABASES")
// .then(([data, fieldsList]) => {
//     console.log(data)
//     console.log(fieldsList)
// })
// .catch(console.error)

// await dbPool.query("SELECT CURRENT_TIMESTAMP")
// .then(([data, fieldsList]) => {
//     console.log(data)
//     console.log(fieldsList)
// })
// .catch(console.error)

// const sql = `CREATE TABLE  (
//     id CHAR(36) PRIMARY KEY,
//     parent_id CHAR(36) NULL,
//     name VARCHAR(64) NOT NULL
// ) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4`

// await dbPool.query(sql)
// .then(([data, fieldsList]) => {
//     console.log(data)
//     console.log(fieldsList)
// })
// .catch(console.error)

import * as mysql2 from 'mysql2'

const connectionData = {
    host: 'localhost',
    port: 3306,
    user: 'user1',
    password: 'pass',
    database: 'node_beb',
    charset: 'utf8mb4'
}

const dbPool = mysql2.createPool(connectionData).promise()

// const sql = `
//   CREATE TABLE random_items (
//     int_val INT NOT NULL,
//     float_val FLOAT NOT NULL,
//     str_val VARCHAR(64) NOT NULL
//   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
// `

// await dbPool.query(sql)

// function random_items(length = 6) {
//   const char = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
//   return Array.from({length}, () => chars[Math.floor(Math.random() * chars.length)]).join("")
// }

// for (let i = 0; i < 3; i++) {
//   const intVal = Math.floor(Math.random() * 100);
//   const floatVal = (Math.random() * 100).toFixed(2);
//   const strVal = randomString();

//   await dbPool.query(
//     "INSERT INTO random_items (int_val, float_val, str_val) VALUES (?, ?, ?)",
//     [intVal, floatVal, strVal]
//   );
// }

const [rows] = await dbPool.query("SELECT * FROM random_items");
console.log(" Int  |   Float   | Str");
console.log("-------------------------------");
rows.forEach(row => {
    console.log(` ${row.int_val}   | ${row.float_val}     | ${row.str_val}`);
});


dbPool.end()

