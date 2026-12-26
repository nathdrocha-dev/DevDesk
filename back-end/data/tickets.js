const tickets = [
  {
    id: 1,
    title: "Computador sem acesso à internet",
    description: "O computador não consegue acessar a rede.",
    status: "aberto",
    priority: "alta",
    category: "rede",
  },
  {
    id: 2,
    title: "Impressora não funciona",
    description: "A impressora não está respondendo aos comandos.",
    status: "em_andamento",
    priority: "media",
    category: "hardware",
  },
  {
    id: 3,
    title: "Instalação de software",
    description: "Solicitação de instalação de um programa.",
    status: "fechado",
    priority: "baixa",
    category: "software",
  },
];

function listTickets() {
  return tickets.map((ticket) => ({ ...ticket }));
}

function getTicketById(id) {
  const ticket = tickets.find((item) => item.id === id);
  return ticket ? { ...ticket } : undefined;
}

module.exports = {
  listTickets,
  getTicketById,
};
