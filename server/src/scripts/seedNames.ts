import "dotenv/config";

import mongoose from "mongoose";

import { connectDB } from "../config/db.js";

import { Name } from "../models/name.model.js";

import { names } from "../data/names.data.js";

async function seedNames() {
  try {
    // Validate dataset before inserting

    if (names.length !== 99) {
      throw new Error(`Expected 99 names, received ${names.length}.`);
    }

    const uniqueIds = new Set(names.map((name) => name.id));

    if (uniqueIds.size !== 99) {
      throw new Error("Duplicate name IDs found in dataset.");
    }

    // Ensure IDs are exactly 1 through 99

    const hasAllIds = Array.from({ length: 99 }, (_, index) => index + 1).every(
      (id) => uniqueIds.has(id),
    );

    if (!hasAllIds) {
      throw new Error("Dataset must contain IDs from 1 to 99.");
    }

    // Connect to MongoDB

    await connectDB();

    console.log("Starting database seeding...");

    // Create bulk operations

    const operations = names.map((name) => ({
      updateOne: {
        filter: {
          id: name.id,
        },

        update: {
          $set: name,
        },

        upsert: true,
      },
    }));

    // Insert or update records

    await Name.bulkWrite(operations);

    // Verify inserted records

    const totalNames = await Name.countDocuments();

    console.log("--------------------------------");

    console.log("Database seeding completed.");

    console.log(`Names processed: ${names.length}`);

    console.log(`Total database records: ${totalNames}`);

    console.log("--------------------------------");
  } catch (error) {
    console.error("Seeding failed:", error);

    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();

    console.log("MongoDB connection closed.");
  }
}

void seedNames();
