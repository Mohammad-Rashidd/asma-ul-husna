import { Router } from "express";

import {
  getAllNames,
  getNameById,
  searchNames,
  getRelatedNames,
} from "../controllers/names.controller.js";

const router = Router();

// GET /api/v1/names

router.get("/", getAllNames);

// GET /api/v1/names/search?q=rahman

router.get("/search", searchNames);

// GET /api/v1/names/:id/related

router.get("/:id/related", getRelatedNames);

// GET /api/v1/names/:id

router.get("/:id", getNameById);

export default router;
