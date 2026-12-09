import express from "express"
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js"
import taskRoutes from "./modules/task/task.routes.js";

import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";

import { errorMiddleware } from "./middlewares/error.middleware.js";
import { prisma } from "./lib/prisma.js"

const app = express();

app.use(helmet());

app.use(cors());

app.use(express.json({ limit: "1mb" }));



app.use("/api/v1/tasks", taskRoutes);

app.get("/health/live", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is alive"
    });
});
const PORT = env.PORT;
app.get("/health/ready", async (req, res, next) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.status(200).json({
            success: true,
            message: "Application is ready"
        });
    }
    catch (error) {
        next(error);
    }
})

// Handle unknown routes
app.use(notFoundMiddleware);

// Centralized error handling
app.use(errorMiddleware);

export default app;