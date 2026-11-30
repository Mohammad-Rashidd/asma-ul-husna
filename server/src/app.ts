import express from "express";

import cors from "cors";

import helmet from "helmet";

import morgan from "morgan";

import { rateLimit } from "express-rate-limit";

import healthRoutes from "./routes/health.routes.js";

import { notFoundHandler } from "./middleware/not-found.middleware.js";

import { errorHandler } from "./middleware/error.middleware.js";

import namesRoutes from "./routes/names.routes.js";

const app = express();

// ========================================
// BASIC SECURITY
// ========================================
app.set("trust proxy", 1);

app.disable("x-powered-by");

app.use(helmet());

// ========================================
// CORS CONFIGURATION
// ========================================

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: false,
  }),
);

// ========================================
// RATE LIMITING
// ========================================

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  limit: 100,

  standardHeaders: true,

  legacyHeaders: false,

  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);

// ========================================
// REQUEST BODY PARSING
// ========================================

app.use(express.json({ limit: "1mb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "1mb",
  }),
);

// ========================================
// HTTP LOGGING
// ========================================

if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// ========================================
// ROOT ENDPOINT
// ========================================

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Asma ul Husna API is running",
  });
});

// ========================================
// API ROUTES
// ========================================

app.use("/api/v1/health", healthRoutes);

app.use("/api/v1/names", namesRoutes);

// ========================================
// ERROR HANDLING
// ========================================

app.use(notFoundHandler);

app.use(errorHandler);

export default app;
