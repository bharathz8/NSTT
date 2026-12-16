import crypto from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import { hashSessionToken } from "../lib/crypto.js";
import { prisma } from "../lib/prisma.js";
import { AppError } from "./errorHandler.js";

export const SESSION_COOKIE_NAME = "ns_admin_session";
export const CSRF_COOKIE_NAME = "ns_csrf_token";

export interface AuthenticatedAdmin {
  id: string;
  email: string;
  displayName: string;
}

declare global {
  namespace Express {
    interface Request {
      adminUser?: AuthenticatedAdmin;
      sessionId?: string;
    }
  }
}

export async function requireAdminAuth(
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const rawToken = req.cookies?.[SESSION_COOKIE_NAME] as string | undefined;
    if (!rawToken) {
      throw new AppError(401, "UNAUTHORIZED", "Authentication required.");
    }

    const tokenHash = hashSessionToken(rawToken);
    const session = await prisma.adminSession.findUnique({
      where: { tokenHash },
      include: {
        adminUser: {
          select: {
            id: true,
            email: true,
            displayName: true,
            isActive: true,
          },
        },
      },
    });

    if (
      !session ||
      session.revokedAt !== null ||
      session.expiresAt.getTime() <= Date.now() ||
      !session.adminUser.isActive
    ) {
      throw new AppError(401, "SESSION_EXPIRED", "Your session has expired. Please sign in again.");
    }

    req.adminUser = {
      id: session.adminUser.id,
      email: session.adminUser.email,
      displayName: session.adminUser.displayName,
    };
    req.sessionId = session.id;
    next();
  } catch (err) {
    next(err);
  }
}

export function requireCsrf(req: Request, _res: Response, next: NextFunction): void {
  const method = req.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    next();
    return;
  }

  const cookieToken = req.cookies?.[CSRF_COOKIE_NAME] as string | undefined;
  const headerToken = req.header("x-csrf-token");

  if (!cookieToken || !headerToken) {
    next(new AppError(403, "CSRF_INVALID", "Invalid or missing CSRF token."));
    return;
  }

  const a = Buffer.from(cookieToken);
  const b = Buffer.from(headerToken);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    next(new AppError(403, "CSRF_INVALID", "Invalid or missing CSRF token."));
    return;
  }

  next();
}
