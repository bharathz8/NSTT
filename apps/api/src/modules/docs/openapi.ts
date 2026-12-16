import { Router } from "express";

export const docsRouter = Router();

const openApiSpec = {
  openapi: "3.1.0",
  info: {
    title: "NS Tours and Travels API",
    version: "1.0.0",
    description:
      "Lead generation enquiry API and admin lead management dashboard API for NS Tours and Travels.",
  },
  servers: [{ url: "/api/v1" }],
  paths: {
    "/health": {
      get: { summary: "Liveness probe", responses: { "200": { description: "Service is healthy" } } },
    },
    "/ready": {
      get: {
        summary: "Readiness probe (verifies PostgreSQL connectivity)",
        responses: {
          "200": { description: "Ready" },
          "503": { description: "Database unreachable" },
        },
      },
    },
    "/enquiries": {
      post: {
        summary: "Submit a general or corporate travel enquiry",
        responses: {
          "201": { description: "Enquiry persisted with reference number" },
          "400": { description: "Validation failed" },
          "409": { description: "Duplicate recent submission" },
          "429": { description: "Rate limited" },
        },
      },
    },
    "/admin/auth/login": {
      post: {
        summary: "Authenticate administrator and set HttpOnly session cookie",
        responses: {
          "200": { description: "Authenticated" },
          "401": { description: "Invalid credentials" },
        },
      },
    },
    "/admin/auth/logout": {
      post: {
        summary: "Revoke current admin session",
        responses: { "200": { description: "Logged out" } },
      },
    },
    "/admin/auth/me": {
      get: {
        summary: "Return authenticated admin profile and CSRF token",
        responses: { "200": { description: "Admin profile" }, "401": { description: "Unauthorized" } },
      },
    },
    "/admin/dashboard/summary": {
      get: {
        summary: "Get real database-derived lead metrics and recent enquiries",
        responses: { "200": { description: "Dashboard summary" } },
      },
    },
    "/admin/enquiries": {
      get: {
        summary: "List enquiries with pagination, search, filters and sorting",
        responses: { "200": { description: "Paginated enquiry list" } },
      },
    },
    "/admin/enquiries/{id}": {
      get: { summary: "Get full enquiry details", responses: { "200": { description: "Enquiry details" } } },
      delete: { summary: "Soft-delete an enquiry", responses: { "200": { description: "Soft-deleted" } } },
    },
    "/admin/enquiries/{id}/status": {
      patch: { summary: "Update lead status with transactional history", responses: { "200": { description: "Updated" } } },
    },
    "/admin/enquiries/{id}/notes": {
      post: { summary: "Append a follow-up note", responses: { "201": { description: "Note added" } } },
    },
    "/admin/enquiries/{id}/history": {
      get: { summary: "Get status history and follow-up notes", responses: { "200": { description: "History" } } },
    },
    "/admin/enquiries/{id}/archive": {
      patch: { summary: "Archive an enquiry", responses: { "200": { description: "Archived" } } },
    },
    "/admin/enquiries/{id}/restore": {
      patch: { summary: "Restore an archived enquiry", responses: { "200": { description: "Restored" } } },
    },
  },
};

docsRouter.get("/openapi.json", (_req, res) => {
  res.status(200).json(openApiSpec);
});
