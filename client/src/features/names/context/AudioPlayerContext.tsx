import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";

import type { AllahName } from "../types/name";

import { useNames } from "./NamesContext";

type PlaybackMode = "single" | "playlist";

interface AudioPlayerContextType {
  currentName: AllahName | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  repeat: boolean;
  volume: number;
  playbackRate: number;
  playbackMode: PlaybackMode;
  hasPrevious: boolean;
  hasNext: boolean;
  error: string | null;

  toggleName: (name: AllahName) => Promise<void>;
  playAll: () => Promise<void>;
  playNext: () => Promise<void>;
  playPrevious: () => Promise<void>;
  seek: (time: number) => void;
  toggleRepeat: () => void;
  setVolume: (volume: number) => void;
  setPlaybackRate: (rate: number) => void;
  stop: () => void;
}

const AudioPlayerContext = createContext<AudioPlayerContextType | null>(null);

interface AudioPlayerProviderProps {
  children: ReactNode;
}

export function AudioPlayerProvider({ children }: AudioPlayerProviderProps) {
  // Get names from MongoDB through NamesContext

  const { names } = useNames();

  // Audio references

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const endedHandlerRef = useRef<(() => void) | null>(null);

  const playbackRateRef = useRef(1);

  // States

  const [currentName, setCurrentName] = useState<AllahName | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);

  const [duration, setDuration] = useState(0);

  const [repeat, setRepeat] = useState(false);

  const [volume, setVolumeState] = useState(1);

  const [playbackRate, setPlaybackRateState] = useState(1);

  const [playbackMode, setPlaybackMode] = useState<PlaybackMode>("single");

  const [error, setError] = useState<string | null>(null);

  // --------------------------------------------------
  // FIND AVAILABLE AUDIO
  // --------------------------------------------------

  const findPlayableIndex = useCallback(
    (startIndex: number, direction: 1 | -1): number => {
      for (
        let index = startIndex;
        index >= 0 && index < names.length;
        index += direction
      ) {
        if (names[index].audioUrl) {
          return index;
        }
      }

      return -1;
    },
    [names],
  );

  // --------------------------------------------------
  // CREATE AUDIO INSTANCE
  // --------------------------------------------------

  useEffect(() => {
    const audio = new Audio();

    audio.preload = "metadata";

    audio.volume = volume;

    audio.defaultPlaybackRate = playbackRate;

    audio.playbackRate = playbackRate;

    audioRef.current = audio;

    // Event handlers

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleMetadata = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);

      audio.defaultPlaybackRate = playbackRateRef.current;

      audio.playbackRate = playbackRateRef.current;
    };

    const handlePlay = () => {
      setIsPlaying(true);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleEnded = () => {
      setIsPlaying(false);

      setCurrentTime(audio.duration || 0);

      endedHandlerRef.current?.();
    };

    const handleError = () => {
      setIsPlaying(false);

      setError("Unable to load this audio recording.");
    };

    // Register events

    audio.addEventListener("timeupdate", handleTimeUpdate);

    audio.addEventListener("loadedmetadata", handleMetadata);

    audio.addEventListener("durationchange", handleMetadata);

    audio.addEventListener("play", handlePlay);

    audio.addEventListener("pause", handlePause);

    audio.addEventListener("ended", handleEnded);

    audio.addEventListener("error", handleError);

    // Cleanup

    return () => {
      audio.pause();

      audio.removeEventListener("timeupdate", handleTimeUpdate);

      audio.removeEventListener("loadedmetadata", handleMetadata);

      audio.removeEventListener("durationchange", handleMetadata);

      audio.removeEventListener("play", handlePlay);

      audio.removeEventListener("pause", handlePause);

      audio.removeEventListener("ended", handleEnded);

      audio.removeEventListener("error", handleError);

      audio.removeAttribute("src");

      audio.load();

      audioRef.current = null;
    };
  }, []);

  // --------------------------------------------------
  // PLAY A NAME
  // --------------------------------------------------

  const playName = useCallback(
    async (name: AllahName, mode: PlaybackMode): Promise<boolean> => {
      const audio = audioRef.current;

      if (!audio) return false;

      if (!name.audioUrl) {
        setError(`Audio for ${name.transliteration} is unavailable.`);

        return false;
      }

      setError(null);

      audio.pause();

      audio.src = name.audioUrl;

      audio.loop = mode === "single" && repeat;

      audio.load();

      // Preserve selected speed

      audio.defaultPlaybackRate = playbackRateRef.current;

      audio.playbackRate = playbackRateRef.current;

      setCurrentName(name);

      setCurrentTime(0);

      setDuration(0);

      setPlaybackMode(mode);

      try {
        await audio.play();

        return true;
      } catch {
        setIsPlaying(false);

        setError(`Unable to play ${name.transliteration}.`);

        return false;
      }
    },
    [repeat],
  );

  // --------------------------------------------------
  // TOGGLE INDIVIDUAL NAME
  // --------------------------------------------------

  const toggleName = useCallback(
    async (name: AllahName): Promise<void> => {
      const audio = audioRef.current;

      if (!audio) return;

      if (!name.audioUrl) {
        setError(`Audio for ${name.transliteration} is unavailable.`);

        return;
      }

      setError(null);

      // Same name: Play or Pause

      if (currentName?.id === name.id) {
        if (audio.paused) {
          if (audio.ended) {
            audio.currentTime = 0;
          }

          audio.loop = playbackMode === "single" && repeat;

          try {
            await audio.play();
          } catch {
            setError("Unable to play this recording.");
          }
        } else {
          audio.pause();
        }

        return;
      }

      // Different name: Individual playback

      await playName(name, "single");
    },
    [currentName, playbackMode, repeat, playName],
  );

  // --------------------------------------------------
  // PLAY ALL NAMES
  // --------------------------------------------------

  const playAll = useCallback(async (): Promise<void> => {
    const firstIndex = findPlayableIndex(0, 1);

    if (firstIndex === -1) {
      setError("No audio recordings are available.");

      return;
    }

    setRepeat(false);

    if (audioRef.current) {
      audioRef.current.loop = false;
    }

    await playName(names[firstIndex], "playlist");
  }, [findPlayableIndex, names, playName]);

  // --------------------------------------------------
  // NEXT NAME
  // --------------------------------------------------

  const playNext = useCallback(async (): Promise<void> => {
    if (!currentName) return;

    const currentIndex = names.findIndex((name) => name.id === currentName.id);

    const nextIndex = findPlayableIndex(currentIndex + 1, 1);

    if (nextIndex === -1) {
      setError("This is the last available recording.");

      return;
    }

    await playName(names[nextIndex], playbackMode);
  }, [currentName, names, findPlayableIndex, playbackMode, playName]);

  // --------------------------------------------------
  // PREVIOUS NAME
  // --------------------------------------------------

  const playPrevious = useCallback(async (): Promise<void> => {
    if (!currentName) return;

    const currentIndex = names.findIndex((name) => name.id === currentName.id);

    const previousIndex = findPlayableIndex(currentIndex - 1, -1);

    if (previousIndex === -1) {
      setError("This is the first available recording.");

      return;
    }

    await playName(names[previousIndex], playbackMode);
  }, [currentName, names, findPlayableIndex, playbackMode, playName]);

  // --------------------------------------------------
  // AUTOMATIC NEXT
  // --------------------------------------------------

  endedHandlerRef.current = () => {
    if (playbackMode !== "playlist" || !currentName) {
      return;
    }

    const currentIndex = names.findIndex((name) => name.id === currentName.id);

    const nextIndex = findPlayableIndex(currentIndex + 1, 1);

    if (nextIndex !== -1) {
      void playName(names[nextIndex], "playlist");
    } else {
      // Playlist completed

      setPlaybackMode("single");

      setIsPlaying(false);
    }
  };

  // --------------------------------------------------
  // SEEK
  // --------------------------------------------------

  const seek = useCallback((time: number): void => {
    const audio = audioRef.current;

    if (!audio || !Number.isFinite(audio.duration)) {
      return;
    }

    audio.currentTime = Math.max(0, Math.min(time, audio.duration));
  }, []);

  // --------------------------------------------------
  // REPEAT
  // --------------------------------------------------

  const toggleRepeat = useCallback((): void => {
    setRepeat((previous) => {
      const next = !previous;

      if (audioRef.current) {
        audioRef.current.loop = playbackMode === "single" && next;
      }

      return next;
    });
  }, [playbackMode]);

  // --------------------------------------------------
  // VOLUME
  // --------------------------------------------------

  const setVolume = useCallback((value: number): void => {
    const newVolume = Math.max(0, Math.min(1, value));

    setVolumeState(newVolume);

    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  }, []);

  // --------------------------------------------------
  // PLAYBACK SPEED
  // --------------------------------------------------

  const setPlaybackRate = useCallback((rate: number): void => {
    const validRates = [0.5, 0.75, 1, 1.25, 1.5, 2];

    if (!validRates.includes(rate)) return;

    playbackRateRef.current = rate;

    setPlaybackRateState(rate);

    const audio = audioRef.current;

    if (audio) {
      audio.defaultPlaybackRate = rate;

      audio.playbackRate = rate;
    }
  }, []);

  // --------------------------------------------------
  // STOP
  // --------------------------------------------------

  const stop = useCallback((): void => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.pause();

    audio.removeAttribute("src");

    audio.load();

    setCurrentName(null);

    setCurrentTime(0);

    setDuration(0);

    setPlaybackMode("single");

    setError(null);
  }, []);

  // --------------------------------------------------
  // PREVIOUS / NEXT AVAILABILITY
  // --------------------------------------------------

  const currentIndex = currentName
    ? names.findIndex((name) => name.id === currentName.id)
    : -1;

  const hasPrevious =
    currentIndex > 0 && findPlayableIndex(currentIndex - 1, -1) !== -1;

  const hasNext =
    currentIndex !== -1 && findPlayableIndex(currentIndex + 1, 1) !== -1;

  // --------------------------------------------------
  // MEMOIZED CONTEXT VALUE
  // --------------------------------------------------

  const value = useMemo<AudioPlayerContextType>(
    () => ({
      currentName,
      isPlaying,
      currentTime,
      duration,
      repeat,
      volume,
      playbackRate,
      playbackMode,
      hasPrevious,
      hasNext,
      error,

      toggleName,
      playAll,
      playNext,
      playPrevious,
      seek,
      toggleRepeat,
      setVolume,
      setPlaybackRate,
      stop,
    }),
    [
      currentName,
      isPlaying,
      currentTime,
      duration,
      repeat,
      volume,
      playbackRate,
      playbackMode,
      hasPrevious,
      hasNext,
      error,
      toggleName,
      playAll,
      playNext,
      playPrevious,
      seek,
      toggleRepeat,
      setVolume,
      setPlaybackRate,
      stop,
    ],
  );

  return (
    <AudioPlayerContext.Provider value={value}>
      {children}
    </AudioPlayerContext.Provider>
  );
}

// --------------------------------------------------
// CUSTOM HOOK
// --------------------------------------------------

export function useAudioPlayer() {
  const context = useContext(AudioPlayerContext);

  if (!context) {
    throw new Error("useAudioPlayer must be used inside AudioPlayerProvider");
  }

  return context;
}
