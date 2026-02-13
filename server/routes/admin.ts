import { RequestHandler } from "express";
import { db, saveData } from "../db";

// Get all operators
export const getOperators: RequestHandler = (req, res) => {
  res.json({
    success: true,
    operators: db.operators,
    total: db.operators.length,
  });
};

// Get operator stats
export const getOperatorStats: RequestHandler = (req, res) => {
  const { operatorId } = req.params;
  const operator = db.operators.find((o) => o.id === operatorId);

  if (!operator) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "Operator not found" },
    });
  }

  const players = db.players.filter((p) => p.operatorId === operatorId);
  const sessions = db.sessions.filter((s) => s.operatorId === operatorId);
  const providers = db.providers.filter((p) => db.games.some((g) => g.providerId === p.id));

  const stats = {
    operatorId,
    totalPlayers: players.length,
    activePlayers: players.length,
    totalSessions: sessions.length,
    totalGames: db.games.filter((g) => providers.some((p) => p.id === g.providerId)).length,
    providers: providers.length,
    totalRevenue: sessions.reduce((sum, s) => sum + s.totalBet - s.totalWin, 0),
  };

  res.json({ success: true, stats });
};

// Get all players
export const getPlayers: RequestHandler = (req, res) => {
  const { operatorId, page = "1", limit = "10" } = req.query;

  let players = db.players;
  if (operatorId) {
    players = players.filter((p) => p.operatorId === operatorId);
  }

  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const start = (pageNum - 1) * limitNum;
  const paginatedPlayers = players.slice(start, start + limitNum);

  res.json({
    success: true,
    players: paginatedPlayers,
    total: players.length,
    page: pageNum,
    limit: limitNum,
  });
};

// Get player details
export const getPlayerDetails: RequestHandler = (req, res) => {
  const { playerId } = req.params;
  const player = db.players.find((p) => p.id === playerId);

  if (!player) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "Player not found" },
    });
  }

  const sessions = db.sessions.filter((s) => s.playerId === playerId);

  res.json({
    success: true,
    player,
    sessions,
    totalSessions: sessions.length,
  });
};

// Create player (admin)
export const createPlayer: RequestHandler = (req, res) => {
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
    balance: { gold: 1000, sweep: 100 },
    kyc_status: "unverified" as const,
    createdAt: new Date().toISOString(),
  };

  db.players.push(newPlayer);
  saveData();

  res.status(201).json({ success: true, player: newPlayer });
};

// Update player balance
export const updatePlayerBalance: RequestHandler = (req, res) => {
  const { playerId } = req.params;
  const { goldAmount, sweepAmount } = req.body;

  const player = db.players.find((p) => p.id === playerId);
  if (!player) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "Player not found" },
    });
  }

  if (goldAmount !== undefined) player.balance.gold += goldAmount;
  if (sweepAmount !== undefined) player.balance.sweep += sweepAmount;

  saveData();

  res.json({ success: true, player });
};

// Update KYC status
export const updateKycStatus: RequestHandler = (req, res) => {
  const { playerId } = req.params;
  const { status } = req.body;

  const player = db.players.find((p) => p.id === playerId);
  if (!player) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "Player not found" },
    });
  }

  player.kyc_status = status;
  saveData();

  res.json({ success: true, player });
};

// Get all games
export const getGames: RequestHandler = (req, res) => {
  const { providerId, enabled, page = "1", limit = "20" } = req.query;

  let games = db.games;
  if (providerId) {
    games = games.filter((g) => g.providerId === providerId);
  }
  if (enabled !== undefined) {
    games = games.filter((g) => g.enabled === (enabled === "true"));
  }

  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const start = (pageNum - 1) * limitNum;
  const paginatedGames = games.slice(start, start + limitNum);

  res.json({
    success: true,
    games: paginatedGames,
    total: games.length,
    page: pageNum,
    limit: limitNum,
  });
};

// Toggle game enabled status
export const toggleGame: RequestHandler = (req, res) => {
  const { gameId } = req.params;
  const game = db.games.find((g) => g.id === gameId);

  if (!game) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "Game not found" },
    });
  }

  game.enabled = !game.enabled;
  saveData();

  res.json({ success: true, game });
};

// Get provider stats
export const getProviderStats: RequestHandler = (req, res) => {
  const stats = db.providers.map((provider) => {
    const games = db.games.filter((g) => g.providerId === provider.id);
    const sessions = db.sessions.filter((s) => {
      const game = db.games.find((g) => g.id === s.gameId);
      return game?.providerId === provider.id;
    });

    return {
      id: provider.id,
      name: provider.name,
      status: provider.status,
      gameCount: games.length,
      enabledGames: games.filter((g) => g.enabled).length,
      totalSessions: sessions.length,
      totalRevenue: sessions.reduce((sum, s) => sum + s.totalBet - s.totalWin, 0),
    };
  });

  res.json({ success: true, providers: stats });
};

// Get dashboard summary
export const getDashboardSummary: RequestHandler = (req, res) => {
  const totalPlayers = db.players.length;
  const totalSessions = db.sessions.length;
  const totalGames = db.games.length;
  const totalProviders = db.providers.filter((p) => p.status === "active").length;

  const totalRevenue = db.sessions.reduce((sum, s) => sum + s.totalBet - s.totalWin, 0);
  const totalGoldDistributed = db.players.reduce((sum, p) => sum + p.balance.gold, 0);
  const totalSweepDistributed = db.players.reduce((sum, p) => sum + p.balance.sweep, 0);

  // Get recent sessions
  const recentSessions = db.sessions.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 10);

  // Get top players
  const topPlayers = db.players
    .map((player) => {
      const playerSessions = db.sessions.filter((s) => s.playerId === player.id);
      const totalBet = playerSessions.reduce((sum, s) => sum + s.totalBet, 0);
      return { ...player, totalBet };
    })
    .sort((a, b) => b.totalBet - a.totalBet)
    .slice(0, 5);

  res.json({
    success: true,
    summary: {
      totalPlayers,
      totalSessions,
      totalGames,
      totalProviders,
      totalRevenue,
      totalGoldDistributed,
      totalSweepDistributed,
      recentSessions,
      topPlayers,
    },
  });
};
