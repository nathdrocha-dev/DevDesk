import { Link } from "react-router-dom";
import { useTickets } from "../context/TicketsContext.jsx";

const statusLabels = {
  aberto: "Aberto",
  em_andamento: "Em andamento",
  finalizado: "Finalizado",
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
  }).format(new Date(date));

export default function Dashboard() {
  const { tickets, loading, error } = useTickets();
  const counts = {
    total: tickets.length,
    aberto: tickets.filter((ticket) => ticket.status === "aberto").length,
    em_andamento: tickets.filter(
      (ticket) => ticket.status === "em_andamento",
    ).length,
    finalizado: tickets.filter(
      (ticket) => ticket.status === "finalizado",
    ).length,
  };

  const counterCards = [
    { label: "Total geral", value: counts.total, color: "text-slate-900" },
    {
      label: "Abertos (total)",
      value: counts.aberto,
      color: "text-sky-700",
    },
    {
      label: "Em andamento (total)",
      value: counts.em_andamento,
      color: "text-amber-700",
    },
    {
      label: "Finalizados (total)",
      value: counts.finalizado,
      color: "text-emerald-700",
    },
  ];

  const recentTickets = tickets.slice(0, 4);

  if (loading) {
    return (
      <main>
        <p role="status" className="text-sm text-slate-500">
          Carregando chamados...
        </p>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <p role="alert" className="text-sm text-red-600">
          Não foi possível carregar os chamados: {error}
        </p>
      </main>
    );
  }

  return (
    <main>
      <div className="mx-auto max-w-6xl">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">
            Visão geral dos chamados de suporte.
          </p>
        </div>

        <section
          className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4"
          aria-label="Resumo dos chamados"
        >
          {counterCards.map((card) => (
            <article
              key={card.label}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <p className="text-sm text-slate-500">{card.label}</p>
              <p className={`mt-1 text-2xl font-bold ${card.color}`}>
                {card.value}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-slate-900">
              Chamados recentes
            </h2>
            <Link
              to="/tickets"
              className="text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              Ver todos
            </Link>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {recentTickets.map((ticket) => (
              <article
                key={ticket.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">
                      {ticket.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {ticket.category} · {formatDate(ticket.createdAt)}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${priorityClasses[ticket.priority]}`}
                  >
                    {ticket.priority === "media"
                      ? "Média"
                      : ticket.priority.charAt(0).toUpperCase() +
                        ticket.priority.slice(1)}
                  </span>
                </div>

                <p className="mt-3 text-sm text-slate-600">
                  {ticket.description}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusClasses[ticket.status]}`}
                  >
                    {statusLabels[ticket.status]}
                  </span>
                  <Link
                    to={`/tickets/${ticket.id}`}
                    className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                  >
                    Ver chamado
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
