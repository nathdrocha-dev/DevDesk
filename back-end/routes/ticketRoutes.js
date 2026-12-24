const express = require('express');
const router = express.Router();
const tickets = require('../data/tickets');
router.get('/', (req, res) => {
  res.status(200).json(tickets);
});
router.get('/:id', (req, res) => {
  const ticketId = parseInt(req.params.id);
  const ticket = tickets.find((t) => t.id === ticketId);
  if (!ticket) {
    return res.status(404).json({ message: "Chamado não encontrado" });
  }
  res.status(200).json(ticket);
});
module.exports = router;