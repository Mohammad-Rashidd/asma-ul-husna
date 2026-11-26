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

  const hasAudio = Boolean(name.audioUrl);

  const label = !hasAudio
    ? `Audio unavailable for ${name.transliteration}`
    : playing
      ? `Pause ${name.transliteration}`
      : `Play ${name.transliteration}`;

  return (
    <button
      type="button"
      onClick={() => void toggleName(name)}
      disabled={!hasAudio}
      aria-label={label}
      aria-pressed={hasAudio ? playing : undefined}
      title={label}
      className={
        isLarge
          ? `inline-flex items-center justify-center gap-3 rounded-full bg-brand-900 px-7 py-3.5 font-semibold text-white transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600 hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-50`
          : `flex size-10 shrink-0 items-center justify-center rounded-full bg-cream-100 text-brand-900 transition-all hover:bg-brand-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600 disabled:cursor-not-allowed disabled:opacity-50`
      }
    >
      {playing ? (
        <Pause size={isLarge ? 20 : 17} aria-hidden="true" />
      ) : (
        <Play size={isLarge ? 20 : 17} aria-hidden="true" />
      )}

      {isLarge && (
        <span>
          {!hasAudio
            ? "Audio Unavailable"
            : playing
              ? "Pause Audio"
              : "Listen to Pronunciation"}
        </span>
      )}
    </button>
  );
}

export default NameAudioButton;
