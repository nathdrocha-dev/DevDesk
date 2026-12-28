import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTickets } from "../context/TicketsContext.jsx";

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
  }).format(new Date(date));

export default function Tickets() {
  const { tickets, loading, error } = useTickets();
  const [statusFilter, setStatusFilter] = useState("todos");
  const [priorityFilter, setPriorityFilter] = useState("todas");

  const counts = useMemo(
    () => ({
      total: tickets.length,
      aberto: tickets.filter((ticket) => ticket.status === "aberto").length,
      em_andamento: tickets.filter(
        (ticket) => ticket.status === "em_andamento",
      ).length,
      finalizado: tickets.filter(
        (ticket) => ticket.status === "finalizado",
      ).length,
    }),
    [tickets],
  );

  const filteredTickets = useMemo(
    () =>
      tickets.filter(
        (ticket) =>
          (statusFilter === "todos" || ticket.status === statusFilter) &&
          (priorityFilter === "todas" ||
            ticket.priority === priorityFilter),
      ),
    [tickets, statusFilter, priorityFilter],
  );

  const counterCards = [
    {
      label: "Total geral",
      value: counts.total,
      color: "text-slate-900",
    },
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

  if (loading) {
    return (
      <main>
        <div
          role="status"
          className="flex items-center gap-2 text-sm text-slate-500"
        >
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600"
          />
          Carregando chamados...
        </div>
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
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Meus chamados
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Acompanhe e filtre os chamados cadastrados.
            </p>
          </div>
          <Link
            to="/tickets/new"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Novo chamado
          </Link>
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

        <section
          className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row"
          aria-label="Filtros dos chamados"
        >
          <label className="flex flex-1 flex-col gap-1 text-sm font-medium text-slate-700">
            Status
            <select
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="todos">Todos</option>
              <option value="aberto">Aberto</option>
              <option value="em_andamento">Em andamento</option>
              <option value="finalizado">Finalizado</option>
            </select>
          </label>

          <label className="flex flex-1 flex-col gap-1 text-sm font-medium text-slate-700">
            Prioridade
            <select
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value)}
            >
              <option value="todas">Todas</option>
              <option value="baixa">Baixa</option>
              <option value="media">Média</option>
              <option value="alta">Alta</option>
            </select>
          </label>
        </section>

        <p className="mt-4 text-sm text-slate-500">
          Exibindo {filteredTickets.length} de {tickets.length}
        </p>

        <section className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Chamado</th>
                  <th className="px-4 py-3 font-semibold">Categoria</th>
                  <th className="px-4 py-3 font-semibold">Prioridade</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Data</th>
                  <th className="px-4 py-3 font-semibold">Solicitante</th>
                  <th className="px-4 py-3 font-semibold">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-slate-50">
                    <td className="px-4 py-4">
                      <p className="font-semibold text-slate-900">
                        {ticket.title}
                      </p>
                      <p className="mt-1 max-w-sm text-xs text-slate-500">
                        {ticket.description}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-slate-600">
                      {ticket.category}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${priorityClasses[ticket.priority]}`}
                      >
                        {priorityLabels[ticket.priority]}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusClasses[ticket.status]}`}
                      >
                        {statusLabels[ticket.status]}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                      {formatDate(ticket.createdAt)}
                    </td>
                    <td className="px-4 py-4 text-slate-600">
                      {ticket.requester}
                    </td>
                    <td className="px-4 py-4">
                      <Link
                        to={`/tickets/${ticket.id}`}
                        className="font-semibold text-blue-600 hover:text-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                      >
                        Ver
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredTickets.length === 0 && (
            <p
              role="status"
              className="px-4 py-10 text-center text-sm text-slate-500"
            >
              Nenhum chamado encontrado com os filtros selecionados.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
