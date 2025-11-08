const express = require('express');
const jwt = require('jsonwebtoken');
const authenticated = express.Router();

let users = [
    { username: "john", password: "12345" },
    { username: "sara", password: "67890" }
];

authenticated.post("/login", (req, res) => {
    const { username, password } = req.body;

    let validUser = users.find(user => user.username === username && user.password === password);

    if (validUser) {
        let accessToken = jwt.sign({ username }, "access", { expiresIn: "1h" });
        req.session.authorization = { accessToken, username };
        return res.status(200).json({ message: "User logged in successfully", token: accessToken });
    } else {
        return res.status(403).json({ message: "Invalid username or password" });
    }
});

authenticated.get("/auth/profile", (req, res) => {
    res.json({ message: `Welcome ${req.user.username}, this is your profile.` });
});

module.exports.authenticated = authenticated;
