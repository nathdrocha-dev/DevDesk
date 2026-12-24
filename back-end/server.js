const express = require('express');
const dontenv = require('dotenv');
dontenv.config();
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
app.listen(port, () => {
  console.log(`Servidor DevDesk rodando na porta ${port}`);
});