const {
  listTickets,
  getTicketById,
  createTicket,
} = require("../../data/tickets");
const AppError = require("../errors/AppError");

function updateStatus() {
  throw new AppError("Atualização de status ainda não disponível", 501);
}

function deleteTicket() {
  throw new AppError("Exclusão ainda não disponível", 501);
}

module.exports = {
  listTickets,
  getTicketById,
  createTicket,
  updateStatus,
  deleteTicket,
};
