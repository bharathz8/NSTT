import pino from "pino";
import { env } from "../config/env.js";

export const logger = pino({
  level: env.NODE_ENV === "test" ? "silent" : env.LOG_LEVEL,
  redact: {
    paths: [
      "req.headers.cookie",
      "req.headers.authorization",
      "req.body.password",
      "req.body.phone",
      "req.body.email",
      "req.body.fullName",
      "req.body.message",
      "res.headers['set-cookie']",
      "*.passwordHash",
      "*.tokenHash",
    ],
    censor: "[REDACTED]",
  },
});
