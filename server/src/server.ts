import app from "./app.js"
import { env } from "./config/env.js";
import { prisma } from "./lib/prisma.js"

async function startServer() {
    try {
        await prisma.$connect();
        console.log("Database connected successfully");

        // Test an actual database query
        const result = await prisma.$queryRaw`SELECT 1`;
        console.log("Database query successful:", result);

        const server = app.listen(env.PORT, () => {
            console.log(`Server running on port ${env.PORT}`);
        });

    } catch (error) {
        console.error("Database startup failed:");
        console.dir(error, { depth: null });

        await prisma.$disconnect();
        process.exit(1);
    }
}
startServer();