import { Router } from "express";
import { asyncHandler } from "../middleware/errorHandler.js";
import { ValidationError, NotFoundError } from "../utils/ApiError.js";
import { logger } from "../utils/logger.js";

const router = Router();

// Example: GET with proper error handling
router.get(
  "/example/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!id) {
      throw new ValidationError("ID is required", { field: "id" });
    }

    // Example: Simulating a not found error
    if (id === "0") {
      throw new NotFoundError("Example item not found");
    }

    logger.debug("Fetching example item", { id });

    res.status(200).json({
      success: true,
      data: { id, message: "Example data" },
    });
  }),
);

// Example: POST with validation
router.post(
  "/example",
  asyncHandler(async (req, res) => {
    const { name, email } = req.body;

    // Validation example
    if (!name || !email) {
      throw new ValidationError("Name and email are required", {
        fields: ["name", "email"],
      });
    }

    logger.info("Creating new example", { name, email });

    res.status(201).json({
      success: true,
      data: { id: 1, name, email },
    });
  }),
);

export default router;
