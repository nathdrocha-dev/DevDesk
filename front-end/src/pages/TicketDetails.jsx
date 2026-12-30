import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api/tickets";

function isNetworkError(error) {
  if (!(error instanceof TypeError)) return false;

  const message = error.message.toLowerCase();
  return (
    message.includes("failed to fetch") ||
    message.includes("networkerror") ||
    message.includes("load failed")
  );
}

const statusLabels = {
  aberto: "Aberto",
  em_andamento: "Em andamento",
  finalizado: "Finalizado",
};

const priorityLabels = {
  baixa: "Baixa",
  media: "Média",
  alta: "Alta",
};

const statusClasses = {
  aberto: "bg-sky-100 text-sky-700",
  em_andamento: "bg-amber-100 text-amber-700",
  finalizado: "bg-emerald-100 text-emerald-700",
};

const priorityClasses = {
  baixa: "bg-slate-100 text-slate-700",
  media: "bg-amber-100 text-amber-700",
  alta: "bg-red-100 text-red-700",
};

const formatDate = (date) =>
  new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));

export default function TicketDetails() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    const loadTicket = async () => {
      setLoading(true);
      setError(null);
      setTicket(null);

      if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
        if (!active || controller.signal.aborted) return;
        setError("Id de chamado inválido");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/${id}`, {
          signal: controller.signal,
        });
        let data;

        try {
          data = await response.json();
        } catch {
          if (response.status === 500) {
            throw new Error("Erro interno da API. Tente novamente.");
          }
          throw new Error("Não foi possível carregar o chamado");
        }

        if (!active || controller.signal.aborted) return;

        if (response.status === 404) {
          return;
        }

        if (!response.ok) {
          if (response.status === 500) {
            throw new Error("Erro interno da API. Tente novamente.");
          }
          if (data && typeof data.message === "string") {
            throw new Error(data.message);
          }
          throw new Error("Não foi possível carregar o chamado");
        }

        setTicket(data);
      } catch (requestError) {
        if (requestError.name === "AbortError") return;
        if (!active || controller.signal.aborted) return;

        if (isNetworkError(requestError)) {
          setError(
            "Não foi possível conectar à API. Verifique se o backend está em execução.",
          );
          return;
        }

        setError(requestError.message);
      } finally {
        if (active && !controller.signal.aborted) setLoading(false);
      }
    };

    loadTicket();
    return () => {
      active = false;
      controller.abort();
    };
  }, [id]);

  if (loading) {
    return (
      <main>
        <p role="status" className="text-sm text-slate-500">
          Carregando chamado...
        </p>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <div className="mx-auto max-w-2xl">
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
          <Link
            to="/tickets"
            className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:text-blue-800"
          >
            ← Voltar para chamados
          </Link>
        </div>
      </main>
    );
  }

  if (!ticket) {
    return (
      <main>
        <div className="mx-auto max-w-2xl">
          <h1 className="text-2xl font-bold text-slate-900">
            Chamado não encontrado
          </h1>
          <Link
            to="/tickets"
            className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:text-blue-800"
          >
            ← Voltar para chamados
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div className="mx-auto max-w-3xl">
        <Link
          to="/tickets"
          className="text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          ← Voltar para chamados
        </Link>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm text-slate-500">Chamado #{ticket.id}</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              {ticket.title}
            </h1>
          </div>
          <span
            className={`inline-flex self-start rounded-full px-3 py-1 text-sm font-semibold ${statusClasses[ticket.status]}`}
          >
            {statusLabels[ticket.status]}
          </span>
        </div>

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Informações do chamado
          </h2>

          <dl className="mt-4 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-slate-500">Descrição</dt>
              <dd className="mt-1 text-slate-900">{ticket.description}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500">Categoria</dt>
              <dd className="mt-1 text-slate-900">{ticket.category}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500">Prioridade</dt>
              <dd className="mt-1">
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${priorityClasses[ticket.priority]}`}
                >
                  {priorityLabels[ticket.priority]}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500">Solicitante</dt>
              <dd className="mt-1 text-slate-900">{ticket.requester}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500">Criado em</dt>
              <dd className="mt-1 text-slate-900">
                {formatDate(ticket.createdAt)}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  );
}
