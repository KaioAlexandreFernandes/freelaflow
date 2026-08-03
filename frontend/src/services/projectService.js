const API_URL = "http://localhost:3001/api";

async function readResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message ??
        "Não foi possível concluir a operação."
    );
  }

  return data;
}

export async function getProjects() {
  const response = await fetch(
    `${API_URL}/projects`
  );

  const data = await readResponse(response);

  return data.projects;
}

export async function createProject(projectData) {
  const response = await fetch(
    `${API_URL}/projects`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(projectData)
    }
  );

  return readResponse(response);
}

export async function updateProject(
  projectId,
  projectData
) {
  const response = await fetch(
    `${API_URL}/projects/${projectId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(projectData)
    }
  );

  return readResponse(response);
}

export async function deleteProject(projectId) {
  const response = await fetch(
    `${API_URL}/projects/${projectId}`,
    {
      method: "DELETE"
    }
  );

  return readResponse(response);
}