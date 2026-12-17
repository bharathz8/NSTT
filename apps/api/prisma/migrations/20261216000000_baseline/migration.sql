-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "EnquiryType" AS ENUM ('GENERAL', 'CORPORATE');

-- CreateEnum
CREATE TYPE "ServiceType" AS ENUM ('LOCAL_TRAVEL', 'OUTSTATION_TRAVEL', 'AIRPORT_TRANSFER', 'CORPORATE_TRANSPORTATION', 'GROUP_TRAVEL');

-- CreateEnum
CREATE TYPE "VehicleCategory" AS ENUM ('SEDAN', 'SUV', 'INNOVA_CRYSTA', 'TEMPO_TRAVELLER', 'MINI_BUS', 'BUS');

-- CreateEnum
CREATE TYPE "LeadStatus" AS ENUM ('NEW', 'CONTACTED', 'QUOTATION_SENT', 'NEGOTIATION', 'CONVERTED_WON', 'CLOSED_LOST');

-- CreateTable
CREATE TABLE "admin_users" (
    "id" UUID NOT NULL,
    "email" VARCHAR(160) NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,
    "display_name" VARCHAR(120) NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "admin_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "admin_sessions" (
    "id" UUID NOT NULL,
    "admin_user_id" UUID NOT NULL,
    "token_hash" VARCHAR(128) NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "revoked_at" TIMESTAMP(3),

    CONSTRAINT "admin_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "enquiries" (
    "id" UUID NOT NULL,
    "reference_number" VARCHAR(32) NOT NULL,
    "enquiry_type" "EnquiryType" NOT NULL,
    "full_name" VARCHAR(120) NOT NULL,
    "phone" VARCHAR(24) NOT NULL,
    "email" VARCHAR(160),
    "service_type" "ServiceType" NOT NULL,
    "travel_date" TIMESTAMP(3),
    "pickup_location" VARCHAR(200),
    "destination" VARCHAR(200),
    "passenger_count" INTEGER,
    "vehicle_type" "VehicleCategory",
    "message" TEXT,
    "status" "LeadStatus" NOT NULL DEFAULT 'NEW',
    "privacy_consent_at" TIMESTAMP(3) NOT NULL,
    "privacy_policy_version" VARCHAR(40) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "archived_at" TIMESTAMP(3),
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "enquiries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "corporate_enquiry_details" (
    "id" UUID NOT NULL,
    "enquiry_id" UUID NOT NULL,
    "company_name" VARCHAR(160) NOT NULL,
    "location" VARCHAR(200) NOT NULL,
    "vehicle_count" INTEGER,
    "vehicle_type" "VehicleCategory",
    "required_duration" VARCHAR(120),

    CONSTRAINT "corporate_enquiry_details_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "follow_up_notes" (
    "id" UUID NOT NULL,
    "enquiry_id" UUID NOT NULL,
    "admin_user_id" UUID NOT NULL,
    "content" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "follow_up_notes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "lead_status_history" (
    "id" UUID NOT NULL,
    "enquiry_id" UUID NOT NULL,
    "previous_status" "LeadStatus",
    "new_status" "LeadStatus" NOT NULL,
    "changed_by" UUID,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "lead_status_history_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "admin_users_email_key" ON "admin_users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "admin_sessions_token_hash_key" ON "admin_sessions"("token_hash");

-- CreateIndex
CREATE INDEX "admin_sessions_admin_user_id_idx" ON "admin_sessions"("admin_user_id");

-- CreateIndex
CREATE INDEX "admin_sessions_expires_at_idx" ON "admin_sessions"("expires_at");

-- CreateIndex
CREATE UNIQUE INDEX "enquiries_reference_number_key" ON "enquiries"("reference_number");

-- CreateIndex
CREATE INDEX "enquiries_status_created_at_idx" ON "enquiries"("status", "created_at");

-- CreateIndex
CREATE INDEX "enquiries_service_type_created_at_idx" ON "enquiries"("service_type", "created_at");

-- CreateIndex
CREATE INDEX "enquiries_archived_at_deleted_at_created_at_idx" ON "enquiries"("archived_at", "deleted_at", "created_at");

-- CreateIndex
CREATE INDEX "enquiries_phone_idx" ON "enquiries"("phone");

-- CreateIndex
CREATE INDEX "enquiries_email_idx" ON "enquiries"("email");

-- CreateIndex
CREATE UNIQUE INDEX "corporate_enquiry_details_enquiry_id_key" ON "corporate_enquiry_details"("enquiry_id");

-- CreateIndex
CREATE INDEX "corporate_enquiry_details_company_name_idx" ON "corporate_enquiry_details"("company_name");

-- CreateIndex
CREATE INDEX "follow_up_notes_enquiry_id_created_at_idx" ON "follow_up_notes"("enquiry_id", "created_at");

-- CreateIndex
CREATE INDEX "lead_status_history_enquiry_id_created_at_idx" ON "lead_status_history"("enquiry_id", "created_at");

-- AddForeignKey
ALTER TABLE "admin_sessions" ADD CONSTRAINT "admin_sessions_admin_user_id_fkey" FOREIGN KEY ("admin_user_id") REFERENCES "admin_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "corporate_enquiry_details" ADD CONSTRAINT "corporate_enquiry_details_enquiry_id_fkey" FOREIGN KEY ("enquiry_id") REFERENCES "enquiries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "follow_up_notes" ADD CONSTRAINT "follow_up_notes_enquiry_id_fkey" FOREIGN KEY ("enquiry_id") REFERENCES "enquiries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "follow_up_notes" ADD CONSTRAINT "follow_up_notes_admin_user_id_fkey" FOREIGN KEY ("admin_user_id") REFERENCES "admin_users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lead_status_history" ADD CONSTRAINT "lead_status_history_enquiry_id_fkey" FOREIGN KEY ("enquiry_id") REFERENCES "enquiries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lead_status_history" ADD CONSTRAINT "lead_status_history_changed_by_fkey" FOREIGN KEY ("changed_by") REFERENCES "admin_users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
