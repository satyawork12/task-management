import type { ErrorRequestHandler } from "express";

export const errorMiddleware: ErrorRequestHandler = (
    err,
    req,
    res,
    next
) => {
    if (res.headersSent) {
        return next(err);
    }
    console.error(err);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    })
}