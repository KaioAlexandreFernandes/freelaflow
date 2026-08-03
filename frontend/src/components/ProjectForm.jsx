import {
  useEffect,
  useState
} from "react";

import {
  createProject
} from "../services/projectService.js";

const initialFormData = {
  clientId: "",
  title: "",
  description: "",
  status: "planning",
  price: "0",
  deadline: ""
};

function ProjectForm({
  clients,
  onProjectCreated
}) {
  const [formData, setFormData] =
    useState(initialFormData);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] = useState("");

  const [successMessage, setSuccessMessage] =
    useState("");

  useEffect(() => {
    setFormData((currentFormData) => {
      const selectedClientExists =
        clients.some(
          (client) =>
            String(client.id) ===
            currentFormData.clientId
        );

      if (selectedClientExists) {
        return currentFormData;
      }

      return {
        ...currentFormData,
        clientId:
          clients.length > 0
            ? String(clients[0].id)
            : ""
      };
    });
  }, [clients]);

  function handleInputChange(event) {
    const { name, value } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      setError("");
      setSuccessMessage("");

      const createdProject =
        await createProject({
          ...formData,
          clientId: Number(formData.clientId),
          price: Number(formData.price)
        });

      onProjectCreated(createdProject);

      setFormData({
        ...initialFormData,
        clientId:
          clients.length > 0
            ? String(clients[0].id)
            : ""
      });

      setSuccessMessage(
        "Projeto cadastrado com sucesso!"
      );
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  const hasClients = clients.length > 0;

  return (
    <section className="content">
      <p className="eyebrow">Novo trabalho</p>
      <h2>Adicionar projeto</h2>

      {!hasClients && (
        <p className="feedback">
          Cadastre pelo menos um cliente antes
          de criar um projeto.
        </p>
      )}

      {hasClients && (
        <form
          className="project-form"
          onSubmit={handleSubmit}
        >
          <label>
            Cliente
            <select
              name="clientId"
              value={formData.clientId}
              onChange={handleInputChange}
              required
            >
              {clients.map((client) => (
                <option
                  key={client.id}
                  value={client.id}
                >
                  {client.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Título
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Ex.: Site institucional"
              required
            />
          </label>

          <label>
            Descrição
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Descreva o projeto"
              rows="4"
            />
          </label>

          <label>
            Status
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              required
            >
              <option value="planning">
                Planejamento
              </option>

              <option value="in_progress">
                Em andamento
              </option>

              <option value="completed">
                Concluído
              </option>

              <option value="cancelled">
                Cancelado
              </option>
            </select>
          </label>

          <div className="form-row">
            <label>
              Valor
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                min="0"
                step="0.01"
                required
              />
            </label>

            <label>
              Prazo
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleInputChange}
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Cadastrando..."
              : "Cadastrar projeto"}
          </button>

          {error && (
            <p className="form-message form-error">
              {error}
            </p>
          )}

          {successMessage && (
            <p className="form-message form-success">
              {successMessage}
            </p>
          )}
        </form>
      )}
    </section>
  );
}

export default ProjectForm;