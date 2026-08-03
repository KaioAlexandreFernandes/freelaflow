import { useState } from "react";
import {
  deleteClient,
  updateClient
} from "../services/clientService.js";

function ClientCard({
  client,
  onClientUpdated,
  onClientDeleted
}) {
  const [isEditing, setIsEditing] =
    useState(false);

  const [isSaving, setIsSaving] =
    useState(false);

  const [isDeleting, setIsDeleting] =
    useState(false);

  const [error, setError] = useState("");

  const [editData, setEditData] = useState({
    name: client.name,
    email: client.email,
    company: client.company ?? ""
  });

  function handleInputChange(event) {
    const { name, value } = event.target;

    setEditData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  }

  function handleStartEdit() {
    setEditData({
      name: client.name,
      email: client.email,
      company: client.company ?? ""
    });

    setError("");
    setIsEditing(true);
  }

  function handleCancelEdit() {
    setEditData({
      name: client.name,
      email: client.email,
      company: client.company ?? ""
    });

    setError("");
    setIsEditing(false);
  }

  async function handleUpdate(event) {
    event.preventDefault();

    try {
      setIsSaving(true);
      setError("");

      const updatedClient = await updateClient(
        client.id,
        editData
      );

      onClientUpdated(updatedClient);

      setIsEditing(false);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    const userConfirmed = window.confirm(
      `Deseja realmente excluir ${client.name}?`
    );

    if (!userConfirmed) {
      return;
    }

    try {
      setIsDeleting(true);
      setError("");

      await deleteClient(client.id);

      onClientDeleted(client.id);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsDeleting(false);
    }
  }

  if (isEditing) {
    return (
      <article className="client-card editing">
        <form
          className="edit-form"
          onSubmit={handleUpdate}
        >
          <label>
            Nome
            <input
              type="text"
              name="name"
              value={editData.name}
              onChange={handleInputChange}
              required
            />
          </label>

          <label>
            E-mail
            <input
              type="email"
              name="email"
              value={editData.email}
              onChange={handleInputChange}
              required
            />
          </label>

          <label>
            Empresa
            <input
              type="text"
              name="company"
              value={editData.company}
              onChange={handleInputChange}
            />
          </label>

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
    <article className="client-card">
      <div className="client-card-main">
        <div className="client-avatar">
          {client.name.charAt(0).toUpperCase()}
        </div>

        <div className="client-information">
          <h3>{client.name}</h3>

          <p>
            {client.company ??
              "Empresa não informada"}
          </p>

          <a href={`mailto:${client.email}`}>
            {client.email}
          </a>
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

export default ClientCard;