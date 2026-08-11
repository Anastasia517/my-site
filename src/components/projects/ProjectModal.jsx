export const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="project-modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="project-modal-close"
          type="button"
          aria-label="Закрыть окно"
          onClick={onClose}
        >
          ×
        </button>
        <p className="project-modal-kicker">Проект {project.number}</p>
        <h3 id="project-modal-title">{project.title}</h3>
        <dl className="project-modal-details">
          <div>
            <dt>Руководитель</dt>
            <dd>{project.leader}</dd>
          </div>
          <div>
            <dt>Цель проекта</dt>
            <dd>{project.goal}</dd>
          </div>
          {project.description ? (
            <div>
              <dt>Контекст проекта</dt>
              <dd>
                {Array.isArray(project.description) ? (
                  <div className="project-modal-paragraphs">
                    {project.description.map((item) => (
                      <p key={item}>{item}</p>
                    ))}
                  </div>
                ) : (
                  project.description
                )}
              </dd>
            </div>
          ) : null}
          <div>
            <dt>Что предстоит сделать участникам</dt>
            <dd>
              {Array.isArray(project.tasks) ? (
                <ul className="project-modal-list">
                  {project.tasks.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                project.tasks
              )}
            </dd>
          </div>
          {project.results ? (
            <div>
              <dt>{project.resultsTitle || "Ожидаемые результаты"}</dt>
              <dd>
                {Array.isArray(project.results) ? (
                  <ul className="project-modal-list">
                    {project.results.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  project.results
                )}
              </dd>
            </div>
          ) : null}
          {project.objects ? (
            <div>
              <dt>Объекты</dt>
              <dd>{project.objects}</dd>
            </div>
          ) : null}
        </dl>
      </div>
    </div>
  );
};
