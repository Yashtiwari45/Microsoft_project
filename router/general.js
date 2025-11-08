const express = require('express');
const general = express.Router();

general.get("/", (req, res) => {
    res.json({ message: "Welcome to the User Management API!" });
});

general.post("/register", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
    }

    res.status(201).json({ message: `User ${username} registered successfully` });
});

module.exports.general = general;
