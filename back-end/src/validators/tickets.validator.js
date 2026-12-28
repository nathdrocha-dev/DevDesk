const AppError = require("../errors/AppError");
const {
  TICKET_STATUSES,
  TICKET_PRIORITIES,
  TICKET_CATEGORIES,
} = require("../constants/tickets.constants");

const TITLE_MAX_LENGTH = 120;
const DESCRIPTION_MAX_LENGTH = 2000;

function validateTicketId(id) {
  if (!/^[1-9]\d*$/.test(id)) {
    throw new AppError("Id de chamado inválido", 400);
  }

  const ticketId = Number(id);
  if (!Number.isSafeInteger(ticketId)) {
    throw new AppError("Id de chamado inválido", 400);
  }

  return ticketId;
}

function validateCreateTicket(data) {
  const { title, description, category, priority, status } = data || {};
  const requiredFields = [title, description, category, priority];

  if (
    requiredFields.some(
      (value) => typeof value !== "string" || value.trim() === "",
    )
  ) {
    throw new AppError(
      "Campos obrigatórios: title, description, category, priority",
      400,
    );
  }

  const trimmedTitle = title.trim();
  const trimmedDescription = description.trim();

  if (trimmedTitle.length > TITLE_MAX_LENGTH) {
    throw new AppError(
      "Título excede o limite de 120 caracteres",
      400,
    );
  }

  if (trimmedDescription.length > DESCRIPTION_MAX_LENGTH) {
    throw new AppError(
      "Descrição excede o limite de 2000 caracteres",
      400,
    );
  }

  if (!TICKET_CATEGORIES.includes(category)) {
    throw new AppError("Categoria inválida", 400);
  }

  if (!TICKET_PRIORITIES.includes(priority)) {
    throw new AppError("Prioridade inválida", 400);
  }

  if (status !== undefined && !TICKET_STATUSES.includes(status)) {
    throw new AppError("Status inválido", 400);
  }

  return {
    title: trimmedTitle,
    description: trimmedDescription,
    category,
    priority,
  };
}

module.exports = {
  validateTicketId,
  validateCreateTicket,
};
