import { useState } from "react";

import {
  deleteProject,
  updateProject
} from "../services/projectService.js";

const statusLabels = {
  planning: "Planejamento",
  in_progress: "Em andamento",
  completed: "Concluído",
  cancelled: "Cancelado"
};

function getDateInputValue(date) {
  if (!date) {
    return "";
  }

  return String(date).slice(0, 10);
}

function formatDate(date) {
  if (!date) {
    return "Sem prazo";
  }

  const dateValue =
    getDateInputValue(date);

  const [year, month, day] =
    dateValue.split("-");

  return `${day}/${month}/${year}`;
}

function formatPrice(price) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(Number(price));
}

function ProjectCard({
  project,
  clients,
  onProjectUpdated,
  onProjectDeleted
}) {
  const [isEditing, setIsEditing] =
    useState(false);

  const [isSaving, setIsSaving] =
    useState(false);

  const [isDeleting, setIsDeleting] =
    useState(false);

  const [error, setError] = useState("");

  const [editData, setEditData] = useState({
    clientId: String(project.clientId),
    title: project.title,
    description: project.description ?? "",
    status: project.status,
    price: String(project.price),
    deadline: getDateInputValue(
      project.deadline
    )
  });

  function resetEditData() {
    setEditData({
      clientId: String(project.clientId),
      title: project.title,
      description: project.description ?? "",
      status: project.status,
      price: String(project.price),
      deadline: getDateInputValue(
        project.deadline
      )
    });
  }

  function handleInputChange(event) {
    const { name, value } = event.target;

    setEditData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  }

  function handleStartEdit() {
    resetEditData();
    setError("");
    setIsEditing(true);
  }

  function handleCancelEdit() {
    resetEditData();
    setError("");
    setIsEditing(false);
  }

  async function handleUpdate(event) {
    event.preventDefault();

    try {
      setIsSaving(true);
      setError("");

      const updatedProject =
        await updateProject(project.id, {
          ...editData,
          clientId: Number(editData.clientId),
          price: Number(editData.price)
        });

      onProjectUpdated(updatedProject);

      setIsEditing(false);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    const userConfirmed = window.confirm(
      `Deseja realmente excluir o projeto "${project.title}"?`
    );

    if (!userConfirmed) {
      return;
    }

    try {
      setIsDeleting(true);
      setError("");

      await deleteProject(project.id);

      onProjectDeleted(project.id);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsDeleting(false);
    }
  }

  if (isEditing) {
    return (
      <article className="project-card editing">
        <form
          className="edit-form"
          onSubmit={handleUpdate}
        >
          <label>
            Cliente
            <select
              name="clientId"
              value={editData.clientId}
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
              value={editData.title}
              onChange={handleInputChange}
              required
            />
          </label>

          <label>
            Descrição
            <textarea
              name="description"
              value={editData.description}
              onChange={handleInputChange}
              rows="4"
            />
          </label>

          <label>
            Status
            <select
              name="status"
              value={editData.status}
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
                value={editData.price}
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
                value={editData.deadline}
                onChange={handleInputChange}
              />
            </label>
          </div>

          <div className="card-actions">
            <button
              className="button-primary"
              type="submit"
              disabled={isSaving}
            >
              {isSaving
                ? "Salvando..."
                : "Salvar"}
            </button>

            <button
              className="button-secondary"
              type="button"
              onClick={handleCancelEdit}
              disabled={isSaving}
            >
              Cancelar
            </button>
          </div>

          {error && (
            <p className="card-error">
              {error}
            </p>
          )}
        </form>
      </article>
    );
  }

  return (
    <article className="project-card">
      <div className="project-card-header">
        <div>
          <p className="project-client">
            {project.clientName}
          </p>

          <h3>{project.title}</h3>
        </div>

        <span
          className={
            `status-badge status-${project.status}`
          }
        >
          {statusLabels[project.status] ??
            project.status}
        </span>
      </div>

      <p className="project-description">
        {project.description ??
          "Projeto sem descrição."}
      </p>

      <div className="project-details">
        <div>
          <span>Valor</span>
          <strong>
            {formatPrice(project.price)}
          </strong>
        </div>

        <div>
          <span>Prazo</span>
          <strong>
            {formatDate(project.deadline)}
          </strong>
        </div>
      </div>

      <div className="card-actions">
        <button
          className="button-secondary"
          type="button"
          onClick={handleStartEdit}
          disabled={isDeleting}
        >
          Editar
        </button>

        <button
          className="button-danger"
          type="button"
          onClick={handleDelete}
          disabled={isDeleting}
        >
          {isDeleting
            ? "Excluindo..."
            : "Excluir"}
        </button>
      </div>

      {error && (
        <p className="card-error">
          {error}
        </p>
      )}
    </article>
  );
}

export default ProjectCard;