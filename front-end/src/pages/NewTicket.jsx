import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTickets } from "../context/TicketsContext.jsx";

const TITLE_MAX_LENGTH = 120;
const DESCRIPTION_MAX_LENGTH = 2000;

export default function NewTicket() {
  const navigate = useNavigate();
  const { addTicket, error } = useTickets();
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
    setSubmitError(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedTitle = formData.title.trim();
    const trimmedDescription = formData.description.trim();
    const nextErrors = {};
    if (!trimmedTitle) {
      nextErrors.title = "Informe o título do chamado.";
    } else if (trimmedTitle.length > TITLE_MAX_LENGTH) {
      nextErrors.title = "Título excede o limite de 120 caracteres";
    }
    if (!trimmedDescription) {
      nextErrors.description = "Informe a descrição do chamado.";
    } else if (trimmedDescription.length > DESCRIPTION_MAX_LENGTH) {
      nextErrors.description =
        "Descrição excede o limite de 2000 caracteres";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSaving(true);
    setSubmitError(null);

    try {
      await addTicket({
        title: trimmedTitle,
        description: trimmedDescription,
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

        {saving && (
          <div
            role="status"
            className="mt-4 flex items-center gap-2 text-sm text-slate-500"
          >
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600"
            />
            Salvando chamado...
          </div>
        )}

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
              maxLength={TITLE_MAX_LENGTH}
              value={formData.title}
              onChange={handleChange}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? "title-error" : undefined}
              className="rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.title && (
              <span
                id="title-error"
                role="alert"
                className="text-sm text-red-600"
              >
                {errors.title}
              </span>
            )}
            <span className="text-sm text-slate-500">
              {formData.title.length}/{TITLE_MAX_LENGTH}
            </span>
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Descrição
            <textarea
              name="description"
              rows="5"
              maxLength={DESCRIPTION_MAX_LENGTH}
              value={formData.description}
              onChange={handleChange}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? "description-error" : undefined
              }
              className="rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.description && (
              <span
                id="description-error"
                role="alert"
                className="text-sm text-red-600"
              >
                {errors.description}
              </span>
            )}
            <span className="text-sm text-slate-500">
              {formData.description.length}/{DESCRIPTION_MAX_LENGTH}
            </span>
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
            disabled={saving}
            aria-busy={saving}
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {saving ? "Salvando..." : "Salvar chamado"}
          </button>
        </form>
      </div>
    </main>
  );
}
