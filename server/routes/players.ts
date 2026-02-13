import { RequestHandler } from "express";
import { db, saveData } from "../db";

// Create a player account
export const createPlayerAccount: RequestHandler = (req, res) => {
  const { email, username, operatorId } = req.body;

  if (!email || !username || !operatorId) {
    return res.status(400).json({
      error: { code: "INVALID_REQUEST", message: "Missing required fields" },
    });
  }

  const playerId = "player_" + Math.random().toString(36).substr(2, 9);
  const newPlayer = {
    id: playerId,
    operatorId,
    email,
    username,
    balance: { gold: 1000, sweep: 0 }, // Start with 1000 gold coins
    kyc_status: "unverified" as const,
    createdAt: new Date().toISOString(),
  };

  db.players.push(newPlayer);
  saveData();

  // Create user account for login
  const userId = "user_" + Math.random().toString(36).substr(2, 9);
  db.users.push({
    id: userId,
    email,
    password: "defaultPassword123", // Should be changed by player
    role: "player",
    operatorId,
    createdAt: new Date().toISOString(),
  });
  saveData();

  res.status(201).json({
    success: true,
    player: newPlayer,
    userId,
  });
};

// Get player profile
export const getPlayerProfile: RequestHandler = (req, res) => {
  const { playerId } = req.params;

  const player = db.players.find((p) => p.id === playerId);
  if (!player) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "Player not found" },
    });
  }

  const sessions = db.sessions.filter((s) => s.playerId === playerId);
  const totalBet = sessions.reduce((sum, s) => sum + s.totalBet, 0);
  const totalWin = sessions.reduce((sum, s) => sum + s.totalWin, 0);

  res.json({
    success: true,
    player: {
      ...player,
      stats: {
        totalSessions: sessions.length,
        totalBet,
        totalWin,
        netResult: totalWin - totalBet,
      },
    },
  });
};

// Get player balance
export const getPlayerBalance: RequestHandler = (req, res) => {
  const { playerId } = req.params;

  const player = db.players.find((p) => p.id === playerId);
  if (!player) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "Player not found" },
    });
  }

  res.json({
    success: true,
    balance: player.balance,
  });
};

// Add coins to player (promotion, purchase)
export const addCoins: RequestHandler = (req, res) => {
  const { playerId } = req.params;
  const { goldAmount, sweepAmount } = req.body;

  const player = db.players.find((p) => p.id === playerId);
  if (!player) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "Player not found" },
    });
  }

  if (goldAmount) player.balance.gold += goldAmount;
  if (sweepAmount) player.balance.sweep += sweepAmount;

  saveData();

  res.json({
    success: true,
    message: "Coins added successfully",
    balance: player.balance,
  });
};

// Deduct coins from player (bet resolution)
export const deductCoins: RequestHandler = (req, res) => {
  const { playerId } = req.params;
  const { goldAmount, sweepAmount } = req.body;

  const player = db.players.find((p) => p.id === playerId);
  if (!player) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "Player not found" },
    });
  }

  if (goldAmount && player.balance.gold < goldAmount) {
    return res.status(400).json({
      error: {
        code: "INSUFFICIENT_BALANCE",
        message: "Insufficient gold coins",
      },
    });
  }

  if (sweepAmount && player.balance.sweep < sweepAmount) {
    return res.status(400).json({
      error: {
        code: "INSUFFICIENT_BALANCE",
        message: "Insufficient sweep coins",
      },
    });
  }

  if (goldAmount) player.balance.gold -= goldAmount;
  if (sweepAmount) player.balance.sweep -= sweepAmount;

  saveData();

  res.json({
    success: true,
    message: "Coins deducted successfully",
    balance: player.balance,
  });
};

// Get player sessions
export const getPlayerSessions: RequestHandler = (req, res) => {
  const { playerId } = req.params;
  const { page = "1", limit = "10" } = req.query;

  const sessions = db.sessions.filter((s) => s.playerId === playerId);
  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const start = (pageNum - 1) * limitNum;
  const paginated = sessions.slice(start, start + limitNum);

  res.json({
    success: true,
    sessions: paginated,
    total: sessions.length,
    page: pageNum,
    limit: limitNum,
  });
};
