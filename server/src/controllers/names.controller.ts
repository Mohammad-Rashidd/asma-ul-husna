import type { RequestHandler } from "express";

import {
  getAllNames as fetchAllNames,
  getNameById as fetchNameById,
  searchNames as searchNamesService,
  getRelatedNames as fetchRelatedNames,
} from "../services/names.service.js";

// ========================================
// GET ALL NAMES
// ========================================

export const getAllNames: RequestHandler = async (req, res) => {
  const page = req.query.page === undefined ? 1 : Number(req.query.page);

  const limit = req.query.limit === undefined ? 99 : Number(req.query.limit);

  const query = req.query.q;

  if (
    !Number.isSafeInteger(page) ||
    !Number.isSafeInteger(limit) ||
    page < 1 ||
    page > 10000 ||
    limit < 1 ||
    limit > 100
  ) {
    res.status(400).json({
      success: false,
      message: "Invalid pagination parameters.",
    });

    return;
  }

  if (query !== undefined && typeof query !== "string") {
    res.status(400).json({
      success: false,
      message: "Search query must be a string.",
    });

    return;
  }

  if (typeof query === "string" && query.length > 100) {
    res.status(400).json({
      success: false,
      message: "Search query must not exceed 100 characters.",
    });

    return;
  }

  const result = await fetchAllNames({
    page,
    limit,
    query,
  });

  res.status(200).json({
    success: true,
    message: "Names retrieved successfully",
    data: result.names,
    pagination: result.pagination,
  });
};

// ========================================
// GET NAME BY ID
// ========================================

export const getNameById: RequestHandler = async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id < 1 || id > 99) {
    res.status(400).json({
      success: false,
      message: "Invalid name ID.",
    });

    return;
  }

  const name = await fetchNameById(id);

  if (!name) {
    res.status(404).json({
      success: false,
      message: "Name not found.",
    });

    return;
  }

  res.status(200).json({
    success: true,
    message: "Name retrieved successfully",
    data: name,
  });
};

// ========================================
// SEARCH NAMES
// ========================================

export const searchNames: RequestHandler = async (req, res) => {
  const query = req.query.q;

  if (typeof query !== "string" || !query.trim()) {
    res.status(400).json({
      success: false,
      message: "Please provide a valid search query.",
    });

    return;
  }

  if (query.length > 100) {
    res.status(400).json({
      success: false,
      message: "Search query must not exceed 100 characters.",
    });

    return;
  }

  const result = await searchNamesService(query);

  res.status(200).json({
    success: true,
    message: "Search completed successfully",
    data: result,
    count: result.length,
  });
};

// ========================================
// GET PREVIOUS AND NEXT NAMES
// ========================================

export const getRelatedNames: RequestHandler = async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id < 1 || id > 99) {
    res.status(400).json({
      success: false,
      message: "Invalid name ID.",
    });

    return;
  }

  const result = await fetchRelatedNames(id);

  if (!result) {
    res.status(404).json({
      success: false,
      message: "Name not found.",
    });

    return;
  }

  res.status(200).json({
    success: true,
    message: "Related names retrieved successfully",
    data: result,
  });
};
