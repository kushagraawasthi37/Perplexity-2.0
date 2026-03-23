# Error Handler & Logger Guide

This guide explains how to use the custom error handling and logging system in your application.

## Components

### 1. Logger (`src/utils/logger.js`)

The logger provides structured logging with different levels and file output.

**Usage:**

```javascript
import { logger } from "../utils/logger.js";

// Log errors
logger.error("User not found", { userId: 123 });

// Log warnings
logger.warn("High memory usage", { memory: "80%" });

// Log info
logger.info("User logged in", { username: "john_doe" });

// Log debug (development only)
logger.debug("Query executed", { query: "SELECT * FROM users" });
```

**Log Files:**

- Logs are saved in the `/logs` directory
- Each level has its own file: `error.log`, `warn.log`, `info.log`, `debug.log`
- Format: `[ISO_TIMESTAMP] [LEVEL] message | {json_data}`

---

### 2. API Error Classes (`src/utils/ApiError.js`)

Custom error classes for different HTTP scenarios.

**Available Error Types:**

```javascript
import {
  ApiError,
  ValidationError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  ServerError,
} from "../utils/ApiError.js";

// Validation error (400)
throw new ValidationError("Email is invalid", { field: "email" });

// Unauthorized error (401)
throw new UnauthorizedError("Invalid credentials");

// Forbidden error (403)
throw new ForbiddenError("You don't have permission");

// Not found error (404)
throw new NotFoundError("User not found", { userId: 123 });

// Server error (500)
throw new ServerError("Database connection failed");

// Generic error
throw new ApiError("Custom message", 418, { details: "I'm a teapot" });
```

**Error Response Format:**

```json
{
  "success": false,
  "error": {
    "message": "Validation error",
    "statusCode": 400,
    "details": { "field": "email" },
    "timestamp": "2026-03-23T10:30:45.123Z"
  }
}
```

---

### 3. Error Handler Middleware (`src/middleware/errorHandler.js`)

Centralized error handling and async error catching.

**Features:**

- Handles custom `ApiError` exceptions
- Catches and formats Mongoose validation errors
- Handles JWT authentication errors
- Catches duplicate key errors (MongoDB)
- Logs all errors with context

**Using `catchAsync` Wrapper:**

```javascript
import { Router } from "express";
import { catchAsync } from "../middleware/errorHandler.js";
import { ValidationError } from "../utils/ApiError.js";

const router = Router();

// Wrap async route handlers to automatically catch errors
router.get(
  "/users/:id",
  catchAsync(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (!user) {
      throw new NotFoundError("User not found");
    }

    res.json({ success: true, data: user });
  }),
);

router.post(
  "/users",
  catchAsync(async (req, res) => {
    const { email, name } = req.body;

    if (!email) {
      throw new ValidationError("Email is required");
    }

    const user = await User.create({ email, name });
    res.status(201).json({ success: true, data: user });
  }),
);

export default router;
```

---

### 4. Request Logger Middleware (`src/middleware/requestLogger.js`)

Automatically logs all HTTP requests with response time and status.

**Logged Information:**

- HTTP method and path
- Response status code
- Response time in milliseconds
- Client IP address

**Log Example:**

```
[2026-03-23T10:30:45.123Z] [INFO] GET /api/users | { statusCode: 200, duration: '42ms', ip: '127.0.0.1' }
```

---

## Integration in Routes

Here's a complete example route integration:

```javascript
import { Router } from "express";
import { catchAsync } from "../middleware/errorHandler.js";
import { ValidationError, NotFoundError } from "../utils/ApiError.js";
import { logger } from "../utils/logger.js";

const router = Router();

// GET example with error handling
router.get(
  "/users/:id",
  catchAsync(async (req, res) => {
    const { id } = req.params;

    if (!id) {
      throw new ValidationError("ID is required");
    }

    logger.debug("Fetching user", { userId: id });

    const user = await User.findById(id);

    if (!user) {
      throw new NotFoundError("User not found", { userId: id });
    }

    logger.info("User retrieved successfully", { userId: id });

    res.json({ success: true, data: user });
  }),
);

// POST example with validation
router.post(
  "/users",
  catchAsync(async (req, res) => {
    const { email, name } = req.body;

    // Validate input
    if (!email || !name) {
      throw new ValidationError("Email and name are required", {
        fields: { email: !email, name: !name },
      });
    }

    logger.info("Creating new user", { email, name });

    const user = await User.create({ email, name });

    res.status(201).json({ success: true, data: user });
  }),
);

export default router;
```

---

## Configuration

The logger and error handler are already integrated in:

- `src/app.js` - Middleware setup
- `src/middleware/errorHandler.js` - Error handling
- `src/middleware/requestLogger.js` - Request logging

**To use custom error handling in your routes:**

1. Import necessary error classes and `catchAsync`
2. Wrap async route handlers with `catchAsync()`
3. Throw custom errors instead of using `next(err)`
4. Use logger for informational messages

---

## Best Practices

- ✅ Always wrap async route handlers with `catchAsync()`
- ✅ Use specific error classes (ValidationError, NotFoundError, etc.)
- ✅ Pass relevant context as the second parameter to logger methods
- ✅ Log decisions (authentication, authorization, validation failures)
- ✅ Don't log sensitive data (passwords, tokens, credit cards)
- ✅ Use `logger.debug()` for development-only information
- ❌ Don't use `console.log()` directly in routes
- ❌ Don't catch errors without re-throwing them
- ❌ Don't log stack traces in production logs

---

## Log Files Location

Logs are automatically created in the `/logs` directory:

```
/logs/
  ├── error.log   (All errors)
  ├── warn.log    (Warnings)
  ├── info.log    (Info messages)
  └── debug.log   (Debug messages)
```

Check these files for monitoring and debugging.
