const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
const ticketRoutes = require("./routes/ticketRoutes");

app.use((req, res, next) => {
  const allowedOrigins = ["http://localhost:5173", "http://127.0.0.1:5173"];
  const origin = req.headers.origin;

  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json());
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Bem-vindo à API do DevDesk!",
    status: "online",
  });
});
app.use("/api/tickets", ticketRoutes);
app.use((req, res) => {
  res.status(404).json({ message: "Rota não encontrada" });
});

app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "JSON inválido" });
  }
  if (error.type === "entity.too.large") {
    return res.status(413).json({
      message: "JSON excede o tamanho permitido",
    });
  }
  console.error("Erro interno do servidor:", error);
  res.status(500).json({ message: "Erro interno do servidor" });
});

if (require.main === module) {
  const server = app.listen(port, () => {
    console.log(`Servidor DevDesk rodando na porta ${port}`);
  });

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.error(`Falha ao iniciar: porta ${port} já está em uso`);
    } else {
      console.error("Falha ao iniciar o servidor:", error);
    }
    process.exit(1);
  });
}

module.exports = app;