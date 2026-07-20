const bcrypt = require('bcrypt');
const { db } = require('../config/db');

function register(req, res) {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: "Please fill all fields!" });
    }

    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
        if (err) return res.status(500).json({ message: "Database error" });
        if (results.length > 0) {
            return res.status(400).json({ message: "Email already exists!" });
        }

        try {
            const hashedPassword = await bcrypt.hash(password, 10);

            db.query(
                'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
                [name, email, hashedPassword],
                (err, result) => {
                    if (err) return res.status(500).json({ message: "Insert error" });

                    return res.status(201).json({
                        message: "Account created and logged in successfully!",
                        user: { name: name, email: email }
                    });
                }
            );
        } catch (e) {
            return res.status(500).json({ message: "Server error" });
        }
    });
}

function login(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Please fill all fields!" });
    }

    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
        if (err) return res.status(500).json({ message: "Database error" });
        if (results.length === 0) {
            return res.status(400).json({ message: "Invalid Email or Password!" });
        }

        const user = results[0];

        try {
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(400).json({ message: "Invalid Email or Password!" });
            }
            return res.status(200).json({
                message: "Login successful!",
                user: { name: user.name, email: user.email }
            });
        } catch (e) {
            return res.status(500).json({ message: "Server error" });
        }
    });
}

module.exports = { register, login };
