const express = require('express');
const router = express.Router();
const {
  listTickets,
  getTicketById,
  createTicket,
} = require('../data/tickets');

const allowedCategories = [
  "Hardware",
  "Rede",
  "Software",
  "Acesso",
  "Outro",
];
const allowedPriorities = ["baixa", "media", "alta"];
const allowedStatuses = ["aberto", "em_andamento", "finalizado"];

router.get('/', (req, res) => {
  res.status(200).json(listTickets());
});
router.get('/:id', (req, res) => {
  if (!/^[1-9]\d*$/.test(req.params.id)) {
    return res.status(400).json({ message: "Id de chamado inválido" });
  }
  const ticketId = Number(req.params.id);
  if (!Number.isSafeInteger(ticketId)) {
    return res.status(400).json({ message: "Id de chamado inválido" });
  }
  const ticket = getTicketById(ticketId);
  if (!ticket) {
    return res.status(404).json({ message: "Chamado não encontrado" });
  }
  res.status(200).json(ticket);
});

router.post('/', (req, res) => {
  const { title, description, category, priority, status } = req.body || {};
  const requiredFields = [title, description, category, priority];

  if (
    requiredFields.some(
      (value) => typeof value !== "string" || value.trim() === "",
    )
  ) {
    return res.status(400).json({
      message: "Campos obrigatórios: title, description, category, priority",
    });
  }

  const trimmedTitle = title.trim();
  const trimmedDescription = description.trim();

  if (trimmedTitle.length > 120) {
    return res.status(400).json({
      message: "Título excede o limite de 120 caracteres",
    });
  }

  if (trimmedDescription.length > 2000) {
    return res.status(400).json({
      message: "Descrição excede o limite de 2000 caracteres",
    });
  }

  if (!allowedCategories.includes(category)) {
    return res.status(400).json({ message: "Categoria inválida" });
  }

  if (!allowedPriorities.includes(priority)) {
    return res.status(400).json({ message: "Prioridade inválida" });
  }

  if (status !== undefined && !allowedStatuses.includes(status)) {
    return res.status(400).json({ message: "Status inválido" });
  }

  const ticket = createTicket({
    title: trimmedTitle,
    description: trimmedDescription,
    category,
    priority,
    status: "aberto", // Status enviado pelo cliente é descartado.
    createdAt: new Date().toISOString(),
    requester: "Usuário",
  });

  res.status(201).json(ticket);
});

module.exports = router;