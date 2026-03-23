import app from "./src/app.js";
import { connectDB } from "./src/database/database.js";
import { config } from "./src/config/config.js";
import { logger } from "./src/utils/logger.js";

const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();
    logger.info("Database connection established");

    // Start Express server
    app.listen(config.port, () => {
      logger.info(`Server running on http://localhost:${config.port}`, {
        port: config.port,
        environment: config.nodeEnv,
      });
    });
  } catch (error) {
    logger.error("Failed to start server", {
      message: error.message,
      stack: error.stack,
    });
    process.exit(1);
  }
};

startServer();
