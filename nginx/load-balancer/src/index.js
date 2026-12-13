
import express from "express";
import os from "node:os";

const app = express();
const PORT = 8000;

// log every request so you can see which container handled it
app.use((req, res, next) => {
    console.log(`[${os.hostname()}] ${req.method} ${req.url}`);
    next();
});

app.get("/", (req, res) => {
    res.json({
        message: "Hello from Node.js!",
        server: os.hostname(),
        port: PORT
    });
});

app.get("/health", (req, res) => {
    res.json({ status: "healthy" });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
