import { RequestHandler } from "express";
import { db } from "../db";

// Simple JWT-like token generation
function generateToken(userId: string, role: string): string {
  const payload = {
    userId,
    role,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 86400 * 7, // 7 days
  };
  // In production, use jsonwebtoken library
  return Buffer.from(JSON.stringify(payload)).toString("base64");
}

export const handleLogin: RequestHandler = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      error: {
        code: "INVALID_REQUEST",
        message: "Email and password are required",
      },
    });
  }

  const user = db.users.find((u) => u.email === email);

  if (!user || user.password !== password) {
    return res.status(401).json({
      error: {
        code: "INVALID_CREDENTIALS",
        message: "Invalid email or password",
      },
    });
  }

  const token = generateToken(user.id, user.role);

  res.json({
    success: true,
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      operatorId: user.operatorId,
    },
  });
};

export const handleValidateToken: RequestHandler = (req, res) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      error: {
        code: "NO_TOKEN",
        message: "No token provided",
      },
    });
  }

  const token = authHeader.substring(7);

  try {
    const payload = JSON.parse(Buffer.from(token, "base64").toString());
    const now = Math.floor(Date.now() / 1000);

    if (payload.exp < now) {
      return res.status(401).json({
        error: {
          code: "TOKEN_EXPIRED",
          message: "Token has expired",
        },
      });
    }

    const user = db.users.find((u) => u.id === payload.userId);

    if (!user) {
      return res.status(401).json({
        error: {
          code: "USER_NOT_FOUND",
          message: "User not found",
        },
      });
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        operatorId: user.operatorId,
      },
    });
  } catch (error) {
    return res.status(401).json({
      error: {
        code: "INVALID_TOKEN",
        message: "Invalid token",
      },
    });
  }
};

export const handleRegister: RequestHandler = (req, res) => {
  const { email, password, username } = req.body;

  if (!email || !password || !username) {
    return res.status(400).json({
      error: {
        code: "INVALID_REQUEST",
        message: "Email, password, and username are required",
      },
    });
  }

  const userExists = db.users.some((u) => u.email === email);

  if (userExists) {
    return res.status(409).json({
      error: {
        code: "USER_EXISTS",
        message: "User already exists",
      },
    });
  }

  const userId = "user_" + Math.random().toString(36).substr(2, 9);
  const newUser = {
    id: userId,
    email,
    password,
    role: "player" as const,
    createdAt: new Date().toISOString(),
  };

  db.users.push(newUser);

  const token = generateToken(userId, "player");

  res.status(201).json({
    success: true,
    token,
    user: {
      id: newUser.id,
      email: newUser.email,
      role: newUser.role,
    },
  });
};
