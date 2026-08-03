import database from "../config/database.js";

export async function findAllClients() {
  const result = await database.query(`
    SELECT
      id,
      name,
      email,
      company,
      created_at AS "createdAt",
      updated_at AS "updatedAt"
    FROM clients
    ORDER BY created_at DESC
  `);

  return result.rows;
}

export async function findClientById(id) {
  const result = await database.query(
    `
      SELECT
        id,
        name,
        email,
        company,
        created_at AS "createdAt",
        updated_at AS "updatedAt"
      FROM clients
      WHERE id = $1
    `,
    [id]
  );

  return result.rows[0] ?? null;
}

export async function createClient({
  name,
  email,
  company
}) {
  const result = await database.query(
    `
      INSERT INTO clients (
        name,
        email,
        company
      )
      VALUES ($1, $2, $3)
      RETURNING
        id,
        name,
        email,
        company,
        created_at AS "createdAt",
        updated_at AS "updatedAt"
    `,
    [name, email, company]
  );

  return result.rows[0];
}

export async function updateClient(
  id,
  {
    name,
    email,
    company
  }
) {
  const result = await database.query(
    `
      UPDATE clients
      SET
        name = $1,
        email = $2,
        company = $3,
        updated_at = NOW()
      WHERE id = $4
      RETURNING
        id,
        name,
        email,
        company,
        created_at AS "createdAt",
        updated_at AS "updatedAt"
    `,
    [name, email, company, id]
  );

  return result.rows[0] ?? null;
}

export async function deleteClient(id) {
  const result = await database.query(
    `
      DELETE FROM clients
      WHERE id = $1
      RETURNING
        id,
        name,
        email,
        company,
        created_at AS "createdAt",
        updated_at AS "updatedAt"
    `,
    [id]
  );

  return result.rows[0] ?? null;
}