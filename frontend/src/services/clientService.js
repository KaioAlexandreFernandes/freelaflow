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

export async function getClients() {
  const response = await fetch(
    `${API_URL}/clients`
  );

  const data = await readResponse(response);

  return data.clients;
}

export async function createClient(clientData) {
  const response = await fetch(
    `${API_URL}/clients`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(clientData)
    }
  );

  return readResponse(response);
}

export async function updateClient(
  clientId,
  clientData
) {
  const response = await fetch(
    `${API_URL}/clients/${clientId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(clientData)
    }
  );

  return readResponse(response);
}

export async function deleteClient(clientId) {
  const response = await fetch(
    `${API_URL}/clients/${clientId}`,
    {
      method: "DELETE"
    }
  );

  return readResponse(response);
}