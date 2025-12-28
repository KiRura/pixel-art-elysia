import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import z from "zod";

const env = z
	.object({
		DATABASE_URL: z.string().startsWith("postgresql://"),
	})
	.parse(Bun.env);

const client = postgres(env.DATABASE_URL);
export const db = drizzle({ client });
