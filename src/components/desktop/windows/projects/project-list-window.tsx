import Image from "next/image";
import Link from "next/link";

import { getProjectPreviewAssistantMessage } from "@/components/desktop/desktop-assistant-messages";
import { ProjectsIcon } from "@/components/retro-icons";
import { PROJECTS_DATA } from "@/data/projects";
import { useAssistantStore } from "@/store/assistant-store";
import { useWindowStore } from "@/store/window-store";

import type { TranslateFn } from "../../types";
import { ProjectPreviewContent } from "./project-preview-content";

interface ProjectListWindowProps {
  t: TranslateFn;
}

export function ProjectListWindow({ t }: ProjectListWindowProps) {
  const openWindow = useWindowStore((state) => state.openWindow);
  const setAssistantMessage = useAssistantStore(
    (state) => state.setAssistantMessage,
  );

  const handleOpenProjectPreview = (project: (typeof PROJECTS_DATA)[number]) => {
    openWindow({
      id: "projectPreview",
      title: { pt: `${project.name}.png`, en: `${project.name}.png` },
      icon: <ProjectsIcon />,
      content: (translate) => (
        <ProjectPreviewContent project={project} t={translate} />
      ),
      sizePreset: "lg",
    });
    setAssistantMessage(getProjectPreviewAssistantMessage(project.name));
  };

  const orderedProjects = [...PROJECTS_DATA].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
  );

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-[24px_1fr_120px] border-b border-black pb-1 text-xs font-bold uppercase">
        <span />
        <span>{t({ pt: "Nome", en: "Name" })}</span>
        <span className="hidden sm:block">
          {t({ pt: "Ações", en: "Actions" })}
        </span>
      </div>

      {orderedProjects.slice(0, 8).map((project) => (
        <article
          key={project.name}
          className={`retro-border-inset grid gap-3 p-2 sm:grid-cols-[136px_1fr] ${
            project.featured
              ? "border-l-4 border-l-[#0b6f35] bg-[#eef7f0]"
              : "bg-white"
          }`}
        >
          <button
            type="button"
            className="retro-border-inset relative h-24 bg-[#dcdcdc] focus:outline focus:outline-1 focus:outline-dotted focus:outline-black"
            aria-label={`${t({
              pt: "Abrir imagem do projeto",
              en: "Open project image",
            })} ${project.name}`}
            onClick={() => handleOpenProjectPreview(project)}
          >
            <Image
              src={project.imageUrl}
              alt={`${t({
                pt: "Prévia do projeto",
                en: "Project preview",
              })} ${project.name}`}
              fill
              className="object-cover"
              sizes="120px"
            />
          </button>

          <div className="min-w-0 space-y-2">
            <header className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bold">{project.name}</h3>
                {project.featured && (
                  <span className="retro-border bg-[#0b6f35] px-1.5 py-0.5 text-[0.7rem] font-bold uppercase tracking-wide text-[#d6ffd8]">
                    {t({ pt: "★ Destaque", en: "★ Featured" })}
                  </span>
                )}
              </div>
              <span className="text-xs text-[#444]">
                {t({ pt: project.date.pt, en: project.date.en })}
              </span>
            </header>

            <p className="text-xs">
              {t({
                pt: project.description.pt,
                en: project.description.en,
              })}
            </p>

            <ul className="flex flex-wrap gap-1">
              {project.stack.slice(0, 6).map((tech) => (
                <li
                  key={tech}
                  className="retro-border bg-[#eeeeee] px-1.5 text-xs"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 text-xs font-bold underline">
              {project.link && (
                <Link href={project.link} target="_blank">
                  Demo
                </Link>
              )}
              {project.github && (
                <Link href={project.github} target="_blank">
                  {t({ pt: "Repositório", en: "Repository" })}
                </Link>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
