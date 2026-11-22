import express from "express";

import cors from "cors";

import helmet from "helmet";

import morgan from "morgan";

import healthRoutes from "./routes/health.routes.js";

import { notFoundHandler } from "./middleware/not-found.middleware.js";

import { errorHandler } from "./middleware/error.middleware.js";

import namesRoutes from "./routes/names.routes.js";

const app = express();

// Security

app.disable("x-powered-by");

app.use(helmet());

// CORS

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  }),
);

// Body parsing

app.use(express.json({ limit: "1mb" }));

app.use(express.urlencoded({ extended: true, limit: "1mb" }));

// HTTP logging

if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// Root endpoint

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Asma ul Husna API is running",
  });
});

// API routes

app.use("/api/v1/health", healthRoutes);

app.use("/api/v1/names", namesRoutes);

// Error handling

app.use(notFoundHandler);

app.use(errorHandler);

export default app;
