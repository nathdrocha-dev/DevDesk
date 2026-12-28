import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTickets } from "../context/TicketsContext.jsx";

export default function NewTicket() {
  const navigate = useNavigate();
  const { addTicket, loading, error } = useTickets();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Hardware",
    priority: "baixa",
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {};
    if (!formData.title.trim()) {
      nextErrors.title = "Informe o título do chamado.";
    }
    if (!formData.description.trim()) {
      nextErrors.description = "Informe a descrição do chamado.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSaving(true);
    setSubmitError(null);

    try {
      await addTicket({
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category,
        priority: formData.priority,
      });
      window.alert("Chamado criado com sucesso.");
      navigate("/tickets");
    } catch (requestError) {
      setSubmitError(requestError.message);
    } finally {
      setSaving(false);
    }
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
          Preencha os dados para criar o chamado.
        </p>

        {error && (
          <p role="alert" className="mt-4 text-sm text-red-600">
            {error}
          </p>
        )}

        {submitError && (
          <p role="alert" className="mt-4 text-sm text-red-600">
            {submitError}
          </p>
        )}

        <form
          className="mt-6 space-y-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          onSubmit={handleSubmit}
          noValidate
        >
          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Título
            <input
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? "title-error" : undefined}
              className="rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.title && (
              <span id="title-error" className="text-sm text-red-600">
                {errors.title}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Descrição
            <textarea
              name="description"
              rows="5"
              value={formData.description}
              onChange={handleChange}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? "description-error" : undefined
              }
              className="rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.description && (
              <span id="description-error" className="text-sm text-red-600">
                {errors.description}
              </span>
            )}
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
            disabled={loading || saving}
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Salvar chamado
          </button>
        </form>
      </div>
    </main>
  );
}
