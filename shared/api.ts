/**
 * Shared code between client and server
 * Comprehensive API types for the LuckyConnect gaming platform
 */

/* ============ Authentication & Auth ============ */

export interface AuthTokenPayload {
  sub: string; // User/Operator ID
  iat: number;
  exp: number;
  type: "player" | "operator" | "service";
  operatorId?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  operatorId: string;
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    operatorId: string;
    roles: string[];
  };
}

/* ============ Game & Provider Management ============ */

export interface GameMetadata {
  id: string;
  providerId: string;
  providerGameId: string; // ID at the provider
  name: string;
  description?: string;
  thumbnail?: string;
  rtp: number; // Return to Player percentage
  volatility: "low" | "medium" | "high";
  category: string;
  tags: string[];
  jurisdictions: string[];
  supportedCurrencies: string[];
  minBet: number;
  maxBet: number;
  features: string[];
  provider: GameProvider;
  version: string;
  isDeprecated: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GameProvider {
  id: string;
  name: string; // e.g., "Pragmatic Play", "BGaming"
  authType: "api_key" | "jwt" | "signature" | "oauth";
  gameListEndpoint: string;
  sessionEndpoint: string;
  betCallbackEndpoint: string;
  isActive: boolean;
  lastSyncedAt?: string;
  gameCount: number;
}

export interface GameVariant {
  id: string;
  gameId: string;
  providerId: string;
  providerVariantId: string;
  displayName: string;
  rtp?: number; // Provider-specific RTP
  theme?: string;
  configuration?: Record<string, any>;
}

export interface ListGamesRequest {
  page?: number;
  limit?: number;
  search?: string;
  providerId?: string;
  category?: string;
  minRtp?: number;
  volatility?: "low" | "medium" | "high";
  sortBy?: "name" | "rtp" | "popularity" | "recent";
  sortOrder?: "asc" | "desc";
}

export interface ListGamesResponse {
  games: GameMetadata[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface GameLaunchRequest {
  gameId: string;
  playerId: string;
  currency: "gold" | "sweep";
  returnUrl?: string;
}

export interface GameLaunchResponse {
  sessionId: string;
  providerSessionId: string;
  gameUrl: string;
  gameToken: string;
  expiresAt: string;
}

/* ============ Player & Account Management ============ */

export interface Player {
  id: string;
  operatorId: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
  country?: string;
  kycStatus: "unverified" | "pending" | "approved" | "rejected";
  deviceFingerprints: string[];
  createdAt: string;
  updatedAt: string;
  lastActiveAt?: string;
}

export interface PlayerProfile extends Player {
  totalSessions: number;
  totalWinnings: number;
  totalLosses: number;
  favoriteGames: string[];
}

export interface CreatePlayerRequest {
  email: string;
  password: string;
  username: string;
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
  country?: string;
  operatorId: string;
}

/* ============ Wallet & Currency ============ */

export type CurrencyType = "gold" | "sweep";

export interface Wallet {
  id: string;
  playerId: string;
  currency: CurrencyType;
  balance: number; // In smallest unit (cents)
  totalDeposited: number;
  totalWithdrawn: number;
  bonusBalance?: number;
  createdAt: string;
  updatedAt: string;
}

export interface WalletTransaction {
  id: string;
  walletId: string;
  playerId: string;
  transactionType:
    | "deposit"
    | "withdrawal"
    | "bet"
    | "win"
    | "bonus"
    | "redemption"
    | "chargeback";
  amount: number; // Signed: positive for credit, negative for debit
  currency: CurrencyType;
  referenceId?: string; // Links to session, round, or external ID
  idempotencyKey: string; // Prevents duplicate processing
  status: "pending" | "completed" | "failed" | "reversed";
  description?: string;
  metadata?: Record<string, any>;
  createdAt: string;
  completedAt?: string;
}

export interface BalanceRequest {
  playerId: string;
}

export interface BalanceResponse {
  playerId: string;
  wallets: {
    gold: Wallet;
    sweep: Wallet;
  };
}

export interface TransactionLedgerRequest {
  playerId: string;
  page?: number;
  limit?: number;
  startDate?: string;
  endDate?: string;
  type?: string;
}

export interface TransactionLedgerResponse {
  transactions: WalletTransaction[];
  total: number;
  page: number;
  limit: number;
}

/* ============ Game Sessions & Rounds ============ */

export interface GameSession {
  id: string;
  playerId: string;
  operatorId: string;
  gameId: string;
  providerId: string;
  providerSessionId: string;
  status: "active" | "completed" | "abandoned" | "error";
  currency: CurrencyType;
  totalBet: number;
  totalWin: number;
  netResult: number; // Win - Bet
  rounds: GameRound[];
  startedAt: string;
  completedAt?: string;
  timeoutAt?: string;
  disconnectedAt?: string;
}

export interface GameRound {
  id: string;
  sessionId: string;
  roundNumber: number;
  providerRoundId: string;
  status: "pending" | "completed" | "void";
  bet: number;
  win: number;
  netResult: number;
  // Bonus round info
  isBonus: boolean;
  bonusType?: string;
  multiplier?: number;
  // Metadata
  gameState?: Record<string, any>;
  createdAt: string;
  completedAt?: string;
}

export interface CreateSessionRequest {
  gameId: string;
  playerId: string;
  currency: CurrencyType;
  initialBalance?: number;
  returnUrl?: string;
}

export interface CreateSessionResponse {
  session: GameSession;
  launchUrl: string;
  sessionToken: string;
}

export interface SessionStatusRequest {
  sessionId: string;
}

export interface SessionStatusResponse {
  session: GameSession;
}

/* ============ Sweepstakes & Compliance ============ */

export interface RedemptionRequest {
  playerId: string;
  amount: number; // Sweep coins to redeem
  method: "bank_transfer" | "paypal" | "check" | "prize";
  accountDetails?: Record<string, any>;
}

export interface RedemptionResponse {
  redemptionId: string;
  playerId: string;
  amount: number;
  method: string;
  status: "pending" | "approved" | "rejected" | "completed";
  createdAt: string;
  expectedCompletionDate?: string;
}

export interface PromotionOffer {
  id: string;
  operatorId: string;
  name: string;
  description: string;
  offerType: "free_coins" | "deposit_bonus" | "weekly_bonus" | "referral";
  goldCoinReward?: number;
  sweepCoinReward?: number;
  minDeposit?: number;
  maxReward?: number;
  requirementMultiplier?: number; // Playthrough requirement
  validFrom: string;
  validUntil: string;
  applicableGames?: string[];
  isActive: boolean;
}

export interface PlayerPromotion {
  id: string;
  playerId: string;
  promotionId: string;
  status: "active" | "completed" | "expired" | "cancelled";
  coinsEarned: number;
  coinsUsed: number;
  playhroughProgress: number; // 0-100%
  claimedAt: string;
  expiresAt: string;
  completedAt?: string;
}

export interface AuditLog {
  id: string;
  operatorId: string;
  entityType: "player" | "game_session" | "wallet_transaction" | "redemption" | "game_config";
  entityId: string;
  action: string;
  userId?: string;
  changes?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  timestamp: string;
}

/* ============ Operator & Tenant ============ */

export interface Operator {
  id: string;
  name: string;
  slug: string;
  branding: {
    logo?: string;
    primaryColor?: string;
    secondaryColor?: string;
  };
  enabledGameProviders: string[];
  enabledGameCategories: string[];
  supportedCurrencies: string[];
  supportedJurisdictions: string[];
  features: {
    dualCurrency: boolean;
    socialFeatures: boolean;
    promotions: boolean;
    liveGames: boolean;
  };
  customRtpRules?: {
    gameId: string;
    rtp: number;
  }[];
  isActive: boolean;
  createdAt: string;
}

export interface OperatorSettings {
  operatorId: string;
  supportEmail: string;
  supportPhone?: string;
  apiKeyPrefix: string;
  webhookSigningKey: string;
  ipAllowlist?: string[];
  rateLimits: {
    gamesPerMinute: number;
    sessionsPerMinute: number;
    apiCallsPerMinute: number;
  };
  complianceFlags: {
    requireKyc: boolean;
    maxDailyDeposit?: number;
    maxDailyWithdrawal?: number;
    maxSessionDuration?: number; // minutes
  };
}

export interface OperatorStats {
  operatorId: string;
  period: "day" | "week" | "month";
  totalPlayers: number;
  activePlayers: number;
  totalSessions: number;
  totalRealMoney: number;
  totalBonus: number;
  totalRedeemed: number;
  avgSessionDuration: number;
  topGames: Array<{
    gameId: string;
    gameName: string;
    sessions: number;
    totalBet: number;
  }>;
}

/* ============ Provider Callbacks & Webhooks ============ */

export interface ProviderBetCallback {
  sessionId: string;
  roundId: string;
  bet: number;
  timestamp: string;
  signature: string; // HMAC-SHA256 of payload
}

export interface ProviderResultCallback {
  sessionId: string;
  roundId: string;
  bet: number;
  win: number;
  gameState?: Record<string, any>;
  isBonus: boolean;
  multiplier?: number;
  timestamp: string;
  signature: string;
}

export interface WebhookEvent {
  id: string;
  operatorId: string;
  eventType:
    | "player.created"
    | "player.kyc_updated"
    | "session.started"
    | "session.completed"
    | "round.completed"
    | "balance.updated"
    | "redemption.requested"
    | "promotion.claimed";
  data: Record<string, any>;
  status: "pending" | "delivered" | "failed";
  retryCount: number;
  nextRetryAt?: string;
  createdAt: string;
  deliveredAt?: string;
}

/* ============ Error Responses ============ */

export interface ErrorResponse {
  error: {
    code: string;
    message: string;
    details?: Record<string, any>;
  };
  requestId: string;
}

/* ============ Example response type for /api/demo ============ */

export interface DemoResponse {
  message: string;
}
