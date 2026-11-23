import "dotenv/config";

import app from "./app.js";

import { connectDB } from "./config/db.js";

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    // Connect to MongoDB first

    await connectDB();

    // Start Express only after successful connection

    const server = app.listen(PORT, () => {
      console.log(`
      ====================================

          ASMA UL HUSNA API SERVER

      ====================================

          Environment: ${process.env.NODE_ENV}

          Port: ${PORT}

          URL: http://localhost:${PORT}

          Database: Connected

      ====================================
      `);
    });

    // Graceful shutdown

    const shutdown = (signal: string) => {
      console.log(`${signal} received. Closing server...`);

      server.close(() => {
        void (async () => {
          await (await import("mongoose")).default.disconnect();

          console.log("MongoDB disconnected.");

          process.exit(0);
        })();
      });
    };

    process.once("SIGINT", () => shutdown("SIGINT"));

    process.once("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("Server startup failed:", error);

    process.exit(1);
  }
}

void startServer();
