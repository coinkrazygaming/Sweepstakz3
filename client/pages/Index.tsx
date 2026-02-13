import Layout from "@/components/Layout";
import {
  Zap,
  Shield,
  Users,
  TrendingUp,
  Database,
  BarChart3,
  Gamepad2,
  Lock,
  Code,
  Globe,
  Building2,
  Coins,
  ArrowRight,
} from "lucide-react";

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-gaming text-white py-20 sm:py-32">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-6 bg-white/10 px-4 py-2 rounded-full border border-white/20">
                <Zap className="w-4 h-4" />
                <span className="text-sm font-medium">Production-Ready Gaming Platform</span>
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
                Enterprise Gaming Aggregation & Sweepstakes Platform
              </h1>
              <p className="text-xl text-white/80 mb-8 leading-relaxed">
                A complete, scalable solution for multi-provider game aggregation, sweepstakes management, and social casino operations. Built for operators who demand reliability, compliance, and revenue growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary bg-white text-gaming-purple hover:bg-white/90">
                  Explore Platform <ArrowRight className="w-4 h-4 ml-2" />
                </button>
                <button className="btn-outline border-white text-white hover:bg-white/10">
                  View Documentation
                </button>
              </div>
            </div>

            {/* Hero Illustration */}
            <div className="hidden lg:block">
              <div className="bg-white/5 backdrop-blur rounded-2xl p-8 border border-white/10">
                <div className="grid grid-cols-2 gap-4">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="bg-white/10 rounded-xl h-32 flex items-center justify-center border border-white/20 hover:bg-white/20 transition-colors"
                    >
                      <Gamepad2 className="w-8 h-8 text-gaming-gold" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-12 sm:py-16 bg-card border-b border-border">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-gaming-purple mb-2">
                5+
              </div>
              <p className="text-sm text-muted-foreground">
                Major game providers integrated
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-gaming-gold mb-2">
                10K+
              </div>
              <p className="text-sm text-muted-foreground">
                Games in unified catalog
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-gaming-success mb-2">
                99.9%
              </div>
              <p className="text-sm text-muted-foreground">
                Platform uptime guarantee
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-gaming-purple mb-2">
                Multi-Tenant
              </div>
              <p className="text-sm text-muted-foreground">
                Enterprise isolation & compliance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-20 sm:py-32">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Complete Gaming Platform
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to launch and scale a professional gaming operation
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card-elevated p-8">
              <div className="w-12 h-12 bg-gaming-purple/10 rounded-xl flex items-center justify-center mb-6">
                <Globe className="w-6 h-6 text-gaming-purple" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Multi-Provider Aggregation</h3>
              <p className="text-muted-foreground mb-4">
                Seamlessly integrate games from Pragmatic Play, BGaming, and other major providers. Unified catalog, normalized data, version control.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Smart provider adapters
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Real-time catalog sync
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Automatic fallback handling
                </li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="card-elevated p-8">
              <div className="w-12 h-12 bg-gaming-purple/10 rounded-xl flex items-center justify-center mb-6">
                <Coins className="w-6 h-6 text-gaming-purple" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Dual Currency System</h3>
              <p className="text-muted-foreground mb-4">
                Gold Coins for fun play, Sweep Coins for redemption. Complete balance ledger with audit trail and compliance primitives.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Idempotent operations
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Full audit logging
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Compliance-ready
                </li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="card-elevated p-8">
              <div className="w-12 h-12 bg-gaming-purple/10 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-gaming-purple" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Player Management</h3>
              <p className="text-muted-foreground mb-4">
                Complete player lifecycle from registration to redemption. Device fingerprinting, KYC flags, geolocation, and session tracking.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Multi-device support
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Geo-compliance ready
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Session management
                </li>
              </ul>
            </div>

            {/* Feature 4 */}
            <div className="card-elevated p-8">
              <div className="w-12 h-12 bg-gaming-purple/10 rounded-xl flex items-center justify-center mb-6">
                <Building2 className="w-6 h-6 text-gaming-purple" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Operator Console</h3>
              <p className="text-muted-foreground mb-4">
                Complete backoffice for operators. Game management, player insights, revenue analytics, promotion management, and compliance tools.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Real-time dashboards
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  RBAC & audit logs
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Advanced analytics
                </li>
              </ul>
            </div>

            {/* Feature 5 */}
            <div className="card-elevated p-8">
              <div className="w-12 h-12 bg-gaming-purple/10 rounded-xl flex items-center justify-center mb-6">
                <Lock className="w-6 h-6 text-gaming-purple" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Enterprise Security</h3>
              <p className="text-muted-foreground mb-4">
                JWT auth, API keys, IP allowlists, input validation, rate limiting, and provider callback verification for complete security.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Multi-layer auth
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  WAF-ready architecture
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Encrypted communications
                </li>
              </ul>
            </div>

            {/* Feature 6 */}
            <div className="card-elevated p-8">
              <div className="w-12 h-12 bg-gaming-purple/10 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-gaming-purple" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Scaling & Analytics</h3>
              <p className="text-muted-foreground mb-4">
                Built for scale with horizontal stateless services, intelligent caching, database sharding, and comprehensive observability.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Kubernetes-ready
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Real-time metrics
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gaming-gold rounded-full" />
                  Distributed tracing
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Game Providers */}
      <section className="py-20 sm:py-32 bg-card border-t border-border">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Integrated Game Providers
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Access the world's leading game content through a single unified platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {["Pragmatic Play", "BGaming", "Microgaming", "Playtech", "NetEnt"].map(
              (provider) => (
                <div
                  key={provider}
                  className="bg-background rounded-xl border border-border p-6 flex items-center justify-center h-24 hover:border-gaming-purple/50 transition-colors"
                >
                  <p className="font-semibold text-center text-sm">{provider}</p>
                </div>
              )
            )}
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-gaming-purple font-bold text-2xl mb-2">Auth</div>
              <p className="text-sm text-muted-foreground">
                API keys, JWT, and signature-based authentication per provider
              </p>
            </div>
            <div className="text-center">
              <div className="text-gaming-gold font-bold text-2xl mb-2">API Integration</div>
              <p className="text-sm text-muted-foreground">
                Game lists, session tokens, bet callbacks, and result reconciliation
              </p>
            </div>
            <div className="text-center">
              <div className="text-gaming-success font-bold text-2xl mb-2">Resilience</div>
              <p className="text-sm text-muted-foreground">
                Circuit breakers, retries, and fallback mechanisms for reliability
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Overview */}
      <section className="py-20 sm:py-32">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Scalable Architecture
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Enterprise-grade system design optimized for reliability and performance
            </p>
          </div>

          <div className="card-elevated p-8 mb-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-gaming-purple/10 rounded-lg p-6">
                <Code className="w-8 h-8 text-gaming-purple mb-3" />
                <h4 className="font-semibold mb-2">API Gateway</h4>
                <p className="text-sm text-muted-foreground">
                  REST & GraphQL with rate limiting and request routing
                </p>
              </div>

              <div className="bg-gaming-purple/10 rounded-lg p-6">
                <Database className="w-8 h-8 text-gaming-purple mb-3" />
                <h4 className="font-semibold mb-2">Data Layer</h4>
                <p className="text-sm text-muted-foreground">
                  PostgreSQL with sharding and intelligent caching
                </p>
              </div>

              <div className="bg-gaming-purple/10 rounded-lg p-6">
                <Zap className="w-8 h-8 text-gaming-purple mb-3" />
                <h4 className="font-semibold mb-2">Event Bus</h4>
                <p className="text-sm text-muted-foreground">
                  Async event processing for all state changes
                </p>
              </div>

              <div className="bg-gaming-purple/10 rounded-lg p-6">
                <BarChart3 className="w-8 h-8 text-gaming-purple mb-3" />
                <h4 className="font-semibold mb-2">Observability</h4>
                <p className="text-sm text-muted-foreground">
                  Structured logging, metrics, and distributed tracing
                </p>
              </div>
            </div>
          </div>

          <div className="bg-background rounded-xl border-2 border-gaming-purple/20 p-8">
            <p className="text-sm text-muted-foreground mb-4">
              <strong>Services Architecture:</strong>
            </p>
            <div className="space-y-3 font-mono text-sm">
              <div>
                <span className="text-gaming-purple">→</span> Aggregation Service:
                Provider integration & game catalog management
              </div>
              <div>
                <span className="text-gaming-purple">→</span> Player & Wallet Service:
                Account management, balance ledger, transactions
              </div>
              <div>
                <span className="text-gaming-purple">→</span> Session Service:
                Game sessions, rounds, provider session mapping
              </div>
              <div>
                <span className="text-gaming-purple">→</span> Operator Service:
                Console, tenant config, analytics, promotions
              </div>
              <div>
                <span className="text-gaming-purple">→</span> Compliance Service:
                Audit logs, KYC flags, redemption workflow
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* API & Developer Experience */}
      <section className="py-20 sm:py-32 bg-card border-t border-border">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Developer-First API
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive REST & GraphQL endpoints with complete type safety and documentation
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-background rounded-xl border border-border p-8">
              <h3 className="text-xl font-semibold mb-6">Public Operator API</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex gap-3">
                  <span className="text-gaming-gold font-bold">•</span>
                  <div>
                    <p className="font-medium">GET /api/games</p>
                    <p className="text-muted-foreground">
                      List games with filtering, search, and pagination
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-gaming-gold font-bold">•</span>
                  <div>
                    <p className="font-medium">GET /api/games/:id/launch</p>
                    <p className="text-muted-foreground">
                      Get provider session token for game launch
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-gaming-gold font-bold">•</span>
                  <div>
                    <p className="font-medium">GET /api/categories</p>
                    <p className="text-muted-foreground">
                      Browse game categories and collections
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-gaming-gold font-bold">•</span>
                  <div>
                    <p className="font-medium">POST /api/sessions</p>
                    <p className="text-muted-foreground">
                      Create player game session with provider mapping
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-background rounded-xl border border-border p-8">
              <h3 className="text-xl font-semibold mb-6">Player API</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex gap-3">
                  <span className="text-gaming-gold font-bold">•</span>
                  <div>
                    <p className="font-medium">GET /api/players/:id/balance</p>
                    <p className="text-muted-foreground">
                      Check Gold and Sweep coin balances
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-gaming-gold font-bold">•</span>
                  <div>
                    <p className="font-medium">GET /api/players/:id/transactions</p>
                    <p className="text-muted-foreground">
                      Transaction history with full audit trail
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-gaming-gold font-bold">•</span>
                  <div>
                    <p className="font-medium">POST /api/redemptions</p>
                    <p className="text-muted-foreground">
                      Request Sweep coin redemption with compliance checks
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-gaming-gold font-bold">•</span>
                  <div>
                    <p className="font-medium">GET /api/players/:id/sessions</p>
                    <p className="text-muted-foreground">
                      Retrieve player session history and results
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 bg-gaming-deep/20 rounded-xl border border-gaming-purple/30 p-6">
            <p className="text-sm text-muted-foreground mb-3">
              All endpoints include JWT authentication, API key support, comprehensive error handling, and full OpenAPI documentation.
            </p>
          </div>
        </div>
      </section>

      {/* Data Model Highlights */}
      <section className="py-20 sm:py-32">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Comprehensive Data Model
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Production-grade relational schema with complete audit trails and compliance support
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="card-elevated p-8">
              <h3 className="text-lg font-semibold mb-4 text-gaming-purple">
                Core Tables
              </h3>
              <ul className="space-y-2 text-sm font-mono">
                <li className="text-foreground">
                  <span className="text-gaming-gold">operators</span> - Tenant configurations
                </li>
                <li className="text-foreground">
                  <span className="text-gaming-gold">games</span> - Unified game catalog
                </li>
                <li className="text-foreground">
                  <span className="text-gaming-gold">game_providers</span> - Provider configurations
                </li>
                <li className="text-foreground">
                  <span className="text-gaming-gold">game_variants</span> - Provider-specific versions
                </li>
                <li className="text-foreground">
                  <span className="text-gaming-gold">players</span> - User accounts with KYC flags
                </li>
              </ul>
            </div>

            <div className="card-elevated p-8">
              <h3 className="text-lg font-semibold mb-4 text-gaming-purple">
                Transaction & Ledger
              </h3>
              <ul className="space-y-2 text-sm font-mono">
                <li className="text-foreground">
                  <span className="text-gaming-gold">wallets</span> - Player balance accounts
                </li>
                <li className="text-foreground">
                  <span className="text-gaming-gold">wallet_transactions</span> - Complete ledger
                </li>
                <li className="text-foreground">
                  <span className="text-gaming-gold">sessions</span> - Game play sessions
                </li>
                <li className="text-foreground">
                  <span className="text-gaming-gold">rounds</span> - Individual game rounds
                </li>
                <li className="text-foreground">
                  <span className="text-gaming-gold">audit_logs</span> - All state changes
                </li>
              </ul>
            </div>
          </div>

          <div className="card-outline p-8">
            <h3 className="text-lg font-semibold mb-4">Key Design Features</h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="font-semibold text-gaming-purple mb-2">Multi-Tenant Isolation</p>
                <p className="text-muted-foreground">
                  Operator_id on all tables with database-level enforcement
                </p>
              </div>
              <div>
                <p className="font-semibold text-gaming-purple mb-2">Idempotency</p>
                <p className="text-muted-foreground">
                  Idempotency keys on transactions prevent double processing
                </p>
              </div>
              <div>
                <p className="font-semibold text-gaming-purple mb-2">Full Audit Trail</p>
                <p className="text-muted-foreground">
                  Created_at, updated_at, and audit_logs for all sensitive operations
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32 bg-card border-t border-border">
        <div className="section-container text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to Launch Your Gaming Platform?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Get started with LuckyConnect today and join the next generation of gaming operators.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              Schedule Demo <ArrowRight className="w-4 h-4 ml-2" />
            </button>
            <button className="btn-secondary">
              View Full Documentation
            </button>
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            Questions? Contact our sales team at sales@luckyconnect.io
          </p>
        </div>
      </section>
    </Layout>
  );
}
