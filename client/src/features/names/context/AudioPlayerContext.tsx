import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import type { AllahName } from "../types/name";

interface AudioPlayerContextType {
  currentName: AllahName | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  repeat: boolean;
  error: string | null;

  toggleName: (name: AllahName) => Promise<void>;
  seek: (time: number) => void;
  toggleRepeat: () => void;
  stop: () => void;
}

const AudioPlayerContext = createContext<AudioPlayerContextType | null>(null);

interface AudioPlayerProviderProps {
  children: ReactNode;
}

export function AudioPlayerProvider({ children }: AudioPlayerProviderProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [currentName, setCurrentName] = useState<AllahName | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);

  const [duration, setDuration] = useState(0);

  const [repeat, setRepeat] = useState(false);

  const [error, setError] = useState<string | null>(null);

  // Create one audio instance

  useEffect(() => {
    const audio = new Audio();

    audio.preload = "metadata";

    audioRef.current = audio;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleMetadata = () => {
      setDuration(audio.duration || 0);
    };

    const handlePlay = () => {
      setIsPlaying(true);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleEnded = () => {
      setIsPlaying(false);
    };

    const handleError = () => {
      setIsPlaying(false);
      setError("Unable to load audio. Please check the audio file.");
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleMetadata);
    audio.addEventListener("durationchange", handleMetadata);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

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

  // Play or pause a particular name

  const toggleName = async (name: AllahName) => {
    const audio = audioRef.current;

    if (!audio) return;

    // Check whether audio exists

    if (!name.audioUrl) {
      audio.pause();

      setCurrentName(name);
      setCurrentTime(0);
      setDuration(0);

      setError(
        `Audio recording for ${name.transliteration} has not been added yet.`,
      );

      return;
    }

    setError(null);

    // Same name: toggle playback

    if (currentName?.id === name.id) {
      if (audio.paused) {
        if (audio.ended) {
          audio.currentTime = 0;
        }

        try {
          await audio.play();
        } catch {
          setError("Unable to play this audio.");
        }
      } else {
        audio.pause();
      }

      return;
    }

    // Different name: stop previous audio

    audio.pause();

    audio.src = name.audioUrl;

    audio.loop = repeat;

    setCurrentName(name);

    setCurrentTime(0);

    setDuration(0);

    try {
      await audio.play();
    } catch {
      setError("Unable to play this audio.");
    }
  };

  // Seek audio

  const seek = (time: number) => {
    const audio = audioRef.current;

    if (!audio || !Number.isFinite(audio.duration)) return;

    audio.currentTime = Math.max(0, Math.min(time, audio.duration));
  };

  // Repeat functionality

  const toggleRepeat = () => {
    setRepeat((previous) => {
      const next = !previous;

      if (audioRef.current) {
        audioRef.current.loop = next;
      }

      return next;
    });
  };

  // Stop audio completely

  const stop = () => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.pause();

    audio.currentTime = 0;

    setCurrentName(null);

    setCurrentTime(0);

    setDuration(0);

    setError(null);
  };

  return (
    <AudioPlayerContext.Provider
      value={{
        currentName,
        isPlaying,
        currentTime,
        duration,
        repeat,
        error,
        toggleName,
        seek,
        toggleRepeat,
        stop,
      }}
    >
      {children}
    </AudioPlayerContext.Provider>
  );
}

// Custom hook

export function useAudioPlayer() {
  const context = useContext(AudioPlayerContext);

  if (!context) {
    throw new Error("useAudioPlayer must be used inside AudioPlayerProvider");
  }

  return context;
}
