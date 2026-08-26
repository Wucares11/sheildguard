import { Router, Request, Response } from "express";
import { store } from "../data/store.js";

export const statsRouter = Router();

// GET /api/stats
statsRouter.get("/stats", (_req: Request, res: Response): void => {
  const telemetry = store.getStats();
  res.json({
    success: true,
    data: telemetry,
  });
});

// GET /api/health
statsRouter.get("/health", (_req: Request, res: Response): void => {
  res.json({
    status: "healthy",
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    service: "ShieldGuard Defense API",
    version: "1.0.0",
  });
});
