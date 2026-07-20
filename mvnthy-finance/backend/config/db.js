const mysql = require('mysql2');

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'my_app_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

function initDatabase() {
    db.getConnection((err, connection) => {
        if (err) {
            console.error('Database connection failed:', err.message);
            return;
        }
        console.log('Connected to XAMPP MySQL Successfully!');

        const createUsersTable = `
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL
            );
        `;

        const createTransactionsTable = `
            CREATE TABLE IF NOT EXISTS transactions (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                amount DECIMAL(10, 2) NOT NULL,
                type VARCHAR(50) NOT NULL,
                category VARCHAR(100) NOT NULL,
                date VARCHAR(100) NOT NULL,
                email VARCHAR(255) NOT NULL
            );
        `;

        connection.query(createUsersTable);
        connection.query(createTransactionsTable, (err) => {
            connection.release();
            if (err) console.error('Error creating tables:', err);
            else console.log('Database tables verified and ready.');
        });
    });
}

module.exports = { db, initDatabase };
