/**
 * Database utilities and initialization
 * For production, this would use a real database (PostgreSQL with Prisma or similar)
 * For now, we'll use in-memory storage with file-based persistence
 */

import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), ".data");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

interface User {
  id: string;
  email: string;
  password: string; // In production, hash this
  role: "admin" | "operator" | "player";
  operatorId?: string;
  createdAt: string;
}

interface Operator {
  id: string;
  name: string;
  email: string;
  status: "active" | "inactive";
  createdAt: string;
}

interface Player {
  id: string;
  operatorId: string;
  email: string;
  username: string;
  balance: { gold: number; sweep: number };
  kyc_status: "unverified" | "pending" | "approved" | "rejected";
  createdAt: string;
}

interface GameSession {
  id: string;
  playerId: string;
  operatorId: string;
  gameId: string;
  status: "active" | "completed" | "abandoned";
  totalBet: number;
  totalWin: number;
  createdAt: string;
  completedAt?: string;
}

interface GameProvider {
  id: string;
  name: string;
  apiKey: string;
  status: "active" | "inactive";
  gameCount: number;
}

interface Game {
  id: string;
  providerId: string;
  name: string;
  rtp: number;
  category: string;
  enabled: boolean;
}

const db = {
  users: [] as User[],
  operators: [] as Operator[],
  players: [] as Player[],
  sessions: [] as GameSession[],
  providers: [] as GameProvider[],
  games: [] as Game[],
};

function loadData() {
  const usersFile = path.join(DATA_DIR, "users.json");
  const operatorsFile = path.join(DATA_DIR, "operators.json");
  const playersFile = path.join(DATA_DIR, "players.json");
  const sessionsFile = path.join(DATA_DIR, "sessions.json");
  const providersFile = path.join(DATA_DIR, "providers.json");
  const gamesFile = path.join(DATA_DIR, "games.json");

  try {
    if (fs.existsSync(usersFile)) db.users = JSON.parse(fs.readFileSync(usersFile, "utf-8"));
    if (fs.existsSync(operatorsFile)) db.operators = JSON.parse(fs.readFileSync(operatorsFile, "utf-8"));
    if (fs.existsSync(playersFile)) db.players = JSON.parse(fs.readFileSync(playersFile, "utf-8"));
    if (fs.existsSync(sessionsFile)) db.sessions = JSON.parse(fs.readFileSync(sessionsFile, "utf-8"));
    if (fs.existsSync(providersFile)) db.providers = JSON.parse(fs.readFileSync(providersFile, "utf-8"));
    if (fs.existsSync(gamesFile)) db.games = JSON.parse(fs.readFileSync(gamesFile, "utf-8"));
  } catch (error) {
    console.error("Error loading data:", error);
  }
}

function saveData() {
  try {
    fs.writeFileSync(path.join(DATA_DIR, "users.json"), JSON.stringify(db.users, null, 2));
    fs.writeFileSync(path.join(DATA_DIR, "operators.json"), JSON.stringify(db.operators, null, 2));
    fs.writeFileSync(path.join(DATA_DIR, "players.json"), JSON.stringify(db.players, null, 2));
    fs.writeFileSync(path.join(DATA_DIR, "sessions.json"), JSON.stringify(db.sessions, null, 2));
    fs.writeFileSync(path.join(DATA_DIR, "providers.json"), JSON.stringify(db.providers, null, 2));
    fs.writeFileSync(path.join(DATA_DIR, "games.json"), JSON.stringify(db.games, null, 2));
  } catch (error) {
    console.error("Error saving data:", error);
  }
}

function initializeDb() {
  loadData();

  // Check if admin exists
  const adminExists = db.users.some((u) => u.email === "coinkrazy26@gmail.com");

  if (!adminExists) {
    // Create admin user
    const adminId = "admin_" + Math.random().toString(36).substr(2, 9);
    db.users.push({
      id: adminId,
      email: "coinkrazy26@gmail.com",
      password: "admin123", // In production, hash this
      role: "admin",
      createdAt: new Date().toISOString(),
    });

    // Create default operator
    const operatorId = "op_" + Math.random().toString(36).substr(2, 9);
    db.operators.push({
      id: operatorId,
      name: "LuckyConnect Default",
      email: "operator@luckyconnect.io",
      status: "active",
      createdAt: new Date().toISOString(),
    });

    // Create default game providers
    const providers = [
      { name: "Pragmatic Play", games: 500 },
      { name: "BGaming", games: 300 },
      { name: "Microgaming", games: 400 },
      { name: "NetEnt", games: 350 },
      { name: "Playtech", games: 450 },
    ];

    providers.forEach((provider) => {
      const providerId = "prov_" + Math.random().toString(36).substr(2, 9);
      db.providers.push({
        id: providerId,
        name: provider.name,
        apiKey: "key_" + Math.random().toString(36).substr(2, 20),
        status: "active",
        gameCount: provider.games,
      });

      // Add sample games for each provider
      const games = [
        { name: "Gates of Olympus", rtp: 96.5, category: "Slots" },
        { name: "Book of Ra", rtp: 95.1, category: "Slots" },
        { name: "Sweet Bonanza", rtp: 96.48, category: "Slots" },
        { name: "Big Bass Bonanza", rtp: 96.71, category: "Slots" },
        { name: "Live Blackjack", rtp: 99.0, category: "Table Games" },
      ];

      games.forEach((game) => {
        db.games.push({
          id: "game_" + Math.random().toString(36).substr(2, 9),
          providerId,
          name: `${game.name} - ${provider.name}`,
          rtp: game.rtp,
          category: game.category,
          enabled: true,
        });
      });
    });

    saveData();
    console.log("✅ Database initialized with admin user");
    console.log("Admin Email: coinkrazy26@gmail.com");
    console.log("Admin Password: admin123");
  }
}

export { db, initializeDb, loadData, saveData };
export type { User, Operator, Player, GameSession, GameProvider, Game };
