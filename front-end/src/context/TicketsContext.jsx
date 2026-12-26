import { createContext, useContext, useEffect, useState } from "react";

const TicketsContext = createContext(null);
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api/tickets";

export function TicketsProvider({ children }) {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    const loadTickets = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Não foi possível carregar chamados");
        }

        if (active) setTickets(data);
      } catch (requestError) {
        if (active) setError(requestError.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadTickets();
    return () => {
      active = false;
    };
  }, []);

  const addTicket = async (newTicket) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTicket),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Não foi possível criar o chamado");
      }

      setTickets((currentTickets) => [data, ...currentTickets]);
      return data;
    } catch (requestError) {
      setError(requestError.message);
      throw requestError;
    } finally {
      setLoading(false);
    }
  };

  return (
    <TicketsContext.Provider
      value={{ tickets, loading, error, addTicket }}
    >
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
