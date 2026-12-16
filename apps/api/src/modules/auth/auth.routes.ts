import { Router } from "express";
import rateLimit from "express-rate-limit";
import { adminLoginSchema } from "@ns-tours/shared";
import { env } from "../../config/env.js";
import {
  generateCsrfToken,
  generateSessionToken,
  hashSessionToken,
  verifyPassword,
} from "../../lib/crypto.js";
import { prisma } from "../../lib/prisma.js";
import {
  CSRF_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  requireAdminAuth,
  requireCsrf,
} from "../../middleware/auth.js";
import { AppError } from "../../middleware/errorHandler.js";

export const authRouter = Router();

const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: env.NODE_ENV === "test" ? 100 : 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      code: "RATE_LIMITED",
      message: "Too many login attempts. Please wait 15 minutes before trying again.",
    },
  },
});

const cookieBaseOptions = () => ({
  httpOnly: true,
  secure: env.COOKIE_SECURE || env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
});

authRouter.post("/login", loginRateLimiter, async (req, res, next) => {
  try {
    const parsed = adminLoginSchema.parse(req.body);
    const email = parsed.email.toLowerCase();

    const admin = await prisma.adminUser.findUnique({
      where: { email },
    });

    if (!admin || !admin.isActive) {
      throw new AppError(401, "INVALID_CREDENTIALS", "Invalid email or password.");
    }

    const valid = await verifyPassword(admin.passwordHash, parsed.password);
    if (!valid) {
      throw new AppError(401, "INVALID_CREDENTIALS", "Invalid email or password.");
    }

    const rawToken = generateSessionToken();
    const tokenHash = hashSessionToken(rawToken);
    const csrfToken = generateCsrfToken();
    const expiresAt = new Date(Date.now() + env.SESSION_TTL_HOURS * 60 * 60 * 1000);

    await prisma.adminSession.create({
      data: {
        adminUserId: admin.id,
        tokenHash,
        expiresAt,
      },
    });

    res.cookie(SESSION_COOKIE_NAME, rawToken, {
      ...cookieBaseOptions(),
      expires: expiresAt,
    });

    res.cookie(CSRF_COOKIE_NAME, csrfToken, {
      httpOnly: false,
      secure: env.COOKIE_SECURE || env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      expires: expiresAt,
    });

    res.status(200).json({
      admin: {
        id: admin.id,
        email: admin.email,
        displayName: admin.displayName,
      },
      csrfToken,
      expiresAt: expiresAt.toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

authRouter.post("/logout", requireAdminAuth, requireCsrf, async (req, res, next) => {
  try {
    if (req.sessionId) {
      await prisma.adminSession.update({
        where: { id: req.sessionId },
        data: { revokedAt: new Date() },
      });
    }

    res.clearCookie(SESSION_COOKIE_NAME, cookieBaseOptions());
    res.clearCookie(CSRF_COOKIE_NAME, {
      httpOnly: false,
      secure: env.COOKIE_SECURE || env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    res.status(200).json({ ok: true });
  } catch (err) {
    next(err);
  }
});

authRouter.get("/me", requireAdminAuth, async (req, res) => {
  let csrfToken = req.cookies?.[CSRF_COOKIE_NAME] as string | undefined;
  if (!csrfToken) {
    csrfToken = generateCsrfToken();
    res.cookie(CSRF_COOKIE_NAME, csrfToken, {
      httpOnly: false,
      secure: env.COOKIE_SECURE || env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });
  }

  res.status(200).json({
    admin: req.adminUser,
    csrfToken,
  });
});
