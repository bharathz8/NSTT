import { Router } from "express";
import { LEAD_STATUSES, type LeadStatus } from "@ns-tours/shared";
import { prisma } from "../../lib/prisma.js";
import { requireAdminAuth } from "../../middleware/auth.js";

export const dashboardRouter = Router();

dashboardRouter.use(requireAdminAuth);

dashboardRouter.get("/summary", async (_req, res, next) => {
  try {
    const baseWhere = {
      deletedAt: null,
      archivedAt: null,
    };

    const [groupedCounts, archivedCount, recentEnquiries] = await Promise.all([
      prisma.enquiry.groupBy({
        by: ["status"],
        where: baseWhere,
        _count: { _all: true },
      }),
      prisma.enquiry.count({
        where: { deletedAt: null, archivedAt: { not: null } },
      }),
      prisma.enquiry.findMany({
        where: baseWhere,
        orderBy: { createdAt: "desc" },
        take: 6,
        select: {
          id: true,
          referenceNumber: true,
          enquiryType: true,
          fullName: true,
          phone: true,
          serviceType: true,
          status: true,
          createdAt: true,
          corporateDetails: {
            select: {
              companyName: true,
            },
          },
        },
      }),
    ]);

    const statusCounts: Record<LeadStatus, number> = {
      NEW: 0,
      CONTACTED: 0,
      QUOTATION_SENT: 0,
      NEGOTIATION: 0,
      CONVERTED_WON: 0,
      CLOSED_LOST: 0,
    };

    let totalActive = 0;
    for (const row of groupedCounts) {
      if (LEAD_STATUSES.includes(row.status)) {
        statusCounts[row.status] = row._count._all;
        totalActive += row._count._all;
      }
    }

    res.status(200).json({
      metrics: {
        totalEnquiries: totalActive,
        archivedEnquiries: archivedCount,
        byStatus: statusCounts,
      },
      recentEnquiries: recentEnquiries.map((e) => ({
        ...e,
        createdAt: e.createdAt.toISOString(),
      })),
    });
  } catch (err) {
    next(err);
  }
});
