import type { TranslateFn } from "../../types";

interface AboutWindowProps {
  t: TranslateFn;
}

export function AboutWindow({ t }: AboutWindowProps) {
  return (
    <div className="space-y-3 text-xs leading-relaxed">
      <header className="space-y-0.5">
        <h3 className="text-base font-bold">Manuela Ferraz</h3>
        <p className="font-bold text-[#0b6f35]">
          {t({
            pt: "Desenvolvedora Front-End, Mobile & Full-Stack · Londrina/PR",
            en: "Front-End, Mobile & Full-Stack Developer · Londrina/PR",
          })}
        </p>
      </header>

      <p>
        {t({
          pt: "Sou desenvolvedora com foco em React, Next.js, React Native (Expo) e TypeScript, e venho expandindo cada vez mais meu trabalho para back-end e Inteligência Artificial aplicada — conectando APIs em Python/FastAPI, LLMs e Machine Learning a interfaces reais.",
          en: "I'm a developer focused on React, Next.js, React Native (Expo), and TypeScript, expanding my work into back-end and applied AI — connecting Python/FastAPI APIs, LLMs, and Machine Learning to real-world interfaces.",
        })}
      </p>

      <p>
        {t({
          pt: "Formada em Desenvolvimento Web pela UNOPAR e técnica em Informática pelo IFC, passei por empresas como The Soil Company, Retornar e codie.digital, criando sistemas internos, e-commerces, aplicações web e apps iOS/Android. Também tenho proficiência em inglês (C2) e gosto de cuidar tanto da experiência de uso quanto da arquitetura do código.",
          en: "I hold a Web Development degree from UNOPAR and a technical degree in IT from IFC, with experience at The Soil Company, Retornar, and codie.digital building internal systems, e-commerce platforms, web apps, and iOS/Android mobile apps. I'm also fluent in English (C2) and care deeply about both user experience and clean architecture.",
        })}
      </p>

      <p>
        {t({
          pt: "Fora do código padrão, este portfólio é meu desktop retrô em preto e verde Sonserina — com direito a assistente virtual sarcástico (que alterna entre cobras e gatos), mini-games, easter-eggs e até fotos dos meus gatos na pasta de Imagens.",
          en: "Outside standard layouts, this portfolio is my own retro desktop in black and Slytherin green — complete with a sarcastic virtual assistant (switching between snakes and cats), mini-games, easter eggs, and photos of my cats in the Images folder.",
        })}
      </p>

      <div className="retro-border-inset bg-white p-2 text-black">
        <p className="text-xs font-bold uppercase text-[#0b6f35]">Status</p>
        <p>
          {t({
            pt: "Construindo produtos digitais (como o TableForge), explorando IA aplicada e aberta a boas conversas sobre tecnologia e projetos.",
            en: "Building digital products (like TableForge), exploring applied AI, and open to great conversations about tech and projects.",
          })}
        </p>
      </div>
    </div>
  );
}
