import { createContext, useContext, useState } from "react";
import { tickets as initialTickets } from "../data/tickets.js";

const TicketsContext = createContext(null);

export function TicketsProvider({ children }) {
  const [tickets, setTickets] = useState(initialTickets);

  const addTicket = (newTicket) => {
    setTickets((currentTickets) => [
      {
        ...newTicket,
        id: Date.now(),
        status: "aberto",
        createdAt: new Date().toISOString(),
        requester: "Usuário atual",
      },
      ...currentTickets,
    ]);
  };

  return (
    <TicketsContext.Provider value={{ tickets, addTicket }}>
      {children}
    </TicketsContext.Provider>
  );
}

export function useTickets() {
  const context = useContext(TicketsContext);

  if (!context) {
    throw new Error("useTickets deve ser usado dentro de TicketsProvider");
  }

  return context;
}
