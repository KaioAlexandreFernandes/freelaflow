import { useState } from "react";
import { createClient } from "../services/clientService.js";

const initialFormData = {
  name: "",
  email: "",
  company: ""
};

function ClientForm({ onClientCreated }) {
  const [formData, setFormData] =
    useState(initialFormData);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] = useState("");

  const [successMessage, setSuccessMessage] =
    useState("");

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

      const createdClient =
        await createClient(formData);

      onClientCreated(createdClient);

      setFormData(initialFormData);

      setSuccessMessage(
        "Cliente cadastrado com sucesso!"
      );
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="content">
      <p className="eyebrow">Novo cadastro</p>
      <h2>Adicionar cliente</h2>

      <form
        className="client-form"
        onSubmit={handleSubmit}
      >
        <label>
          Nome
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Ex.: Maria Souza"
            required
          />
        </label>

        <label>
          E-mail
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="maria@email.com"
            required
          />
        </label>

        <label>
          Empresa
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleInputChange}
            placeholder="Campo opcional"
          />
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? "Cadastrando..."
            : "Cadastrar cliente"}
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
    </section>
  );
}

export default ClientForm;