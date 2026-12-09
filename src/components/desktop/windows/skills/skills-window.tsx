import type { TranslateFn } from "../../types";
import { skillGroups, type SkillLevel } from "./skills-config";

interface SkillsWindowProps {
  t: TranslateFn;
}

const SKILL_LEVELS: SkillLevel[] = [1, 2, 3, 4, 5];

export function SkillsWindow({ t }: SkillsWindowProps) {
  return (
    <div className="space-y-3">
      <div className="retro-border-inset flex flex-wrap items-center justify-between gap-2 bg-white px-2 py-1.5 text-xs">
        <span className="font-bold">
          {t({ pt: "Proficiência (1–5)", en: "Proficiency (1–5)" })}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="retro-border bg-[#0b6f35] px-1.5 py-0.5 text-[0.68rem] font-bold uppercase text-[#d6ffd8]">
            {t({ pt: "Estudando", en: "Learning" })}
          </span>
          <span className="text-[#444]">
            {t({ pt: "Foco atual de estudos", en: "Current study focus" })}
          </span>
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <section
            key={group.title.pt}
            className="retro-border-inset bg-white p-2"
          >
            <h3 className="mb-2 bg-[#0b6f35] px-1.5 py-0.5 text-xs font-bold text-white">
              {t(group.title)}
            </h3>
            <ul className="grid gap-1.5">
              {group.items.map((item) => {
                const label =
                  typeof item.name === "string" ? item.name : t(item.name);

                return (
                  <li
                    key={label}
                    className="flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span className="truncate">{label}</span>
                      {item.learning && (
                        <span className="retro-border shrink-0 bg-[#0b6f35] px-1 text-[0.65rem] font-bold uppercase text-[#d6ffd8]">
                          {t({ pt: "Estudando", en: "Learning" })}
                        </span>
                      )}
                    </div>

                    <div
                      className="retro-border-inset flex shrink-0 gap-0.5 bg-[#d8d8d8] p-0.5"
                      aria-label={`${label}: ${item.level}/5`}
                      title={`${item.level}/5`}
                    >
                      {SKILL_LEVELS.map((step) => (
                        <span
                          key={step}
                          className={`h-2.5 w-2.5 ${
                            step <= item.level
                              ? "bg-[#0b6f35]"
                              : "bg-[#b9c3b7]"
                          }`}
                        />
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
