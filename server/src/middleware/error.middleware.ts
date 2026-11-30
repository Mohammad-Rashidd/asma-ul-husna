import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  console.error(error);

  const rawStatusCode =
    typeof error?.statusCode === "number"
      ? error.statusCode
      : typeof error?.status === "number"
        ? error.status
        : 500;

  const statusCode =
    Number.isInteger(rawStatusCode) &&
    rawStatusCode >= 400 &&
    rawStatusCode <= 599
      ? rawStatusCode
      : 500;

  const isProduction = process.env.NODE_ENV === "production";

  const message =
    isProduction && statusCode >= 500
      ? "Internal server error"
      : error instanceof Error
        ? error.message
        : "Internal server error";

  res.status(statusCode).json({
    success: false,
    message,
  });
};
