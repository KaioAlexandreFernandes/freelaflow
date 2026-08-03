CREATE TABLE IF NOT EXISTS projects (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

  client_id INTEGER NOT NULL,

  title VARCHAR(160) NOT NULL,

  description TEXT,

  status VARCHAR(30) NOT NULL DEFAULT 'planning',

  price NUMERIC(12, 2) NOT NULL DEFAULT 0,

  deadline DATE,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT projects_client_id_foreign_key
    FOREIGN KEY (client_id)
    REFERENCES clients(id)
    ON DELETE RESTRICT,

  CONSTRAINT projects_status_check
    CHECK (
      status IN (
        'planning',
        'in_progress',
        'completed',
        'cancelled'
      )
    ),

  CONSTRAINT projects_price_check
    CHECK (price >= 0)
);