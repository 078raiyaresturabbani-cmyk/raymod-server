const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

const ADMIN_USER = "raymod";
const ADMIN_PASS = "dinasty020403";

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

function loadKeys() {
    try {
        return JSON.parse(fs.readFileSync("keys.json"));
    } catch {
        return [];
    }
}

function saveKeys(data) {
    fs.writeFileSync("keys.json", JSON.stringify(data, null, 2));
}

app.get("/", (req, res) => {
    res.send(`
        <h1>RAYMOD PANEL</h1>
        <a href="/login">Login Admin</a>
    `);
});

app.get("/login", (req, res) => {
    res.send(`
        <h2>Admin Login</h2>
        <form method="POST">
            <input name="username" placeholder="Username"><br><br>
            <input name="password" type="password" placeholder="Password"><br><br>
            <button type="submit">Login</button>
        </form>
    `);
});

app.post("/login", (req, res) => {
    if (req.body.username === ADMIN_USER && req.body.password === ADMIN_PASS) {
        return res.redirect("/admin");
    }
    res.send("Login gagal");
});

app.get("/admin", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "admin.html"));
});

app.post("/api/admin/generate", (req, res) => {
    let days = parseInt(req.body.days) || 1;
    let note = req.body.note || "-";
    let expiresAt = Date.now() + days * 86400000;

    let key = "RAY-" + Math.random().toString(36).substring(2, 12).toUpperCase();

    let keys = loadKeys();
    keys.push({ key, expiresAt, note });
    saveKeys(keys);

    res.json({ key, expiresAt });
});

app.get("/api/admin/keys", (req, res) => {
    res.json(loadKeys());
});

const PORT = 8080;
app.listen(PORT, () => {
    console.log(`RAYMOD PANEL RUNNING on port ${PORT}`);
});