import "dotenv/config"
import {z} from "zod"

const envSchema = z.object({
    NODE_ENV : z.enum(["development","production","test"]).default("development"),

    PORT : z.coerce.number().int().positive().default(5000),

    DATABASE_HOST : z.string().min(1),

    DATABASE_PORT : z.coerce.number().int().positive().default(3306),

    DATABASE_USER : z.string().min(1),

    DATABASE_PASSWORD : z.string(),

    DATABASE_NAME : z.string().min(1),

});

const result = envSchema.safeParse(process.env);

if(!result.success){
    console.error("Invalid environment variables")
    console.error(result.error.flatten().fieldErrors);
    process.exit(1);
}

export const env = result.data;