import { useEffect, useState } from "react";
import { IconArrowRight } from "@tabler/icons-react";
import { projects } from "./config/projects.config";
import { ProjectModal } from "./ProjectModal";

export const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (!activeProject) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveProject(null);
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject]);

  return (
    <>
      <section id="projects" className="section-dark projects-section">
        <div className="section-head compact on-dark">
          <h2>Проекты</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-card-copy">
                <h3>
                  <span>{project.number}.</span> {project.title}
                </h3>
                <p className="project-leader">{project.leader}</p>
                <div className="project-goal">
                  <strong>Цель проекта:</strong>
                  <p>{project.goalShort}</p>
                </div>
                <button
                  className="project-more"
                  type="button"
                  onClick={() => setActiveProject(project)}
                >
                  Подробнее
                  <IconArrowRight aria-hidden="true" />
                </button>
              </div>
              <img className="project-image" src={project.image} alt="" />
            </article>
          ))}
        </div>

        <div className="projects-note">
          <p className="projects-note-title">Список проектов пополняется</p>
          <p>Остальные проекты будут опубликованы в ближайшее время</p>
        </div>
      </section>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
};
