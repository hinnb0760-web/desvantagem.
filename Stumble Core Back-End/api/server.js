// backend.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middlewares
app.use(express.json());

// Log de requisições
app.use((req, res, next) => {
    console.log(`[${req.method}] ${req.originalUrl}`);
    next();
});

// Endpoint de shared/config
app.get("/user/config", (req, res) => {
    const filePath = path.resolve(__dirname, "../shared/config.json");
    
    res.sendFile(filePath, (err) => {
        if (err) {
            console.error("Erro ao enviar shared.json:", err);
            res.status(500).json({ error: "Erro ao enviar o arquivo" });
        }
    });
});

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});