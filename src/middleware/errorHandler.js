import { logger } from "../utils/logger.js";
import { ApiError } from "../utils/ApiError.js";

export const errorHandler = (err, req, res, next) => {
  // Log the error
  logger.error(`${req.method} ${req.path}`, {
    message: err.message,
    statusCode: err.statusCode || 500,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });

  // Handle custom ApiError
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      error: {
        message: err.message,
        statusCode: err.statusCode,
        details: err.details,
        timestamp: err.timestamp,
      },
    });
  }

  // Handle Mongoose validation errors
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      error: {
        message: "Validation error",
        statusCode: 400,
        details: Object.values(err.errors).map((e) => e.message),
        timestamp: new Date().toISOString(),
      },
    });
  }

  // Handle Mongoose duplicate key errors
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(409).json({
      success: false,
      error: {
        message: `${field} already exists`,
        statusCode: 409,
        details: null,
        timestamp: new Date().toISOString(),
      },
    });
  }

  // Handle JWT errors
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({
      success: false,
      error: {
        message: "Invalid token",
        statusCode: 401,
        details: null,
        timestamp: new Date().toISOString(),
      },
    });
  }

  if (err.name === "TokenExpiredError") {
    return res.status(401).json({
      success: false,
      error: {
        message: "Token expired",
        statusCode: 401,
        details: null,
        timestamp: new Date().toISOString(),
      },
    });
  }

  // Default error response
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal server error";

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      statusCode,
      details: null,
      timestamp: new Date().toISOString(),
    },
  });
};

// Wrapper to catch async errors in route handlers
export const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// Alias for backwards compatibility
export const catchAsync = asyncHandler;
