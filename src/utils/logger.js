import winston from "winston";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const logsDir = path.join(__dirname, "../../logs");

// Custom log format
const customFormat = winston.format.combine(
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  winston.format.errors({ stack: true }),
  winston.format.splat(),
  winston.format.json(),
  winston.format.printf(({ timestamp, level, message, ...metadata }) => {
    let log = `${timestamp} [${level.toUpperCase()}]: ${message}`;

    if (Object.keys(metadata).length > 0 && metadata.stack === undefined) {
      log += ` ${JSON.stringify(metadata)}`;
    }

    if (metadata.stack) {
      log += `\n${metadata.stack}`;
    }

    return log;
  }),
);

// Console format with colors
const consoleFormat = winston.format.combine(
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  winston.format.colorize(),
  winston.format.errors({ stack: true }),
  winston.format.splat(),
  winston.format.printf(({ timestamp, level, message, ...metadata }) => {
    let log = `${timestamp} [${level}]: ${message}`;

    if (Object.keys(metadata).length > 0 && metadata.stack === undefined) {
      log += ` ${JSON.stringify(metadata)}`;
    }

    if (metadata.stack) {
      log += `\n${metadata.stack}`;
    }

    return log;
  }),
);

// Create Winston logger
export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || "debug",
  format: customFormat,
  defaultMeta: { service: "perplexity-api" },
  transports: [
    // Console transport
    new winston.transports.Console({
      format: consoleFormat,
    }),

    // Error log file
    new winston.transports.File({
      filename: path.join(logsDir, "error.log"),
      level: "error",
      format: customFormat,
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),

    // Warning log file
    new winston.transports.File({
      filename: path.join(logsDir, "warn.log"),
      level: "warn",
      format: customFormat,
      maxsize: 5242880,
      maxFiles: 5,
    }),

    // Combined log file (all levels)
    new winston.transports.File({
      filename: path.join(logsDir, "combined.log"),
      format: customFormat,
      maxsize: 5242880,
      maxFiles: 5,
    }),
  ],
  exceptionHandlers: [
    new winston.transports.File({
      filename: path.join(logsDir, "exceptions.log"),
    }),
  ],
  rejectionHandlers: [
    new winston.transports.File({
      filename: path.join(logsDir, "rejections.log"),
    }),
  ],
});

export default logger;
