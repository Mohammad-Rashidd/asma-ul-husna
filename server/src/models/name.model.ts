import { Schema, model } from "mongoose";

import type { AllahName } from "../types/name.type.js";

const nameSchema = new Schema<AllahName>(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
      min: 1,
      max: 99,
    },

    arabic: {
      type: String,
      required: true,
      trim: true,
    },

    transliteration: {
      type: String,
      required: true,
      trim: true,
    },

    meaning: {
      type: String,
      required: true,
      trim: true,
    },

    audioUrl: {
      type: String,
      required: false,
      trim: true,
    },

    description: {
      type: String,
      required: false,
      trim: true,
    },
  },

  {
    timestamps: true,

    versionKey: false,

    collection: "names",
  },
);

export const Name = model<AllahName>("Name", nameSchema);
