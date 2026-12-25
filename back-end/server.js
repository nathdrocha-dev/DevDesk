const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
const ticketRoutes = require("./routes/ticketRoutes");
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

if (require.main === module) {
  const server = app.listen(port, () => {
    console.log(`Servidor DevDesk rodando na porta ${port}`);
  });

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.error(`Falha ao iniciar: porta ${port} já está em uso`);
      process.exit(1);
    }
    throw error;
  });
}

module.exports = app;