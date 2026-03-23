import { logger } from "../utils/logger.js";

export const requestLogger = (req, res, next) => {
  const start = Date.now();

  // Log on response finish
  res.on("finish", () => {
    const duration = Date.now() - start;
    const status = res.statusCode;
    const method = req.method;
    const path = req.path;
    const ip = req.ip;
    const userAgent = req.get("user-agent");

    // Determine log level based on status code
    let logLevel = "info";
    if (status >= 500) {
      logLevel = "error";
    } else if (status >= 400) {
      logLevel = "warn";
    }

    logger[logLevel](`${method} ${path}`, {
      statusCode: status,
      duration: `${duration}ms`,
      ip,
      userAgent,
    });
  });

  next();
};
