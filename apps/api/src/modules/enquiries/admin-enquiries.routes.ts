import { Router } from "express";
import { Prisma } from "@prisma/client";
import {
  createFollowUpNoteSchema,
  enquiryQuerySchema,
  updateLeadStatusSchema,
} from "@ns-tours/shared";
import { prisma } from "../../lib/prisma.js";
import { requireAdminAuth, requireCsrf } from "../../middleware/auth.js";
import { AppError } from "../../middleware/errorHandler.js";

export const adminEnquiriesRouter = Router();

adminEnquiriesRouter.use(requireAdminAuth);
adminEnquiriesRouter.use(requireCsrf);

function assertUuid(id: string): void {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    throw new AppError(400, "INVALID_ID", "Invalid enquiry identifier.");
  }
}

adminEnquiriesRouter.get("/", async (req, res, next) => {
  try {
    const query = enquiryQuerySchema.parse(req.query);
    const where: Prisma.EnquiryWhereInput = {
      deletedAt: null,
    };

    if (query.archived === "active") {
      where.archivedAt = null;
    } else if (query.archived === "archived") {
      where.archivedAt = { not: null };
    }

    if (query.serviceType) {
      where.serviceType = query.serviceType;
    }
    if (query.status) {
      where.status = query.status;
    }
    if (query.dateFrom || query.dateTo) {
      where.createdAt = {};
      if (query.dateFrom) {
        const from = new Date(query.dateFrom);
        if (!Number.isNaN(from.getTime())) {
          where.createdAt.gte = from;
        }
      }
      if (query.dateTo) {
        const to = new Date(query.dateTo);
        if (!Number.isNaN(to.getTime())) {
          // Include entire end day if only YYYY-MM-DD is provided
          if (/^\d{4}-\d{2}-\d{2}$/.test(query.dateTo)) {
            to.setUTCHours(23, 59, 59, 999);
          }
          where.createdAt.lte = to;
        }
      }
    }

    if (query.search) {
      const term = query.search;
      where.OR = [
        { fullName: { contains: term, mode: "insensitive" } },
        { phone: { contains: term, mode: "insensitive" } },
        { email: { contains: term, mode: "insensitive" } },
        { referenceNumber: { contains: term, mode: "insensitive" } },
        { corporateDetails: { companyName: { contains: term, mode: "insensitive" } } },
      ];
    }

    const skip = (query.page - 1) * query.pageSize;
    const orderBy: Prisma.EnquiryOrderByWithRelationInput = {
      createdAt: query.sort === "oldest" ? "asc" : "desc",
    };

    const [total, items] = await Promise.all([
      prisma.enquiry.count({ where }),
      prisma.enquiry.findMany({
        where,
        orderBy,
        skip,
        take: query.pageSize,
        include: {
          corporateDetails: true,
          _count: {
            select: { followUpNotes: true },
          },
        },
      }),
    ]);

    res.status(200).json({
      items,
      pagination: {
        page: query.page,
        pageSize: query.pageSize,
        total,
        totalPages: Math.max(1, Math.ceil(total / query.pageSize)),
      },
    });
  } catch (err) {
    next(err);
  }
});

adminEnquiriesRouter.get("/:id", async (req, res, next) => {
  try {
    assertUuid(req.params.id);
    const enquiry = await prisma.enquiry.findFirst({
      where: { id: req.params.id, deletedAt: null },
      include: {
        corporateDetails: true,
        followUpNotes: {
          orderBy: { createdAt: "desc" },
          include: {
            adminUser: {
              select: { id: true, displayName: true, email: true },
            },
          },
        },
        statusHistory: {
          orderBy: { createdAt: "desc" },
          include: {
            changedByUser: {
              select: { id: true, displayName: true, email: true },
            },
          },
        },
      },
    });

    if (!enquiry) {
      throw new AppError(404, "NOT_FOUND", "Enquiry not found.");
    }

    res.status(200).json({ enquiry });
  } catch (err) {
    next(err);
  }
});

adminEnquiriesRouter.patch("/:id/status", async (req, res, next) => {
  try {
    assertUuid(req.params.id);
    const parsed = updateLeadStatusSchema.parse(req.body);
    const adminId = req.adminUser!.id;

    const updated = await prisma.$transaction(async (tx) => {
      const existing = await tx.enquiry.findFirst({
        where: { id: req.params.id, deletedAt: null },
        select: { id: true, status: true },
      });

      if (!existing) {
        throw new AppError(404, "NOT_FOUND", "Enquiry not found.");
      }

      if (existing.status === parsed.status) {
        return tx.enquiry.findUnique({ where: { id: existing.id } });
      }

      const enquiry = await tx.enquiry.update({
        where: { id: existing.id },
        data: { status: parsed.status },
      });

      await tx.leadStatusHistory.create({
        data: {
          enquiryId: existing.id,
          previousStatus: existing.status,
          newStatus: parsed.status,
          changedBy: adminId,
        },
      });

      return enquiry;
    });

    res.status(200).json({ enquiry: updated });
  } catch (err) {
    next(err);
  }
});

adminEnquiriesRouter.post("/:id/notes", async (req, res, next) => {
  try {
    assertUuid(req.params.id);
    const parsed = createFollowUpNoteSchema.parse(req.body);
    const adminId = req.adminUser!.id;

    const existing = await prisma.enquiry.findFirst({
      where: { id: req.params.id, deletedAt: null },
      select: { id: true },
    });

    if (!existing) {
      throw new AppError(404, "NOT_FOUND", "Enquiry not found.");
    }

    const note = await prisma.followUpNote.create({
      data: {
        enquiryId: existing.id,
        adminUserId: adminId,
        content: parsed.content,
      },
      include: {
        adminUser: {
          select: { id: true, displayName: true, email: true },
        },
      },
    });

    res.status(201).json({ note });
  } catch (err) {
    next(err);
  }
});

adminEnquiriesRouter.get("/:id/history", async (req, res, next) => {
  try {
    assertUuid(req.params.id);
    const existing = await prisma.enquiry.findFirst({
      where: { id: req.params.id, deletedAt: null },
      select: { id: true },
    });

    if (!existing) {
      throw new AppError(404, "NOT_FOUND", "Enquiry not found.");
    }

    const [statusHistory, followUpNotes] = await Promise.all([
      prisma.leadStatusHistory.findMany({
        where: { enquiryId: existing.id },
        orderBy: { createdAt: "desc" },
        include: {
          changedByUser: {
            select: { id: true, displayName: true, email: true },
          },
        },
      }),
      prisma.followUpNote.findMany({
        where: { enquiryId: existing.id },
        orderBy: { createdAt: "desc" },
        include: {
          adminUser: {
            select: { id: true, displayName: true, email: true },
          },
        },
      }),
    ]);

    res.status(200).json({ statusHistory, followUpNotes });
  } catch (err) {
    next(err);
  }
});

adminEnquiriesRouter.patch("/:id/archive", async (req, res, next) => {
  try {
    assertUuid(req.params.id);
    const existing = await prisma.enquiry.findFirst({
      where: { id: req.params.id, deletedAt: null },
      select: { id: true },
    });
    if (!existing) {
      throw new AppError(404, "NOT_FOUND", "Enquiry not found.");
    }

    const enquiry = await prisma.enquiry.update({
      where: { id: existing.id },
      data: { archivedAt: new Date() },
    });

    res.status(200).json({ enquiry });
  } catch (err) {
    next(err);
  }
});

adminEnquiriesRouter.patch("/:id/restore", async (req, res, next) => {
  try {
    assertUuid(req.params.id);
    const existing = await prisma.enquiry.findFirst({
      where: { id: req.params.id, deletedAt: null },
      select: { id: true },
    });
    if (!existing) {
      throw new AppError(404, "NOT_FOUND", "Enquiry not found.");
    }

    const enquiry = await prisma.enquiry.update({
      where: { id: existing.id },
      data: { archivedAt: null },
    });

    res.status(200).json({ enquiry });
  } catch (err) {
    next(err);
  }
});

adminEnquiriesRouter.delete("/:id", async (req, res, next) => {
  try {
    assertUuid(req.params.id);
    const existing = await prisma.enquiry.findFirst({
      where: { id: req.params.id, deletedAt: null },
      select: { id: true },
    });
    if (!existing) {
      throw new AppError(404, "NOT_FOUND", "Enquiry not found.");
    }

    await prisma.enquiry.update({
      where: { id: existing.id },
      data: { deletedAt: new Date() },
    });

    res.status(200).json({ ok: true, id: existing.id });
  } catch (err) {
    next(err);
  }
});
