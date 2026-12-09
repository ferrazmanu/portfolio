import { useEffect, useRef } from "react";

import { usePlayerStore } from "@/store/player-store";

import { PLAYER_TRACKS } from "./player-tracks";

interface YTPlayerInstance {
  loadVideoById: (videoId: string) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  setVolume: (volume: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
}

interface YTPlayerEvent {
  data: number;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      height: string;
      width: string;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (event: YTPlayerEvent) => void;
        onError?: (event: YTPlayerEvent) => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const YOUTUBE_SCRIPT_SRC = "https://www.youtube.com/iframe_api";

export function RetroAudioHost() {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const consecutiveErrorsRef = useRef(0);
  const setController = usePlayerStore((state) => state.setController);
  const setIsReady = usePlayerStore((state) => state.setIsReady);
  const setStatus = usePlayerStore((state) => state.setStatus);
  const setProgress = usePlayerStore((state) => state.setProgress);
  const setErrorTrackId = usePlayerStore((state) => state.setErrorTrackId);
  const nextTrack = usePlayerStore((state) => state.nextTrack);

  useEffect(() => {
    let isDisposed = false;

    const initPlayer = () => {
      if (isDisposed || !containerRef.current || !window.YT?.Player) return;
      if (playerRef.current) return;

      const initialTrack = PLAYER_TRACKS[0];

      playerRef.current = new window.YT.Player(containerRef.current, {
        height: "1",
        width: "1",
        videoId: initialTrack.youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          origin: window.location.origin,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: () => {
            if (isDisposed || !playerRef.current) return;

            const currentVolume = usePlayerStore.getState().volume;
            playerRef.current.setVolume(currentVolume);

            setController({
              loadAndPlay: (youtubeId) => {
                playerRef.current?.loadVideoById(youtubeId);
              },
              play: () => {
                playerRef.current?.playVideo();
              },
              pause: () => {
                playerRef.current?.pauseVideo();
              },
              stop: () => {
                playerRef.current?.stopVideo();
              },
              seekTo: (seconds) => {
                playerRef.current?.seekTo(seconds, true);
              },
              setVolume: (volume) => {
                playerRef.current?.setVolume(volume);
              },
            });

            setIsReady(true);

            const state = usePlayerStore.getState();
            if (state.hasInteracted && state.status === "loading") {
              const activeTrack = PLAYER_TRACKS[state.currentIndex];
              playerRef.current.loadVideoById(activeTrack.youtubeId);
            }
          },
          onStateChange: (event) => {
            if (isDisposed) return;

            const states = window.YT?.PlayerState;
            const playingState = states?.PLAYING ?? 1;
            const pausedState = states?.PAUSED ?? 2;
            const bufferingState = states?.BUFFERING ?? 3;
            const endedState = states?.ENDED ?? 0;

            if (event.data === playingState) {
              consecutiveErrorsRef.current = 0;
              setStatus("playing");
              setErrorTrackId(null);
            } else if (event.data === pausedState) {
              if (usePlayerStore.getState().status !== "stopped") {
                setStatus("paused");
              }
            } else if (event.data === bufferingState) {
              if (usePlayerStore.getState().hasInteracted) {
                setStatus("loading");
              }
            } else if (event.data === endedState) {
              nextTrack();
            }
          },
          onError: () => {
            if (isDisposed) return;
            const state = usePlayerStore.getState();
            const failedTrack = PLAYER_TRACKS[state.currentIndex];
            consecutiveErrorsRef.current += 1;

            if (consecutiveErrorsRef.current < PLAYER_TRACKS.length) {
              nextTrack();
              return;
            }

            consecutiveErrorsRef.current = 0;
            setErrorTrackId(failedTrack.id);
            setStatus("error");
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previousReady?.();
        initPlayer();
      };

      const existingScript = document.querySelector<HTMLScriptElement>(
        `script[src="${YOUTUBE_SCRIPT_SRC}"]`,
      );
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = YOUTUBE_SCRIPT_SRC;
        script.async = true;
        document.body.appendChild(script);
      }
    }

    const progressTimer = window.setInterval(() => {
      const player = playerRef.current;
      const state = usePlayerStore.getState();
      if (!player || state.status !== "playing") return;

      const currentTime = player.getCurrentTime();
      const duration = player.getDuration();
      if (Number.isFinite(currentTime) && Number.isFinite(duration)) {
        setProgress(currentTime, duration);
      }
    }, 500);

    return () => {
      isDisposed = true;
      window.clearInterval(progressTimer);
      setController(null);
      setIsReady(false);
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [
    nextTrack,
    setController,
    setErrorTrackId,
    setIsReady,
    setProgress,
    setStatus,
  ]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-0 left-0 h-px w-px overflow-hidden opacity-0"
    >
      <div ref={containerRef} />
    </div>
  );
}
