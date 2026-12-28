const express = require('express');
const router = express.Router();
const ticketsController = require('../src/controllers/tickets.controller');

router.get('/', ticketsController.listTickets);
router.get('/:id', ticketsController.getTicketById);
router.post('/', ticketsController.createTicket);

module.exports = router;