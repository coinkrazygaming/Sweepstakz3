import { RequestHandler } from "express";
import { db, saveData } from "../db";

// Create a new game session
export const createSession: RequestHandler = (req, res) => {
  const { playerId, gameId, operatorId, currency } = req.body;

  if (!playerId || !gameId || !operatorId) {
    return res.status(400).json({
      error: { code: "INVALID_REQUEST", message: "Missing required fields" },
    });
  }

  const sessionId = "sess_" + Math.random().toString(36).substr(2, 9);
  const providerSessionId = "psess_" + Math.random().toString(36).substr(2, 9);

  const newSession = {
    id: sessionId,
    playerId,
    operatorId,
    gameId,
    providerId: "prov_" + Math.random().toString(36).substr(2, 6),
    providerSessionId,
    status: "active" as const,
    currency: currency || "gold",
    totalBet: 0,
    totalWin: 0,
    createdAt: new Date().toISOString(),
  };

  db.sessions.push(newSession);
  saveData();

  // Generate a mock game launch URL
  const gameUrl = `/game/${gameId}?session=${sessionId}&token=${providerSessionId}`;

  res.status(201).json({
    success: true,
    session: newSession,
    launchUrl: gameUrl,
    sessionToken: providerSessionId,
  });
};

// Get session details
export const getSession: RequestHandler = (req, res) => {
  const { sessionId } = req.params;

  const session = db.sessions.find((s) => s.id === sessionId);
  if (!session) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "Session not found" },
    });
  }

  res.json({
    success: true,
    session,
  });
};

// Update session with bet
export const recordBet: RequestHandler = (req, res) => {
  const { sessionId } = req.params;
  const { amount } = req.body;

  const session = db.sessions.find((s) => s.id === sessionId);
  if (!session) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "Session not found" },
    });
  }

  session.totalBet += amount;
  saveData();

  res.json({
    success: true,
    message: "Bet recorded",
    session,
  });
};

// Record a win in session
export const recordWin: RequestHandler = (req, res) => {
  const { sessionId } = req.params;
  const { amount } = req.body;

  const session = db.sessions.find((s) => s.id === sessionId);
  if (!session) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "Session not found" },
    });
  }

  session.totalWin += amount;
  saveData();

  res.json({
    success: true,
    message: "Win recorded",
    session,
  });
};

// Complete a session
export const completeSession: RequestHandler = (req, res) => {
  const { sessionId } = req.params;

  const session = db.sessions.find((s) => s.id === sessionId);
  if (!session) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "Session not found" },
    });
  }

  session.status = "completed";
  session.completedAt = new Date().toISOString();

  // Update player balance based on session result
  const netResult = session.totalWin - session.totalBet;
  const player = db.players.find((p) => p.id === session.playerId);

  if (player) {
    if (session.currency === "gold") {
      player.balance.gold += netResult;
    } else {
      player.balance.sweep += netResult;
    }
  }

  saveData();

  res.json({
    success: true,
    message: "Session completed",
    session,
    netResult,
  });
};

// Get game history (recent sessions)
export const getGameHistory: RequestHandler = (req, res) => {
  const { playerId } = req.params;
  const { limit = "20" } = req.query;

  const sessions = db.sessions
    .filter((s) => s.playerId === playerId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, parseInt(limit as string));

  res.json({
    success: true,
    sessions,
  });
};
