import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function NewTicket() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Hardware",
    priority: "baixa",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    window.alert("Chamado criado com sucesso.");
    navigate("/tickets");
  };

  return (
    <main>
      <div className="mx-auto max-w-2xl">
        <Link
          to="/tickets"
          className="text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          ← Voltar para chamados
        </Link>

        <h1 className="mt-4 text-2xl font-bold text-slate-900">
          Novo chamado
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Preencha os dados para simular a criação do chamado.
        </p>

        <form
          className="mt-6 space-y-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          onSubmit={handleSubmit}
        >
          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Título
            <input
              name="title"
              type="text"
              required
              value={formData.title}
              onChange={handleChange}
              className="rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Descrição
            <textarea
              name="description"
              required
              rows="5"
              value={formData.description}
              onChange={handleChange}
              className="rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Categoria
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="Hardware">Hardware</option>
              <option value="Rede">Rede</option>
              <option value="Software">Software</option>
              <option value="Acesso">Acesso</option>
              <option value="Outro">Outro</option>
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Prioridade
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="baixa">Baixa</option>
              <option value="media">Média</option>
              <option value="alta">Alta</option>
            </select>
          </label>

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Salvar chamado
          </button>
        </form>
      </div>
    </main>
  );
}
