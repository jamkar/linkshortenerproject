CREATE TABLE "shortened_links" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" varchar(255) NOT NULL,
	"short_code" varchar(32) NOT NULL,
	"url" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "shortened_links_short_code_unique" UNIQUE("short_code")
);
--> statement-breakpoint
CREATE INDEX "shortened_links_user_id_idx" ON "shortened_links" USING btree ("user_id");