import "dotenv/config";

import mongoose from "mongoose";

import app from "./app.js";

import { connectDB } from "./config/db.js";

const PORT = Number(process.env.PORT) || 5000;

async function startServer(): Promise<void> {
  try {
    // Connect to MongoDB before starting Express.
    await connectDB();

    // Listen on all network interfaces.
    const server = app.listen(PORT, "0.0.0.0", () => {
      console.log("------------------------------------");
      console.log("       ASMA UL HUSNA API SERVER");
      console.log("------------------------------------");
      console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
      console.log(`Port: ${PORT}`);
      console.log(`Host: 0.0.0.0`);
      console.log(`Database: ${mongoose.connection.name}`);
      console.log("------------------------------------");
    });

    // Graceful shutdown.
    const shutdown = (signal: string): void => {
      console.log(`${signal} received. Closing server...`);

      server.close(() => {
        void mongoose.disconnect().then(() => {
          console.log("MongoDB disconnected.");
          console.log("Server shutdown completed.");

          process.exit(0);
        });
      });
    };

    process.once("SIGINT", () => shutdown("SIGINT"));
    process.once("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("Server startup failed:", error);

    await mongoose.disconnect();

    process.exit(1);
  }
}

void startServer();
