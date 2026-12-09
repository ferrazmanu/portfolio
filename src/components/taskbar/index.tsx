import { useEffect, useRef, useState } from "react";
import {
  desktopMenuEasterEggMessage,
  getWindowAssistantMessage,
} from "@/components/desktop/desktop-assistant-messages";
import { desktopApps } from "@/components/desktop/desktop-config";
import type { DesktopAppConfig } from "@/components/desktop/types";
import { PLAYER_TRACKS } from "@/components/desktop/windows/player/player-tracks";
import { RetroAudioHost } from "@/components/desktop/windows/player/retro-audio-host";
import { TranslationButton } from "@/components/translation-button";
import { useTranslation } from "@/hooks/use-translation";
import { useAssistantStore } from "@/store/assistant-store";
import { usePlayerStore } from "@/store/player-store";
import { useWindowStore, type WindowInstance } from "@/store/window-store";

export function Taskbar() {
  const { handleTranslation } = useTranslation();
  const windows = useWindowStore((state) => state.windows);
  const activeWindowId = useWindowStore((state) => state.activeWindowId);
  const openWindow = useWindowStore((state) => state.openWindow);
  const setAssistantMessage = useAssistantStore(
    (state) => state.setAssistantMessage,
  );
  const menuRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState<Date | null>(null);
  const playerStatus = usePlayerStore((state) => state.status);
  const currentTrackIndex = usePlayerStore((state) => state.currentIndex);
  const togglePlayPause = usePlayerStore((state) => state.togglePlayPause);

  const playerApp = desktopApps.find((app) => app.id === "player");
  const activeTrack = PLAYER_TRACKS[currentTrackIndex];

  const t = ({ pt, en }: { pt: string; en: string }) =>
    handleTranslation({ text: pt, translation: en });

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (!menuRef.current) return;
      if (menuRef.current.contains(event.target as Node)) return;

      setIsMenuOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isMenuOpen]);

  useEffect(() => {
    setCurrentDate(new Date());

    const interval = window.setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const time = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(currentDate ?? new Date(0));

  const date = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(currentDate ?? new Date(0));

  const displayTime = currentDate ? time : "--:--:--";
  const displayDate = currentDate ? date : "--/--/----";

  const handleMenuWindowSelect = (desktopApp: DesktopAppConfig) => {
    openWindow({
      id: desktopApp.id,
      title: desktopApp.title,
      icon: desktopApp.icon,
      content: desktopApp.content,
      defaultPosition: desktopApp.centerOnOpen ? undefined : desktopApp.position,
      sizePreset: desktopApp.sizePreset,
    });
    setAssistantMessage(getWindowAssistantMessage(desktopApp.id));
    setIsMenuOpen(false);
  };

  const handleTaskbarWindowSelect = (windowItem: WindowInstance) => {
    openWindow(windowItem);
    setAssistantMessage(getWindowAssistantMessage(windowItem.id));
  };

  return (
    <footer className="retro-border fixed inset-x-0 bottom-0 z-[999] flex h-10 items-center gap-2 bg-retro-gray px-2 font-retro text-xs">
      <div ref={menuRef} className="relative">
        {isMenuOpen && (
          <div className="retro-border absolute bottom-9 left-0 flex w-60 max-w-[calc(100vw-16px)] bg-retro-gray text-black shadow-retro sm:w-64">
            <div className="flex w-8 items-end justify-center bg-[#0b6f35] py-2 text-xs font-bold uppercase tracking-[0.18em] text-white [writing-mode:vertical-rl]">
              Menu Inicial
            </div>

            <div className="min-w-0 flex-1 py-1">
              {desktopApps.map((desktopApp) => (
                <button
                  key={desktopApp.id}
                  type="button"
                  className="flex h-8 w-full items-center gap-2 px-2 text-left hover:bg-[#0b6f35] hover:text-white focus:bg-[#0b6f35] focus:text-white focus:outline-none"
                  onClick={() => handleMenuWindowSelect(desktopApp)}
                >
                  {desktopApp.icon && (
                    <span className="retro-border-inset flex h-5 w-5 items-center justify-center overflow-hidden bg-white text-black [&>*]:scale-[0.42]">
                      {desktopApp.icon}
                    </span>
                  )}
                  <span className="truncate font-bold">
                    {t(desktopApp.title)}
                  </span>
                </button>
              ))}

              <div className="my-1 h-[2px] border-t border-[#6f6f6f] bg-white" />

              <button
                type="button"
                className="flex h-8 w-full items-center gap-2 px-2 text-left hover:bg-[#0b6f35] hover:text-white focus:bg-[#0b6f35] focus:text-white focus:outline-none"
                onClick={() => {
                  setAssistantMessage(desktopMenuEasterEggMessage);
                  setIsMenuOpen(false);
                }}
              >
                <span className="retro-border-inset flex h-5 w-5 items-center justify-center bg-white text-xs text-black">
                  ?
                </span>
                <span className="truncate font-bold">secret.assistant</span>
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          className={`retro-button flex h-7 w-9 items-center justify-center px-0 ${isMenuOpen ? "retro-border-inset" : ""}`}
          aria-expanded={isMenuOpen}
          aria-haspopup="menu"
          aria-label="Abrir menu inicial"
          onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
        >
          <span className="flex flex-col gap-[3px]" aria-hidden="true">
            <span className="h-[2px] w-4 bg-black" />
            <span className="h-[2px] w-4 bg-black" />
            <span className="h-[2px] w-4 bg-black" />
          </span>
        </button>
      </div>

      <div className="retro-border-inset h-7 w-[3px] shrink-0 bg-[#d8d8d8]" />

      <div className="taskbar-scroll flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto">
        {playerApp && (
          <div className="retro-border-inset flex h-8 shrink-0 items-center gap-1 bg-[#d8d8d8] px-1 text-black">
            <button
              type="button"
              className={`retro-button flex h-6 cursor-pointer items-center justify-center px-1.5 text-xs leading-none ${
                playerStatus === "playing"
                  ? "retro-border-inset bg-[#0b6f35] text-white"
                  : ""
              }`}
              onClick={togglePlayPause}
              aria-label={
                playerStatus === "playing"
                  ? t({ pt: "Pausar música", en: "Pause music" })
                  : t({ pt: "Tocar música", en: "Play music" })
              }
              title={activeTrack.filename}
            >
              {playerStatus === "playing" ? "⏸" : "▶"}
            </button>
            <button
              type="button"
              className="flex h-6 max-w-28 cursor-pointer items-center gap-1 truncate px-1 text-xs font-bold hover:bg-[#0b6f35] hover:text-white focus:outline focus:outline-1 focus:outline-dotted focus:outline-black"
              onClick={() => handleMenuWindowSelect(playerApp)}
              aria-label={t({
                pt: "Abrir player retrô",
                en: "Open retro player",
              })}
              title={`${activeTrack.artist} — ${activeTrack.title}`}
            >
              <span aria-hidden="true">♪</span>
              <span className="truncate">
                {playerStatus === "playing" ? activeTrack.title : "Player"}
              </span>
            </button>
          </div>
        )}

        {windows.map((windowItem) => (
          <button
            key={windowItem.id}
            type="button"
            className={`h-7 shrink-0 min-w-24 max-w-40 truncate px-2 text-left sm:min-w-28 ${
              activeWindowId === windowItem.id
                ? "retro-border-inset bg-[#0b6f35] text-white"
                : "retro-button"
            }`}
            aria-label={`Trazer ${t(windowItem.title)} para frente`}
            onClick={() => handleTaskbarWindowSelect(windowItem)}
          >
            {t(windowItem.title)}
          </button>
        ))}
      </div>

      <div className="retro-border-inset h-7 w-[3px] shrink-0 bg-[#d8d8d8]" />

      <div className="retro-border-inset flex h-8 shrink-0 items-center gap-1.5 bg-[#d8d8d8] px-1.5 text-black sm:gap-2 sm:px-2">
        <TranslationButton />
        <div className="flex flex-col items-center justify-center whitespace-nowrap text-[11px] font-bold leading-tight tabular-nums sm:min-w-[74px]">
          <span>{displayTime}</span>
          <span className="hidden sm:inline">{displayDate}</span>
        </div>
      </div>

      <RetroAudioHost />
    </footer>
  );
}
