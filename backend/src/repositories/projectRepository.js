import database from "../config/database.js";

export async function findAllProjects() {
  const result = await database.query(`
    SELECT
      projects.id,
      projects.client_id AS "clientId",
      clients.name AS "clientName",
      projects.title,
      projects.description,
      projects.status,
      projects.price::FLOAT8 AS price,
      projects.deadline,
      projects.created_at AS "createdAt",
      projects.updated_at AS "updatedAt"
    FROM projects
    INNER JOIN clients
      ON clients.id = projects.client_id
    ORDER BY projects.created_at DESC
  `);

  return result.rows;
}

export async function findProjectById(id) {
  const result = await database.query(
    `
      SELECT
        projects.id,
        projects.client_id AS "clientId",
        clients.name AS "clientName",
        projects.title,
        projects.description,
        projects.status,
        projects.price::FLOAT8 AS price,
        projects.deadline,
        projects.created_at AS "createdAt",
        projects.updated_at AS "updatedAt"
      FROM projects
      INNER JOIN clients
        ON clients.id = projects.client_id
      WHERE projects.id = $1
    `,
    [id]
  );

  return result.rows[0] ?? null;
}

export async function createProject({
  clientId,
  title,
  description,
  status,
  price,
  deadline
}) {
  const result = await database.query(
    `
      INSERT INTO projects (
        client_id,
        title,
        description,
        status,
        price,
        deadline
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id
    `,
    [
      clientId,
      title,
      description,
      status,
      price,
      deadline
    ]
  );

  const projectId = result.rows[0].id;

  return findProjectById(projectId);
}

export async function updateProject(
  id,
  {
    clientId,
    title,
    description,
    status,
    price,
    deadline
  }
) {
  const result = await database.query(
    `
      UPDATE projects
      SET
        client_id = $1,
        title = $2,
        description = $3,
        status = $4,
        price = $5,
        deadline = $6,
        updated_at = NOW()
      WHERE id = $7
      RETURNING id
    `,
    [
      clientId,
      title,
      description,
      status,
      price,
      deadline,
      id
    ]
  );

  if (result.rows.length === 0) {
    return null;
  }

  const projectId = result.rows[0].id;

  return findProjectById(projectId);
}

export async function deleteProject(id) {
  const project = await findProjectById(id);

  if (project === null) {
    return null;
  }

  await database.query(
    `
      DELETE FROM projects
      WHERE id = $1
    `,
    [id]
  );

  return project;
}