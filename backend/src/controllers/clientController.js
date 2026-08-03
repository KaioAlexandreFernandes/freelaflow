import {
  createClient,
  deleteClient,
  findAllClients,
  findClientById,
  updateClient
} from "../repositories/clientRepository.js";

function parseClientId(value) {
  const id = Number(value);

  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  return id;
}

function isRequiredTextInvalid(value) {
  return (
    typeof value !== "string" ||
    value.trim() === ""
  );
}

function formatCompany(company) {
  if (
    typeof company !== "string" ||
    company.trim() === ""
  ) {
    return null;
  }

  return company.trim();
}

export async function listClientsController(
  request,
  response
) {
  try {
    const clients = await findAllClients();

    return response.status(200).json({
      total: clients.length,
      clients: clients
    });
  } catch (error) {
    console.error("Erro ao listar clientes:", error);

    return response.status(500).json({
      message: "Não foi possível listar os clientes."
    });
  }
}

export async function getClientByIdController(
  request,
  response
) {
  const id = parseClientId(request.params.id);

  if (id === null) {
    return response.status(400).json({
      message: "O ID do cliente é inválido."
    });
  }

  try {
    const client = await findClientById(id);

    if (client === null) {
      return response.status(404).json({
        message: "Cliente não encontrado."
      });
    }

    return response.status(200).json(client);
  } catch (error) {
    console.error("Erro ao buscar cliente:", error);

    return response.status(500).json({
      message: "Não foi possível buscar o cliente."
    });
  }
}

export async function createClientController(
  request,
  response
) {
  const { name, email, company } = request.body;

  if (
    isRequiredTextInvalid(name) ||
    isRequiredTextInvalid(email)
  ) {
    return response.status(400).json({
      message: "Nome e e-mail são obrigatórios."
    });
  }

  try {
    const client = await createClient({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: formatCompany(company)
    });

    return response.status(201).json(client);
  } catch (error) {
    if (error.code === "23505") {
      return response.status(409).json({
        message: "Já existe um cliente com esse e-mail."
      });
    }

    console.error("Erro ao cadastrar cliente:", error);

    return response.status(500).json({
      message: "Não foi possível cadastrar o cliente."
    });
  }
}

export async function updateClientController(
  request,
  response
) {
  const id = parseClientId(request.params.id);

  if (id === null) {
    return response.status(400).json({
      message: "O ID do cliente é inválido."
    });
  }

  const { name, email, company } = request.body;

  if (
    isRequiredTextInvalid(name) ||
    isRequiredTextInvalid(email)
  ) {
    return response.status(400).json({
      message: "Nome e e-mail são obrigatórios."
    });
  }

  try {
    const updatedClient = await updateClient(id, {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: formatCompany(company)
    });

    if (updatedClient === null) {
      return response.status(404).json({
        message: "Cliente não encontrado."
      });
    }

    return response.status(200).json(updatedClient);
  } catch (error) {
    if (error.code === "23505") {
      return response.status(409).json({
        message: "Já existe um cliente com esse e-mail."
      });
    }

    console.error("Erro ao atualizar cliente:", error);

    return response.status(500).json({
      message: "Não foi possível atualizar o cliente."
    });
  }
}

export async function deleteClientController(
  request,
  response
) {
  const id = parseClientId(request.params.id);

  if (id === null) {
    return response.status(400).json({
      message: "O ID do cliente é inválido."
    });
  }

  try {
    const deletedClient = await deleteClient(id);

    if (deletedClient === null) {
      return response.status(404).json({
        message: "Cliente não encontrado."
      });
    }

    return response.status(200).json({
      message: "Cliente excluído com sucesso.",
      client: deletedClient
    });
  } catch (error) {
    if (error.code === "23503") {
      return response.status(409).json({
        message:
          "Este cliente possui projetos e não pode ser excluído."
      });
    }
    console.error("Erro ao excluir cliente:", error);

    return response.status(500).json({
      message: "Não foi possível excluir o cliente."
    });
  }
}