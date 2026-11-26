import { Name } from "../models/name.model.js";

interface GetNamesOptions {
  page: number;
  limit: number;
  query?: string;
}

// --------------------------------------------------
// ESCAPE REGEX SPECIAL CHARACTERS
// --------------------------------------------------

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// --------------------------------------------------
// NORMALIZE ARABIC
// --------------------------------------------------

function normalizeArabic(value: string): string {
  return value
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF]/g, "")
    .replace(/\u0640/g, "");
}

// --------------------------------------------------
// ARABIC DIACRITIC PATTERN
// --------------------------------------------------

const ARABIC_MARKS_PATTERN =
  `[${String.fromCharCode(0x064b)}-${String.fromCharCode(0x065f)}` +
  `${String.fromCharCode(0x0670)}` +
  `${String.fromCharCode(0x06d6)}-${String.fromCharCode(0x06ed)}` +
  `${String.fromCharCode(0x08d3)}-${String.fromCharCode(0x08ff)}]*`;

// --------------------------------------------------
// CREATE SEARCH FILTER
// --------------------------------------------------

function createSearchFilter(query: string) {
  const value = query.trim();

  // English normalization

  const latinPattern = escapeRegex(
    value.normalize("NFD").replace(/\p{M}/gu, ""),
  );

  // Arabic normalization

  const normalizedArabic = normalizeArabic(value);

  // Allow optional Arabic diacritics between letters

  const arabicPattern = Array.from(normalizedArabic)
    .map(escapeRegex)
    .join(ARABIC_MARKS_PATTERN);

  return {
    $or: [
      {
        arabic: {
          $regex: arabicPattern,
        },
      },

      {
        transliteration: {
          $regex: latinPattern,
          $options: "i",
        },
      },

      {
        meaning: {
          $regex: latinPattern,
          $options: "i",
        },
      },
    ],
  };
}

// --------------------------------------------------
// GET ALL NAMES WITH PAGINATION
// --------------------------------------------------

export async function getAllNames(options: GetNamesOptions) {
  const { page, limit, query } = options;

  const filter = query?.trim() ? createSearchFilter(query) : {};

  const skip = (page - 1) * limit;

  const [names, total] = await Promise.all([
    Name.find(filter).sort({ id: 1 }).skip(skip).limit(limit).lean().exec(),

    Name.countDocuments(filter).exec(),
  ]);

  return {
    names,

    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

// --------------------------------------------------
// GET INDIVIDUAL NAME
// --------------------------------------------------

export async function getNameById(id: number) {
  return Name.findOne({ id }).lean().exec();
}

// --------------------------------------------------
// SEARCH NAMES
// --------------------------------------------------

export async function searchNames(query: string) {
  const value = query.trim();

  if (!value) {
    return [];
  }

  return Name.find(createSearchFilter(value)).sort({ id: 1 }).lean().exec();
}

// --------------------------------------------------
// GET PREVIOUS AND NEXT NAMES
// --------------------------------------------------

export async function getRelatedNames(id: number) {
  const [current, previous, next] = await Promise.all([
    Name.findOne({ id }).lean().exec(),

    Name.findOne({
      id: { $lt: id },
    })
      .sort({ id: -1 })
      .lean()
      .exec(),

    Name.findOne({
      id: { $gt: id },
    })
      .sort({ id: 1 })
      .lean()
      .exec(),
  ]);

  if (!current) {
    return null;
  }

  return {
    current,
    previous,
    next,
  };
}
