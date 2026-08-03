import {
  createProject,
  deleteProject,
  findAllProjects,
  findProjectById,
  updateProject
} from "../repositories/projectRepository.js";

const validStatuses = [
  "planning",
  "in_progress",
  "completed",
  "cancelled"
];

function parsePositiveInteger(value) {
  const number = Number(value);

  if (!Number.isInteger(number) || number <= 0) {
    return null;
  }

  return number;
}

function formatOptionalText(value) {
  if (
    typeof value !== "string" ||
    value.trim() === ""
  ) {
    return null;
  }

  return value.trim();
}

export async function listProjectsController(
  request,
  response
) {
  try {
    const projects = await findAllProjects();

    return response.status(200).json({
      total: projects.length,
      projects: projects
    });
  } catch (error) {
    console.error("Erro ao listar projetos:", error);

    return response.status(500).json({
      message: "Não foi possível listar os projetos."
    });
  }
}

export async function getProjectByIdController(
  request,
  response
) {
  const id = parsePositiveInteger(request.params.id);

  if (id === null) {
    return response.status(400).json({
      message: "O ID do projeto é inválido."
    });
  }

  try {
    const project = await findProjectById(id);

    if (project === null) {
      return response.status(404).json({
        message: "Projeto não encontrado."
      });
    }

    return response.status(200).json(project);
  } catch (error) {
    console.error("Erro ao buscar projeto:", error);

    return response.status(500).json({
      message: "Não foi possível buscar o projeto."
    });
  }
}

export async function createProjectController(
  request,
  response
) {
  const {
    clientId,
    title,
    description,
    status = "planning",
    price = 0,
    deadline
  } = request.body;

  const parsedClientId =
    parsePositiveInteger(clientId);

  if (parsedClientId === null) {
    return response.status(400).json({
      message: "O ID do cliente é inválido."
    });
  }

  if (
    typeof title !== "string" ||
    title.trim() === ""
  ) {
    return response.status(400).json({
      message: "O título do projeto é obrigatório."
    });
  }

  if (!validStatuses.includes(status)) {
    return response.status(400).json({
      message: "O status do projeto é inválido.",
      validStatuses: validStatuses
    });
  }

  const parsedPrice = Number(price);

  if (
    !Number.isFinite(parsedPrice) ||
    parsedPrice < 0
  ) {
    return response.status(400).json({
      message: "O valor do projeto é inválido."
    });
  }

  try {
    const project = await createProject({
      clientId: parsedClientId,
      title: title.trim(),
      description: formatOptionalText(description),
      status: status,
      price: parsedPrice,
      deadline: deadline || null
    });

    return response.status(201).json(project);
  } catch (error) {
    if (error.code === "23503") {
      return response.status(400).json({
        message: "O cliente informado não existe."
      });
    }

    if (error.code === "22007") {
      return response.status(400).json({
        message:
          "A data limite informada é inválida."
      });
    }

    console.error("Erro ao cadastrar projeto:", error);

    return response.status(500).json({
      message: "Não foi possível cadastrar o projeto."
    });
  }
}

export async function updateProjectController(
  request,
  response
) {
  const id = parsePositiveInteger(request.params.id);

  if (id === null) {
    return response.status(400).json({
      message: "O ID do projeto é inválido."
    });
  }

  const {
    clientId,
    title,
    description,
    status,
    price,
    deadline
  } = request.body;

  const parsedClientId =
    parsePositiveInteger(clientId);

  if (parsedClientId === null) {
    return response.status(400).json({
      message: "O ID do cliente é inválido."
    });
  }

  if (
    typeof title !== "string" ||
    title.trim() === ""
  ) {
    return response.status(400).json({
      message: "O título do projeto é obrigatório."
    });
  }

  if (!validStatuses.includes(status)) {
    return response.status(400).json({
      message: "O status do projeto é inválido.",
      validStatuses: validStatuses
    });
  }

  const parsedPrice = Number(price);

  if (
    !Number.isFinite(parsedPrice) ||
    parsedPrice < 0
  ) {
    return response.status(400).json({
      message: "O valor do projeto é inválido."
    });
  }

  try {
    const updatedProject = await updateProject(
      id,
      {
        clientId: parsedClientId,
        title: title.trim(),
        description:
          formatOptionalText(description),
        status: status,
        price: parsedPrice,
        deadline: deadline || null
      }
    );

    if (updatedProject === null) {
      return response.status(404).json({
        message: "Projeto não encontrado."
      });
    }

    return response
      .status(200)
      .json(updatedProject);
  } catch (error) {
    if (error.code === "23503") {
      return response.status(400).json({
        message: "O cliente informado não existe."
      });
    }

    if (error.code === "22007") {
      return response.status(400).json({
        message:
          "A data limite informada é inválida."
      });
    }

    console.error("Erro ao atualizar projeto:", error);

    return response.status(500).json({
      message:
        "Não foi possível atualizar o projeto."
    });
  }
}

export async function deleteProjectController(
  request,
  response
) {
  const id = parsePositiveInteger(request.params.id);

  if (id === null) {
    return response.status(400).json({
      message: "O ID do projeto é inválido."
    });
  }

  try {
    const deletedProject = await deleteProject(id);

    if (deletedProject === null) {
      return response.status(404).json({
        message: "Projeto não encontrado."
      });
    }

    return response.status(200).json({
      message: "Projeto excluído com sucesso.",
      project: deletedProject
    });
  } catch (error) {
    console.error("Erro ao excluir projeto:", error);

    return response.status(500).json({
      message:
        "Não foi possível excluir o projeto."
    });
  }
}