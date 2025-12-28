import { openapi } from "@elysiajs/openapi";
import { asc } from "drizzle-orm";
import { Elysia, StatusMap, status, t } from "elysia";
import { validateTurnstileToken } from "next-turnstile";
import z from "zod";
import { db } from "./db";
import { artsTable } from "./db/schema";

const env = z
	.object({
		TURNSTILE_SECRET_KEY: z.string(),
	})
	.parse(Bun.env);

const app = new Elysia()
	.use(openapi())
	.get("/", () => "Hello Elysia")
	.get(
		"/will-give-you",
		async () =>
			(
				await db
					.select({ uuid: artsTable.uuid })
					.from(artsTable)
					.orderBy(asc(artsTable.publishedAt))
					.limit(1)
			)[0] || { uuid: null },
	)
	.post(
		"/publish",
		async ({ headers, body }) => {
			const turnstileResult = await validateTurnstileToken({
				token: headers["turnstile-token"],
				secretKey: env.TURNSTILE_SECRET_KEY,
			});
			if (!turnstileResult.success)
				return status(StatusMap.Forbidden, turnstileResult.error_codes);

			const inserted = await db
				.insert(artsTable)
				.values({ title: body.title, pixels: body.pixels });
			return inserted;
		},
		{
			headers: t.Object({
				"turnstile-token": t.String(),
			}),
			body: z.object({
				title: z.string().max(7),
				pixels: z
					.object({
						index: z.number().min(0).max(25),
						color: z.string().regex(/#[A-Fa-f0-9]{8}g/),
					})
					.array()
					.max(25),
			}),
		},
	)
	.listen(3000);

console.log(
	`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
