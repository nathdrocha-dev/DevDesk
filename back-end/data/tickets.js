const tickets = [
  {
    id: 1,
    title: "Computador sem acesso à internet",
    description: "O computador não consegue acessar a rede.",
    category: "Rede",
    priority: "alta",
    status: "aberto",
    createdAt: "2026-12-22T09:15:00.000Z",
    requester: "Ana Souza",
  },
  {
    id: 2,
    title: "Impressora não funciona",
    description: "A impressora não está respondendo aos comandos.",
    category: "Hardware",
    priority: "media",
    status: "em_andamento",
    createdAt: "2026-12-21T14:40:00.000Z",
    requester: "Carlos Lima",
  },
  {
    id: 3,
    title: "Instalação de software",
    description: "Solicitação de instalação de um programa.",
    category: "Software",
    priority: "baixa",
    status: "finalizado",
    createdAt: "2026-12-20T11:05:00.000Z",
    requester: "Mariana Costa",
  },
];

function listTickets() {
  return tickets.map((ticket) => ({ ...ticket }));
}

function getTicketById(id) {
  const ticket = tickets.find((item) => item.id === id);
  return ticket ? { ...ticket } : undefined;
}

function createTicket(ticket) {
  const maxId = tickets.reduce(
    (currentMax, item) => Math.max(currentMax, item.id),
    0,
  );
  const id = maxId + 1;

  if (!Number.isSafeInteger(id)) {
    throw new Error("Não foi possível gerar id");
  }

  const createdTicket = { ...ticket, id };
  tickets.unshift(createdTicket);
  return { ...createdTicket };
}

module.exports = {
  listTickets,
  getTicketById,
  createTicket,
};
