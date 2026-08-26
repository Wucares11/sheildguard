import { Router, Request, Response } from "express";
import { store } from "../data/store.js";

export const leadsRouter = Router();

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/leads/trial
leadsRouter.post("/trial", (req: Request, res: Response): void => {
  const { email } = req.body;

  if (!email || typeof email !== "string" || !emailRegex.test(email)) {
    res.status(400).json({
      success: false,
      error: "Please provide a valid work email address.",
    });
    return;
  }

  const lead = store.addTrial(email);

  res.status(201).json({
    success: true,
    message: "14-Day Enterprise Trial activated successfully! Check your inbox for access credentials.",
    data: lead,
  });
});

// POST /api/leads/audit
leadsRouter.post("/audit", (req: Request, res: Response): void => {
  const { companyName, email, cloudProvider, endpoints, message } = req.body;

  if (!companyName || typeof companyName !== "string" || companyName.trim().length === 0) {
    res.status(400).json({
      success: false,
      error: "Company name is required.",
    });
    return;
  }

  if (!email || typeof email !== "string" || !emailRegex.test(email)) {
    res.status(400).json({
      success: false,
      error: "Please provide a valid work email address.",
    });
    return;
  }

  if (!cloudProvider || typeof cloudProvider !== "string") {
    res.status(400).json({
      success: false,
      error: "Cloud provider is required.",
    });
    return;
  }

  if (!endpoints || typeof endpoints !== "string") {
    res.status(400).json({
      success: false,
      error: "Please select your infrastructure endpoint count.",
    });
    return;
  }

  const audit = store.addAudit({
    companyName,
    email,
    cloudProvider,
    endpoints,
    message,
  });

  res.status(201).json({
    success: true,
    message: "Security Audit scheduled successfully! A SecOps engineer will reach out within 2 hours.",
    data: audit,
  });
});

// GET /api/leads
leadsRouter.get("/", (_req: Request, res: Response): void => {
  const allLeads = store.getAllLeads();
  res.json({
    success: true,
    data: allLeads,
  });
});
