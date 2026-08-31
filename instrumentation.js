export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { db } = await import("@/db");
    const { sql } = await import("drizzle-orm");

    console.log("Starting server...");
    console.log("Environment:", process.env.NODE_ENV);
    console.log("Port:", process.env.PORT || 3000);

    try {
      await db.execute(sql`SELECT 1`);
      console.log("✓ Database connected successfully!");
    } catch (error) {
      console.error("✗ Failed to connect to database:", error.message);
      console.error("Database config:", {
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        database: process.env.DB_NAME,
      });
    }
  }
}
