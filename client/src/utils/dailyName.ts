import type { AllahName } from "../features/names/types/name";

const DAILY_TIME_ZONE = "Asia/Kolkata";

const START_DATE = Date.UTC(2026, 0, 1);

const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

// Get date according to India timezone

function getIndiaDate(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: DAILY_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const getPart = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value);

  return {
    year: getPart("year"),
    month: getPart("month"),
    day: getPart("day"),
  };
}

// Get daily name

export function getDailyName(
  allNames: AllahName[],
  date: Date = new Date(),
): AllahName | null {
  if (allNames.length === 0) {
    return null;
  }

  // Always maintain correct numerical order

  const sortedNames = [...allNames].sort((a, b) => a.id - b.id);

  const { year, month, day } = getIndiaDate(date);

  // Calculate current calendar day

  const currentDate = Date.UTC(year, month - 1, day);

  const daysPassed = Math.floor(
    (currentDate - START_DATE) / MILLISECONDS_PER_DAY,
  );

  // Rotate through all available names

  const index =
    ((daysPassed % sortedNames.length) + sortedNames.length) %
    sortedNames.length;

  return sortedNames[index];
}

// Format date for display

export function formatDailyDate(date: Date = new Date()) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: DAILY_TIME_ZONE,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
