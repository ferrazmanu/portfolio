import type { TranslateFn } from "../../types";

interface AboutWindowProps {
  t: TranslateFn;
}

export function AboutWindow({ t }: AboutWindowProps) {
  const isPt = t({ pt: "pt", en: "en" }) === "pt";

  return (
    <div className="space-y-3 text-xs leading-relaxed">
      <header className="space-y-0.5">
        <h3 className="text-base font-bold">Manuela Ferraz</h3>
        <p className="font-bold text-[#0b6f35]">
          {isPt
            ? "Desenvolvedora Front-End, Mobile & Full-Stack · Londrina/PR"
            : "Front-End, Mobile & Full-Stack Developer · Londrina/PR"}
        </p>
      </header>

      {isPt ? (
        <>
          <p>
            Sou desenvolvedora com foco em{" "}
            <strong className="font-bold text-[#0b6f35]">
              React, Next.js, React Native (Expo) e TypeScript
            </strong>
            , e venho expandindo cada vez mais meu trabalho para back-end e{" "}
            <strong className="font-bold text-[#0b6f35]">
              Inteligência Artificial aplicada
            </strong>{" "}
            — conectando APIs em{" "}
            <strong className="font-bold">Python/FastAPI, LLMs e Machine Learning</strong>{" "}
            a interfaces reais.
          </p>

          <p>
            Formada em Desenvolvimento Web pela{" "}
            <strong className="font-bold">UNOPAR</strong> e técnica em
            Informática pelo <strong className="font-bold">IFC</strong>, passei
            por empresas como{" "}
            <strong className="font-bold">
              The Soil Company, Retornar e codie.digital
            </strong>
            , criando sistemas internos, e-commerces, aplicações web e apps
            iOS/Android. Também tenho{" "}
            <strong className="font-bold text-[#0b6f35]">
              Inglês C2
            </strong>{" "}
            e gosto de cuidar tanto da experiência de uso quanto da arquitetura
            do código.
          </p>

          <p>
            Fora do código padrão, este portfólio é meu{" "}
            <strong className="font-bold text-[#0b6f35]">
              desktop retrô em preto e verde Sonserina
            </strong>{" "}
            — com direito a{" "}
            <strong className="font-bold">
              assistente virtual sarcástico
            </strong>{" "}
            (que alterna entre cobras e gatos),{" "}
            <strong className="font-bold">mini-games</strong>,{" "}
            <strong className="font-bold">easter-eggs</strong> e até fotos dos
            meus gatos na pasta de Imagens.
          </p>
        </>
      ) : (
        <>
          <p>
            I&apos;m a developer focused on{" "}
            <strong className="font-bold text-[#0b6f35]">
              React, Next.js, React Native (Expo), and TypeScript
            </strong>
            , expanding my work into back-end and{" "}
            <strong className="font-bold text-[#0b6f35]">applied AI</strong> —
            connecting{" "}
            <strong className="font-bold">
              Python/FastAPI APIs, LLMs, and Machine Learning
            </strong>{" "}
            to real-world interfaces.
          </p>

          <p>
            I hold a Web Development degree from{" "}
            <strong className="font-bold">UNOPAR</strong> and a technical degree
            in IT from <strong className="font-bold">IFC</strong>, with
            experience at{" "}
            <strong className="font-bold">
              The Soil Company, Retornar, and codie.digital
            </strong>{" "}
            building internal systems, e-commerce platforms, web apps, and
            iOS/Android mobile apps. I&apos;m also fluent in{" "}
            <strong className="font-bold text-[#0b6f35]">
              English C2
            </strong>{" "}
            and care deeply about both user experience and clean architecture.
          </p>

          <p>
            Outside standard layouts, this portfolio is my own{" "}
            <strong className="font-bold text-[#0b6f35]">
              retro desktop in black and Slytherin green
            </strong>{" "}
            — complete with a{" "}
            <strong className="font-bold">sarcastic virtual assistant</strong>{" "}
            (switching between snakes and cats),{" "}
            <strong className="font-bold">mini-games</strong>,{" "}
            <strong className="font-bold">easter eggs</strong>, and photos of my
            cats in the Images folder.
          </p>
        </>
      )}

      <div className="retro-border-inset bg-white p-2 text-black">
        <p className="text-xs font-bold uppercase text-[#0b6f35]">Status</p>
        <p>
          {isPt ? (
            <>
              Construindo produtos digitais (como o{" "}
              <strong className="font-bold text-[#0b6f35]">TableForge</strong>),
              explorando <strong className="font-bold">IA aplicada</strong> e
              aberta a boas conversas sobre tecnologia e projetos.
            </>
          ) : (
            <>
              Building digital products (like{" "}
              <strong className="font-bold text-[#0b6f35]">TableForge</strong>),
              exploring <strong className="font-bold">applied AI</strong>, and
              open to great conversations about tech and projects.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
