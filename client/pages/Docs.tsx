import Layout from "@/components/Layout";
import { Code, BookOpen, FileText, Zap } from "lucide-react";

export default function Docs() {
  return (
    <Layout>
      {/* Header */}
      <div className="gradient-gaming text-white py-20">
        <div className="section-container">
          <h1 className="text-5xl font-bold mb-4">Documentation</h1>
          <p className="text-xl text-white/80 max-w-2xl">
            Complete API reference and integration guides for LuckyConnect platform
          </p>
        </div>
      </div>

      <main className="section-container py-12">
        {/* Quick Links */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="card-elevated p-8 hover:border-gaming-purple/50 transition-colors cursor-pointer">
            <Code className="w-8 h-8 text-gaming-purple mb-4" />
            <h3 className="text-lg font-semibold mb-2">API Reference</h3>
            <p className="text-muted-foreground mb-4">
              Complete REST and GraphQL endpoint documentation with examples and schemas.
            </p>
            <a href="#" className="text-gaming-purple font-semibold hover:text-gaming-purple/80">
              View API Docs →
            </a>
          </div>

          <div className="card-elevated p-8 hover:border-gaming-purple/50 transition-colors cursor-pointer">
            <BookOpen className="w-8 h-8 text-gaming-purple mb-4" />
            <h3 className="text-lg font-semibold mb-2">Integration Guide</h3>
            <p className="text-muted-foreground mb-4">
              Step-by-step guide to integrate games, manage players, and handle payments.
            </p>
            <a href="#" className="text-gaming-purple font-semibold hover:text-gaming-purple/80">
              Read Guide →
            </a>
          </div>

          <div className="card-elevated p-8 hover:border-gaming-purple/50 transition-colors cursor-pointer">
            <FileText className="w-8 h-8 text-gaming-purple mb-4" />
            <h3 className="text-lg font-semibold mb-2">Architecture</h3>
            <p className="text-muted-foreground mb-4">
              Detailed architecture diagrams, data models, and system design patterns.
            </p>
            <a href="#" className="text-gaming-purple font-semibold hover:text-gaming-purple/80">
              Learn Architecture →
            </a>
          </div>

          <div className="card-elevated p-8 hover:border-gaming-purple/50 transition-colors cursor-pointer">
            <Zap className="w-8 h-8 text-gaming-purple mb-4" />
            <h3 className="text-lg font-semibold mb-2">Quick Start</h3>
            <p className="text-muted-foreground mb-4">
              Get started in 15 minutes with authentication, game integration, and first API call.
            </p>
            <a href="#" className="text-gaming-purple font-semibold hover:text-gaming-purple/80">
              Start Building →
            </a>
          </div>
        </div>

        {/* Sections */}
        <div className="card-outline p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Documentation Sections</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-gaming-gold">•</span>
                <span className="font-medium">Authentication & Authorization</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gaming-gold">•</span>
                <span className="font-medium">Game Aggregation API</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gaming-gold">•</span>
                <span className="font-medium">Player Management</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gaming-gold">•</span>
                <span className="font-medium">Wallet & Balance System</span>
              </li>
            </ul>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-gaming-gold">•</span>
                <span className="font-medium">Game Sessions & Rounds</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gaming-gold">•</span>
                <span className="font-medium">Provider Webhooks</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gaming-gold">•</span>
                <span className="font-medium">Compliance & Audit</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gaming-gold">•</span>
                <span className="font-medium">Error Handling & Retries</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Info Box */}
        <div className="card-outline p-8 text-center">
          <h3 className="text-2xl font-bold mb-3">Full Documentation Available</h3>
          <p className="text-muted-foreground mb-6">
            This is a preview of the documentation portal. The full platform includes comprehensive API
            documentation with OpenAPI/Swagger specs, code examples in multiple languages, architecture
            diagrams, and detailed integration guides. Continue prompting to expand this section.
          </p>
          <button className="btn-primary">View Full Docs Portal</button>
        </div>
      </main>
    </Layout>
  );
}
