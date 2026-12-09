import type { LocalizedText } from "../../types";

export type SkillLevel = 1 | 2 | 3 | 4 | 5;

export interface SkillItem {
  name: string | LocalizedText;
  level: SkillLevel;
  learning?: boolean;
}

export interface SkillGroup {
  title: LocalizedText;
  items: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: { pt: "Front-end & Mobile", en: "Front-end & Mobile" },
    items: [
      { name: "React", level: 5 },
      { name: "Next.js", level: 5 },
      { name: "TypeScript", level: 5 },
      { name: "Tailwind CSS", level: 4 },
      { name: "HTML & CSS", level: 5 },
      { name: "React Native / Expo", level: 4 },
    ],
  },
  {
    title: { pt: "IA, Dados & Back-end", en: "AI, Data & Back-end" },
    items: [
      { name: "Python", level: 1, learning: true },
      { name: "FastAPI", level: 1, learning: true },
      { name: "Google Gemini / Tool Calling", level: 1, learning: true },
      { name: "Docker", level: 1, learning: true },
      { name: "PostgreSQL", level: 1 },
    ],
  },
  {
    title: { pt: "Ferramentas & Estado", en: "Tools & State" },
    items: [
      { name: "Git", level: 5 },
      { name: "TanStack Query", level: 5 },
      { name: "React Hook Form & Zod", level: 5 },
      { name: "Redux Toolkit / Zustand", level: 4 },
      { name: "API REST & GraphQL", level: 4 },
    ],
  },
  {
    title: { pt: "Design & Produto", en: "Design & Product" },
    items: [
      { name: "Figma", level: 4 },
      { name: "Design system", level: 4 },
      { name: { pt: "UI responsiva", en: "Responsive UI" }, level: 5 },
      { name: { pt: "Acessibilidade", en: "Accessibility" }, level: 4 },
    ],
  },
  {
    title: { pt: "Idiomas", en: "Languages" },
    items: [
      { name: { pt: "Português (Nativo)", en: "Portuguese (Native)" }, level: 5 },
      { name: { pt: "Inglês C2", en: "English C2" }, level: 5 },
    ],
  },
];
