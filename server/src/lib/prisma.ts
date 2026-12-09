import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client.js";

import {env} from "../config/env.js"


const adapter = new PrismaMariaDb({
  host: env.DATABASE_HOST!,
  port: Number(env.DATABASE_PORT ?? 3306),
  user: env.DATABASE_USER!,
  password: env.DATABASE_PASSWORD!,
  database: env.DATABASE_NAME!,
  connectionLimit: 10,
  allowPublicKeyRetrieval: true,
});


export const prisma = new PrismaClient({
    adapter
})

