import "dotenv/config";
import express from "express";
import cors from "cors";
import { initializeDb } from "./db";
import { handleDemo } from "./routes/demo";
import {
  handleLogin,
  handleValidateToken,
  handleRegister,
} from "./routes/auth";
import {
  getOperators,
  getOperatorStats,
  getPlayers,
  getPlayerDetails,
  createPlayer,
  updatePlayerBalance,
  updateKycStatus,
  getGames,
  toggleGame,
  getProviderStats,
  getDashboardSummary,
} from "./routes/admin";
import {
  createPlayerAccount,
  getPlayerProfile,
  getPlayerBalance,
  addCoins,
  deductCoins,
  getPlayerSessions,
} from "./routes/players";
import {
  createSession,
  getSession,
  recordBet,
  recordWin,
  completeSession,
  getGameHistory,
} from "./routes/sessions";
import {
  getOperatorConfig,
  updateOperatorConfig,
  getFeatureFlags,
  updateFeatureFlags,
  getAuditLogs,
  logAction,
  getComplianceReport,
  exportAuditLogs,
} from "./routes/config";

export function createServer() {
  const app = express();

  // Initialize database with sample data
  initializeDb();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // ============ Authentication Routes ============
  app.post("/api/auth/login", handleLogin);
  app.post("/api/auth/register", handleRegister);
  app.post("/api/auth/validate", handleValidateToken);

  // ============ Admin Routes ============
  // Dashboard
  app.get("/api/admin/dashboard", getDashboardSummary);

  // Operators
  app.get("/api/admin/operators", getOperators);
  app.get("/api/admin/operators/:operatorId/stats", getOperatorStats);

  // Players (Admin Management)
  app.get("/api/admin/players", getPlayers);
  app.get("/api/admin/players/:playerId", getPlayerDetails);
  app.post("/api/admin/players", createPlayer);
  app.patch("/api/admin/players/:playerId/balance", updatePlayerBalance);
  app.patch("/api/admin/players/:playerId/kyc", updateKycStatus);

  // Games
  app.get("/api/admin/games", getGames);
  app.patch("/api/admin/games/:gameId/toggle", toggleGame);

  // Providers
  app.get("/api/admin/providers/stats", getProviderStats);

  // ============ Player-Facing Routes ============
  // Account Management
  app.post("/api/players", createPlayerAccount);
  app.get("/api/players/:playerId/profile", getPlayerProfile);
  app.get("/api/players/:playerId/balance", getPlayerBalance);
  app.post("/api/players/:playerId/coins/add", addCoins);
  app.post("/api/players/:playerId/coins/deduct", deductCoins);
  app.get("/api/players/:playerId/sessions", getPlayerSessions);

  // ============ Game Session Routes ============
  app.post("/api/sessions", createSession);
  app.get("/api/sessions/:sessionId", getSession);
  app.post("/api/sessions/:sessionId/bet", recordBet);
  app.post("/api/sessions/:sessionId/win", recordWin);
  app.post("/api/sessions/:sessionId/complete", completeSession);
  app.get("/api/players/:playerId/history", getGameHistory);

  // ============ Operator Configuration Routes ============
  app.get("/api/operators/:operatorId/config", getOperatorConfig);
  app.patch("/api/operators/:operatorId/config", updateOperatorConfig);
  app.get("/api/operators/:operatorId/features", getFeatureFlags);
  app.patch("/api/operators/:operatorId/features", updateFeatureFlags);

  // ============ Audit & Compliance Routes ============
  app.get("/api/operators/:operatorId/audit-logs", getAuditLogs);
  app.post("/api/audit-logs", logAction);
  app.get("/api/operators/:operatorId/compliance-report", getComplianceReport);
  app.get("/api/operators/:operatorId/audit-logs/export", exportAuditLogs);

  // ============ Example Routes ============
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "pong";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // ============ Health Check ============
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  });

  return app;
}
