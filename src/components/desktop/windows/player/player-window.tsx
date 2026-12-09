import type { ChangeEvent } from "react";

import { usePlayerStore } from "@/store/player-store";

import type { TranslateFn } from "../../types";
import { PLAYER_TRACKS } from "./player-tracks";

interface PlayerWindowProps {
  t: TranslateFn;
}

const formatTime = (seconds: number): string => {
  if (!Number.isFinite(seconds) || seconds <= 0) return "00:00";

  const totalSeconds = Math.floor(seconds);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;

  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

export function PlayerWindow({ t }: PlayerWindowProps) {
  const currentIndex = usePlayerStore((state) => state.currentIndex);
  const status = usePlayerStore((state) => state.status);
  const currentTime = usePlayerStore((state) => state.currentTime);
  const duration = usePlayerStore((state) => state.duration);
  const volume = usePlayerStore((state) => state.volume);
  const errorTrackId = usePlayerStore((state) => state.errorTrackId);
  const selectTrack = usePlayerStore((state) => state.selectTrack);
  const togglePlayPause = usePlayerStore((state) => state.togglePlayPause);
  const stop = usePlayerStore((state) => state.stop);
  const nextTrack = usePlayerStore((state) => state.nextTrack);
  const prevTrack = usePlayerStore((state) => state.prevTrack);
  const seekTo = usePlayerStore((state) => state.seekTo);
  const setVolume = usePlayerStore((state) => state.setVolume);

  const activeTrack = PLAYER_TRACKS[currentIndex];
  const progressPercent =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const statusLabel: Record<typeof status, string> = {
    stopped: t({ pt: "PARADO", en: "STOPPED" }),
    loading: t({ pt: "CARREGANDO...", en: "LOADING..." }),
    playing: t({ pt: "TOCANDO", en: "PLAYING" }),
    paused: t({ pt: "PAUSADO", en: "PAUSED" }),
    error: t({ pt: "ERRO DE EMBED", en: "EMBED ERROR" }),
  };

  const handleSeek = (event: ChangeEvent<HTMLInputElement>) => {
    const nextSeconds = Number(event.target.value);
    if (Number.isFinite(nextSeconds)) {
      seekTo(nextSeconds);
    }
  };

  const handleVolumeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextVolume = Number(event.target.value);
    if (Number.isFinite(nextVolume)) {
      setVolume(nextVolume);
    }
  };

  return (
    <div className="flex h-full flex-col gap-2.5 text-xs">
      <div className="retro-border-inset bg-[#07110b] p-2.5 font-mono text-[#d6ffd8]">
        <div className="flex items-center justify-between gap-2 text-[0.7rem] text-[#45ff6d]">
          <span>PLAYER.EXE // {statusLabel[status]}</span>
          <span className="tabular-nums">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>

        <div className="mt-1.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[#d6ffd8]">
              {activeTrack.filename}
            </p>
            <p className="truncate text-[0.72rem] text-[#8ee6a2]">
              {activeTrack.artist} — {activeTrack.title}
            </p>
          </div>

          <div
            className="flex h-6 shrink-0 items-end gap-0.5 px-1"
            aria-hidden="true"
          >
            {[0.4, 0.85, 0.6, 1, 0.5, 0.75].map((heightRatio, index) => (
              <span
                key={index}
                className={`w-1 bg-[#45ff6d] transition-all duration-150 ${
                  status === "playing" ? "animate-pulse" : "opacity-35"
                }`}
                style={{
                  height:
                    status === "playing"
                      ? `${Math.round(heightRatio * 22)}px`
                      : "4px",
                }}
              />
            ))}
          </div>
        </div>

        {errorTrackId === activeTrack.id && (
          <p className="mt-1.5 text-[0.7rem] text-[#ffb4b4]">
            {t({
              pt: "Este vídeo bloqueou reprodução externa. Tente a próxima faixa.",
              en: "This video blocked external playback. Try the next track.",
            })}
          </p>
        )}

        <div className="mt-2">
          <div className="retro-border-inset relative h-3 bg-[#001b0f]">
            <div
              className="h-full bg-[#0b6f35]"
              style={{ width: `${progressPercent}%` }}
            />
            <input
              type="range"
              min={0}
              max={duration > 0 ? Math.floor(duration) : 100}
              value={duration > 0 ? Math.floor(currentTime) : 0}
              disabled={duration <= 0}
              onChange={handleSeek}
              aria-label={t({ pt: "Progresso da música", en: "Track progress" })}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="retro-button cursor-pointer px-2.5 py-1"
            onClick={prevTrack}
            aria-label={t({ pt: "Faixa anterior", en: "Previous track" })}
            title={t({ pt: "Anterior", en: "Previous" })}
          >
            ⏮
          </button>
          <button
            type="button"
            className={`retro-button cursor-pointer px-3 py-1 ${
              status === "playing" ? "retro-border-inset bg-[#0b6f35] text-white" : ""
            }`}
            onClick={togglePlayPause}
            aria-label={
              status === "playing"
                ? t({ pt: "Pausar", en: "Pause" })
                : t({ pt: "Tocar", en: "Play" })
            }
          >
            {status === "playing" ? "⏸" : "▶"}
          </button>
          <button
            type="button"
            className="retro-button cursor-pointer px-2.5 py-1"
            onClick={stop}
            aria-label={t({ pt: "Parar", en: "Stop" })}
            title={t({ pt: "Parar", en: "Stop" })}
          >
            ⏹
          </button>
          <button
            type="button"
            className="retro-button cursor-pointer px-2.5 py-1"
            onClick={nextTrack}
            aria-label={t({ pt: "Próxima faixa", en: "Next track" })}
            title={t({ pt: "Próxima", en: "Next" })}
          >
            ⏭
          </button>
        </div>

        <label className="flex items-center gap-1.5 text-xs font-bold text-black">
          <span>VOL</span>
          <input
            type="range"
            min={0}
            max={100}
            value={volume}
            onChange={handleVolumeChange}
            aria-label={t({ pt: "Volume", en: "Volume" })}
            className="w-20 cursor-pointer accent-[#0b6f35]"
          />
          <span className="w-7 text-right tabular-nums">{volume}%</span>
        </label>
      </div>

      <div className="retro-border-inset min-h-0 flex-1 overflow-y-auto bg-white p-1.5">
        <p className="mb-1 border-b border-black pb-1 text-[0.7rem] font-bold uppercase text-[#0b6f35]">
          {t({ pt: "Playlist (Audio Only)", en: "Playlist (Audio Only)" })}
        </p>
        <ul className="space-y-0.5">
          {PLAYER_TRACKS.map((track, index) => {
            const isSelected = index === currentIndex;

            return (
              <li key={track.id}>
                <button
                  type="button"
                  onClick={() => selectTrack(index)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 px-1.5 py-1 text-left ${
                    isSelected
                      ? "bg-[#0b6f35] font-bold text-white"
                      : "text-black hover:bg-[#d8d8d8]"
                  }`}
                >
                  <span className="min-w-0 truncate">
                    {index + 1}. {track.filename}
                  </span>
                  <span
                    className={`shrink-0 text-[0.7rem] ${
                      isSelected ? "text-[#d6ffd8]" : "text-[#444]"
                    }`}
                  >
                    {track.artist}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
