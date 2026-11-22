import { names } from "../data/names.data.js";

import type { AllahName } from "../types/name.type.js";

interface GetNamesOptions {
  page: number;
  limit: number;
  query?: string;
}

// Normalize search text

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF]/g, "")
    .replace(/\u0640/g, "")
    .trim();
}

// Search names

function filterNames(query: string): AllahName[] {
  const normalizedQuery = normalizeText(query);

  return names.filter((name) => {
    const searchableFields = [name.arabic, name.transliteration, name.meaning];

    return searchableFields.some((field) =>
      normalizeText(field).includes(normalizedQuery),
    );
  });
}

// Get all names with pagination

export function getAllNames(options: GetNamesOptions) {
  const { page, limit, query } = options;

  const filteredNames = query ? filterNames(query) : names;

  const total = filteredNames.length;

  const startIndex = (page - 1) * limit;

  const result = filteredNames.slice(startIndex, startIndex + limit);

  return {
    names: result,

    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

// Get one name

export function getNameById(id: number): AllahName | undefined {
  return names.find((name) => name.id === id);
}

// Search names

export function searchNames(query: string): AllahName[] {
  return filterNames(query);
}

// Get previous and next names

export function getRelatedNames(id: number) {
  const currentIndex = names.findIndex((name) => name.id === id);

  if (currentIndex === -1) {
    return null;
  }

  return {
    current: names[currentIndex],

    previous: names[currentIndex - 1] ?? null,

    next: names[currentIndex + 1] ?? null,
  };
}
