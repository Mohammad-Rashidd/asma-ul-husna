import "dotenv/config";

import app from "./app.js";

const PORT = Number(process.env.PORT) || 5000;

const server = app.listen(PORT, () => {
  console.log(`
  ====================================

      ASMA UL HUSNA API SERVER

  ====================================

      Environment: ${process.env.NODE_ENV}

      Port: ${PORT}

      URL: http://localhost:${PORT}

  ====================================
  `);
});

// Handle unexpected application errors

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection:", reason);

  server.close(() => {
    process.exit(1);
  });
});
