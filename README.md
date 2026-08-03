# FreelaFlow

Aplicação full-stack para gerenciamento de clientes e projetos de freelancers.

O sistema permite cadastrar clientes, criar projetos associados a eles e acompanhar informações como status, valor e prazo.

## Funcionalidades

### Clientes

- Cadastro de clientes
- Listagem de clientes
- Edição de clientes
- Exclusão de clientes
- Validação de e-mail duplicado
- Proteção contra exclusão de clientes que possuem projetos

### Projetos

- Cadastro de projetos
- Associação entre projeto e cliente
- Listagem de projetos
- Edição de projetos
- Exclusão de projetos
- Controle de status
- Controle de valor
- Controle de prazo

## Tecnologias utilizadas

### Frontend

- React
- JavaScript
- Vite
- CSS
- Fetch API

### Backend

- Node.js
- Express
- JavaScript
- CORS
- dotenv

### Banco de dados

- PostgreSQL
- SQL
- Chaves estrangeiras
- Restrições de integridade

## Arquitetura

O frontend React envia requisições HTTP para a API Express.

A API processa as requisições e utiliza os repositories para executar comandos SQL no PostgreSQL.

```text
React
  ↓
API Express
  ↓
Controllers
  ↓
Repositories
  ↓
PostgreSQL
```

## Estrutura do projeto

```text
freelaflow/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── database/
│   │   │   └── migrations/
│   │   ├── repositories/
│   │   ├── routes/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
├── .gitignore
└── README.md
```

## Rotas da API

### Verificação

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | Verifica o servidor |
| GET | `/api/health/database` | Verifica o banco de dados |

### Clientes

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/clients` | Lista os clientes |
| GET | `/api/clients/:id` | Busca um cliente |
| POST | `/api/clients` | Cadastra um cliente |
| PUT | `/api/clients/:id` | Atualiza um cliente |
| DELETE | `/api/clients/:id` | Exclui um cliente |

### Projetos

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/projects` | Lista os projetos |
| GET | `/api/projects/:id` | Busca um projeto |
| POST | `/api/projects` | Cadastra um projeto |
| PUT | `/api/projects/:id` | Atualiza um projeto |
| DELETE | `/api/projects/:id` | Exclui um projeto |

## Como executar

### Requisitos

Antes de começar, instale:

- Node.js
- PostgreSQL
- Git
- Um editor como o Visual Studio Code

### 1. Clone o repositório

```bash
git clone https://github.com/KaioAlexandreFernandes/freelaflow.git
cd freelaflow
```

### 2. Configure o banco de dados

Crie um banco PostgreSQL chamado:

```text
freelaflow
```

Execute, na ordem, os arquivos SQL presentes em:

```text
backend/src/database/migrations
```

Primeiro:

```text
001_create_clients.sql
```

Depois:

```text
002_create_projects.sql
```

### 3. Configure o backend

Entre na pasta:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` utilizando o `.env.example` como referência:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=freelaflow
```

Inicie o backend:

```bash
npm run dev
```

O backend será executado em:

```text
http://localhost:3001
```

### 4. Configure o frontend

Abra outro terminal e entre na pasta:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie o frontend:

```bash
npm run dev
```

O frontend será executado em:

```text
http://localhost:5173
```

## Conceitos aplicados

- API REST
- CRUD
- Componentes React
- Estados com `useState`
- Efeitos com `useEffect`
- Requisições assíncronas
- Tratamento de erros
- Separação em camadas
- Variáveis de ambiente
- Consultas SQL parametrizadas
- Relacionamento entre tabelas
- Chaves estrangeiras
- Design responsivo

## Autor

Desenvolvido por [Kaio Alexandre Fernandes](https://github.com/KaioAlexandreFernandes).