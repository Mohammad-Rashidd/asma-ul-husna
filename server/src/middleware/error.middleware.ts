import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  console.error(error);

  const statusCode =
    typeof error?.statusCode === "number" ? error.statusCode : 500;

  const message =
    error instanceof Error ? error.message : "Internal server error";

  res.status(statusCode).json({
    success: false,

    message:
      process.env.NODE_ENV === "production" && statusCode === 500
        ? "Internal server error"
        : message,
  });
};
