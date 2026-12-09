import { create } from "zustand";

import { PLAYER_TRACKS } from "@/components/desktop/windows/player/player-tracks";

export type PlayerStatus = "stopped" | "loading" | "playing" | "paused" | "error";

interface PlayerController {
  loadAndPlay: (youtubeId: string) => void;
  play: () => void;
  pause: () => void;
  stop: () => void;
  seekTo: (seconds: number) => void;
  setVolume: (volume: number) => void;
}

interface PlayerStoreState {
  currentIndex: number;
  status: PlayerStatus;
  currentTime: number;
  duration: number;
  volume: number;
  isReady: boolean;
  hasInteracted: boolean;
  errorTrackId: string | null;
  controller: PlayerController | null;
  setController: (controller: PlayerController | null) => void;
  setIsReady: (ready: boolean) => void;
  setStatus: (status: PlayerStatus) => void;
  setProgress: (currentTime: number, duration: number) => void;
  setErrorTrackId: (trackId: string | null) => void;
  selectTrack: (index: number) => void;
  togglePlayPause: () => void;
  stop: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seekTo: (seconds: number) => void;
  setVolume: (volume: number) => void;
}

export const usePlayerStore = create<PlayerStoreState>((set, get) => ({
  currentIndex: 0,
  status: "stopped",
  currentTime: 0,
  duration: 0,
  volume: 10,
  isReady: false,
  hasInteracted: false,
  errorTrackId: null,
  controller: null,
  setController: (controller) => set({ controller }),
  setIsReady: (isReady) => set({ isReady }),
  setStatus: (status) => set({ status }),
  setProgress: (currentTime, duration) => set({ currentTime, duration }),
  setErrorTrackId: (errorTrackId) => set({ errorTrackId }),
  selectTrack: (index) => {
    const safeIndex =
      ((index % PLAYER_TRACKS.length) + PLAYER_TRACKS.length) %
      PLAYER_TRACKS.length;
    const track = PLAYER_TRACKS[safeIndex];
    const { controller } = get();

    set({
      currentIndex: safeIndex,
      currentTime: 0,
      duration: 0,
      hasInteracted: true,
      errorTrackId: null,
      status: "loading",
    });

    controller?.loadAndPlay(track.youtubeId);
  },
  togglePlayPause: () => {
    const { status, currentIndex, controller, hasInteracted } = get();
    const track = PLAYER_TRACKS[currentIndex];

    if (status === "playing") {
      controller?.pause();
      return;
    }

    set({ hasInteracted: true, errorTrackId: null });

    if (status === "paused" && hasInteracted) {
      controller?.play();
      return;
    }

    set({ status: "loading" });
    controller?.loadAndPlay(track.youtubeId);
  },
  stop: () => {
    const { controller } = get();
    controller?.stop();
    set({ status: "stopped", currentTime: 0 });
  },
  nextTrack: () => {
    const { currentIndex, selectTrack } = get();
    selectTrack(currentIndex + 1);
  },
  prevTrack: () => {
    const { currentIndex, selectTrack } = get();
    selectTrack(currentIndex - 1);
  },
  seekTo: (seconds) => {
    const { controller } = get();
    controller?.seekTo(seconds);
    set({ currentTime: seconds });
  },
  setVolume: (volume) => {
    const clamped = Math.max(0, Math.min(100, volume));
    const { controller } = get();
    controller?.setVolume(clamped);
    set({ volume: clamped });
  },
}));
