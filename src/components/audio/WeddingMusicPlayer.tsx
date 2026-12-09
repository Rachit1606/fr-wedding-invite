"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { WeddingMusicConfig, WeddingTrack } from "@/types";
import { AmbientWeddingMelody } from "@/lib/utils/ambientMelody";

export interface WeddingAudioController {
  isPlaying: boolean;
  currentIndex: number;
  currentTrack: WeddingTrack;
  playlist: WeddingTrack[];
  start: () => void;
  pause: () => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  selectTrack: (index: number) => void;
}

const DEFAULT_PLAYLIST: WeddingTrack[] = [
  {
    id: "aaj-sajeya",
    title: "Aaj Sajeya",
    subtitle: "Joyful Wedding & Baaraat Anthem",
    src: "/audio/aajsajeya.mp3",
  },
  {
    id: "alfaaz",
    title: "Alfaaz",
    subtitle: "Romantic Wedding Melody",
    src: "/audio/alfaaz.mp3",
  },
];

/**
 * Coordinates wedding audio playlist playback with auto-advancing,
 * track switching, loop support, and safe browser autoplay handling.
 */
export function useWeddingAudio(music: WeddingMusicConfig): WeddingAudioController {
  const playlist =
    music.playlist && music.playlist.length > 0 ? music.playlist : DEFAULT_PLAYLIST;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<AmbientWeddingMelody | null>(null);

  const currentIndexRef = useRef(currentIndex);
  const playlistRef = useRef(playlist);

  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  useEffect(() => {
    playlistRef.current = playlist;
  }, [playlist]);

  const getSynth = useCallback(() => {
    if (!synthRef.current) {
      synthRef.current = new AmbientWeddingMelody();
    }
    return synthRef.current;
  }, []);

  const playTrackAtIndex = useCallback(
    (index: number) => {
      const targetTrack = playlistRef.current[index];
      if (!targetTrack) {
        return;
      }

      setCurrentIndex(index);

      const audio = audioRef.current;
      if (audio) {
        audio.src = targetTrack.src;
        audio.load();

        audio
          .play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // If MP3 fails or is blocked by browser, fallback to ambient synth
            const synthStarted = getSynth().start();
            setIsPlaying(synthStarted);
          });
      } else {
        const synthStarted = getSynth().start();
        setIsPlaying(synthStarted);
      }
    },
    [getSynth],
  );

  const start = useCallback(() => {
    if (audioRef.current && audioRef.current.src) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          playTrackAtIndex(currentIndexRef.current);
        });
    } else {
      playTrackAtIndex(currentIndexRef.current);
    }
  }, [playTrackAtIndex]);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (synthRef.current) {
      synthRef.current.stop();
    }
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      start();
    }
  }, [isPlaying, pause, start]);

  const next = useCallback(() => {
    const nextIdx = (currentIndexRef.current + 1) % playlistRef.current.length;
    playTrackAtIndex(nextIdx);
  }, [playTrackAtIndex]);

  const prev = useCallback(() => {
    const prevIdx =
      (currentIndexRef.current - 1 + playlistRef.current.length) %
      playlistRef.current.length;
    playTrackAtIndex(prevIdx);
  }, [playTrackAtIndex]);

  const selectTrack = useCallback(
    (index: number) => {
      if (index >= 0 && index < playlistRef.current.length) {
        playTrackAtIndex(index);
      }
    },
    [playTrackAtIndex],
  );

  // Auto-advance listener: when track ends, naturally play next track!
  useEffect(() => {
    const audio = new Audio();
    audio.volume = 0.55;
    audioRef.current = audio;

    const handleEnded = () => {
      const nextIdx = (currentIndexRef.current + 1) % playlistRef.current.length;
      playTrackAtIndex(nextIdx);
    };

    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.pause();
      if (synthRef.current) {
        synthRef.current.stop();
      }
    };
  }, [playTrackAtIndex]);

  const currentTrack = playlist[currentIndex] ?? playlist[0];

  return {
    isPlaying,
    currentIndex,
    currentTrack,
    playlist,
    start,
    pause,
    toggle,
    next,
    prev,
    selectTrack,
  };
}

export interface WeddingMusicPlayerProps {
  music: WeddingMusicConfig;
  isPlaying?: boolean;
  onToggle?: () => void;
  controller?: WeddingAudioController;
}

/**
 * Floating luxury wedding playlist player.
 * Features:
 * - Compact pill with animated equalizer, track skip, and track counter
 * - Expandable playlist drawer with full track list (Alfaaz, Aaj Sajeya, etc.)
 * - Auto-advances across all songs in `public/audio/`
 */
export function WeddingMusicPlayer({
  music,
  isPlaying: propIsPlaying,
  onToggle: propOnToggle,
  controller,
}: WeddingMusicPlayerProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const playlist =
    controller?.playlist ||
    music.playlist ||
    DEFAULT_PLAYLIST;

  const currentIndex = controller ? controller.currentIndex : 0;
  const currentTrack = controller?.currentTrack || playlist[currentIndex] || playlist[0];
  const isPlaying = controller ? controller.isPlaying : Boolean(propIsPlaying);
  const handleToggle = controller ? controller.toggle : propOnToggle || (() => {});

  return (
    <aside
      aria-label="Wedding Music Player"
      className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6"
    >
      {/* EXPANDED PLAYLIST DRAWER */}
      {isDrawerOpen && (
        <div className="mb-3 w-80 sm:w-92 overflow-hidden rounded-2xl border-2 border-gold/55 bg-[#25050D]/95 text-ivory shadow-[0_24px_55px_rgba(20,2,6,0.85)] backdrop-blur-xl animate-fade-up">
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-gold/25 bg-gradient-to-r from-crimson-deep to-[#20040A] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/60 bg-gold/20 text-gold-light">
                ♪
              </span>
              <div>
                <p className="font-serif text-sm font-semibold tracking-wide text-gold-light">
                  Wedding Playlist
                </p>
                <p className="text-[10px] text-ivory/70">
                  {playlist.length} Celebratory Songs
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsDrawerOpen(false)}
              aria-label="Close playlist drawer"
              className="rounded-full p-1.5 text-ivory/70 transition hover:bg-gold/15 hover:text-ivory cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Current Song Showcase Banner */}
          <div className="border-b border-gold/15 bg-black/25 px-4 py-3 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-0.5 text-[10px] font-semibold tracking-widest text-gold-light uppercase">
              {isPlaying ? "Now Playing" : "Paused"} · Track {currentIndex + 1} of {playlist.length}
            </span>
            <h4 className="mt-1.5 font-serif text-lg font-semibold text-ivory">
              {currentTrack.title}
            </h4>
            {currentTrack.subtitle && (
              <p className="text-xs text-gold-light/80">{currentTrack.subtitle}</p>
            )}

            {/* In-Drawer Controls Row */}
            <div className="mt-3 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => controller?.prev()}
                aria-label="Previous song"
                className="rounded-full p-2 text-ivory/80 transition hover:bg-gold/20 hover:text-ivory active:scale-95 cursor-pointer"
              >
                ⏮
              </button>

              <button
                type="button"
                onClick={handleToggle}
                aria-label={isPlaying ? "Pause music" : "Play music"}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/80 bg-gold text-crimson-deep shadow-md transition hover:scale-105 active:scale-95 cursor-pointer"
              >
                {isPlaying ? "⏸" : "▶"}
              </button>

              <button
                type="button"
                onClick={() => controller?.next()}
                aria-label="Next song"
                className="rounded-full p-2 text-ivory/80 transition hover:bg-gold/20 hover:text-ivory active:scale-95 cursor-pointer"
              >
                ⏭
              </button>
            </div>
          </div>

          {/* Scrollable Tracklist */}
          <div className="max-h-56 divide-y divide-gold/15 overflow-y-auto px-2 py-1">
            {playlist.map((track, index) => {
              const isCurrent = index === currentIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => controller?.selectTrack(index)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition cursor-pointer ${
                    isCurrent
                      ? "bg-gold/20 text-gold-light"
                      : "text-ivory/85 hover:bg-white/5 hover:text-ivory"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                        isCurrent
                          ? "border border-gold bg-gold text-crimson font-bold"
                          : "border border-gold/30 bg-black/30 text-gold-light"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold">{track.title}</p>
                      {track.subtitle && (
                        <p className="truncate text-[10px] text-ivory/60">
                          {track.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {isCurrent && isPlaying && (
                    <span className="flex items-end gap-0.5 h-3 shrink-0" aria-hidden="true">
                      <span className="w-0.5 animate-pulse bg-gold-light h-2" />
                      <span className="w-0.5 animate-pulse bg-gold-light h-3.5 [animation-delay:150ms]" />
                      <span className="w-0.5 animate-pulse bg-gold-light h-2.5 [animation-delay:300ms]" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* COMPACT FLOATING PILL */}
      <div className="flex items-center gap-1.5 rounded-full border border-gold/65 bg-[#25050D]/95 p-1 shadow-[0_14px_34px_rgba(24,3,8,0.55)] backdrop-blur-md">
        {/* Play/Pause Button with Equalizer */}
        <button
          type="button"
          onClick={handleToggle}
          aria-pressed={isPlaying}
          aria-label={
            isPlaying
              ? `Pause wedding music (${currentTrack.title})`
              : `Play wedding music (${currentTrack.title})`
          }
          className="group flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-3 text-left text-ivory transition hover:bg-gold/15 cursor-pointer"
        >
          {/* Animated Equalizer Icon */}
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-gold/20 text-gold-light">
            {isPlaying ? (
              <span className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
                <span className="w-0.5 animate-pulse bg-gold-light h-2" />
                <span className="w-0.5 animate-pulse bg-gold-light h-3.5 [animation-delay:150ms]" />
                <span className="w-0.5 animate-pulse bg-gold-light h-2.5 [animation-delay:300ms]" />
              </span>
            ) : (
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </span>

          <span className="hidden pr-1 text-left sm:block">
            <span className="block max-w-[130px] truncate text-[11px] font-semibold tracking-wide text-gold-light">
              {currentTrack.title}
            </span>
            <span className="block text-[10px] text-ivory/70">
              {isPlaying ? "Playing · Tap to pause" : "Tap to play music"}
            </span>
          </span>

          <span className="text-[11px] font-semibold text-gold-light sm:hidden">
            {isPlaying ? "Pause" : "Play"}
          </span>
        </button>

        {/* Quick Skip Next Button */}
        {controller && (
          <button
            type="button"
            onClick={() => controller.next()}
            aria-label="Skip to next song"
            title="Next song"
            className="flex h-8 w-8 items-center justify-center rounded-full text-gold-light/90 transition hover:bg-gold/20 hover:text-ivory active:scale-95 cursor-pointer"
          >
            ⏭
          </button>
        )}

        {/* Playlist Drawer Toggle Button */}
        <button
          type="button"
          onClick={() => setIsDrawerOpen((prev) => !prev)}
          aria-expanded={isDrawerOpen}
          aria-label="Toggle playlist tracklist"
          className="flex h-8 items-center gap-1.5 rounded-full border border-gold/40 bg-gold/15 px-2.5 text-[11px] font-medium text-gold-light transition hover:bg-gold/25 hover:text-ivory cursor-pointer"
        >
          <span>☰</span>
          <span className="hidden sm:inline">{playlist.length} Songs</span>
        </button>
      </div>
    </aside>
  );
}
