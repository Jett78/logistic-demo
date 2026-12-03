CREATE TYPE "public"."coverage_area_type" AS ENUM('DOMESTIC', 'INTERNATIONAL');--> statement-breakpoint
CREATE TYPE "public"."quote_request_status" AS ENUM('NEW', 'QUOTED', 'CONFIRMED', 'PICKED_UP', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED');--> statement-breakpoint
CREATE TYPE "public"."quote_request_type" AS ENUM('DOMESTIC', 'INTERNATIONAL');--> statement-breakpoint
CREATE TYPE "public"."route_mode" AS ENUM('ROAD', 'AIR', 'SEA', 'COURIER', 'MULTIMODAL');--> statement-breakpoint
CREATE TYPE "public"."route_status" AS ENUM('draft', 'active', 'expired', 'closed');--> statement-breakpoint
CREATE TABLE "coverage_areas" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255) NOT NULL,
	"slug" varchar(500) NOT NULL,
	"type" "coverage_area_type" DEFAULT 'DOMESTIC' NOT NULL,
	"region" varchar(255),
	"image_key" varchar(500),
	"transit_time" varchar(255),
	"delivery_days" integer,
	"cod_available" boolean DEFAULT false NOT NULL,
	"description" text,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "coverage_areas_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "logistics_categories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255) NOT NULL,
	"slug" varchar(500) NOT NULL,
	"description" text,
	"icon" varchar(100),
	"image_key" varchar(500),
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "logistics_categories_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "quote_request_status_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"quote_request_id" uuid NOT NULL,
	"status" "quote_request_status" NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "quote_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tracking_code" varchar(50),
	"type" "quote_request_type" DEFAULT 'DOMESTIC' NOT NULL,
	"origin" varchar(255) NOT NULL,
	"destination" varchar(255) NOT NULL,
	"origin_coverage_id" uuid,
	"destination_coverage_id" uuid,
	"category_id" uuid,
	"route_id" uuid,
	"cargo_type" varchar(255),
	"weight_kg" numeric(10, 2),
	"dimensions" varchar(255),
	"pieces" integer,
	"ready_date" date,
	"cod_amount" numeric(12, 2),
	"incoterm" varchar(50),
	"cargo_value" numeric(14, 2),
	"cargo_currency" varchar(10) DEFAULT 'NPR' NOT NULL,
	"customs_help_needed" boolean DEFAULT false NOT NULL,
	"sender_name" varchar(255) NOT NULL,
	"sender_phone" varchar(50) NOT NULL,
	"sender_email" varchar(255),
	"sender_company" varchar(255),
	"pickup_address" text,
	"delivery_address" text,
	"notes" text,
	"status" "quote_request_status" DEFAULT 'NEW' NOT NULL,
	"admin_notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "quote_requests_tracking_code_unique" UNIQUE("tracking_code")
);
--> statement-breakpoint
CREATE TABLE "routes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" varchar(500) NOT NULL,
	"slug" varchar(500) NOT NULL,
	"origin_id" uuid NOT NULL,
	"destination_id" uuid NOT NULL,
	"category_id" uuid,
	"mode" "route_mode" DEFAULT 'ROAD' NOT NULL,
	"transit_time" varchar(255),
	"starting_price_per_kg" numeric(12, 2),
	"min_charge" numeric(12, 2),
	"currency" varchar(10) DEFAULT 'NPR' NOT NULL,
	"cod_available" boolean DEFAULT false NOT NULL,
	"description" text,
	"included_services" text[],
	"featured" boolean DEFAULT false NOT NULL,
	"status" "route_status" DEFAULT 'draft' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "routes_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "quote_request_status_history" ADD CONSTRAINT "quote_request_status_history_quote_request_id_quote_requests_id_fk" FOREIGN KEY ("quote_request_id") REFERENCES "public"."quote_requests"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quote_requests" ADD CONSTRAINT "quote_requests_origin_coverage_id_coverage_areas_id_fk" FOREIGN KEY ("origin_coverage_id") REFERENCES "public"."coverage_areas"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quote_requests" ADD CONSTRAINT "quote_requests_destination_coverage_id_coverage_areas_id_fk" FOREIGN KEY ("destination_coverage_id") REFERENCES "public"."coverage_areas"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quote_requests" ADD CONSTRAINT "quote_requests_category_id_logistics_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."logistics_categories"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "quote_requests" ADD CONSTRAINT "quote_requests_route_id_routes_id_fk" FOREIGN KEY ("route_id") REFERENCES "public"."routes"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "routes" ADD CONSTRAINT "routes_origin_id_coverage_areas_id_fk" FOREIGN KEY ("origin_id") REFERENCES "public"."coverage_areas"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "routes" ADD CONSTRAINT "routes_destination_id_coverage_areas_id_fk" FOREIGN KEY ("destination_id") REFERENCES "public"."coverage_areas"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "routes" ADD CONSTRAINT "routes_category_id_logistics_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."logistics_categories"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "coverage_areas_slug_idx" ON "coverage_areas" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "coverage_areas_type_idx" ON "coverage_areas" USING btree ("type");--> statement-breakpoint
CREATE INDEX "coverage_areas_sort_order_idx" ON "coverage_areas" USING btree ("sort_order");--> statement-breakpoint
CREATE INDEX "logistics_categories_slug_idx" ON "logistics_categories" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "logistics_categories_sort_order_idx" ON "logistics_categories" USING btree ("sort_order");--> statement-breakpoint
CREATE INDEX "quote_request_status_history_request_idx" ON "quote_request_status_history" USING btree ("quote_request_id");--> statement-breakpoint
CREATE INDEX "quote_requests_tracking_code_idx" ON "quote_requests" USING btree ("tracking_code");--> statement-breakpoint
CREATE INDEX "quote_requests_status_idx" ON "quote_requests" USING btree ("status");--> statement-breakpoint
CREATE INDEX "quote_requests_type_idx" ON "quote_requests" USING btree ("type");--> statement-breakpoint
CREATE INDEX "quote_requests_category_idx" ON "quote_requests" USING btree ("category_id");--> statement-breakpoint
CREATE INDEX "quote_requests_route_idx" ON "quote_requests" USING btree ("route_id");--> statement-breakpoint
CREATE INDEX "routes_slug_idx" ON "routes" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "routes_origin_idx" ON "routes" USING btree ("origin_id");--> statement-breakpoint
CREATE INDEX "routes_destination_idx" ON "routes" USING btree ("destination_id");--> statement-breakpoint
CREATE INDEX "routes_category_idx" ON "routes" USING btree ("category_id");--> statement-breakpoint
CREATE INDEX "routes_status_idx" ON "routes" USING btree ("status");--> statement-breakpoint
CREATE INDEX "routes_featured_idx" ON "routes" USING btree ("featured");