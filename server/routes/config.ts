import { RequestHandler } from "express";
import { db, saveData } from "../db";

interface AuditLog {
  id: string;
  operatorId: string;
  userId: string;
  action: string;
  entityType: string;
  entityId: string;
  changes: Record<string, any>;
  timestamp: string;
  ipAddress?: string;
}

const auditLogs: AuditLog[] = [];

// Get operator configuration
export const getOperatorConfig: RequestHandler = (req, res) => {
  const { operatorId } = req.params;

  const operator = db.operators.find((o) => o.id === operatorId);
  if (!operator) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "Operator not found" },
    });
  }

  const config = {
    operatorId,
    ...operator,
    enabledProviders: db.providers.filter((p) => p.status === "active").map((p) => p.id),
    enabledCategories: ["Slots", "Table Games", "Live Games"],
    features: {
      dualCurrency: true,
      socialFeatures: true,
      promotions: true,
      liveGames: true,
      withdrawals: true,
      kyc: {
        required: true,
        levels: ["basic", "advanced", "full"],
      },
    },
    limits: {
      maxDailyDeposit: 50000, // cents
      maxDailyWithdrawal: 50000,
      maxSessionDuration: 240, // minutes
      maxBetSize: 10000, // cents
      minBetSize: 10, // cents
    },
    rateLimits: {
      apiCallsPerMinute: 1000,
      sessionsPerMinute: 100,
      gamesPerMinute: 500,
    },
  };

  res.json({
    success: true,
    config,
  });
};

// Update operator configuration
export const updateOperatorConfig: RequestHandler = (req, res) => {
  const { operatorId } = req.params;
  const { features, limits, rateLimits } = req.body;

  const operator = db.operators.find((o) => o.id === operatorId);
  if (!operator) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "Operator not found" },
    });
  }

  // Log the change
  const logEntry: AuditLog = {
    id: "log_" + Math.random().toString(36).substr(2, 9),
    operatorId,
    userId: req.headers["x-user-id"] as string || "unknown",
    action: "UPDATE_CONFIG",
    entityType: "operator_config",
    entityId: operatorId,
    changes: { features, limits, rateLimits },
    timestamp: new Date().toISOString(),
    ipAddress: req.ip,
  };
  auditLogs.push(logEntry);

  res.json({
    success: true,
    message: "Configuration updated",
    config: { ...operator, features, limits, rateLimits },
  });
};

// Get feature flags
export const getFeatureFlags: RequestHandler = (req, res) => {
  const { operatorId } = req.params;

  const flags = {
    operatorId,
    features: {
      newGameCatalog: true,
      enhancedAnalytics: true,
      socialGaming: true,
      liveChat: true,
      mobileApp: true,
      cryptoPayments: false,
      vip_program: true,
      responsible_gambling: true,
    },
  };

  res.json({
    success: true,
    flags,
  });
};

// Update feature flags
export const updateFeatureFlags: RequestHandler = (req, res) => {
  const { operatorId } = req.params;
  const { features } = req.body;

  const logEntry: AuditLog = {
    id: "log_" + Math.random().toString(36).substr(2, 9),
    operatorId,
    userId: req.headers["x-user-id"] as string || "unknown",
    action: "UPDATE_FEATURE_FLAGS",
    entityType: "feature_flags",
    entityId: operatorId,
    changes: { features },
    timestamp: new Date().toISOString(),
    ipAddress: req.ip,
  };
  auditLogs.push(logEntry);

  res.json({
    success: true,
    message: "Feature flags updated",
    flags: { operatorId, features },
  });
};

// Get audit logs
export const getAuditLogs: RequestHandler = (req, res) => {
  const { operatorId } = req.params;
  const { page = "1", limit = "50", action, entityType } = req.query;

  let logs = auditLogs.filter((l) => l.operatorId === operatorId);

  if (action) {
    logs = logs.filter((l) => l.action === action);
  }
  if (entityType) {
    logs = logs.filter((l) => l.entityType === entityType);
  }

  // Sort by timestamp descending
  logs.sort(
    (a, b) =>
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const start = (pageNum - 1) * limitNum;
  const paginated = logs.slice(start, start + limitNum);

  res.json({
    success: true,
    logs: paginated,
    total: logs.length,
    page: pageNum,
    limit: limitNum,
  });
};

// Log an action
export const logAction: RequestHandler = (req, res) => {
  const { operatorId, userId, action, entityType, entityId, changes } = req.body;

  if (!operatorId || !userId || !action || !entityType || !entityId) {
    return res.status(400).json({
      error: {
        code: "INVALID_REQUEST",
        message: "Missing required audit log fields",
      },
    });
  }

  const logEntry: AuditLog = {
    id: "log_" + Math.random().toString(36).substr(2, 9),
    operatorId,
    userId,
    action,
    entityType,
    entityId,
    changes: changes || {},
    timestamp: new Date().toISOString(),
    ipAddress: req.ip,
  };

  auditLogs.push(logEntry);

  res.status(201).json({
    success: true,
    log: logEntry,
  });
};

// Get compliance report
export const getComplianceReport: RequestHandler = (req, res) => {
  const { operatorId } = req.params;

  const players = db.players.filter((p) => p.operatorId === operatorId);
  const sessions = db.sessions.filter((s) => s.operatorId === operatorId);

  const report = {
    operatorId,
    generatedAt: new Date().toISOString(),
    playerStats: {
      total: players.length,
      kycStatus: {
        unverified: players.filter((p) => p.kyc_status === "unverified").length,
        pending: players.filter((p) => p.kyc_status === "pending").length,
        approved: players.filter((p) => p.kyc_status === "approved").length,
        rejected: players.filter((p) => p.kyc_status === "rejected").length,
      },
    },
    sessionStats: {
      total: sessions.length,
      completed: sessions.filter((s) => s.status === "completed").length,
      active: sessions.filter((s) => s.status === "active").length,
      abandoned: sessions.filter((s) => s.status === "abandoned").length,
    },
    financialStats: {
      totalBet: sessions.reduce((sum, s) => sum + s.totalBet, 0),
      totalWin: sessions.reduce((sum, s) => sum + s.totalWin, 0),
      grossRevenue: sessions.reduce((sum, s) => sum + (s.totalBet - s.totalWin), 0),
    },
    auditLogCount: auditLogs.filter((l) => l.operatorId === operatorId).length,
  };

  res.json({
    success: true,
    report,
  });
};

// Export audit logs
export const exportAuditLogs: RequestHandler = (req, res) => {
  const { operatorId } = req.params;

  const logs = auditLogs.filter((l) => l.operatorId === operatorId);

  // In production, generate CSV or PDF
  const csvContent = [
    ["ID", "User ID", "Action", "Entity Type", "Entity ID", "Timestamp"],
    ...logs.map((l) => [
      l.id,
      l.userId,
      l.action,
      l.entityType,
      l.entityId,
      l.timestamp,
    ]),
  ]
    .map((row) => row.join(","))
    .join("\n");

  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=audit-logs.csv");
  res.send(csvContent);
};
