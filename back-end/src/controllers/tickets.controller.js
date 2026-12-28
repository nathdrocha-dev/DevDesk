const ticketsService = require("../services/tickets.service");
const {
  validateTicketId,
  validateCreateTicket,
} = require("../validators/tickets.validator");
const AppError = require("../errors/AppError");

async function listTickets(req, res, next) {
  try {
    return res.status(200).json(ticketsService.listTickets());
  } catch (error) {
    return next(error);
  }
}

async function getTicketById(req, res, next) {
  try {
    const ticketId = validateTicketId(req.params.id);
    const ticket = ticketsService.getTicketById(ticketId);

    if (!ticket) {
      throw new AppError("Chamado não encontrado", 404);
    }

    return res.status(200).json(ticket);
  } catch (error) {
    return next(error);
  }
}

async function createTicket(req, res, next) {
  try {
    const ticketData = validateCreateTicket(req.body);
    const ticket = ticketsService.createTicket({
      ...ticketData,
      status: "aberto",
      createdAt: new Date().toISOString(),
      requester: "Usuário",
    });

    return res.status(201).json(ticket);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  listTickets,
  getTicketById,
  createTicket,
};
