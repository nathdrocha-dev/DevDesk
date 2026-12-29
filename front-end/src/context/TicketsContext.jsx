import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const TicketsContext = createContext(null);
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api/tickets";

async function parseResponse(response, fallbackMessage) {
  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error(fallbackMessage);
  }

  if (!response.ok) {
    if (data && typeof data.message === "string") {
      throw new Error(data.message);
    }
    throw new Error(fallbackMessage);
  }

  return data;
}

function isTicket(data) {
  return (
    data &&
    typeof data === "object" &&
    !Array.isArray(data) &&
    typeof data.id === "number" &&
    typeof data.title === "string" &&
    typeof data.description === "string" &&
    typeof data.category === "string" &&
    typeof data.priority === "string" &&
    typeof data.status === "string" &&
    typeof data.createdAt === "string" &&
    typeof data.requester === "string"
  );
}

function isNetworkError(error) {
  if (!(error instanceof TypeError)) {
    return false;
  }

  const message = error.message.toLowerCase();
  return (
    message.includes("failed to fetch") ||
    message.includes("networkerror") ||
    message.includes("load failed")
  );
}

function getErrorMessage(error, fallback) {
  if (isNetworkError(error)) {
    return "Não foi possível conectar à API. Verifique se o backend está em execução.";
  }

  if (
    error &&
    typeof error.message === "string" &&
    error.message.trim()
  ) {
    return error.message;
  }

  return fallback;
}

export function TicketsProvider({ children }) {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const requestSequence = useRef(0);

  useEffect(() => {
    let active = true;

    const loadTickets = async () => {
      const requestId = ++requestSequence.current;
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(API_URL);
        const data = await parseResponse(
          response,
          "Não foi possível carregar chamados",
        );

        if (!Array.isArray(data)) {
          throw new Error("Não foi possível carregar chamados");
        }

        if (active && requestId === requestSequence.current) {
          setTickets(data);
        }
      } catch (requestError) {
        if (active && requestId === requestSequence.current) {
          setError(
            getErrorMessage(
              requestError,
              "Não foi possível carregar chamados",
            ),
          );
        }
      } finally {
        if (active && requestId === requestSequence.current) {
          setLoading(false);
        }
      }
    };

    loadTickets();
    return () => {
      active = false;
    };
  }, []);

  const addTicket = async (newTicket) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTicket),
      });
      const data = await parseResponse(
        response,
        "Não foi possível criar o chamado",
      );

      if (!isTicket(data)) {
        throw new Error("Não foi possível criar o chamado");
      }

      setTickets((currentTickets) => [data, ...currentTickets]);
      return data;
    } catch (requestError) {
      const message = getErrorMessage(
        requestError,
        "Não foi possível criar o chamado",
      );

      if (isNetworkError(requestError)) {
        throw new Error(
          "Não foi possível conectar à API. Verifique se o backend está em execução.",
        );
      }
      if (
        requestError &&
        typeof requestError.message === "string" &&
        requestError.message.trim()
      ) {
        throw requestError;
      }
      throw new Error(message);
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
