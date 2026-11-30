import {
  Pause,
  Play,
  Repeat,
  X,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";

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
    volume,
    playbackRate,
    playbackMode,
    hasPrevious,
    hasNext,
    error,

    toggleName,
    playNext,
    playPrevious,
    seek,
    toggleRepeat,
    setVolume,
    setPlaybackRate,
    stop,
  } = useAudioPlayer();

  if (!currentName) return null;

  const isRepeatActive = repeat && playbackMode === "single";

  const focusClasses =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600";

  return (
    <div
      role="region"
      aria-label="Audio player"
      className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-5xl rounded-2xl border border-brand-900/15 bg-white/95 p-4 shadow-xl backdrop-blur-md dark:bg-[#1b2e26]/95"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {/* PLAYBACK CONTROLS */}

        <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-start">
          {/* Previous */}

          <button
            type="button"
            onClick={() => void playPrevious()}
            disabled={!hasPrevious}
            aria-label="Play previous name"
            className={`flex size-9 items-center justify-center rounded-full text-brand-900 transition-colors hover:bg-sage-100 disabled:cursor-not-allowed disabled:opacity-30 ${focusClasses}`}
          >
            <SkipBack size={19} aria-hidden="true" />
          </button>

          {/* Play / Pause */}

          <button
            type="button"
            onClick={() => void toggleName(currentName)}
            aria-label={isPlaying ? "Pause audio" : "Play audio"}
            aria-pressed={isPlaying}
            className={`flex size-11 items-center justify-center rounded-full bg-brand-900 text-white transition-colors hover:bg-brand-800 ${focusClasses}`}
          >
            {isPlaying ? (
              <Pause size={19} aria-hidden="true" />
            ) : (
              <Play size={19} aria-hidden="true" />
            )}
          </button>

          {/* Next */}

          <button
            type="button"
            onClick={() => void playNext()}
            disabled={!hasNext}
            aria-label="Play next name"
            className={`flex size-9 items-center justify-center rounded-full text-brand-900 transition-colors hover:bg-sage-100 disabled:cursor-not-allowed disabled:opacity-30 ${focusClasses}`}
          >
            <SkipForward size={19} aria-hidden="true" />
          </button>
        </div>

        {/* CURRENT NAME AND PROGRESS */}

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <span
              className="arabic text-2xl text-brand-900"
              dir="rtl"
              lang="ar"
              aria-label={`Arabic name: ${currentName.arabic}`}
            >
              {currentName.arabic}
            </span>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-ink-900">
                {currentName.transliteration}
              </p>

              <p className="text-[10px] font-medium uppercase tracking-wider text-gold-600">
                {playbackMode === "playlist"
                  ? "Full Recitation"
                  : "Individual Pronunciation"}
              </p>
            </div>
          </div>

          {/* Progress */}

          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.1}
            value={duration > 0 ? Math.min(currentTime, duration) : 0}
            disabled={duration === 0}
            onChange={(event) => {
              seek(Number(event.target.value));
            }}
            aria-label="Audio progress"
            aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
            className={`mt-2 w-full cursor-pointer accent-brand-900 disabled:cursor-not-allowed ${focusClasses}`}
          />

          {/* Duration */}

          <div className="flex justify-between text-xs text-ink-900/50">
            <span aria-label={`Elapsed time ${formatTime(currentTime)}`}>
              {formatTime(currentTime)}
            </span>

            <span aria-label={`Total duration ${formatTime(duration)}`}>
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* EXTRA CONTROLS */}

        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
          {/* Repeat */}

          <button
            type="button"
            onClick={toggleRepeat}
            aria-label="Repeat current name"
            aria-pressed={isRepeatActive}
            title="Repeat current name"
            className={`flex size-9 items-center justify-center rounded-full transition-colors ${focusClasses} ${
              isRepeatActive
                ? "bg-brand-900 text-white"
                : "bg-sage-100 text-brand-900 hover:bg-sage-50"
            }`}
          >
            <Repeat size={17} aria-hidden="true" />
          </button>

          {/* Playback Speed */}

          <select
            value={playbackRate}
            onChange={(event) => {
              setPlaybackRate(Number(event.target.value));
            }}
            aria-label="Playback speed"
            title="Playback speed"
            className={`rounded-lg border border-brand-900/15 bg-white px-2 py-2 text-xs font-semibold text-brand-900 outline-none focus:border-gold-600 ${focusClasses}`}
          >
            <option value={0.5}>0.5x</option>
            <option value={0.75}>0.75x</option>
            <option value={1}>1x</option>
            <option value={1.25}>1.25x</option>
            <option value={1.5}>1.5x</option>
            <option value={2}>2x</option>
          </select>

          {/* Volume */}

          <div className="flex items-center gap-2">
            {volume === 0 ? (
              <VolumeX
                size={18}
                aria-hidden="true"
                className="text-brand-900"
              />
            ) : (
              <Volume2
                size={18}
                aria-hidden="true"
                className="text-brand-900"
              />
            )}

            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(event) => {
                setVolume(Number(event.target.value));
              }}
              aria-label="Volume"
              aria-valuetext={`${Math.round(volume * 100)} percent`}
              className={`w-16 cursor-pointer accent-brand-900 ${focusClasses}`}
            />
          </div>

          {/* Close */}

          <button
            type="button"
            onClick={stop}
            aria-label="Close audio player and stop playback"
            title="Stop audio"
            className={`flex size-9 items-center justify-center rounded-full text-ink-900/60 transition-colors hover:bg-red-50 hover:text-red-600 ${focusClasses}`}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* ERROR MESSAGE */}

      {error && (
        <p role="alert" className="mt-2 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default AudioPlayerBar;
