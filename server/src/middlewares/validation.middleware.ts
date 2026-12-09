import { Request, Response, NextFunction } from "express"
import { z } from "zod"


type RequestSource = "body" | "params" | "query";

export function validateMiddleware(schema: z.ZodType, source: RequestSource = "body") {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse(req[source]);
        if (!result.success) {
            return next(result.error);
        }

        res.locals[`validated${source}`] = result.data;

        next();
    }
}