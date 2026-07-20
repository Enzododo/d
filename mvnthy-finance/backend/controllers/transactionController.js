const { db } = require('../config/db');

function getTransactions(req, res) {
    const { email } = req.query;
    if (!email) return res.status(400).json({ error: "Email is required" });

    db.query('SELECT * FROM transactions WHERE email = ?', [email], (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
}

function createTransaction(req, res) {
    const { title, amount, type, category, date, email } = req.body;

    db.query(
        'INSERT INTO transactions (title, amount, type, category, date, email) VALUES (?, ?, ?, ?, ?, ?)',
        [title, Number(amount), type, category, date, email],
        (err, result) => {
            if (err) return res.status(500).send(err);

            res.status(201).json({ id: result.insertId, title, amount, type, category, date, email });
        }
    );
}

function syncTransactions(req, res) {
    const { email, transactions } = req.body;
    if (!email || !transactions || transactions.length === 0) {
        return res.status(400).json({ message: "Invalid sync data" });
    }

    const values = transactions.map(tx => [
        tx.title,
        Number(tx.amount),
        tx.type,
        tx.category,
        tx.date,
        email
    ]);

    const syncQuery = 'INSERT INTO transactions (title, amount, type, category, date, email) VALUES ?';

    db.query(syncQuery, [values], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ success: true, message: "Synced successfully" });
    });
}

function deleteTransaction(req, res) {
    const { id } = req.params;
    const { email } = req.query;

    db.query(
        'DELETE FROM transactions WHERE id = ? AND email = ?',
        [id, email],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.json({ message: "Transaction deleted successfully!" });
        }
    );
}

module.exports = { getTransactions, createTransaction, syncTransactions, deleteTransaction };
