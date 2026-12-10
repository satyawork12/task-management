import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { Prisma } from "../generated/prisma/client.js";

export const errorMiddleware: ErrorRequestHandler = (
    err,
    req,
    res,
    next
) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof ZodError) {
        const flattened = err.flatten();
        return res.status(400).json({
            success: false,
            message: flattened.formErrors[0] ?? "Validation failed",
            errors: flattened.fieldErrors,
        });
    }

    if (err instanceof SyntaxError && "body" in err) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON payload",
        });
    }

    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
        return res.status(404).json({
            success: false,
            message: "Resource not found",
        });
    }

    console.error(err);

    res.status(500).json({
        success: false,
        message: "Internal server error",
    });
};