CREATE TABLE "arts_table" (
	"uuid" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"pixels" json NOT NULL,
	"published_at" timestamp DEFAULT now() NOT NULL
);
