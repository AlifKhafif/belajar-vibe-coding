import { Elysia, t } from "elysia";
import { db, schema } from "./db";

const port = Number(process.env.PORT) || 3000;

export const app = new Elysia()
  .get("/", () => ({
    status: "ok",
    message: "Server is running with Bun, Elysia, Drizzle & MySQL!",
    timestamp: new Date().toISOString(),
  }))
  .group("/users", (app) =>
    app
      .get("/", async () => {
        try {
          const allUsers = await db.select().from(schema.users);
          return { success: true, data: allUsers };
        } catch (error) {
          return {
            success: false,
            message: "Failed to query database. Ensure MySQL connection is valid.",
            error: error instanceof Error ? error.message : String(error),
          };
        }
      })
      .post(
        "/",
        async ({ body, set }) => {
          try {
            await db.insert(schema.users).values({
              name: body.name,
              email: body.email,
            });
            set.status = 201;
            return { success: true, message: "User created successfully" };
          } catch (error) {
            set.status = 500;
            return {
              success: false,
              message: "Failed to insert user into database",
              error: error instanceof Error ? error.message : String(error),
            };
          }
        },
        {
          body: t.Object({
            name: t.String({ minLength: 1 }),
            email: t.String({ format: "email" }),
          }),
        }
      )
  )
  .listen(port);

console.log(`🚀 Elysia server is running at http://${app.server?.hostname}:${app.server?.port}`);
