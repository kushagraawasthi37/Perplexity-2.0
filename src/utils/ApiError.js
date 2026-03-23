export class ApiError extends Error {
  constructor(message, statusCode = 500, details = null) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.timestamp = new Date().toISOString();
    this.name = this.constructor.name;

    Error.captureStackTrace(this, this.constructor);
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      statusCode: this.statusCode,
      details: this.details,
      timestamp: this.timestamp,
    };
  }
}

export class ValidationError extends ApiError {
  constructor(message, details = null) {
    super(message, 400, details);
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message = "Unauthorized access", details = null) {
    super(message, 401, details);
  }
}

export class ForbiddenError extends ApiError {
  constructor(message = "Access forbidden", details = null) {
    super(message, 403, details);
  }
}

export class NotFoundError extends ApiError {
  constructor(message = "Resource not found", details = null) {
    super(message, 404, details);
  }
}

export class ServerError extends ApiError {
  constructor(message = "Internal server error", details = null) {
    super(message, 500, details);
  }
}
