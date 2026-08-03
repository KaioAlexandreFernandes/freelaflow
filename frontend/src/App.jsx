import {
  useEffect,
  useState
} from "react";

import ClientCard from "./components/ClientCard.jsx";
import ClientForm from "./components/ClientForm.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import ProjectForm from "./components/ProjectForm.jsx";

import {
  getClients
} from "./services/clientService.js";

import {
  getProjects
} from "./services/projectService.js";

import "./App.css";

function App() {
  const [clients, setClients] = useState([]);
  const [projects, setProjects] = useState([]);

  const [isLoading, setIsLoading] =
    useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    async function loadApplicationData() {
      try {
        setIsLoading(true);
        setError("");

        const [
          clientList,
          projectList
        ] = await Promise.all([
          getClients(),
          getProjects()
        ]);

        setClients(clientList);
        setProjects(projectList);
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadApplicationData();
  }, []);

  function handleClientCreated(createdClient) {
    setClients((currentClients) => [
      createdClient,
      ...currentClients
    ]);
  }

  function handleClientUpdated(updatedClient) {
    setClients((currentClients) =>
      currentClients.map((client) => {
        if (client.id === updatedClient.id) {
          return updatedClient;
        }

        return client;
      })
    );

    setProjects((currentProjects) =>
      currentProjects.map((project) => {
        if (
          project.clientId === updatedClient.id
        ) {
          return {
            ...project,
            clientName: updatedClient.name
          };
        }

        return project;
      })
    );
  }

  function handleClientDeleted(deletedClientId) {
    setClients((currentClients) =>
      currentClients.filter(
        (client) =>
          client.id !== deletedClientId
      )
    );
  }

  function handleProjectCreated(createdProject) {
    setProjects((currentProjects) => [
      createdProject,
      ...currentProjects
    ]);
  }

  function handleProjectUpdated(updatedProject) {
    setProjects((currentProjects) =>
      currentProjects.map((project) => {
        if (
          project.id === updatedProject.id
        ) {
          return updatedProject;
        }

        return project;
      })
    );
  }

  function handleProjectDeleted(deletedProjectId) {
    setProjects((currentProjects) =>
      currentProjects.filter(
        (project) =>
          project.id !== deletedProjectId
      )
    );
  }

  return (
    <main className="page">
      <header className="header">
        <div>
          <p className="eyebrow">
            Gestão para freelancers
          </p>

          <h1>FreelaFlow</h1>

          <p className="subtitle">
            Organize seus clientes e projetos.
          </p>
        </div>

        <div className="summary-cards">
          <div className="summary-card">
            <strong>{clients.length}</strong>
            <span>clientes</span>
          </div>

          <div className="summary-card">
            <strong>{projects.length}</strong>
            <span>projetos</span>
          </div>
        </div>
      </header>

      {isLoading && (
        <p className="feedback page-feedback">
          Carregando os dados do FreelaFlow...
        </p>
      )}

      {!isLoading && error && (
        <p className="feedback error page-feedback">
          {error}
        </p>
      )}

      {!isLoading && !error && (
        <>
          <section className="management-section">
            <div className="section-title">
              <p className="eyebrow">
                Relacionamentos
              </p>

              <h2>Clientes</h2>
            </div>

            <div className="dashboard">
              <ClientForm
                onClientCreated={
                  handleClientCreated
                }
              />

              <section className="content">
                <h2>Seus clientes</h2>

                {clients.length === 0 && (
                  <p className="feedback">
                    Nenhum cliente cadastrado.
                  </p>
                )}

                {clients.length > 0 && (
                  <div className="client-grid">
                    {clients.map((client) => (
                      <ClientCard
                        key={client.id}
                        client={client}
                        onClientUpdated={
                          handleClientUpdated
                        }
                        onClientDeleted={
                          handleClientDeleted
                        }
                      />
                    ))}
                  </div>
                )}
              </section>
            </div>
          </section>

          <section className="management-section">
            <div className="section-title">
              <p className="eyebrow">
                Trabalhos
              </p>

              <h2>Projetos</h2>
            </div>

            <div className="dashboard">
              <ProjectForm
                clients={clients}
                onProjectCreated={
                  handleProjectCreated
                }
              />

              <section className="content">
                <h2>Seus projetos</h2>

                {projects.length === 0 && (
                  <p className="feedback">
                    Nenhum projeto cadastrado.
                  </p>
                )}

                {projects.length > 0 && (
                  <div className="project-grid">
                    {projects.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        clients={clients}
                        onProjectUpdated={
                          handleProjectUpdated
                        }
                        onProjectDeleted={
                          handleProjectDeleted
                        }
                      />
                    ))}
                  </div>
                )}
              </section>
            </div>
          </section>
        </>
      )}
    </main>
  );
}

export default App;