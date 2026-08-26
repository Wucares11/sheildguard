import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import { leadsRouter } from "./routes/leads.js";
import { statsRouter } from "./routes/stats.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
  credentials: true,
}));

app.use(express.json());

// Request logger
app.use((req: Request, _res: Response, next: NextFunction) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
});

// API Routes
app.use("/api/leads", leadsRouter);
app.use("/api", statsRouter);

// Root route
app.get("/", (_req: Request, res: Response) => {
  res.json({
    message: "ShieldGuard Cybersecurity Backend API is running",
    endpoints: [
      "GET  /api/health",
      "GET  /api/stats",
      "POST /api/leads/trial",
      "POST /api/leads/audit",
      "GET  /api/leads",
    ],
  });
});

// 404 handler for unmatched routes
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: "API route not found",
  });
});

// Global error handler
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("Unhandled Server Error:", err);
  res.status(500).json({
    success: false,
    error: "Internal server error",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n???  ShieldGuard Backend Server running on http://localhost:${PORT}`);
  console.log(`?? Health check: http://localhost:${PORT}/api/health`);
  console.log(`?? Stats endpoint: http://localhost:${PORT}/api/stats\n`);
});
