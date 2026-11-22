import { Pause, Play, Repeat, X } from "lucide-react";

import { useAudioPlayer } from "../../features/names/context/AudioPlayerContext";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);

  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function AudioPlayerBar() {
  const {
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
  } = useAudioPlayer();

  if (!currentName) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-5xl rounded-2xl border border-brand-900/15 bg-white/95 p-4 shadow-xl backdrop-blur-md">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {/* Play / Pause */}

        <button
          type="button"
          onClick={() => void toggleName(currentName)}
          disabled={!currentName.audioUrl}
          aria-label={isPlaying ? "Pause audio" : "Play audio"}
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-900 text-white transition-colors hover:bg-brand-800 disabled:opacity-50"
        >
          {isPlaying ? <Pause size={19} /> : <Play size={19} />}
        </button>

        {/* Current Name and Progress */}

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <span className="arabic text-2xl text-brand-900" dir="rtl">
              {currentName.arabic}
            </span>

            <span className="truncate text-sm font-bold text-ink-900">
              {currentName.transliteration}
            </span>
          </div>

          {/* Progress Bar */}

          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.1}
            value={duration > 0 ? Math.min(currentTime, duration) : 0}
            disabled={!currentName.audioUrl || duration === 0}
            onChange={(event) => seek(Number(event.target.value))}
            aria-label="Audio progress"
            className="mt-3 w-full cursor-pointer accent-brand-900 disabled:cursor-not-allowed"
          />

          <div className="flex justify-between text-xs text-ink-900/50">
            <span>{formatTime(currentTime)}</span>

            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Repeat */}

        <button
          type="button"
          onClick={toggleRepeat}
          aria-label="Toggle repeat"
          aria-pressed={repeat}
          className={`flex size-10 shrink-0 items-center justify-center rounded-full transition-colors ${
            repeat
              ? "bg-brand-900 text-white"
              : "bg-sage-100 text-brand-900 hover:bg-sage-50"
          }`}
        >
          <Repeat size={18} />
        </button>

        {/* Close Player */}

        <button
          type="button"
          onClick={stop}
          aria-label="Close audio player"
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-ink-900/60 transition-colors hover:bg-red-50 hover:text-red-600"
        >
          <X size={19} />
        </button>
      </div>

      {/* Audio Error */}

      {error && (
        <p role="status" className="mt-2 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default AudioPlayerBar;
