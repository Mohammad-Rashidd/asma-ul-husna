import { Pause, Play } from "lucide-react";

import type { AllahName } from "../types/name";

import { useAudioPlayer } from "../context/AudioPlayerContext";

interface NameAudioButtonProps {
  name: AllahName;
  variant?: "compact" | "large";
}

function NameAudioButton({ name, variant = "compact" }: NameAudioButtonProps) {
  const { currentName, isPlaying, toggleName } = useAudioPlayer();

  const isCurrent = currentName?.id === name.id;

  const playing = isCurrent && isPlaying;

  const isLarge = variant === "large";

  return (
    <button
      type="button"
      onClick={() => void toggleName(name)}
      aria-label={
        playing
          ? `Pause ${name.transliteration}`
          : `Play ${name.transliteration}`
      }
      title={
        name.audioUrl
          ? `Play ${name.transliteration}`
          : "Recording not added yet"
      }
      className={
        isLarge
          ? "inline-flex items-center justify-center gap-3 rounded-full bg-brand-900 px-7 py-3.5 font-semibold text-white transition-all hover:bg-brand-800"
          : "flex size-10 shrink-0 items-center justify-center rounded-full bg-cream-100 text-brand-900 transition-all hover:bg-brand-900 hover:text-white"
      }
    >
      {playing ? (
        <Pause size={isLarge ? 20 : 17} />
      ) : (
        <Play size={isLarge ? 20 : 17} />
      )}

      {isLarge && (
        <span>{playing ? "Pause Audio" : "Listen to Pronunciation"}</span>
      )}
    </button>
  );
}

export default NameAudioButton;
