import type { CSSProperties } from "react";
import { ArrowIcon } from "./arrow-icon";
import { ProjectVisual } from "./project-visual";

export type Project = {
  name: string;
  category: string;
  status: string;
  statusTone: "new" | "live" | "soon";
  description: string;
  href?: string;
  cta: string;
  type: "timegeist" | "flyingtoast" | "tallyspark" | "clocky" | "guardy";
  size: "large" | "small";
};

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const content = (
    <>
      <div className="project-card__visual"><ProjectVisual type={project.type} /></div>
      <div className="project-card__body">
        <div className="project-card__heading">
          <h3>{project.name}</h3>
          <span className="project-card__arrow"><ArrowIcon /></span>
        </div>
        <p>{project.description}</p>
        <div className="project-card__footer">
          <span className="project-card__meta">
            {project.category}
            <em className={`status-stamp status-stamp--${project.statusTone}`}>{project.status}</em>
          </span>
          <span className="project-card__cta">{project.cta}</span>
        </div>
      </div>
    </>
  );

  const className = `project-card project-card--${project.type} project-card--${project.size}`;
  const style = { "--i": index } as CSSProperties;

  return project.href ? (
    <a className={className} style={style} href={project.href} target="_blank" rel="noreferrer">
      {content}
    </a>
  ) : (
    <article className={className} style={style}>{content}</article>
  );
}
