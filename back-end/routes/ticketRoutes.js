const express = require('express');
const router = express.Router();
const { listTickets, getTicketById } = require('../data/tickets');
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
module.exports = router;